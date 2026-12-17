var rf=0,Ec=1,of=2;var Jr=1,af=2,Xi=3,ti=0,ln=1,cn=2,ei=0,tr=1,Qr=2,Ac=3,Rc=4,lf=5;var fs=100,cf=101,hf=102,uf=103,ff=104,df=200,pf=201,mf=202,gf=203,Cc=204,Pc=205,yf=206,xf=207,_f=208,vf=209,Mf=210,bf=211,Sf=212,wf=213,Tf=214,Qo=0,ta=1,ea=2,Bs=3,na=4,ia=5,sa=6,ra=7,Ic=0,Ef=1,Af=2,vn=0,Lc=1,Nc=2,Dc=3,Uc=4,Fc=5,Oc=6,Bc=7,pc="attached",Rf="detached",kc=300,qi=301,ds=302,er=303,Sa=304,to=306,Tn=1e3,Oe=1001,Hi=1002,Le=1003,wa=1004;var ps=1005;var ae=1006,nr=1007;var dn=1008;var pn=1009,zc=1010,Vc=1011,ir=1012,Ta=1013,Vn=1014,qe=1015,ke=1016,Ea=1017,Aa=1018,sr=1020,Hc=35902,Gc=35899,Wc=1021,Xc=1022,ze=1023,jn=1026,Yi=1027,Ra=1028,Ca=1029,Ki=1030,Pa=1031;var Ia=1033,eo=33776,no=33777,io=33778,so=33779,La=35840,Na=35841,Da=35842,Ua=35843,Fa=36196,Oa=37492,Ba=37496,ka=37488,za=37489,ro=37490,Va=37491,rr=37808,Ha=37809,Ga=37810,Wa=37811,Xa=37812,qa=37813,Ya=37814,Ka=37815,ja=37816,Za=37817,$a=37818,Ja=37819,Qa=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,oo=36285,ol=36286;var rs=2300,os=2301,Zo=2302,mc=2303,gc=2400,yc=2401,xc=2402,Cf=2500;var qc=0,ao=1,or=2,Pf=3200;var al=0,If=1,Ri="",Ie="srgb",Re="srgb-linear",Pr="linear",pe="srgb";var $o=7680;var Lf=519,Nf=512,Df=513,Uf=514,ll=515,Ff=516,Of=517,cl=518,Bf=519,Yc=35044;var Kc="300 es",On=2e3,ks=2001;function fp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function dp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function zs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function kf(){let r=zs("canvas");return r.style.display="block",r}var Mu={},Vs=null;function Ir(...r){let t="THREE."+r.shift();Vs?Vs("log",t,...r):console.log(t,...r)}function zf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Wt(...r){r=zf(r);let t="THREE."+r.shift();if(Vs)Vs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Zt(...r){r=zf(r);let t="THREE."+r.shift();if(Vs)Vs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function ss(...r){let t=r.join(" ");t in Mu||(Mu[t]=!0,Wt(...r))}function Vf(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Hf={[Qo]:ta,[ea]:sa,[na]:ra,[Bs]:ia,[ta]:Qo,[sa]:ea,[ra]:na,[ia]:Bs},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Rr=Math.PI/180,as=180/Math.PI;function Bn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[r&255]+je[r>>8&255]+je[r>>16&255]+je[r>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function jc(r,t){return(r%t+t)%t}function pp(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function mp(r,t,e){return r!==t?(e-r)/(t-r):0}function Cr(r,t,e){return(1-e)*r+e*t}function gp(r,t,e,n){return Cr(r,t,1-Math.exp(-e*n))}function yp(r,t=1){return t-Math.abs(jc(r,t*2)-t)}function xp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function _p(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function vp(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Mp(r,t){return r+Math.random()*(t-r)}function bp(r){return r*(.5-Math.random())}function Sp(r){r!==void 0&&(bu=r);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wp(r){return r*Rr}function Tp(r){return r*as}function Ep(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Ap(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Rp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Cp(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),f=o((t+n)/2),u=s((t-n)/2),h=o((t-n)/2),d=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*f,l*u,l*h,a*c);break;case"YZY":r.set(l*h,a*f,l*u,a*c);break;case"ZXZ":r.set(l*u,l*h,a*f,a*c);break;case"XZX":r.set(a*f,l*g,l*d,a*c);break;case"YXY":r.set(l*d,a*f,l*g,a*c);break;case"ZYZ":r.set(l*g,l*d,a*f,a*c);break;default:Wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ye(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ar={DEG2RAD:Rr,RAD2DEG:as,generateUUID:Bn,clamp:se,euclideanModulo:jc,mapLinear:pp,inverseLerp:mp,lerp:Cr,damp:gp,pingpong:yp,smoothstep:xp,smootherstep:_p,randInt:vp,randFloat:Mp,randFloatSpread:bp,seededRandom:Sp,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ep,ceilPowerOfTwo:Ap,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Cp,normalize:ye,denormalize:Fn},Jt=class r{static{r.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],f=n[i+2],u=n[i+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(u!==x||l!==h||c!==d||f!==g){let y=l*h+c*d+f*g+u*x;y<0&&(h=-h,d=-d,g=-g,x=-x,y=-y);let m=1-a;if(y<.9995){let S=Math.acos(y),b=Math.sin(S);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b,l=l*m+h*a,c=c*m+d*a,f=f*m+g*a,u=u*m+x*a}else{l=l*m+h*a,c=c*m+d*a,f=f*m+g*a,u=u*m+x*a;let S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],f=n[i+3],u=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-a*d,t[e+2]=c*g+f*d+a*h-l*u,t[e+3]=f*g-a*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(i/2),u=a(s/2),h=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+i*c-s*l,this._y=i*f+o*l+s*a-n*c,this._z=s*f+o*c+n*l-i*a,this._w=o*f-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class r{static{r.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),f=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-s*u,this.z=i+l*u+s*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new Z,Su=new me,Qt=class r{static{r.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=i,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],x=i[0],y=i[3],m=i[6],S=i[1],b=i[4],v=i[7],M=i[2],T=i[5],C=i[8];return s[0]=o*x+a*S+l*M,s[3]=o*y+a*b+l*T,s[6]=o*m+a*v+l*C,s[1]=c*x+f*S+u*M,s[4]=c*y+f*b+u*T,s[7]=c*m+f*v+u*C,s[2]=h*x+d*S+g*M,s[5]=h*y+d*b+g*T,s[8]=h*m+d*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*s*f+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*s,d=c*s-o*l,g=e*u+n*h+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-f*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(f*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Qt,wu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let r={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pe&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ri?Pr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return ss("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return ss("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Re]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),r}var ie=Pp();function yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Os(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ss,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=zs("canvas")),Ss.width=t.width,Ss.height=t.height;let i=Ss.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ql(i[o].image)):s.push(ql(i[o]))}else s=ql(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ql(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?oa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var Lp=0,Yl=new Z,Be=class r extends Zn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Oe,i=Oe,s=ae,o=dn,a=ze,l=pn,c=r.DEFAULT_ANISOTROPY,f=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Bn(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case Oe:t.x=t.x<0?0:1;break;case Hi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case Oe:t.y=t.y<0?0:1;break;case Hi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=kc;Be.DEFAULT_ANISOTROPY=1;var le=class r{static{r.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],x=l[2],y=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-y)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+y)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,M=(m+1)/2,T=(f+h)/4,C=(u+x)/4,p=(g+y)/4;return b>v&&b>M?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=T/n,s=C/n):v>M?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=T/i,s=p/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=C/s,i=p/s),this.set(n,i,s,e),this}let S=Math.sqrt((y-g)*(y-g)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(y-g)/S,this.y=(u-x)/S,this.z=(h-f)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Be(i),o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gs=class extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class r{static{r.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y)}set(t,e,n,i,s,o,a,l,c,f,u,h,d,g,x,y){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=g,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ws.setFromMatrixColumn(t,0).length(),s=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let h=o*f,d=o*u,g=a*f,x=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,g=c*f,x=c*u;e[0]=h-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,d=o*u,g=a*f,x=a*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=x-h*u,e[8]=g*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-x*u}else if(t.order==="XZY"){let h=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=o*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Dp)}lookAt(t,e,n){let i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ui.crossVectors(n,gn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ui.crossVectors(n,gn)),Ui.normalize(),To.crossVectors(gn,Ui),i[0]=Ui.x,i[4]=To.x,i[8]=gn.x,i[1]=Ui.y,i[5]=To.y,i[9]=gn.y,i[2]=Ui.z,i[6]=To.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],x=n[6],y=n[10],m=n[14],S=n[3],b=n[7],v=n[11],M=n[15],T=i[0],C=i[4],p=i[8],_=i[12],A=i[1],E=i[5],R=i[9],I=i[13],P=i[2],D=i[6],k=i[10],O=i[14],Y=i[3],F=i[7],G=i[11],H=i[15];return s[0]=o*T+a*A+l*P+c*Y,s[4]=o*C+a*E+l*D+c*F,s[8]=o*p+a*R+l*k+c*G,s[12]=o*_+a*I+l*O+c*H,s[1]=f*T+u*A+h*P+d*Y,s[5]=f*C+u*E+h*D+d*F,s[9]=f*p+u*R+h*k+d*G,s[13]=f*_+u*I+h*O+d*H,s[2]=g*T+x*A+y*P+m*Y,s[6]=g*C+x*E+y*D+m*F,s[10]=g*p+x*R+y*k+m*G,s[14]=g*_+x*I+y*O+m*H,s[3]=S*T+b*A+v*P+M*Y,s[7]=S*C+b*E+v*D+M*F,s[11]=S*p+b*R+v*k+M*G,s[15]=S*_+b*I+v*O+M*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],x=t[7],y=t[11],m=t[15],S=l*d-c*h,b=a*d-c*u,v=a*h-l*u,M=o*d-c*f,T=o*h-l*f,C=o*u-a*f;return e*(x*S-y*b+m*v)-n*(g*S-y*M+m*T)+i*(g*b-x*M+m*C)-s*(g*v-x*T+y*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(s*f-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],x=t[13],y=t[14],m=t[15],S=e*a-n*o,b=e*l-i*o,v=e*c-s*o,M=n*l-i*a,T=n*c-s*a,C=i*c-s*l,p=f*x-u*g,_=f*y-h*g,A=f*m-d*g,E=u*y-h*x,R=u*m-d*x,I=h*m-d*y,P=S*I-b*R+v*E+M*A-T*_+C*p;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(a*I-l*R+c*E)*D,t[1]=(i*R-n*I-s*E)*D,t[2]=(x*C-y*T+m*M)*D,t[3]=(h*T-u*C-d*M)*D,t[4]=(l*A-o*I-c*_)*D,t[5]=(e*I-i*A+s*_)*D,t[6]=(y*v-g*C-m*b)*D,t[7]=(f*C-h*v+d*b)*D,t[8]=(o*R-a*A+c*p)*D,t[9]=(n*A-e*R-s*p)*D,t[10]=(g*T-x*v+m*S)*D,t[11]=(u*v-f*T-d*S)*D,t[12]=(a*_-o*E-l*p)*D,t[13]=(e*E-n*_+i*p)*D,t[14]=(x*b-g*M-y*S)*D,t[15]=(f*M-u*b+h*S)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,f=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,f*a+n,f*l-i*o,0,c*l-i*a,f*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,f=o+o,u=a+a,h=s*c,d=s*f,g=s*u,x=o*f,y=o*u,m=a*u,S=l*c,b=l*f,v=l*u,M=n.x,T=n.y,C=n.z;return i[0]=(1-(x+m))*M,i[1]=(d+v)*M,i[2]=(g-b)*M,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(h+m))*T,i[6]=(y+S)*T,i[7]=0,i[8]=(g+b)*C,i[9]=(y-S)*C,i[10]=(1-(h+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(i[0],i[1],i[2]).length(),a=ws.set(i[4],i[5],i[6]).length(),l=ws.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Ln.copy(this);let c=1/o,f=1/a,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=f,Ln.elements[5]*=f,Ln.elements[6]*=f,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=On,l=!1){let c=this.elements,f=2*s/(e-t),u=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===On)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ks)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=On,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-i),h=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===On)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ks)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new Z,Ln=new Yt,Np=new Z(0,0,0),Dp=new Z(1,1,1),Ui=new Z,To=new Z,gn=new Z,Eu=new Yt,Au=new me,an=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],f=i[9],u=i[2],h=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Ru=new Z,Ts=new me,hi=new Yt,Eo=new Z,vr=new Z,Fp=new Z,Op=new me,Cu=new Z(1,0,0),Pu=new Z(0,1,0),Iu=new Z(0,0,1),Lu={type:"added"},Bp={type:"removed"},Es={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ee=class r extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new Z,e=new an,n=new me,i=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Qt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(vr,Eo,this.up):hi.lookAt(Eo,vr,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),Ts.setFromRotationMatrix(hi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Es.child=t,this.dispatchEvent(Es),Es.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ee.DEFAULT_UP=new Z(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let y=e.getJointPose(x,n),m=this._getHandJoint(c,x);y!==null&&(m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius),m.visible=y!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function jl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ie.workingColorSpace){if(t=jc(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=jl(o,s,t+1/3),this.g=jl(o,s,t),this.b=jl(o,s,t-1/3)}return ie.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return ie.workingToColorSpace(Ze.copy(this),t),Math.round(se(Ze.r*255,0,255))*65536+Math.round(se(Ze.g*255,0,255))*256+Math.round(se(Ze.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ze.copy(this),e);let n=Ze.r,i=Ze.g,s=Ze.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Ie){ie.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,i=Ze.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Ao);let n=Cr(Fi.h,Ao.h,e),i=Cr(Fi.s,Ao.s,e),s=Cr(Fi.l,Ao.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Xt;Xt.NAMES=Gf;var ls=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new Z,ui=new Z,Zl=new Z,fi=new Z,As=new Z,Rs=new Z,Nu=new Z,$l=new Z,Jl=new Z,Ql=new Z,tc=new le,ec=new le,nc=new le,Vi=class r{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Nn.subVectors(t,e),i.cross(Nn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Nn.subVectors(i,e),ui.subVectors(n,e),Zl.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ui),l=Nn.dot(Zl),c=ui.dot(ui),f=ui.dot(Zl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(tc,s.x),o.addScaledVector(ec,s.y),o.addScaledVector(nc,s.z),o}static isFrontFacing(t,e,n,i){return Nn.subVectors(n,e),ui.subVectors(t,e),Nn.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Nn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;As.subVectors(i,n),Rs.subVectors(s,n),$l.subVectors(t,n);let l=As.dot($l),c=Rs.dot($l);if(l<=0&&c<=0)return e.copy(n);Jl.subVectors(t,i);let f=As.dot(Jl),u=Rs.dot(Jl);if(f>=0&&u<=f)return e.copy(i);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(As,o);Ql.subVectors(t,s);let d=As.dot(Ql),g=Rs.dot(Ql);if(g>=0&&d<=g)return e.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Rs,a);let y=f*g-d*u;if(y<=0&&u-f>=0&&d-g>=0)return Nu.subVectors(s,i),a=(u-f)/(u-f+(d-g)),e.copy(i).addScaledVector(Nu,a);let m=1/(y+x+h);return o=x*m,a=h*m,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_n=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),Co.subVectors(this.max,Mr),Cs.subVectors(t.a,Mr),Ps.subVectors(t.b,Mr),Is.subVectors(t.c,Mr),Oi.subVectors(Ps,Cs),Bi.subVectors(Is,Ps),ts.subVectors(Cs,Is);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ts.z,ts.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ts.z,0,-ts.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ts.y,ts.x,0];return!ic(e,Cs,Ps,Is,Co)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,Cs,Ps,Is,Co))?!1:(Po.crossVectors(Oi,Bi),e=[Po.x,Po.y,Po.z],ic(e,Cs,Ps,Is,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Dn=new Z,Ro=new _n,Cs=new Z,Ps=new Z,Is=new Z,Oi=new Z,Bi=new Z,ts=new Z,Mr=new Z,Co=new Z,Po=new Z,es=new Z;function ic(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){es.fromArray(r,s);let a=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),f=n.dot(es);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var gi=zp();function zp(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,f=0;for(;(c&8388608)===0;)c<<=1,f-=8388608;c&=-8388609,f+=947912704,s[l]=c|f}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Vp(r){Math.abs(r)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),r=se(r,-65504,65504),gi.floatView[0]=r;let t=gi.uint32View[0],e=t>>23&511;return gi.baseTable[e]+((t&8388607)>>gi.shiftTable[e])}function Hp(r){let t=r>>10;return gi.uint32View[0]=gi.mantissaTable[gi.offsetTable[t]+(r&1023)]+gi.exponentTable[t],gi.floatView[0]}var $n=class{static toHalfFloat(t){return Vp(t)}static fromHalfFloat(t){return Hp(t)}},Ue=new Z,Io=new Jt,Gp=0,_e=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yc,this.updateRanges=[],this.gpuType=qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Dr=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new _n,br=new Z,sc=new Z,hn=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(sc)),this.expandByPoint(br.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,wn=new Yt,rc=new Ee,Ls=new Z,yn=new _n,Sr=new _n,Ge=new Z,Je=class r extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fp(t)?Ur:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(yn.min,Sr.min),yn.expandByPoint(Ge),Ge.addVectors(yn.max,Sr.max),yn.expandByPoint(Ge)):(yn.expandByPoint(Sr.min),yn.expandByPoint(Sr.max))}yn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ge.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ge));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Ge.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),Ge.add(Ls)),i=Math.max(i,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let p=0;p<n.count;p++)a[p]=new Z,l[p]=new Z;let c=new Z,f=new Z,u=new Z,h=new Jt,d=new Jt,g=new Jt,x=new Z,y=new Z;function m(p,_,A){c.fromBufferAttribute(n,p),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),h.fromBufferAttribute(s,p),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,A),f.sub(c),u.sub(c),d.sub(h),g.sub(h);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),y.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(E),a[p].add(x),a[_].add(x),a[A].add(x),l[p].add(y),l[_].add(y),l[A].add(y))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let p=0,_=S.length;p<_;++p){let A=S[p],E=A.start,R=A.count;for(let I=E,P=E+R;I<P;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new Z,v=new Z,M=new Z,T=new Z;function C(p){M.fromBufferAttribute(i,p),T.copy(M);let _=a[p];b.copy(_),b.sub(M.multiplyScalar(M.dot(_))).normalize(),v.crossVectors(T,_);let E=v.dot(l[p])<0?-1:1;o.setXYZW(p,b.x,b.y,b.z,E)}for(let p=0,_=S.length;p<_;++p){let A=S[p],E=A.start,R=A.count;for(let I=E,P=E+R;I<P;I+=3)C(t.getX(I+0)),C(t.getX(I+1)),C(t.getX(I+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,f=new Z,u=new Z;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),x=t.getX(h+1),y=t.getX(h+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,y),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,s),u.subVectors(i,s),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,g=0;for(let x=0,y=l.length;x<y;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*f;for(let m=0;m<f;m++)h[g++]=c[d++]}return new _e(h,f,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(i[l]=f,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let f=i[c];this.setAttribute(c,f.clone(e))}let s=t.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},rn=new Z,qs=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},oc=new Z,qp=new Z,Yp=new Qt,Un=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=oc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),i=this.coplanarPoint(oc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kp=0,un=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=tr,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Pc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var pi=new Z,ac=new Z,Lo=new Z,No=new Z,xi=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ac.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),No.copy(this.origin).sub(ac);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Lo),a=No.dot(this.direction),l=-No.dot(Lo),c=No.lengthSq(),f=Math.abs(1-o*o),u,h,d,g;if(f>0)if(u=o*l-a,h=o*a-l,g=s*f,u>=0)if(h>=-g)if(h<=g){let x=1/f;u*=x,h*=x,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),d=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ac).addScaledVector(Lo,h),d}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),f>=0?(s=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(s=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,g=e.x-o.x,x=e.y-o.y,y=e.z-o.z,m=n.x-o.x,S=n.y-o.y,b=n.z-o.z,v=Math.abs(l),M=Math.abs(c),T=Math.abs(f),C,p,_,A,E,R,I,P,D,k,O,Y;if(v>=M&&v>=T?(_=l,R=u,D=g,Y=m,l>=0?(C=c,p=f,A=h,E=d,I=x,P=y,k=S,O=b):(C=f,p=c,A=d,E=h,I=y,P=x,k=b,O=S)):M>=T?(_=c,R=h,D=x,Y=S,c>=0?(C=f,p=l,A=d,E=u,I=y,P=g,k=b,O=m):(C=l,p=f,A=u,E=d,I=g,P=y,k=m,O=b)):(_=f,R=d,D=y,Y=b,f>=0?(C=l,p=c,A=u,E=h,I=g,P=x,k=m,O=S):(C=c,p=l,A=h,E=u,I=x,P=g,k=S,O=m)),_===0)return null;let F=C/_,G=p/_,H=1/_,st=A-F*R,ct=E-G*R,vt=I-F*D,wt=P-G*D,At=k-F*Y,Q=O-G*Y,rt=At*wt-Q*vt,bt=st*Q-ct*At,Ct=vt*ct-wt*st;if(i){if(rt<0||bt<0||Ct<0)return null}else if((rt<0||bt<0||Ct<0)&&(rt>0||bt>0||Ct>0))return null;let Rt=rt+bt+Ct;if(Rt===0)return null;let et=H*(rt*R+bt*D+Ct*Y);return(Rt>0?et<0:et>0)?null:this.at(et/Rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new Yt,ns=new xi,Do=new hn,Uu=new Z,Uo=new Z,Fo=new Z,Oo=new Z,lc=new Z,Bo=new Z,Fu=new Z,ko=new Z,Ae=class extends Ee{constructor(t=new Je,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let f=a[l],u=s[l];f!==0&&(lc.fromBufferAttribute(u,t),o?Bo.addScaledVector(lc,f):Bo.addScaledVector(lc.sub(e),f))}e.add(Bo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),ns.copy(t.ray).recast(t.near),!(Do.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Do,Uu)===null||ns.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(s).invert(),ns.copy(t.ray).applyMatrix4(Du),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let y=h[g],m=o[y.materialIndex],S=Math.max(y.start,d.start),b=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let v=S,M=b;v<M;v+=3){let T=a.getX(v),C=a.getX(v+1),p=a.getX(v+2);i=zo(this,m,t,n,c,f,u,T,C,p),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=g,m=x;y<m;y+=3){let S=a.getX(y),b=a.getX(y+1),v=a.getX(y+2);i=zo(this,o,t,n,c,f,u,S,b,v),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let y=h[g],m=o[y.materialIndex],S=Math.max(y.start,d.start),b=Math.min(l.count,Math.min(y.start+y.count,d.start+d.count));for(let v=S,M=b;v<M;v+=3){let T=v,C=v+1,p=v+2;i=zo(this,m,t,n,c,f,u,T,C,p),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=y.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let y=g,m=x;y<m;y+=3){let S=y,b=y+1,v=y+2;i=zo(this,o,t,n,c,f,u,S,b,v),i&&(i.faceIndex=Math.floor(y/3),e.push(i))}}}};function jp(r,t,e,n,i,s,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ti,a),l===null)return null;ko.copy(a),ko.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:r}}function zo(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Uo),r.getVertexPosition(l,Fo),r.getVertexPosition(c,Oo);let f=jp(r,t,e,n,Uo,Fo,Oo,Fu);if(f){let u=new Z;Vi.getBarycoord(Fu,Uo,Fo,Oo,u),i&&(f.uv=Vi.getInterpolatedAttribute(i,a,l,c,u,new Jt)),s&&(f.uv1=Vi.getInterpolatedAttribute(s,a,l,c,u,new Jt)),o&&(f.normal=Vi.getInterpolatedAttribute(o,a,l,c,u,new Z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Z,materialIndex:0};Vi.getNormal(Uo,Fo,Oo,h.normal),f.face=h,f.barycoord=u}return f}var wr=new le,Ou=new le,Bu=new le,Zp=new le,ku=new Yt,Vo=new Z,cc=new hn,zu=new Yt,hc=new xi,Fr=class extends Ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(i),t.ray.intersectsSphere(cc)!==!1&&(zu.copy(i).invert(),hc.copy(t.ray).applyMatrix4(zu),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,hc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Ou.fromBufferAttribute(i.attributes.skinIndex,t),Bu.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(wr.copy(e),e.set(0,0,0,0)):(wr.set(...e,1),e.set(0,0,0)),wr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=Bu.getComponent(s);if(o!==0){let a=Ou.getComponent(s);ku.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Zp.copy(wr).applyMatrix4(ku),o)}}return e.isVector4&&(e.w=wr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends Ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends Be{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Le,f=Le,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new Yt,$p=new Yt,cs=class r{constructor(t=[],e=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:$p;Vu.multiplyMatrices(a,e[s]),Vu.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new En(e,t,t,ze,qe);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(Wt("Skeleton: No bone found with UUID:",s),o=new Ys),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},_i=class extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Yt,Hu=new Yt,Ho=[],Gu=new _n,Jp=new Yt,Tr=new Ae,Er=new hn,Or=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Gu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Er.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ns),Hu.multiplyMatrices(n,Ns),Tr.matrixWorld=Hu,Tr.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let l=Ho[o];l.instanceId=s,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(i*this.count),i,this.count,Ra,qe));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},is=new hn,Qp=new Jt(.5,.5),Go=new Z,Ks=class{constructor(t=new Un,e=new Un,n=new Un,i=new Un,s=new Un,o=new Un){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],d=s[7],g=s[8],x=s[9],y=s[10],m=s[11],S=s[12],b=s[13],v=s[14],M=s[15];if(i[0].setComponents(c-o,d-f,m-g,M-S).normalize(),i[1].setComponents(c+o,d+f,m+g,M+S).normalize(),i[2].setComponents(c+a,d+u,m+x,M+b).normalize(),i[3].setComponents(c-a,d-u,m-x,M-b).normalize(),n)i[4].setComponents(l,h,y,v).normalize(),i[5].setComponents(c-l,d-h,m-y,M-v).normalize();else if(i[4].setComponents(c-l,d-h,m-y,M-v).normalize(),e===On)i[5].setComponents(c+l,d+h,m+y,M+v).normalize();else if(e===ks)i[5].setComponents(l,h,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Qp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Go.x=i.normal.x>0?t.max.x:t.min.x,Go.y=i.normal.y>0?t.max.y:t.min.y,Go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},la=new Z,ca=new Z,Wu=new Yt,Ar=new xi,Wo=new hn,uc=new Z,Xu=new Z,hs=class extends Ee{constructor(t=new Je,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)la.fromBufferAttribute(e,i-1),ca.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=la.distanceTo(ca);t.setAttribute("lineDistance",new on(n,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=s,t.ray.intersectsSphere(Wo)===!1)return;Wu.copy(i).invert(),Ar.copy(t.ray).applyMatrix4(Wu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,y=g-1;x<y;x+=c){let m=f.getX(x),S=f.getX(x+1),b=Xo(this,t,Ar,l,m,S,x);b&&e.push(b)}if(this.isLineLoop){let x=f.getX(g-1),y=f.getX(d),m=Xo(this,t,Ar,l,x,y,g-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,y=g-1;x<y;x+=c){let m=Xo(this,t,Ar,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Xo(this,t,Ar,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xo(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(la.fromBufferAttribute(a,i),ca.fromBufferAttribute(a,s),e.distanceSqToSegment(la,ca,uc,Xu)>n)return;uc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(uc);if(!(c<t.near||c>t.far))return{distance:c,point:Xu.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var qu=new Z,Yu=new Z,Br=class extends hs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)qu.fromBufferAttribute(e,i),Yu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qu.distanceTo(Yu);t.setAttribute("lineDistance",new on(n,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kr=class extends hs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Zs=class extends un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ku=new Yt,_c=new xi,qo=new hn,Yo=new Z,zr=class extends Ee{constructor(t=new Je,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=s,t.ray.intersectsSphere(qo)===!1)return;Ku.copy(i).invert(),_c.copy(t.ray).applyMatrix4(Ku);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=h,x=d;g<x;g++){let y=c.getX(g);Yo.fromBufferAttribute(u,y),ju(Yo,y,l,i,t,e,this)}}else{let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=h,x=d;g<x;g++)Yo.fromBufferAttribute(u,g),ju(Yo,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ju(r,t,e,n,i,s,o){let a=_c.distanceSqToPoint(r);if(a<e){let l=new Z;_c.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends Be{constructor(t,e,n,i,s,o,a,l,c,f,u,h){super(null,o,a,l,c,f,i,s,u,h),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}};var Hr=class extends Be{constructor(t=[],e=qi,n,i,s,o,a,l,c,f){super(t,e,n,i,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gi=class extends Be{constructor(t,e,n=Vn,i,s,o,a=Le,l=Le,c,f=jn,u=1){if(f!==jn&&f!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,i,s,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends Gi{constructor(t,e=Vn,n=qi,i,s,o=Le,a=Le,l,c=jn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$s=class r extends Je{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(f,3)),this.setAttribute("uv",new on(u,2));function g(x,y,m,S,b,v,M,T,C,p,_){let A=v/C,E=M/p,R=v/2,I=M/2,P=T/2,D=C+1,k=p+1,O=0,Y=0,F=new Z;for(let G=0;G<k;G++){let H=G*E-I;for(let st=0;st<D;st++){let ct=st*A-R;F[x]=ct*S,F[y]=H*b,F[m]=P,c.push(F.x,F.y,F.z),F[x]=0,F[y]=0,F[m]=T>0?1:-1,f.push(F.x,F.y,F.z),u.push(st/C),u.push(1-G/p),O+=1}}for(let G=0;G<p;G++)for(let H=0;H<C;H++){let st=h+H+D*G,ct=h+H+D*(G+1),vt=h+(H+1)+D*(G+1),wt=h+(H+1)+D*G;l.push(st,ct,wt),l.push(ct,vt,wt),Y+=6}a.addGroup(d,Y,_),d+=Y,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vi=class r extends Je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,f=l+1,u=t/a,h=e/l,d=[],g=[],x=[],y=[];for(let m=0;m<f;m++){let S=m*h-o;for(let b=0;b<c;b++){let v=b*u-s;g.push(v,-S,0),x.push(0,0,1),y.push(b/a),y.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let b=S+c*m,v=S+c*(m+1),M=S+1+c*(m+1),T=S+1+c*m;d.push(b,v,T),d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function ms(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Zu(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Zu(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Qe(r){let t={};for(let e=0;e<r.length;e++){let n=ms(r[e]);for(let i in n)t[i]=n[i]}return t}function Zu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function tm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Zc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Wf={clone:ms,merge:Qe},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=al,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xe=class extends Mi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fa=class extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function zi(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Jo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function im(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function $u(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function sm(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Jn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pa=class extends Jn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case yc:s=t,a=2*e-n;break;case xc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:o=t,l=2*n-e;break;case xc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,y=x*g,m=-h*y+2*h*x-h*g,S=(1+h)*y+(-1.5-2*h)*x+(-.5+h)*g+1,b=(-1-d)*y+(1.5+d)*x+.5*g,v=d*y-d*x;for(let M=0;M!==a;++M)s[M]=m*o[f+M]+S*o[c+M]+b*o[l+M]+v*o[u+M];return s}},ma=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(i-e),u=1-f;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*f;return s}},ga=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends Jn{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(n-e)/(i-e),x=1-g;for(let y=0;y!==a;++y)s[y]=o[c+y]*x+o[l+y]*g;return s}let h=a*2,d=t-1;for(let g=0;g!==a;++g){let x=o[c+g],y=o[l+g],m=d*h+g*2,S=u[m],b=u[m+1],v=t*h+g*2,M=f[v],T=f[v+1],C=om(n,e,S,M,i);s[g]=Xf(C,x,b,T,y)}return s}};function Xf(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function rm(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function om(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Xf(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=rm(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var fn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zi(e,this.TimeBufferType),this.values=zi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zi(t.times,Array),values:zi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Jo(t.settings)&&(n.settings={inTangents:zi(t.settings.inTangents,Array),outTangents:zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rs:e=this.InterpolantFactoryMethodDiscrete;break;case os:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rs;case this.InterpolantFactoryMethodLinear:return os;case this.InterpolantFactoryMethodSmooth:return Zo;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Jo(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&dp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zo,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[h+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Jo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ju(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=os;var bi=class extends fn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=rs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Wr.prototype.ValueTypeName="color";var Si=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Si.prototype.ValueTypeName="number";var xa=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let f=c+a;c!==f;c+=4)me.slerpFlat(s,0,o,c-a,o,c,l);return s}},wi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends fn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=rs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends fn{constructor(t,e,n,i){super(t,e,n,i)}};Wi.prototype.ValueTypeName="vector";var Xr=class{constructor(t="",e=-1,n=[],i=Cf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(lm(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let f=im(l);l=$u(l,1,f),c=$u(c,1,f),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Si(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],f=c.name.match(s);if(f&&f.length>1){let u=f[1],h=i[u];h||(i[u]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function am(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Wr;case"quaternion":return wi;case"bool":case"boolean":return bi;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function lm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=am(r.type);if(r.times===void 0){let n=[],i=[];sm(r.keys,n,i,"value"),r.times=n,r.values=i}let e;return t.parse!==void 0?e=t.parse(r):e=new t(r.name,r.times,r.values,r.interpolation),Jo(r.settings)&&(e.settings={inTangents:zi(r.settings.inTangents,Float32Array),outTangents:zi(r.settings.outTangents,Float32Array)}),e}var Kn={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(Qu(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!Qu(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Qu(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _a=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,s===!1&&i.onStart!==void 0&&i.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new _a,zn=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var mi={},vc=class extends Error{constructor(t,e){super(t),this.response=e}},us=class extends zn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=Kn.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(mi[t]!==void 0){mi[t].push({onLoad:e,onProgress:n,onError:i});return}mi[t]=[],mi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let f=mi[t],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,g=d!==0,x=0,y=new ReadableStream({start(m){S();function S(){u.read().then(({done:b,value:v})=>{if(b)m.close();else{x+=v.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,C=f.length;T<C;T++){let p=f[T];p.onProgress&&p.onProgress(M)}m.enqueue(v),S()}},b=>{m.error(b)})}}});return new Response(y)}else throw new vc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Kn.add(`file:${t}`,c);let f=mi[t];delete mi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let f=mi[t];if(f===void 0)throw this.manager.itemError(t),c;delete mi[t];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ds=new WeakMap,va=class extends zn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Kn.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Ds.get(o);u===void 0&&(u=[],Ds.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=zs("img");function l(){f(),e&&e(this);let u=Ds.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Ds.delete(this),s.manager.itemEnd(t)}function c(u){f(),i&&i(u),Kn.remove(`image:${t}`);let h=Ds.get(this)||[];for(let d=0;d<h.length;d++){let g=h[d];g.onError&&g.onError(u)}Ds.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Kn.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var qr=class extends zn{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new En,a=new us(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(f){i!==void 0?i(f):Zt(f);return}s._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new En;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Oe,t.wrapT=e.wrapT!==void 0?e.wrapT:Oe,t.magFilter=e.magFilter!==void 0?e.magFilter:ae,t.minFilter=e.minFilter!==void 0?e.minFilter:ae,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=dn),e.mipmapCount===1&&(t.minFilter=ae),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Yr=class extends zn{constructor(t){super(t)}load(t,e,n,i){let s=new Be,o=new va(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Js=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var fc=new Yt,tf=new Z,ef=new Z,Qs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ko=new Z,jo=new me,Yn=new Z,Kr=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ko,jo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,jo,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ko,jo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,jo,Yn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new Z,nf=new Jt,sf=new Jt,Fe=class extends Kr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mc=class extends Qs{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=as*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},jr=class extends Js{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Mc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},bc=class extends Qs{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0}},Zr=class extends Js{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Qn=class extends Kr{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sc=class extends Qs{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ei=class extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ai=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var dc=new WeakMap,$r=class extends zn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Wt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Wt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Kn.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{dc.has(o)===!0?(i&&i(dc.get(o)),s.manager.itemError(t),s.manager.itemEnd(t)):(e&&e(c),s.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),dc.set(l,c),Kn.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});Kn.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=-90,Fs=1,Ma=class extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fe(Us,Fs,t,e);i.layers=this.layers,this.add(i);let s=new Fe(Us,Fs,t,e);s.layers=this.layers,this.add(s);let o=new Fe(Us,Fs,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Us,Fs,t,e);a.layers=this.layers,this.add(a);let l=new Fe(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Fe(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ba=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $c="\\[\\]\\.:\\/",cm=new RegExp("["+$c+"]","g"),Jc="[^"+$c+"]",hm="[^"+$c.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",Jc),fm=/(WCOD+)?/.source.replace("WCOD",hm),dm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),mm=new RegExp("^"+um+fm+dm+pm+"$"),gm=["material","materials","bones","map"],wc=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);gm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=wc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);var Tc=class r{static{r.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Qc(r,t,e,n){let i=ym(n);switch(e){case Wc:return r*t;case Ra:return r*t/i.components*i.byteLength;case Ca:return r*t/i.components*i.byteLength;case Ki:return r*t*2/i.components*i.byteLength;case Pa:return r*t*2/i.components*i.byteLength;case Xc:return r*t*3/i.components*i.byteLength;case ze:return r*t*4/i.components*i.byteLength;case Ia:return r*t*4/i.components*i.byteLength;case eo:case no:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Na:case Ua:return Math.max(r,16)*Math.max(t,8)/4;case La:case Da:return Math.max(r,8)*Math.max(t,8)/2;case Fa:case Oa:case ka:case za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ba:case ro:case Va:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(r/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case oo:case ol:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(r){switch(r){case pn:case zc:return{byteLength:1,components:1};case ir:case Vc:case ke:return{byteLength:2,components:1};case Ea:case Aa:return{byteLength:2,components:4};case Vn:case Ta:case qe:return{byteLength:4,components:1};case Hc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function pd(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function _m(r){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){let g=u[h],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(c,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gm=`#define PI 3.141592653589793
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
} // validated`,Wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,x0=`uniform sampler2D dfgLUT;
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
}`,_0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:vm,alphahash_pars_fragment:Mm,alphamap_fragment:bm,alphamap_pars_fragment:Sm,alphatest_fragment:wm,alphatest_pars_fragment:Tm,aomap_fragment:Em,aomap_pars_fragment:Am,batching_pars_vertex:Rm,batching_vertex:Cm,begin_vertex:Pm,beginnormal_vertex:Im,bsdfs:Lm,iridescence_fragment:Nm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Bm,color_fragment:km,color_pars_fragment:zm,color_pars_vertex:Vm,color_vertex:Hm,common:Gm,cube_uv_reflection_fragment:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Km,emissivemap_pars_fragment:jm,colorspace_fragment:Zm,colorspace_pars_fragment:$m,envmap_fragment:Jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:t0,envmap_pars_vertex:e0,envmap_physical_pars_fragment:f0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:d0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:y0,lights_physical_pars_fragment:x0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:M0,lightprobes_pars_fragment:b0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:E0,map_fragment:A0,map_pars_fragment:R0,map_particle_fragment:C0,map_particle_pars_fragment:P0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:L0,morphinstance_vertex:N0,morphcolor_vertex:D0,morphnormal_vertex:U0,morphtarget_pars_vertex:F0,morphtarget_vertex:O0,normal_fragment_begin:B0,normal_fragment_maps:k0,normal_pars_fragment:z0,normal_pars_vertex:V0,normal_vertex:H0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:K0,packing:j0,premultiplied_alpha_fragment:Z0,project_vertex:$0,dithering_fragment:J0,dithering_pars_fragment:Q0,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:yg,uv_vertex:xg,worldpos_vertex:_g,background_vert:vg,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:wg,cube_frag:Tg,depth_vert:Eg,depth_frag:Ag,distance_vert:Rg,distance_frag:Cg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Lg,linedashed_frag:Ng,meshbasic_vert:Dg,meshbasic_frag:Ug,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:kg,meshnormal_vert:zg,meshnormal_frag:Vg,meshphong_vert:Hg,meshphong_frag:Gg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Kg,points_frag:jg,shadow_vert:Zg,shadow_frag:$g,sprite_vert:Jg,sprite_frag:Qg},Nt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Z},probesMax:{value:new Z},probesResolution:{value:new Z}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ii={basic:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Qe([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Qe([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Qe([Nt.points,Nt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Qe([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Qe([Nt.common,Nt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Qe([Nt.sprite,Nt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Qe([Nt.common,Nt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Qe([Nt.lights,Nt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ii.physical={uniforms:Qe([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var hl={r:0,b:0,g:0},ty=new Yt,md=new Qt;md.set(-1,0,0,0,1,0,0,0,1);function ey(r,t,e,n,i,s){let o=new Xt(0),a=i===!0?0:1,l,c,f=null,u=0,h=null;function d(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=S.backgroundBlurriness>0;b=t.get(b,v)}return b}function g(S){let b=!1,v=d(S);v===null?y(o,a):v&&v.isColor&&(y(v,1),b=!0);let M=r.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(S,b){let v=d(b);v&&(v.isCubeTexture||v.mapping===to)?(c===void 0&&(c=new Ae(new $s(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,(f!==v||u!==v.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=r.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ae(new vi(2,2),new We({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=r.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,b){S.getRGB(hl,Zc(r)),e.buffers.color.setClear(hl.r,hl.g,hl.b,b,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,y(o,a)},render:g,addToRenderList:x,dispose:m}}function ny(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(E,R,I,P,D){let k=!1,O=u(E,P,I,R);s!==O&&(s=O,c(s.object)),k=d(E,P,I,D),k&&g(E,P,I,D),D!==null&&t.update(D,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(E,R,I,P),D!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return r.createVertexArray()}function c(E){return r.bindVertexArray(E)}function f(E){return r.deleteVertexArray(E)}function u(E,R,I,P){let D=P.wireframe===!0,k=n[R.id];k===void 0&&(k={},n[R.id]=k);let O=E.isInstancedMesh===!0?E.id:0,Y=k[O];Y===void 0&&(Y={},k[O]=Y);let F=Y[I.id];F===void 0&&(F={},Y[I.id]=F);let G=F[D];return G===void 0&&(G=h(l()),F[D]=G),G}function h(E){let R=[],I=[],P=[];for(let D=0;D<e;D++)R[D]=0,I[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:P,object:E,attributes:{},index:null}}function d(E,R,I,P){let D=s.attributes,k=R.attributes,O=0,Y=I.getAttributes();for(let F in Y)if(Y[F].location>=0){let H=D[F],st=k[F];if(st===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(st=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(st=E.instanceColor)),H===void 0||H.attribute!==st||st&&H.data!==st.data)return!0;O++}return s.attributesNum!==O||s.index!==P}function g(E,R,I,P){let D={},k=R.attributes,O=0,Y=I.getAttributes();for(let F in Y)if(Y[F].location>=0){let H=k[F];H===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(H=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(H=E.instanceColor));let st={};st.attribute=H,H&&H.data&&(st.data=H.data),D[F]=st,O++}s.attributes=D,s.attributesNum=O,s.index=P}function x(){let E=s.newAttributes;for(let R=0,I=E.length;R<I;R++)E[R]=0}function y(E){m(E,0)}function m(E,R){let I=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;I[E]=1,P[E]===0&&(r.enableVertexAttribArray(E),P[E]=1),D[E]!==R&&(r.vertexAttribDivisor(E,R),D[E]=R)}function S(){let E=s.newAttributes,R=s.enabledAttributes;for(let I=0,P=R.length;I<P;I++)R[I]!==E[I]&&(r.disableVertexAttribArray(I),R[I]=0)}function b(E,R,I,P,D,k,O){O===!0?r.vertexAttribIPointer(E,R,I,D,k):r.vertexAttribPointer(E,R,I,P,D,k)}function v(E,R,I,P){x();let D=P.attributes,k=I.getAttributes(),O=R.defaultAttributeValues;for(let Y in k){let F=k[Y];if(F.location>=0){let G=D[Y];if(G===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(G=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(G=E.instanceColor)),G!==void 0){let H=G.normalized,st=G.itemSize,ct=t.get(G);if(ct===void 0)continue;let vt=ct.buffer,wt=ct.type,At=ct.bytesPerElement,Q=wt===r.INT||wt===r.UNSIGNED_INT||G.gpuType===Ta;if(G.isInterleavedBufferAttribute){let rt=G.data,bt=rt.stride,Ct=G.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<F.locationSize;Rt++)m(F.location+Rt,rt.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<F.locationSize;Rt++)y(F.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,vt);for(let Rt=0;Rt<F.locationSize;Rt++)b(F.location+Rt,st/F.locationSize,wt,H,bt*At,(Ct+st/F.locationSize*Rt)*At,Q)}else{if(G.isInstancedBufferAttribute){for(let rt=0;rt<F.locationSize;rt++)m(F.location+rt,G.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let rt=0;rt<F.locationSize;rt++)y(F.location+rt);r.bindBuffer(r.ARRAY_BUFFER,vt);for(let rt=0;rt<F.locationSize;rt++)b(F.location+rt,st/F.locationSize,wt,H,st*At,st/F.locationSize*rt*At,Q)}}else if(O!==void 0){let H=O[Y];if(H!==void 0)switch(H.length){case 2:r.vertexAttrib2fv(F.location,H);break;case 3:r.vertexAttrib3fv(F.location,H);break;case 4:r.vertexAttrib4fv(F.location,H);break;default:r.vertexAttrib1fv(F.location,H)}}}}S()}function M(){_();for(let E in n){let R=n[E];for(let I in R){let P=R[I];for(let D in P){let k=P[D];for(let O in k)f(k[O].object),delete k[O];delete P[D]}}delete n[E]}}function T(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let I in R){let P=R[I];for(let D in P){let k=P[D];for(let O in k)f(k[O].object),delete k[O];delete P[D]}}delete n[E.id]}function C(E){for(let R in n){let I=n[R];for(let P in I){let D=I[P];if(D[E.id]===void 0)continue;let k=D[E.id];for(let O in k)f(k[O].object),delete k[O];delete D[E.id]}}}function p(E){for(let R in n){let I=n[R],P=E.isInstancedMesh===!0?E.id:0,D=I[P];if(D!==void 0){for(let k in D){let O=D[k];for(let Y in O)f(O[Y].object),delete O[Y];delete D[k]}delete I[P],Object.keys(I).length===0&&delete n[R]}}}function _(){A(),o=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:_,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:p,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:y,disableUnusedAttributes:S}}function iy(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(r.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function sy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==ze&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let p=C===ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==pn&&C!==qe&&!p&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Wt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),T=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:y,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:T}}function ry(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Un,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||i;return i=h,n=u.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,x=u.clipIntersection,y=u.clipShadows,m=r.get(u);if(!i||g===null||g.length===0||s&&!y)s?f(null):c();else{let S=s?0:n,b=S*4,v=m.clippingState||null;l.value=v,v=f(g,h,b,d);for(let M=0;M!==b;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,g){let x=u!==null?u.length:0,y=null;if(x!==0){if(y=l.value,g!==!0||y===null){let m=d+x*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(y===null||y.length<m)&&(y=new Float32Array(m));for(let b=0,v=d;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(y,v),y[v+3]=o.constant}l.value=y,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,y}}var cr=4,oy=6,ay=20,ly=256,lo=new Qn,Yf=new Xt,th=null,eh=0,nh=0,ih=!1,cy=new Z,gs=new Z,ur=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=cy}=s;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ae,minFilter:ae,generateMipmaps:!1,type:ke,format:ze,colorSpace:Re,depthBuffer:!1},i=Kf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=hy(s)),this._blurMaterial=fy(s,t,e),this._ggxMaterial=uy(s,t,e)}return i}_compileMaterial(t){let e=new Ae(new Je,t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,i,s){let l=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Yf),u.toneMapping=vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ae(new $s,new kn({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,y=x.material,m=!1,S=t.background;S?S.isColor&&(y.color.copy(S),t.background=null,m=!0):(y.color.copy(Yf),m=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+f[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+f[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+f[b]));let M=this._cubeSize;lr(i,v*M,b>2?M:0,M,M),u.setRenderTarget(i),m&&u.render(x,l),u.render(t,l)}u.toneMapping=d,u.autoClear=h,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===qi||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(c*c-f*f),h=c*1.25,d=u*h,{_lodMax:g}=this,x=this._sizeLods[n],y=3*x*(n>g-cr?n-g+cr:0),m=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,lr(s,y,m,3*x,2*x),i.setRenderTarget(s),i.render(a,lo),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,lr(t,y,m,3*x,2*x),i.setRenderTarget(t),i.render(a,lo)}_blur(t,e,n,i){let s=this._pingPongRenderTarget,o=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,o),this._blurPass(s,t,n,n,o)}_blurPass(t,e,n,i,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[i];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-n;let f=this._sizeLods[i],u=3*f*(i>this._lodMax-cr?i-this._lodMax+cr:0),h=4*(this._cubeSize-f);lr(e,u,h,3*f,2*f),o.setRenderTarget(e),o.render(l,lo)}};function hy(r){let t=[],e=[],n=r,i=r-cr+1+oy;for(let s=0;s<i;s++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,d=3,g=new Float32Array(d*h*u),x=new Float32Array(d*h*u);for(let m=0;m<u;m++){let S=m%3*2/3-1,b=m>2?0:-1,v=[S,b,0,S+2/3,b,0,S+2/3,b+1,0,S,b,0,S+2/3,b+1,0,S,b+1,0];g.set(v,d*h*m);for(let M=0;M<h;M++){let T=f[M*2]*2-1,C=f[M*2+1]*2-1;m===0?gs.set(1,C,T):m===1?gs.set(-T,1,-C):m===2?gs.set(-T,C,1):m===3?gs.set(-1,C,-T):m===4?gs.set(-T,-1,C):gs.set(T,C,-1),gs.toArray(x,(m*h+M)*d)}}let y=new Je;y.setAttribute("position",new _e(g,d)),y.setAttribute("outputDirection",new _e(x,d)),e.push(new Ae(y,null)),n>cr&&n--}return{lodMeshes:e,sizeLods:t}}function Kf(r,t,e){let n=new $e(r,t,e);return n.texture.mapping=to,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function uy(r,t,e){return new We({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ly,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function fy(r,t,e){return new We({name:"SphericalGaussianBlur",defines:{SAMPLES:ay,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function jf(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Zf(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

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
	`}var fl=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $s(5,5,5),s=new We({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ei});s.uniforms.tEquirect.value=e;let o=new Ae(i,s),a=e.minFilter;return e.minFilter===dn&&(e.minFilter=ae),new Ma(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}};function dy(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===er||d===Sa)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new fl(g.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let d=h.mapping,g=d===er||d===Sa,x=d===qi||d===ds;if(g||x){let y=e.get(h),m=y!==void 0?y.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ur(r)),y=g?n.fromEquirectangular(h,y):n.fromCubemap(h,y),y.texture.pmremVersion=h.pmremVersion,e.set(h,y),y.texture;if(y!==void 0)return y.texture;{let S=h.image;return g&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new ur(r)),y=g?n.fromEquirectangular(h):n.fromCubemap(h),y.texture.pmremVersion=h.pmremVersion,e.set(h,y),h.addEventListener("dispose",f),y.texture):null}}}return h}function a(h,d){return d===er?h.mapping=qi:d===Sa&&(h.mapping=ds),h}function l(h){let d=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function py(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ss("WebGLRenderer: "+n+" extension not supported."),i}}}function my(r,t,e,n){let i={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete i[h.id];let d=s.get(h);d&&(t.remove(d),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,e.memory.geometries++),h}function l(u){let h=u.attributes;for(let d in h)t.update(h[d],r.ARRAY_BUFFER)}function c(u){let h=[],d=u.index,g=u.attributes.position,x=0;if(g===void 0)return;if(d!==null){let S=d.array;x=d.version;for(let b=0,v=S.length;b<v;b+=3){let M=S[b+0],T=S[b+1],C=S[b+2];h.push(M,T,T,C,C,M)}}else{let S=g.array;x=g.version;for(let b=0,v=S.length/3-1;b<v;b+=3){let M=b+0,T=b+1,C=b+2;h.push(M,T,T,C,C,M)}}let y=new(g.count>=65535?Ur:Dr)(h,1);y.version=x;let m=s.get(u);m&&t.remove(m),s.set(u,y)}function f(u){let h=s.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:f}}function gy(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,h){r.drawElements(n,h,s,u*o),e.update(h,n,1)}function c(u,h,d){d!==0&&(r.drawElementsInstanced(n,h,s,u*o,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,u,0,d);let x=0;for(let y=0;y<d;y++)x+=h[y];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function yy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xy(r,t,e){let n=new WeakMap,i=new le;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let A=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Uint16Array(v*M*4*u),C=$n.toHalfFloat,p=new Lr(T,v,M,u);p.type=ke,p.onUpdate=()=>{p.image.data=null,p.onUpdate=null},p.needsUpdate=!0;let _=b*4;for(let E=0;E<u;E++){let R=y[E],I=m[E],P=S[E],D=v*M*4*E;for(let k=0;k<R.count;k++){let O=k*_;d===!0&&(i.fromBufferAttribute(R,k),T[D+O+0]=C(i.x),T[D+O+1]=C(i.y),T[D+O+2]=C(i.z),T[D+O+3]=C(0)),g===!0&&(i.fromBufferAttribute(I,k),T[D+O+4]=C(i.x),T[D+O+5]=C(i.y),T[D+O+6]=C(i.z),T[D+O+7]=C(0)),x===!0&&(i.fromBufferAttribute(P,k),T[D+O+8]=C(i.x),T[D+O+9]=C(i.y),T[D+O+10]=i.z,T[D+O+11]=P.itemSize===4?i.w:1)}}h={count:u,texture:p,size:new Jt(v,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function _y(r,t,e,n,i){let s=new WeakMap;function o(c){let f=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==f&&(t.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==f&&(d.update(),s.set(d,f))}return h}function a(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var vy={[Lc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function My(r,t,e,n,i,s){let o=new $e(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Je;c.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new on([0,2,0,0,2,0],2));let f=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(c,f),h=new Qn(-1,1,1,-1,0,1),d=null,g=null,x=!1,y,m=null,S=[],b=!1;this.setSize=function(v,M){o.setSize(v,M),a!==null&&a.setSize(v,M),l!==null&&l.setSize(v,M);for(let T=0;T<S.length;T++){let C=S[T];C.setSize&&C.setSize(v,M)}},this.setEffects=function(v){S=v,b=S.length>0&&S[0].isRenderPass===!0;let M=o.width,T=o.height;S.length>0&&a===null&&(a=new $e(M,T,{type:ke,depthBuffer:!1,stencilBuffer:!1}),l=new $e(M,T,{type:ke,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<S.length;C++){let p=S[C];p.setSize&&p.setSize(M,T)}},this.begin=function(v,M){if(x||v.toneMapping===vn&&S.length===0)return!1;if(m=M,M!==null){let T=M.width,C=M.height;(o.width!==T||o.height!==C)&&this.setSize(T,C)}return b===!1&&v.setRenderTarget(o),y=v.toneMapping,v.toneMapping=vn,!0},this.hasRenderPass=function(){return b},this.end=function(v,M){v.toneMapping=y,x=!0;let T=o,C=a;for(let p=0;p<S.length;p++){let _=S[p];_.enabled!==!1&&(_.render(v,C,T,M),_.needsSwap!==!1&&(T=C,C=C===a?l:a))}if(d!==v.outputColorSpace||g!==v.toneMapping){d=v.outputColorSpace,g=v.toneMapping,f.defines={},ie.getTransfer(d)===pe&&(f.defines.SRGB_TRANSFER="");let p=vy[g];p&&(f.defines[p]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(m),v.render(u,h),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var gd=new Be,oh=new Gi(1,1),yd=new Lr,xd=new Gs,_d=new Hr,$f=[],Jf=[],Qf=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function fr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=$f[i];if(s===void 0&&(s=new Float32Array(i),$f[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ve(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function He(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ml(r,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function by(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Sy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2fv(this.addr,t),He(e,t)}}function wy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;r.uniform3fv(this.addr,t),He(e,t)}}function Ty(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4fv(this.addr,t),He(e,t)}}function Ey(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;ed.set(n),r.uniformMatrix2fv(this.addr,!1,ed),He(e,n)}}function Ay(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;td.set(n),r.uniformMatrix3fv(this.addr,!1,td),He(e,n)}}function Ry(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,n))return;Qf.set(n),r.uniformMatrix4fv(this.addr,!1,Qf),He(e,n)}}function Cy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Py(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2iv(this.addr,t),He(e,t)}}function Iy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3iv(this.addr,t),He(e,t)}}function Ly(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4iv(this.addr,t),He(e,t)}}function Ny(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Dy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;r.uniform2uiv(this.addr,t),He(e,t)}}function Uy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;r.uniform3uiv(this.addr,t),He(e,t)}}function Fy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;r.uniform4uiv(this.addr,t),He(e,t)}}function Oy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(oh.compareFunction=e.isReversedDepthBuffer()?cl:ll,s=oh):s=gd,e.setTexture2D(t||s,i)}function By(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||xd,i)}function ky(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_d,i)}function zy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yd,i)}function Vy(r){switch(r){case 5126:return by;case 35664:return Sy;case 35665:return wy;case 35666:return Ty;case 35674:return Ey;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Ny;case 36294:return Dy;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return zy}}function Hy(r,t){r.uniform1fv(this.addr,t)}function Gy(r,t){let e=fr(t,this.size,2);r.uniform2fv(this.addr,e)}function Wy(r,t){let e=fr(t,this.size,3);r.uniform3fv(this.addr,e)}function Xy(r,t){let e=fr(t,this.size,4);r.uniform4fv(this.addr,e)}function qy(r,t){let e=fr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Yy(r,t){let e=fr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ky(r,t){let e=fr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function jy(r,t){r.uniform1iv(this.addr,t)}function Zy(r,t){r.uniform2iv(this.addr,t)}function $y(r,t){r.uniform3iv(this.addr,t)}function Jy(r,t){r.uniform4iv(this.addr,t)}function Qy(r,t){r.uniform1uiv(this.addr,t)}function tx(r,t){r.uniform2uiv(this.addr,t)}function ex(r,t){r.uniform3uiv(this.addr,t)}function nx(r,t){r.uniform4uiv(this.addr,t)}function ix(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=oh:o=gd;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function sx(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||xd,s[o])}function rx(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||_d,s[o])}function ox(r,t,e){let n=this.cache,i=t.length,s=ml(e,i);Ve(n,s)||(r.uniform1iv(this.addr,s),He(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||yd,s[o])}function ax(r){switch(r){case 5126:return Hy;case 35664:return Gy;case 35665:return Wy;case 35666:return Xy;case 35674:return qy;case 35675:return Yy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Zy;case 35668:case 35672:return $y;case 35669:case 35673:return Jy;case 5125:return Qy;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vy(e.type)}},lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ax(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function nd(r,t){r.seq.push(t),r.map[t.id]=t}function lx(r,t,e){let n=r.name,i=n.length;for(sh.lastIndex=0;;){let s=sh.exec(n),o=sh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){nd(e,c===void 0?new ah(a,r,t):new lh(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new ch(a),nd(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lx(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function id(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var cx=37297,hx=0;function ux(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sd=new Qt;function fx(r){ie._getMatrix(sd,ie.workingColorSpace,r);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(r)){case Pr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function rd(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+ux(r.getShaderSource(t),a)}else return s}function dx(r,t){let e=fx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var px={[Lc]:"Linear",[Nc]:"Reinhard",[Dc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function mx(r,t){let e=px[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new Z;function gx(){ie.getLuminanceCoefficients(ul);let r=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function xx(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _x(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ho(r){return r!==""}function od(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ad(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(r){return r.replace(vx,bx)}var Mx=new Map;function bx(r,t){let e=te[t];if(e===void 0){let n=Mx.get(t);if(n!==void 0)e=te[n],Wt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return hh(e)}var Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(r){return r.replace(Sx,wx)}function wx(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function cd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Tx={[Jr]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function Ex(r){return Tx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ax={[qi]:"ENVMAP_TYPE_CUBE",[ds]:"ENVMAP_TYPE_CUBE",[to]:"ENVMAP_TYPE_CUBE_UV"};function Rx(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":Ax[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var Cx={[ds]:"ENVMAP_MODE_REFRACTION"};function Px(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Cx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function Lx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ix[r.combine]||"ENVMAP_BLENDING_NONE"}function Nx(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dx(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ex(e),c=Rx(e),f=Px(e),u=Lx(e),h=Nx(e),d=yx(e),g=xx(s),x=i.createProgram(),y,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ho).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(y=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?te.tonemapping_pars_fragment:"",e.toneMapping!==vn?mx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,dx("linearToOutputTexel",e.outputColorSpace),gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=hh(o),o=od(o,e),o=ad(o,e),a=hh(a),a=od(a,e),a=ad(a,e),o=ld(o),a=ld(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=S+y+o,v=S+m+a,M=id(i,i.VERTEX_SHADER,b),T=id(i,i.FRAGMENT_SHADER,v);i.attachShader(x,M),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(E){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",I=i.getShaderInfoLog(M)||"",P=i.getShaderInfoLog(T)||"",D=R.trim(),k=I.trim(),O=P.trim(),Y=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,T);else{let G=rd(i,M,"vertex"),H=rd(i,T,"fragment");Zt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+G+`
`+H)}else D!==""?Wt("WebGLProgram: Program Info Log:",D):(k===""||O==="")&&(F=!1);F&&(E.diagnostics={runnable:Y,programLog:D,vertexShader:{log:k,prefix:y},fragmentShader:{log:O,prefix:m}})}i.deleteShader(M),i.deleteShader(T),p=new hr(i,x),_=_x(i,x)}let p;this.getUniforms=function(){return p===void 0&&C(this),p};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(x,cx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var Ux=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function Fx(r){return r===Ki||r===ro||r===oo}function Ox(r,t,e,n,i,s){let o=new Nr,a=new uh,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,_,A,E,R,I){let P=E.fog,D=R.geometry,k=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,O=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Y=t.get(p.envMap||k,O),F=Y&&Y.mapping===to?Y.image.height:null,G=d[p.type];p.precision!==null&&(h=n.getMaxPrecision(p.precision),h!==p.precision&&Wt("WebGLProgram.getParameters:",p.precision,"not supported, using",h,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,st=H!==void 0?H.length:0,ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let vt,wt,At,Q;if(G){let be=ii[G];vt=be.vertexShader,wt=be.fragmentShader}else{vt=p.vertexShader,wt=p.fragmentShader;let be=a.getVertexShaderStage(p),fe=a.getFragmentShaderStage(p);a.update(p,be,fe),At=be.id,Q=fe.id}let rt=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),Ct=R.isInstancedMesh===!0,Rt=R.isBatchedMesh===!0,et=!!p.map,ot=!!p.matcap,ut=!!Y,V=!!p.aoMap,z=!!p.lightMap,U=!!p.bumpMap&&p.wireframe===!1,q=!!p.normalMap,it=!!p.displacementMap,X=!!p.emissiveMap,ht=!!p.metalnessMap,j=!!p.roughnessMap,B=p.anisotropy>0,dt=p.clearcoat>0,gt=p.dispersion>0,L=p.retroreflectivity>0,w=p.iridescence>0,K=p.sheen>0,nt=p.transmission>0,W=B&&!!p.anisotropyMap,pt=dt&&!!p.clearcoatMap,yt=dt&&!!p.clearcoatNormalMap,tt=dt&&!!p.clearcoatRoughnessMap,ft=w&&!!p.iridescenceMap,_t=w&&!!p.iridescenceThicknessMap,Mt=K&&!!p.sheenColorMap,St=K&&!!p.sheenRoughnessMap,Tt=!!p.specularMap,Lt=!!p.specularColorMap,Ut=!!p.specularIntensityMap,Kt=nt&&!!p.transmissionMap,$=nt&&!!p.thicknessMap,Pt=!!p.gradientMap,xt=!!p.alphaMap,It=p.alphaTest>0,Ft=!!p.alphaHash,Et=!!p.extensions,qt=vn;p.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(qt=r.toneMapping);let Ht={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:vt,fragmentShader:wt,defines:p.defines,customVertexShaderID:At,customFragmentShaderID:Q,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:h,batching:Rt,batchingColor:Rt&&R._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&R.instanceColor!==null,instancingMorph:Ct&&R.morphTexture!==null,outputColorSpace:rt===null?r.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:et,matcap:ot,envMap:ut,envMapMode:ut&&Y.mapping,envMapCubeUVHeight:F,aoMap:V,lightMap:z,bumpMap:U,normalMap:q,displacementMap:it,emissiveMap:X,normalMapObjectSpace:q&&p.normalMapType===If,normalMapTangentSpace:q&&p.normalMapType===al,packedNormalMap:q&&p.normalMapType===al&&Fx(p.normalMap.format),metalnessMap:ht,roughnessMap:j,anisotropy:B,anisotropyMap:W,clearcoat:dt,clearcoatMap:pt,clearcoatNormalMap:yt,clearcoatRoughnessMap:tt,dispersion:gt,retroreflection:L,iridescence:w,iridescenceMap:ft,iridescenceThicknessMap:_t,sheen:K,sheenColorMap:Mt,sheenRoughnessMap:St,specularMap:Tt,specularColorMap:Lt,specularIntensityMap:Ut,transmission:nt,transmissionMap:Kt,thicknessMap:$,gradientMap:Pt,opaque:p.transparent===!1&&p.blending===tr&&p.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:Ft,combine:p.combine,mapUv:et&&g(p.map.channel),aoMapUv:V&&g(p.aoMap.channel),lightMapUv:z&&g(p.lightMap.channel),bumpMapUv:U&&g(p.bumpMap.channel),normalMapUv:q&&g(p.normalMap.channel),displacementMapUv:it&&g(p.displacementMap.channel),emissiveMapUv:X&&g(p.emissiveMap.channel),metalnessMapUv:ht&&g(p.metalnessMap.channel),roughnessMapUv:j&&g(p.roughnessMap.channel),anisotropyMapUv:W&&g(p.anisotropyMap.channel),clearcoatMapUv:pt&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:yt&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(p.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:St&&g(p.sheenRoughnessMap.channel),specularMapUv:Tt&&g(p.specularMap.channel),specularColorMapUv:Lt&&g(p.specularColorMap.channel),specularIntensityMapUv:Ut&&g(p.specularIntensityMap.channel),transmissionMapUv:Kt&&g(p.transmissionMap.channel),thicknessMapUv:$&&g(p.thicknessMap.channel),alphaMapUv:xt&&g(p.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(q||B),vertexNormals:!!D.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(et||xt),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||D.attributes.normal===void 0&&q===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ct,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:qt,decodeVideoTexture:et&&p.map.isVideoTexture===!0&&ie.getTransfer(p.map.colorSpace)===pe,decodeVideoTextureEmissive:X&&p.emissiveMap.isVideoTexture===!0&&ie.getTransfer(p.emissiveMap.colorSpace)===pe,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===cn,flipSided:p.side===ln,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Et&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&p.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function y(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)_.push(A),_.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(m(_,p),S(_,p),_.push(r.outputColorSpace)),_.push(p.customProgramCacheKey),_.join()}function m(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapCubeUVHeight),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.morphAttributeCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbes),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function S(p,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function b(p){let _=d[p.type],A;if(_){let E=ii[_];A=Wf.clone(E.uniforms)}else A=p.uniforms;return A}function v(p,_){let A=f.get(_);return A!==void 0?++A.usedTimes:(A=new Dx(r,_,p,i),c.push(A),f.set(_,A)),A}function M(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function T(p){a.remove(p)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:b,acquireProgram:v,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:C}}function Bx(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function kx(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function hd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ud(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,x,y,m){let S=r[t];return S===void 0?(S={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:y,group:m},r[t]=S):(S.id=h.id,S.object=h,S.geometry=d,S.material=g,S.materialVariant=o(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=y,S.group=m),t++,S}function l(h,d,g,x,y,m,S){S.reversedDepth===!0&&(y=-y);let b=a(h,d,g,x,y,m);g.transmission>0?n.push(b):g.transparent===!0?i.push(b):e.push(b)}function c(h,d,g,x,y,m){let S=a(h,d,g,x,y,m);g.transmission>0?n.unshift(S):g.transparent===!0?i.unshift(S):e.unshift(S)}function f(h,d){e.length>1&&e.sort(h||kx),n.length>1&&n.sort(d||hd),i.length>1&&i.sort(d||hd)}function u(){for(let h=t,d=r.length;h<d;h++){let g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:f}}function zx(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new ud,r.set(n,[o])):i>=s.length?(o=new ud,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Vx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Xt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return r[t.id]=e,e}}}function Hx(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Gx=0;function Wx(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Xx(r){let t=new Vx,e=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let i=new Z,s=new Yt,o=new Yt;function a(c){let f=0,u=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,g=0,x=0,y=0,m=0,S=0,b=0,v=0,M=0,T=0,C=0,p=0,_=0,A=0;c.sort(Wx);for(let R=0,I=c.length;R<I;R++){let P=c[R],D=P.color,k=P.intensity,O=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ki?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=D.r*k,u+=D.g*k,h+=D.b*k;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],k);A++}else if(P.isSunLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=Y;let st=G.getViewportCount();for(let ct=0;ct<st;ct++)n.sunShadowMatrix[x+ct]=G.getMatrix(ct),n.sunShadowCascade[x+ct]=G._cascadeData[ct];x+=st,g++}n.sun[d]=F,d++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[y]=H,n.directionalShadowMap[y]=Y,n.directionalShadowMatrix[y]=P.shadow.matrix,M++}n.directional[y]=F,y++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(D).multiplyScalar(k),F.distance=O,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[S]=F;let G=P.shadow;if(P.map&&(n.spotLightMap[p]=P.map,p++,G.updateMatrices(P),P.castShadow&&_++),n.spotLightMatrix[S]=G.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[S]=H,n.spotShadowMap[S]=Y,C++}S++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(D).multiplyScalar(k),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=F,b++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=F,m++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(k),F.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[v]=F,v++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let E=n.hash;(E.sunLength!==d||E.directionalLength!==y||E.pointLength!==m||E.spotLength!==S||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==g||E.numDirectionalShadows!==M||E.numPointShadows!==T||E.numSpotShadows!==C||E.numSpotMaps!==p||E.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=y,n.spot.length=S,n.rectArea.length=b,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+p-_,n.spotLightMap.length=p,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,E.sunLength=d,E.directionalLength=y,E.pointLength=m,E.spotLength=S,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=g,E.numDirectionalShadows=M,E.numPointShadows=T,E.numSpotShadows=C,E.numSpotMaps=p,E.numLightProbes=A,n.version=Gx++)}function l(c,f){let u=0,h=0,d=0,g=0,x=0,y=0,m=f.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let v=c[S];if(v.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),h++}else if(v.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function fd(r){let t=new Xx(r),e=[],n=[],i=[];function s(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function l(h){i.push(h)}function c(){t.setup(e)}function f(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function qx(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new fd(r),t.set(i,[a])):s>=o.length?(a=new fd(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,jx=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Zx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],dd=new Yt,co=new Z,rh=new Z;function $x(r,t,e){let n=new Ks,i=new Jt,s=new Jt,o=new le,a=new fa,l=new da,c={},f=e.maxTextureSize,u={[ti]:ln,[ln]:ti,[cn]:cn},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Yx,fragmentShader:Kx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(g,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let m=this.type;this.render=function(T,C,p){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===af&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let _=r.getRenderTarget(),A=r.getActiveCubeFace(),E=r.getActiveMipmapLevel(),R=r.state;R.setBlending(ei),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=m!==this.type;I&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=T.length;P<D;P++){let k=T[P],O=k.shadow;if(O===void 0){Wt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Y=O.getFrameExtents();i.multiply(Y),s.copy(O.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/Y.x),i.x=s.x*Y.x,O.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/Y.y),i.y=s.y*Y.y,O.mapSize.y=s.y));let F=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=F,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xi){if(k.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new $e(i.x,i.y,{format:Ki,type:ke,minFilter:ae,magFilter:ae,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Gi(i.x,i.y,qe),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=jn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le}else k.isPointLight?(O.map=new fl(i.x),O.map.depthTexture=new ha(i.x,Vn)):(O.map=new $e(i.x,i.y),O.map.depthTexture=new Gi(i.x,i.y,Vn)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=jn,this.type===Jr?(O.map.depthTexture.compareFunction=F?cl:ll,O.map.depthTexture.minFilter=ae,O.map.depthTexture.magFilter=ae):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Le,O.map.depthTexture.magFilter=Le);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let G=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,p);for(let H=0;H<G;H++){let st=O.getCamera(H);if(k.isPointLight){let ct=O.camera,vt=O.matrix,wt=k.distance||ct.far;wt!==ct.far&&(ct.far=wt,ct.updateProjectionMatrix()),co.setFromMatrixPosition(k.matrixWorld),ct.position.copy(co),rh.copy(ct.position),rh.add(jx[H]),ct.up.copy(Zx[H]),ct.lookAt(rh),ct.updateMatrixWorld(),vt.makeTranslation(-co.x,-co.y,-co.z),dd.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),O._frustum.setFromProjectionMatrix(dd,ct.coordinateSystem,ct.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,H),r.clear();else{H===0&&(r.setRenderTarget(O.map),r.clear());let ct=O.getViewport(H);o.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),R.viewport(o)}n=O.getFrustum(H),v(C,p,st,k,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&S(O,p),O.needsUpdate=!1}m=this.type,y.needsUpdate=!1,r.setRenderTarget(_,A,E)};function S(T,C){let p=t.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new $e(i.x,i.y,{format:Ki,type:ke}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,p,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,p,d,x,null)}function b(T,C,p,_){let A=null,E=p.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)A=E;else if(A=p.isPointLight===!0?l:a,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let R=A.uuid,I=C.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let D=P[I];D===void 0&&(D=A.clone(),P[I]=D,C.addEventListener("dispose",M)),A=D}if(A.visible=C.visible,A.wireframe=C.wireframe,_===Xi?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,p.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let R=r.properties.get(A);R.light=p}return A}function v(T,C,p,_,A){if(T.visible===!1)return;if(T.layers.test(C.layers)&&T.layers.test(p.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Xi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,T.matrixWorld);let I=t.update(T),P=T.material;if(Array.isArray(P)){let D=I.groups;for(let k=0,O=D.length;k<O;k++){let Y=D[k],F=P[Y.materialIndex];if(F&&F.visible){let G=b(T,F,_,A);T.onBeforeShadow(r,T,C,p,I,G,Y),r.renderBufferDirect(p,null,I,G,T,Y),T.onAfterShadow(r,T,C,p,I,G,Y)}}}else if(P.visible){let D=b(T,P,_,A);T.onBeforeShadow(r,T,C,p,I,D,null),r.renderBufferDirect(p,null,I,D,T,null),T.onAfterShadow(r,T,C,p,I,D,null)}}let R=T.children;for(let I=0,P=R.length;I<P;I++)v(R[I],C,p,_,A)}function M(T){T.target.removeEventListener("dispose",M);for(let p in c){let _=c[p],A=T.target.uuid;A in _&&(_[A].dispose(),delete _[A])}}}function Jx(r,t){function e(){let $=!1,Pt=new le,xt=null,It=new le(0,0,0,0);return{setMask:function(Ft){xt!==Ft&&!$&&(r.colorMask(Ft,Ft,Ft,Ft),xt=Ft)},setLocked:function(Ft){$=Ft},setClear:function(Ft,Et,qt,Ht,be){be===!0&&(Ft*=Ht,Et*=Ht,qt*=Ht),Pt.set(Ft,Et,qt,Ht),It.equals(Pt)===!1&&(r.clearColor(Ft,Et,qt,Ht),It.copy(Pt))},reset:function(){$=!1,xt=null,It.set(-1,0,0,0)}}}function n(){let $=!1,Pt=!1,xt=null,It=null,Ft=null;return{setReversed:function(Et){if(Pt!==Et){let qt=t.get("EXT_clip_control");Et?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),Pt=Et;let Ht=Ft;Ft=null,this.setClear(Ht)}},getReversed:function(){return Pt},setTest:function(Et){Et?rt(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(Et){xt!==Et&&!$&&(r.depthMask(Et),xt=Et)},setFunc:function(Et){if(Pt&&(Et=Hf[Et]),It!==Et){switch(Et){case Qo:r.depthFunc(r.NEVER);break;case ta:r.depthFunc(r.ALWAYS);break;case ea:r.depthFunc(r.LESS);break;case Bs:r.depthFunc(r.LEQUAL);break;case na:r.depthFunc(r.EQUAL);break;case ia:r.depthFunc(r.GEQUAL);break;case sa:r.depthFunc(r.GREATER);break;case ra:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}It=Et}},setLocked:function(Et){$=Et},setClear:function(Et){Ft!==Et&&(Ft=Et,Pt&&(Et=1-Et),r.clearDepth(Et))},reset:function(){$=!1,xt=null,It=null,Ft=null,Pt=!1}}}function i(){let $=!1,Pt=null,xt=null,It=null,Ft=null,Et=null,qt=null,Ht=null,be=null;return{setTest:function(fe){$||(fe?rt(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(fe){Pt!==fe&&!$&&(r.stencilMask(fe),Pt=fe)},setFunc:function(fe,In,Xn){(xt!==fe||It!==In||Ft!==Xn)&&(r.stencilFunc(fe,In,Xn),xt=fe,It=In,Ft=Xn)},setOp:function(fe,In,Xn){(Et!==fe||qt!==In||Ht!==Xn)&&(r.stencilOp(fe,In,Xn),Et=fe,qt=In,Ht=Xn)},setLocked:function(fe){$=fe},setClear:function(fe){be!==fe&&(r.clearStencil(fe),be=fe)},reset:function(){$=!1,Pt=null,xt=null,It=null,Ft=null,Et=null,qt=null,Ht=null,be=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,f={},u={},h={},d=new WeakMap,g=[],x=null,y=!1,m=null,S=null,b=null,v=null,M=null,T=null,C=null,p=new Xt(0,0,0),_=0,A=!1,E=null,R=null,I=null,P=null,D=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=Y>=1):F.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=Y>=2);let G=null,H={},st=r.getParameter(r.SCISSOR_BOX),ct=r.getParameter(r.VIEWPORT),vt=new le().fromArray(st),wt=new le().fromArray(ct);function At($,Pt,xt,It){let Ft=new Uint8Array(4),Et=r.createTexture();r.bindTexture($,Et),r.texParameteri($,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri($,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<xt;qt++)$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?r.texImage3D(Pt,0,r.RGBA,1,1,It,0,r.RGBA,r.UNSIGNED_BYTE,Ft):r.texImage2D(Pt+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Ft);return Et}let Q={};Q[r.TEXTURE_2D]=At(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=At(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=At(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=At(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(r.DEPTH_TEST),o.setFunc(Bs),U(!1),q(Ec),rt(r.CULL_FACE),V(ei);function rt($){f[$]!==!0&&(r.enable($),f[$]=!0)}function bt($){f[$]!==!1&&(r.disable($),f[$]=!1)}function Ct($,Pt){return h[$]!==Pt?(r.bindFramebuffer($,Pt),h[$]=Pt,$===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Pt),$===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Pt),!0):!1}function Rt($,Pt){let xt=g,It=!1;if($){xt=d.get(Pt),xt===void 0&&(xt=[],d.set(Pt,xt));let Ft=$.textures;if(xt.length!==Ft.length||xt[0]!==r.COLOR_ATTACHMENT0){for(let Et=0,qt=Ft.length;Et<qt;Et++)xt[Et]=r.COLOR_ATTACHMENT0+Et;xt.length=Ft.length,It=!0}}else xt[0]!==r.BACK&&(xt[0]=r.BACK,It=!0);It&&r.drawBuffers(xt)}function et($){return x!==$?(r.useProgram($),x=$,!0):!1}let ot={[fs]:r.FUNC_ADD,[cf]:r.FUNC_SUBTRACT,[hf]:r.FUNC_REVERSE_SUBTRACT};ot[uf]=r.MIN,ot[ff]=r.MAX;let ut={[df]:r.ZERO,[pf]:r.ONE,[mf]:r.SRC_COLOR,[Cc]:r.SRC_ALPHA,[Mf]:r.SRC_ALPHA_SATURATE,[_f]:r.DST_COLOR,[yf]:r.DST_ALPHA,[gf]:r.ONE_MINUS_SRC_COLOR,[Pc]:r.ONE_MINUS_SRC_ALPHA,[vf]:r.ONE_MINUS_DST_COLOR,[xf]:r.ONE_MINUS_DST_ALPHA,[bf]:r.CONSTANT_COLOR,[Sf]:r.ONE_MINUS_CONSTANT_COLOR,[wf]:r.CONSTANT_ALPHA,[Tf]:r.ONE_MINUS_CONSTANT_ALPHA};function V($,Pt,xt,It,Ft,Et,qt,Ht,be,fe){if($===ei){y===!0&&(bt(r.BLEND),y=!1);return}if(y===!1&&(rt(r.BLEND),y=!0),$!==lf){if($!==m||fe!==A){if((S!==fs||M!==fs)&&(r.blendEquation(r.FUNC_ADD),S=fs,M=fs),fe)switch($){case tr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qr:r.blendFunc(r.ONE,r.ONE);break;case Ac:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Zt("WebGLState: Invalid blending: ",$);break}else switch($){case tr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ac:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",$);break}b=null,v=null,T=null,C=null,p.set(0,0,0),_=0,m=$,A=fe}return}Ft=Ft||Pt,Et=Et||xt,qt=qt||It,(Pt!==S||Ft!==M)&&(r.blendEquationSeparate(ot[Pt],ot[Ft]),S=Pt,M=Ft),(xt!==b||It!==v||Et!==T||qt!==C)&&(r.blendFuncSeparate(ut[xt],ut[It],ut[Et],ut[qt]),b=xt,v=It,T=Et,C=qt),(Ht.equals(p)===!1||be!==_)&&(r.blendColor(Ht.r,Ht.g,Ht.b,be),p.copy(Ht),_=be),m=$,A=!1}function z($,Pt){$.side===cn?bt(r.CULL_FACE):rt(r.CULL_FACE);let xt=$.side===ln;Pt&&(xt=!xt),U(xt),$.blending===tr&&$.transparent===!1?V(ei):V($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let It=$.stencilWrite;a.setTest(It),It&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),X($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?rt(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function U($){E!==$&&($?r.frontFace(r.CW):r.frontFace(r.CCW),E=$)}function q($){$!==rf?(rt(r.CULL_FACE),$!==R&&($===Ec?r.cullFace(r.BACK):$===of?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),R=$}function it($){$!==I&&(O&&r.lineWidth($),I=$)}function X($,Pt,xt){$?(rt(r.POLYGON_OFFSET_FILL),(P!==Pt||D!==xt)&&(P=Pt,D=xt,o.getReversed()&&(Pt=-Pt),r.polygonOffset(Pt,xt))):bt(r.POLYGON_OFFSET_FILL)}function ht($){$?rt(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function j($){$===void 0&&($=r.TEXTURE0+k-1),G!==$&&(r.activeTexture($),G=$)}function B($,Pt,xt){xt===void 0&&(G===null?xt=r.TEXTURE0+k-1:xt=G);let It=H[xt];It===void 0&&(It={type:void 0,texture:void 0},H[xt]=It),(It.type!==$||It.texture!==Pt)&&(G!==xt&&(r.activeTexture(xt),G=xt),r.bindTexture($,Pt||Q[$]),It.type=$,It.texture=Pt)}function dt(){let $=H[G];$!==void 0&&$.type!==void 0&&(r.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function gt(){try{r.compressedTexImage2D(...arguments)}catch($){Zt("WebGLState:",$)}}function L(){try{r.compressedTexImage3D(...arguments)}catch($){Zt("WebGLState:",$)}}function w(){try{r.texSubImage2D(...arguments)}catch($){Zt("WebGLState:",$)}}function K(){try{r.texSubImage3D(...arguments)}catch($){Zt("WebGLState:",$)}}function nt(){try{r.compressedTexSubImage2D(...arguments)}catch($){Zt("WebGLState:",$)}}function W(){try{r.compressedTexSubImage3D(...arguments)}catch($){Zt("WebGLState:",$)}}function pt(){try{r.texStorage2D(...arguments)}catch($){Zt("WebGLState:",$)}}function yt(){try{r.texStorage3D(...arguments)}catch($){Zt("WebGLState:",$)}}function tt(){try{r.texImage2D(...arguments)}catch($){Zt("WebGLState:",$)}}function ft(){try{r.texImage3D(...arguments)}catch($){Zt("WebGLState:",$)}}function _t($){return u[$]!==void 0?u[$]:r.getParameter($)}function Mt($,Pt){u[$]!==Pt&&(r.pixelStorei($,Pt),u[$]=Pt)}function St($){vt.equals($)===!1&&(r.scissor($.x,$.y,$.z,$.w),vt.copy($))}function Tt($){wt.equals($)===!1&&(r.viewport($.x,$.y,$.z,$.w),wt.copy($))}function Lt($,Pt){let xt=c.get(Pt);xt===void 0&&(xt=new WeakMap,c.set(Pt,xt));let It=xt.get($);It===void 0&&(It=r.getUniformBlockIndex(Pt,$.name),xt.set($,It))}function Ut($,Pt){let It=c.get(Pt).get($);l.get(Pt)!==It&&(r.uniformBlockBinding(Pt,It,$.__bindingPointIndex),l.set(Pt,It))}function Kt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),f={},u={},G=null,H={},h={},d=new WeakMap,g=[],x=null,y=!1,m=null,S=null,b=null,v=null,M=null,T=null,C=null,p=new Xt(0,0,0),_=0,A=!1,E=null,R=null,I=null,P=null,D=null,vt.set(0,0,r.canvas.width,r.canvas.height),wt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:Ct,drawBuffers:Rt,useProgram:et,setBlending:V,setMaterial:z,setFlipSided:U,setCullFace:q,setLineWidth:it,setPolygonOffset:X,setScissorTest:ht,activeTexture:j,bindTexture:B,unbindTexture:dt,compressedTexImage2D:gt,compressedTexImage3D:L,texImage2D:tt,texImage3D:ft,pixelStorei:Mt,getParameter:_t,updateUBOMapping:Lt,uniformBlockBinding:Ut,texStorage2D:pt,texStorage3D:yt,texSubImage2D:w,texSubImage3D:K,compressedTexSubImage2D:nt,compressedTexSubImage3D:W,scissor:St,viewport:Tt,reset:Kt}}function Qx(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,u=new Set,h,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,w){return g?new OffscreenCanvas(L,w):zs("canvas")}function y(L,w,K){let nt=1,W=gt(L);if((W.width>K||W.height>K)&&(nt=K/Math.max(W.width,W.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let pt=Math.floor(nt*W.width),yt=Math.floor(nt*W.height);h===void 0&&(h=x(pt,yt));let tt=w?x(pt,yt):h;return tt.width=pt,tt.height=yt,tt.getContext("2d").drawImage(L,0,0,pt,yt),Wt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+pt+"x"+yt+")."),tt}else return"data"in L&&Wt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),L;return L}function m(L){return L.generateMipmaps}function S(L){r.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(L,w,K,nt,W,pt=!1){if(L!==null){if(r[L]!==void 0)return r[L];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;nt&&(yt=t.get("EXT_texture_norm16"),yt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===r.RED&&(K===r.FLOAT&&(tt=r.R32F),K===r.HALF_FLOAT&&(tt=r.R16F),K===r.UNSIGNED_BYTE&&(tt=r.R8),K===r.UNSIGNED_SHORT&&yt&&(tt=yt.R16_EXT),K===r.SHORT&&yt&&(tt=yt.R16_SNORM_EXT)),w===r.RED_INTEGER&&(K===r.UNSIGNED_BYTE&&(tt=r.R8UI),K===r.UNSIGNED_SHORT&&(tt=r.R16UI),K===r.UNSIGNED_INT&&(tt=r.R32UI),K===r.BYTE&&(tt=r.R8I),K===r.SHORT&&(tt=r.R16I),K===r.INT&&(tt=r.R32I)),w===r.RG&&(K===r.FLOAT&&(tt=r.RG32F),K===r.HALF_FLOAT&&(tt=r.RG16F),K===r.UNSIGNED_BYTE&&(tt=r.RG8),K===r.UNSIGNED_SHORT&&yt&&(tt=yt.RG16_EXT),K===r.SHORT&&yt&&(tt=yt.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(K===r.UNSIGNED_BYTE&&(tt=r.RG8UI),K===r.UNSIGNED_SHORT&&(tt=r.RG16UI),K===r.UNSIGNED_INT&&(tt=r.RG32UI),K===r.BYTE&&(tt=r.RG8I),K===r.SHORT&&(tt=r.RG16I),K===r.INT&&(tt=r.RG32I)),w===r.RGB_INTEGER&&(K===r.UNSIGNED_BYTE&&(tt=r.RGB8UI),K===r.UNSIGNED_SHORT&&(tt=r.RGB16UI),K===r.UNSIGNED_INT&&(tt=r.RGB32UI),K===r.BYTE&&(tt=r.RGB8I),K===r.SHORT&&(tt=r.RGB16I),K===r.INT&&(tt=r.RGB32I)),w===r.RGBA_INTEGER&&(K===r.UNSIGNED_BYTE&&(tt=r.RGBA8UI),K===r.UNSIGNED_SHORT&&(tt=r.RGBA16UI),K===r.UNSIGNED_INT&&(tt=r.RGBA32UI),K===r.BYTE&&(tt=r.RGBA8I),K===r.SHORT&&(tt=r.RGBA16I),K===r.INT&&(tt=r.RGBA32I)),w===r.RGB&&(K===r.UNSIGNED_SHORT&&yt&&(tt=yt.RGB16_EXT),K===r.SHORT&&yt&&(tt=yt.RGB16_SNORM_EXT),K===r.UNSIGNED_INT_5_9_9_9_REV&&(tt=r.RGB9_E5),K===r.UNSIGNED_INT_10F_11F_11F_REV&&(tt=r.R11F_G11F_B10F)),w===r.RGBA){let ft=pt?Pr:ie.getTransfer(W);K===r.FLOAT&&(tt=r.RGBA32F),K===r.HALF_FLOAT&&(tt=r.RGBA16F),K===r.UNSIGNED_BYTE&&(tt=ft===pe?r.SRGB8_ALPHA8:r.RGBA8),K===r.UNSIGNED_SHORT&&yt&&(tt=yt.RGBA16_EXT),K===r.SHORT&&yt&&(tt=yt.RGBA16_SNORM_EXT),K===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),K===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function M(L,w){let K;return L?w===null||w===Vn||w===sr?K=r.DEPTH24_STENCIL8:w===qe?K=r.DEPTH32F_STENCIL8:w===ir&&(K=r.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Vn||w===sr?K=r.DEPTH_COMPONENT24:w===qe?K=r.DEPTH_COMPONENT32F:w===ir&&(K=r.DEPTH_COMPONENT16),K}function T(L,w){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Le&&L.minFilter!==ae?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function C(L){let w=L.target;w.removeEventListener("dispose",C),_(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function p(L){let w=L.target;w.removeEventListener("dispose",p),E(w)}function _(L){let w=n.get(L);if(w.__webglInit===void 0)return;let K=L.source,nt=d.get(K);if(nt){let W=nt[w.__cacheKey];W.usedTimes--,W.usedTimes===0&&A(L),Object.keys(nt).length===0&&d.delete(K)}n.remove(L)}function A(L){let w=n.get(L);r.deleteTexture(w.__webglTexture);let K=L.source,nt=d.get(K);delete nt[w.__cacheKey],o.memory.textures--}function E(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let W=0;W<w.__webglFramebuffer[nt].length;W++)r.deleteFramebuffer(w.__webglFramebuffer[nt][W]);else r.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)r.deleteFramebuffer(w.__webglFramebuffer[nt]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let K=L.textures;for(let nt=0,W=K.length;nt<W;nt++){let pt=n.get(K[nt]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(K[nt])}n.remove(L)}let R=0;function I(){R=0}function P(){return R}function D(L){R=L}function k(){let L=R;return L>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function O(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Y(L,w){let K=n.get(L);if(L.isVideoTexture&&B(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let nt=L.image;if(nt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(K,L,w);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,K.__webglTexture,r.TEXTURE0+w)}function F(L,w){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){bt(K,L,w);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,K.__webglTexture,r.TEXTURE0+w)}function G(L,w){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){bt(K,L,w);return}e.bindTexture(r.TEXTURE_3D,K.__webglTexture,r.TEXTURE0+w)}function H(L,w){let K=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&K.__version!==L.version){Ct(K,L,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+w)}let st={[Tn]:r.REPEAT,[Oe]:r.CLAMP_TO_EDGE,[Hi]:r.MIRRORED_REPEAT},ct={[Le]:r.NEAREST,[wa]:r.NEAREST_MIPMAP_NEAREST,[ps]:r.NEAREST_MIPMAP_LINEAR,[ae]:r.LINEAR,[nr]:r.LINEAR_MIPMAP_NEAREST,[dn]:r.LINEAR_MIPMAP_LINEAR},vt={[Nf]:r.NEVER,[Bf]:r.ALWAYS,[Df]:r.LESS,[ll]:r.LEQUAL,[Uf]:r.EQUAL,[cl]:r.GEQUAL,[Ff]:r.GREATER,[Of]:r.NOTEQUAL};function wt(L,w){if(w.type===qe&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ae||w.magFilter===nr||w.magFilter===ps||w.magFilter===dn||w.minFilter===ae||w.minFilter===nr||w.minFilter===ps||w.minFilter===dn)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,st[w.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,st[w.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,st[w.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ct[w.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ct[w.minFilter]),w.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,vt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Le||w.minFilter!==ps&&w.minFilter!==dn||w.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function At(L,w){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",C));let nt=w.source,W=d.get(nt);W===void 0&&(W={},d.set(nt,W));let pt=O(w);if(pt!==L.__cacheKey){W[pt]===void 0&&(W[pt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,K=!0),W[pt].usedTimes++;let yt=W[L.__cacheKey];yt!==void 0&&(W[L.__cacheKey].usedTimes--,yt.usedTimes===0&&A(w)),L.__cacheKey=pt,L.__webglTexture=W[pt].texture}return K}function Q(L,w,K){return Math.floor(Math.floor(L/K)/w)}function rt(L,w,K,nt){let pt=L.updateRanges;if(pt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,K,nt,w.data);else{pt.sort((Mt,St)=>Mt.start-St.start);let yt=0;for(let Mt=1;Mt<pt.length;Mt++){let St=pt[yt],Tt=pt[Mt],Lt=St.start+St.count,Ut=Q(Tt.start,w.width,4),Kt=Q(St.start,w.width,4);Tt.start<=Lt+1&&Ut===Kt&&Q(Tt.start+Tt.count-1,w.width,4)===Ut?St.count=Math.max(St.count,Tt.start+Tt.count-St.start):(++yt,pt[yt]=Tt)}pt.length=yt+1;let tt=e.getParameter(r.UNPACK_ROW_LENGTH),ft=e.getParameter(r.UNPACK_SKIP_PIXELS),_t=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Mt=0,St=pt.length;Mt<St;Mt++){let Tt=pt[Mt],Lt=Math.floor(Tt.start/4),Ut=Math.ceil(Tt.count/4),Kt=Lt%w.width,$=Math.floor(Lt/w.width),Pt=Ut,xt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(r.UNPACK_SKIP_ROWS,$),e.texSubImage2D(r.TEXTURE_2D,0,Kt,$,Pt,xt,K,nt,w.data)}L.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,tt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t)}}function bt(L,w,K){let nt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=r.TEXTURE_3D);let W=At(L,w),pt=w.source;e.bindTexture(nt,L.__webglTexture,r.TEXTURE0+K);let yt=n.get(pt);if(pt.version!==yt.__version||W===!0){if(e.activeTexture(r.TEXTURE0+K),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xt=ie.getPrimaries(ie.workingColorSpace),It=w.colorSpace===Ri?null:ie.getPrimaries(w.colorSpace),Ft=w.colorSpace===Ri||xt===It?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ft=y(w.image,!1,i.maxTextureSize);ft=dt(w,ft);let _t=s.convert(w.format,w.colorSpace),Mt=s.convert(w.type),St=v(w.internalFormat,_t,Mt,w.normalized,w.colorSpace,w.isVideoTexture);wt(nt,w);let Tt,Lt=w.mipmaps,Ut=w.isVideoTexture!==!0,Kt=yt.__version===void 0||W===!0,$=pt.dataReady,Pt=T(w,ft);if(w.isDepthTexture)St=M(w.format===Yi,w.type),Kt&&(Ut?e.texStorage2D(r.TEXTURE_2D,1,St,ft.width,ft.height):e.texImage2D(r.TEXTURE_2D,0,St,ft.width,ft.height,0,_t,Mt,null));else if(w.isDataTexture)if(Lt.length>0){Ut&&Kt&&e.texStorage2D(r.TEXTURE_2D,Pt,St,Lt[0].width,Lt[0].height);for(let xt=0,It=Lt.length;xt<It;xt++)Tt=Lt[xt],Ut?$&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,_t,Mt,Tt.data):e.texImage2D(r.TEXTURE_2D,xt,St,Tt.width,Tt.height,0,_t,Mt,Tt.data);w.generateMipmaps=!1}else Ut?(Kt&&e.texStorage2D(r.TEXTURE_2D,Pt,St,ft.width,ft.height),$&&rt(w,ft,_t,Mt)):e.texImage2D(r.TEXTURE_2D,0,St,ft.width,ft.height,0,_t,Mt,ft.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ut&&Kt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Pt,St,Lt[0].width,Lt[0].height,ft.depth);for(let xt=0,It=Lt.length;xt<It;xt++)if(Tt=Lt[xt],w.format!==ze)if(_t!==null)if(Ut){if($)if(w.layerUpdates.size>0){let Ft=Qc(Tt.width,Tt.height,w.format,w.type);for(let Et of w.layerUpdates){let qt=Tt.data.subarray(Et*Ft/Tt.data.BYTES_PER_ELEMENT,(Et+1)*Ft/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,Et,Tt.width,Tt.height,1,_t,qt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,ft.depth,_t,Tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xt,St,Tt.width,Tt.height,ft.depth,0,Tt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?$&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,Tt.width,Tt.height,ft.depth,_t,Mt,Tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,xt,St,Tt.width,Tt.height,ft.depth,0,_t,Mt,Tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ut&&Kt&&e.texStorage2D(r.TEXTURE_2D,Pt,St,Lt[0].width,Lt[0].height);for(let xt=0,It=Lt.length;xt<It;xt++)Tt=Lt[xt],w.format!==ze?_t!==null?Ut?$&&e.compressedTexSubImage2D(r.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,_t,Tt.data):e.compressedTexImage2D(r.TEXTURE_2D,xt,St,Tt.width,Tt.height,0,Tt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?$&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,Tt.width,Tt.height,_t,Mt,Tt.data):e.texImage2D(r.TEXTURE_2D,xt,St,Tt.width,Tt.height,0,_t,Mt,Tt.data)}else if(w.isDataArrayTexture)if(Ut){if(Kt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Pt,St,ft.width,ft.height,ft.depth),$)if(w.layerUpdates.size>0){let xt=Qc(ft.width,ft.height,w.format,w.type);for(let It of w.layerUpdates){let Ft=ft.data.subarray(It*xt/ft.data.BYTES_PER_ELEMENT,(It+1)*xt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,It,ft.width,ft.height,1,_t,Mt,Ft)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,_t,Mt,ft.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,ft.width,ft.height,ft.depth,0,_t,Mt,ft.data);else if(w.isData3DTexture)Ut?(Kt&&e.texStorage3D(r.TEXTURE_3D,Pt,St,ft.width,ft.height,ft.depth),$&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,_t,Mt,ft.data)):e.texImage3D(r.TEXTURE_3D,0,St,ft.width,ft.height,ft.depth,0,_t,Mt,ft.data);else if(w.isFramebufferTexture){if(Kt)if(Ut)e.texStorage2D(r.TEXTURE_2D,Pt,St,ft.width,ft.height);else{let xt=ft.width,It=ft.height;for(let Ft=0;Ft<Pt;Ft++)e.texImage2D(r.TEXTURE_2D,Ft,St,xt,It,0,_t,Mt,null),xt>>=1,It>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){let xt=r.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),ft.parentNode!==xt){xt.appendChild(ft),u.add(w),xt.onpaint=It=>{let Ft=It.changedElements;for(let Et of u)Ft.includes(Et.image)&&(Et.needsUpdate=!0)},xt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ft);else{let Ft=r.RGBA,Et=r.RGBA,qt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ft,Et,qt,ft)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Ut&&Kt){let xt=gt(Lt[0]);e.texStorage2D(r.TEXTURE_2D,Pt,St,xt.width,xt.height)}for(let xt=0,It=Lt.length;xt<It;xt++)Tt=Lt[xt],Ut?$&&e.texSubImage2D(r.TEXTURE_2D,xt,0,0,_t,Mt,Tt):e.texImage2D(r.TEXTURE_2D,xt,St,_t,Mt,Tt);w.generateMipmaps=!1}else if(Ut){if(Kt){let xt=gt(ft);e.texStorage2D(r.TEXTURE_2D,Pt,St,xt.width,xt.height)}$&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,_t,Mt,ft)}else e.texImage2D(r.TEXTURE_2D,0,St,_t,Mt,ft);m(w)&&S(nt),yt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ct(L,w,K){if(w.image.length!==6)return;let nt=At(L,w),W=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+K);let pt=n.get(W);if(W.version!==pt.__version||nt===!0){e.activeTexture(r.TEXTURE0+K);let yt=ie.getPrimaries(ie.workingColorSpace),tt=w.colorSpace===Ri?null:ie.getPrimaries(w.colorSpace),ft=w.colorSpace===Ri||yt===tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,Mt=w.image[0]&&w.image[0].isDataTexture,St=[];for(let Et=0;Et<6;Et++)!_t&&!Mt?St[Et]=y(w.image[Et],!0,i.maxCubemapSize):St[Et]=Mt?w.image[Et].image:w.image[Et],St[Et]=dt(w,St[Et]);let Tt=St[0],Lt=s.convert(w.format,w.colorSpace),Ut=s.convert(w.type),Kt=v(w.internalFormat,Lt,Ut,w.normalized,w.colorSpace),$=w.isVideoTexture!==!0,Pt=pt.__version===void 0||nt===!0,xt=W.dataReady,It=T(w,Tt);wt(r.TEXTURE_CUBE_MAP,w);let Ft;if(_t){$&&Pt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,It,Kt,Tt.width,Tt.height);for(let Et=0;Et<6;Et++){Ft=St[Et].mipmaps;for(let qt=0;qt<Ft.length;qt++){let Ht=Ft[qt];w.format!==ze?Lt!==null?$?xt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,Ht.width,Ht.height,Lt,Ht.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,Kt,Ht.width,Ht.height,0,Ht.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,0,0,Ht.width,Ht.height,Lt,Ut,Ht.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt,Kt,Ht.width,Ht.height,0,Lt,Ut,Ht.data)}}}else{if(Ft=w.mipmaps,$&&Pt){Ft.length>0&&It++;let Et=gt(St[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,It,Kt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Mt){$?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,St[Et].width,St[Et].height,Lt,Ut,St[Et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Kt,St[Et].width,St[Et].height,0,Lt,Ut,St[Et].data);for(let qt=0;qt<Ft.length;qt++){let be=Ft[qt].image[Et].image;$?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,be.width,be.height,Lt,Ut,be.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,Kt,be.width,be.height,0,Lt,Ut,be.data)}}else{$?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Lt,Ut,St[Et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Kt,Lt,Ut,St[Et]);for(let qt=0;qt<Ft.length;qt++){let Ht=Ft[qt];$?xt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,0,0,Lt,Ut,Ht.image[Et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Et,qt+1,Kt,Lt,Ut,Ht.image[Et])}}}m(w)&&S(r.TEXTURE_CUBE_MAP),pt.__version=W.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Rt(L,w,K,nt,W,pt){let yt=s.convert(K.format,K.colorSpace),tt=s.convert(K.type),ft=v(K.internalFormat,yt,tt,K.normalized,K.colorSpace),_t=n.get(w),Mt=n.get(K);if(Mt.__renderTarget=w,!_t.__hasExternalTextures){let St=Math.max(1,w.width>>pt),Tt=Math.max(1,w.height>>pt);W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?e.texImage3D(W,pt,ft,St,Tt,w.depth,0,yt,tt,null):e.texImage2D(W,pt,ft,St,Tt,0,yt,tt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),j(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,nt,W,Mt.__webglTexture,0,ht(w)):(W===r.TEXTURE_2D||W>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,nt,W,Mt.__webglTexture,pt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function et(L,w,K){if(r.bindRenderbuffer(r.RENDERBUFFER,L),w.depthBuffer){let nt=w.depthTexture,W=nt&&nt.isDepthTexture?nt.type:null,pt=M(w.stencilBuffer,W),yt=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;j(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht(w),pt,w.width,w.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht(w),pt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,pt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,L)}else{let nt=w.textures;for(let W=0;W<nt.length;W++){let pt=nt[W],yt=s.convert(pt.format,pt.colorSpace),tt=s.convert(pt.type),ft=v(pt.internalFormat,yt,tt,pt.normalized,pt.colorSpace);j(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht(w),ft,w.width,w.height):K?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht(w),ft,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ft,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ot(L,w,K){let nt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(w.depthTexture);if(W.__renderTarget=w,(!W.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),nt){if(W.__webglInit===void 0&&(W.__webglInit=!0,w.depthTexture.addEventListener("dispose",C)),W.__webglTexture===void 0){W.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture),wt(r.TEXTURE_CUBE_MAP,w.depthTexture);let _t=s.convert(w.depthTexture.format),Mt=s.convert(w.depthTexture.type),St;w.depthTexture.format===jn?St=r.DEPTH_COMPONENT24:w.depthTexture.format===Yi&&(St=r.DEPTH24_STENCIL8);for(let Tt=0;Tt<6;Tt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,w.width,w.height,0,_t,Mt,null)}}else Y(w.depthTexture,0);let pt=W.__webglTexture,yt=ht(w),tt=nt?r.TEXTURE_CUBE_MAP_POSITIVE_X+K:r.TEXTURE_2D,ft=w.depthTexture.format===Yi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===jn)j(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,tt,pt,0,yt):r.framebufferTexture2D(r.FRAMEBUFFER,ft,tt,pt,0);else if(w.depthTexture.format===Yi)j(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,tt,pt,0,yt):r.framebufferTexture2D(r.FRAMEBUFFER,ft,tt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(L){let w=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let nt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let W=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",W)};nt.addEventListener("dispose",W),w.__depthDisposeCallback=W}w.__boundDepthTexture=nt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(K)for(let nt=0;nt<6;nt++)ot(w.__webglFramebuffer[nt],L,nt);else{let nt=L.texture.mipmaps;nt&&nt.length>0?ot(w.__webglFramebuffer[0],L,0):ot(w.__webglFramebuffer,L,0)}else if(K){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=r.createRenderbuffer(),et(w.__webglDepthbuffer[nt],L,!1);else{let W=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[nt];r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,W,r.RENDERBUFFER,pt)}}else{let nt=L.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),et(w.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,pt),r.framebufferRenderbuffer(r.FRAMEBUFFER,W,r.RENDERBUFFER,pt)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function V(L,w,K){let nt=n.get(L);w!==void 0&&Rt(nt.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),K!==void 0&&ut(L)}function z(L){let w=L.texture,K=n.get(L),nt=n.get(w);L.addEventListener("dispose",p);let W=L.textures,pt=L.isWebGLCubeRenderTarget===!0,yt=W.length>1;if(yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=r.createTexture()),nt.__version=w.version,o.memory.textures++),pt){K.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[tt]=[];for(let ft=0;ft<w.mipmaps.length;ft++)K.__webglFramebuffer[tt][ft]=r.createFramebuffer()}else K.__webglFramebuffer[tt]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)K.__webglFramebuffer[tt]=r.createFramebuffer()}else K.__webglFramebuffer=r.createFramebuffer();if(yt)for(let tt=0,ft=W.length;tt<ft;tt++){let _t=n.get(W[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&j(L)===!1){K.__webglMultisampledFramebuffer=r.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let tt=0;tt<W.length;tt++){let ft=W[tt];K.__webglColorRenderbuffer[tt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,K.__webglColorRenderbuffer[tt]);let _t=s.convert(ft.format,ft.colorSpace),Mt=s.convert(ft.type),St=v(ft.internalFormat,_t,Mt,ft.normalized,ft.colorSpace,L.isXRRenderTarget===!0),Tt=ht(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,St,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+tt,r.RENDERBUFFER,K.__webglColorRenderbuffer[tt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=r.createRenderbuffer(),et(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pt){e.bindTexture(r.TEXTURE_CUBE_MAP,nt.__webglTexture),wt(r.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)Rt(K.__webglFramebuffer[tt][ft],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft);else Rt(K.__webglFramebuffer[tt],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);m(w)&&S(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let tt=0,ft=W.length;tt<ft;tt++){let _t=W[tt],Mt=n.get(_t),St=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(St=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(St,Mt.__webglTexture),wt(St,_t),Rt(K.__webglFramebuffer,L,_t,r.COLOR_ATTACHMENT0+tt,St,0),m(_t)&&S(St)}e.unbindTexture()}else{let tt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(tt,nt.__webglTexture),wt(tt,w),w.mipmaps&&w.mipmaps.length>0)for(let ft=0;ft<w.mipmaps.length;ft++)Rt(K.__webglFramebuffer[ft],L,w,r.COLOR_ATTACHMENT0,tt,ft);else Rt(K.__webglFramebuffer,L,w,r.COLOR_ATTACHMENT0,tt,0);m(w)&&S(tt),e.unbindTexture()}L.depthBuffer&&ut(L)}function U(L){let w=L.textures;for(let K=0,nt=w.length;K<nt;K++){let W=w[K];if(m(W)){let pt=b(L),yt=n.get(W).__webglTexture;e.bindTexture(pt,yt),S(pt),e.unbindTexture()}}}let q=[],it=[];function X(L){if(L.samples>0){if(j(L)===!1){let w=L.textures,K=L.width,nt=L.height,W=r.COLOR_BUFFER_BIT,pt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(L),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let ft=L.texture.mipmaps;ft&&ft.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(W|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(W|=r.STENCIL_BUFFER_BIT)),tt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Mt=n.get(w[_t]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Mt,0)}r.blitFramebuffer(0,0,K,nt,0,0,K,nt,W,r.NEAREST),l===!0&&(q.length=0,it.length=0,q.push(r.COLOR_ATTACHMENT0+_t),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(q.push(pt),it.push(pt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,it)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Mt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+_t,r.TEXTURE_2D,Mt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function ht(L){return Math.min(i.maxSamples,L.samples)}function j(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function B(L){let w=o.render.frame;f.get(L)!==w&&(f.set(L,w),L.update())}function dt(L,w){let K=L.colorSpace,nt=L.format,W=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Re&&K!==Ri&&(ie.getTransfer(K)===pe?(nt!==ze||W!==pn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",K)),w}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.getTextureUnits=P,this.setTextureUnits=D,this.setTexture2D=Y,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=V,this.setupRenderTarget=z,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=j,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function t_(r,t){function e(n,i=Ri){let s,o=ie.getTransfer(i);if(n===pn)return r.UNSIGNED_BYTE;if(n===Ea)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return r.BYTE;if(n===Vc)return r.SHORT;if(n===ir)return r.UNSIGNED_SHORT;if(n===Ta)return r.INT;if(n===Vn)return r.UNSIGNED_INT;if(n===qe)return r.FLOAT;if(n===ke)return r.HALF_FLOAT;if(n===Wc)return r.ALPHA;if(n===Xc)return r.RGB;if(n===ze)return r.RGBA;if(n===jn)return r.DEPTH_COMPONENT;if(n===Yi)return r.DEPTH_STENCIL;if(n===Ra)return r.RED;if(n===Ca)return r.RED_INTEGER;if(n===Ki)return r.RG;if(n===Pa)return r.RG_INTEGER;if(n===Ia)return r.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===La||n===Na||n===Da||n===Ua)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===La)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba||n===ka||n===za||n===ro||n===Va)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fa||n===Oa)return o===pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ka)return s.COMPRESSED_R11_EAC;if(n===za)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return s.COMPRESSED_RG11_EAC;if(n===Va)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rr||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Ka||n===ja||n===Za||n===$a||n===Ja||n===Qa||n===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rr)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ga)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return o===pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===el)return o===pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===oo||n===ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends Zn{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",y=new dh,m={},S=e.getContextAttributes(),b=null,v=null,M=[],T=[],C=new Jt,p=null,_=null,A=new Fe;A.viewport=new le;let E=new Fe;E.viewport=new le;let R=[A,E],I=new ba,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=M[Q];return rt===void 0&&(rt=new Ws,M[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=M[Q];return rt===void 0&&(rt=new Ws,M[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=M[Q];return rt===void 0&&(rt=new Ws,M[Q]=rt),rt.getHandSpace()};function k(Q){let rt=T.indexOf(Q.inputSource);if(rt===-1)return;let bt=M[rt];bt!==void 0&&(bt.update(Q.inputSource,Q.frame,c||o),bt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<M.length;Q++){let rt=T[Q];rt!==null&&(T[Q]=null,M[Q].disconnect(rt))}P=null,D=null,y.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(b),d=null,h=null,u=null,i=null,v=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(C.width,C.height,!1),_!==null){let Q=_.camera;Q.fov=_.fov,Q.zoom=_.zoom,Q.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Y),S.xrCompatible!==!0&&await e.makeXRCompatible(),p=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Ct=null,Rt=null;S.depth&&(Rt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=S.stencil?Yi:jn,Ct=S.stencil?sr:Vn);let et={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(et),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new $e(h.textureWidth,h.textureHeight,{format:ze,type:pn,depthTexture:new Gi(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new $e(d.framebufferWidth,d.framebufferHeight,{format:ze,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(Q){for(let rt=0;rt<Q.removed.length;rt++){let bt=Q.removed[rt],Ct=T.indexOf(bt);Ct>=0&&(T[Ct]=null,M[Ct].disconnect(bt))}for(let rt=0;rt<Q.added.length;rt++){let bt=Q.added[rt],Ct=T.indexOf(bt);if(Ct===-1){for(let et=0;et<M.length;et++)if(et>=T.length){T.push(bt),Ct=et;break}else if(T[et]===null){T[et]=bt,Ct=et;break}if(Ct===-1)break}let Rt=M[Ct];Rt&&Rt.connect(bt)}}let F=new Z,G=new Z;function H(Q,rt,bt){F.setFromMatrixPosition(rt.matrixWorld),G.setFromMatrixPosition(bt.matrixWorld);let Ct=F.distanceTo(G),Rt=rt.projectionMatrix.elements,et=bt.projectionMatrix.elements,ot=Rt[14]/(Rt[10]-1),ut=Rt[14]/(Rt[10]+1),V=(Rt[9]+1)/Rt[5],z=(Rt[9]-1)/Rt[5],U=(Rt[8]-1)/Rt[0],q=(et[8]+1)/et[0],it=ot*U,X=ot*q,ht=Ct/(-U+q),j=ht*-U;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(j),Q.translateZ(ht),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Rt[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let B=ot+ht,dt=ut+ht,gt=it-j,L=X+(Ct-j),w=V*ut/dt*B,K=z*ut/dt*B;Q.projectionMatrix.makePerspective(gt,L,w,K,B,dt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function st(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let rt=Q.near,bt=Q.far;y.texture!==null&&(y.depthNear>0&&(rt=y.depthNear),y.depthFar>0&&(bt=y.depthFar)),I.near=E.near=A.near=rt,I.far=E.far=A.far=bt,(P!==I.near||D!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,D=I.far),I.layers.mask=Q.layers.mask|6,A.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let Ct=Q.parent,Rt=I.cameras;st(I,Ct);for(let et=0;et<Rt.length;et++)st(Rt[et],Ct);Rt.length===2?H(I,A,E):I.projectionMatrix.copy(A.projectionMatrix),_===null&&Q.isPerspectiveCamera&&(_={camera:Q,fov:Q.fov,zoom:Q.zoom}),ct(Q,I,Ct)};function ct(Q,rt,bt){bt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(bt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=as*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(I)},this.getCameraTexture=function(Q){return m[Q]};let vt=null;function wt(Q,rt){if(f=rt.getViewerPose(c||o),g=rt,f!==null){let bt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ct=!1;bt.length!==I.cameras.length&&(I.cameras.length=0,Ct=!0);for(let ut=0;ut<bt.length;ut++){let V=bt[ut],z=null;if(d!==null)z=d.getViewport(V);else{let q=u.getViewSubImage(h,V);z=q.viewport,ut===0&&(t.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(v))}let U=R[ut];U===void 0&&(U=new Fe,U.layers.enable(ut),U.viewport=new le,R[ut]=U),U.matrix.fromArray(V.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(V.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(z.x,z.y,z.width,z.height),ut===0&&(I.matrix.copy(U.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ct===!0&&I.cameras.push(U)}let Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ut=u.getDepthInformation(bt[0]);ut&&ut.isValid&&ut.texture&&y.init(ut,i.renderState)}if(Rt&&Rt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<bt.length;ut++){let V=bt[ut].camera;if(V){let z=m[V];z||(z=new Gr,m[V]=z);let U=u.getCameraImage(V);z.sourceTexture=U}}}}for(let bt=0;bt<M.length;bt++){let Ct=T[bt],Rt=M[bt];Ct!==null&&Rt!==void 0&&Rt.update(Ct,rt,c||o)}vt&&vt(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let At=new pd;At.setAnimationLoop(wt),this.setAnimationLoop=function(Q){vt=Q},this.dispose=function(){}}},i_=new Yt,vd=new Qt;vd.set(-1,0,0,0,1,0,0,0,1);function s_(r,t){function e(y,m){y.matrixAutoUpdate===!0&&y.updateMatrix(),m.value.copy(y.matrix)}function n(y,m){m.color.getRGB(y.fogColor.value,Zc(r)),m.isFog?(y.fogNear.value=m.near,y.fogFar.value=m.far):m.isFogExp2&&(y.fogDensity.value=m.density)}function i(y,m,S,b,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(y,m):m.isMeshLambertMaterial?(s(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(y,m),u(y,m)):m.isMeshPhongMaterial?(s(y,m),f(y,m),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(y,m),h(y,m),m.isMeshPhysicalMaterial&&d(y,m,v)):m.isMeshMatcapMaterial?(s(y,m),g(y,m)):m.isMeshDepthMaterial?s(y,m):m.isMeshDistanceMaterial?(s(y,m),x(y,m)):m.isMeshNormalMaterial?s(y,m):m.isLineBasicMaterial?(o(y,m),m.isLineDashedMaterial&&a(y,m)):m.isPointsMaterial?l(y,m,S,b):m.isSpriteMaterial?c(y,m):m.isShadowMaterial?(y.color.value.copy(m.color),y.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(y,m){y.opacity.value=m.opacity,m.color&&y.diffuse.value.copy(m.color),m.emissive&&y.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.bumpMap&&(y.bumpMap.value=m.bumpMap,e(m.bumpMap,y.bumpMapTransform),y.bumpScale.value=m.bumpScale,m.side===ln&&(y.bumpScale.value*=-1)),m.normalMap&&(y.normalMap.value=m.normalMap,e(m.normalMap,y.normalMapTransform),y.normalScale.value.copy(m.normalScale),m.side===ln&&y.normalScale.value.negate()),m.displacementMap&&(y.displacementMap.value=m.displacementMap,e(m.displacementMap,y.displacementMapTransform),y.displacementScale.value=m.displacementScale,y.displacementBias.value=m.displacementBias),m.emissiveMap&&(y.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,y.emissiveMapTransform)),m.specularMap&&(y.specularMap.value=m.specularMap,e(m.specularMap,y.specularMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest);let S=t.get(m),b=S.envMap,v=S.envMapRotation;b&&(y.envMap.value=b,y.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(vd),y.reflectivity.value=m.reflectivity,y.ior.value=m.ior,y.refractionRatio.value=m.refractionRatio),m.lightMap&&(y.lightMap.value=m.lightMap,y.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,y.lightMapTransform)),m.aoMap&&(y.aoMap.value=m.aoMap,y.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,y.aoMapTransform))}function o(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform))}function a(y,m){y.dashSize.value=m.dashSize,y.totalSize.value=m.dashSize+m.gapSize,y.scale.value=m.scale}function l(y,m,S,b){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.size.value=m.size*S,y.scale.value=b*.5,m.map&&(y.map.value=m.map,e(m.map,y.uvTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function c(y,m){y.diffuse.value.copy(m.color),y.opacity.value=m.opacity,y.rotation.value=m.rotation,m.map&&(y.map.value=m.map,e(m.map,y.mapTransform)),m.alphaMap&&(y.alphaMap.value=m.alphaMap,e(m.alphaMap,y.alphaMapTransform)),m.alphaTest>0&&(y.alphaTest.value=m.alphaTest)}function f(y,m){y.specular.value.copy(m.specular),y.shininess.value=Math.max(m.shininess,1e-4)}function u(y,m){m.gradientMap&&(y.gradientMap.value=m.gradientMap)}function h(y,m){y.metalness.value=m.metalness,m.metalnessMap&&(y.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,y.metalnessMapTransform)),y.roughness.value=m.roughness,m.roughnessMap&&(y.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,y.roughnessMapTransform)),m.envMap&&(y.envMapIntensity.value=m.envMapIntensity)}function d(y,m,S){y.ior.value=m.ior,m.sheen>0&&(y.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),y.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(y.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,y.sheenColorMapTransform)),m.sheenRoughnessMap&&(y.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,y.sheenRoughnessMapTransform))),m.clearcoat>0&&(y.clearcoat.value=m.clearcoat,y.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(y.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,y.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(y.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&y.clearcoatNormalScale.value.negate())),m.dispersion>0&&(y.dispersion.value=m.dispersion),m.retroreflectivity>0&&(y.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(y.iridescence.value=m.iridescence,y.iridescenceIOR.value=m.iridescenceIOR,y.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(y.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,y.iridescenceMapTransform)),m.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),m.transmission>0&&(y.transmission.value=m.transmission,y.transmissionSamplerMap.value=S.texture,y.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(y.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,y.transmissionMapTransform)),y.thickness.value=m.thickness,m.thicknessMap&&(y.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=m.attenuationDistance,y.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(y.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(y.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=m.specularIntensity,y.specularColor.value.copy(m.specularColor),m.specularColorMap&&(y.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,y.specularColorMapTransform)),m.specularIntensityMap&&(y.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,y.specularIntensityMapTransform))}function g(y,m){m.matcap&&(y.matcap.value=m.matcap)}function x(y,m){let S=t.get(m).light;y.referencePosition.value.setFromMatrixPosition(S.matrixWorld),y.nearDistance.value=S.shadow.camera.near,y.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function r_(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let T=M.program;n.uniformBlockBinding(v,T)}function c(v,M){let T=i[v.id];T===void 0&&(y(v),T=f(v),i[v.id]=T,v.addEventListener("dispose",S));let C=M.program;n.updateUBOMapping(v,C);let p=t.render.frame;s[v.id]!==p&&(h(v),s[v.id]=p)}function f(v){let M=u();v.__bindingPointIndex=M;let T=r.createBuffer(),C=v.__size,p=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,C,p),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,T),T}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=i[v.id],T=v.uniforms,C=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let p=0,_=T.length;p<_;p++){let A=T[p];if(Array.isArray(A))for(let E=0,R=A.length;E<R;E++)d(A[E],p,E,C);else d(A,p,0,C)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,M,T,C){if(x(v,M,T,C)===!0){let p=v.__offset,_=v.value;if(Array.isArray(_)){let A=0;for(let E=0;E<_.length;E++){let R=_[E],I=m(R);g(R,v.__data,A),typeof R!="number"&&typeof R!="boolean"&&!R.isMatrix3&&!ArrayBuffer.isView(R)&&(A+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,p,v.__data)}}function g(v,M,T){typeof v=="number"||typeof v=="boolean"?M[0]=v:v.isMatrix3?(M[0]=v.elements[0],M[1]=v.elements[1],M[2]=v.elements[2],M[3]=0,M[4]=v.elements[3],M[5]=v.elements[4],M[6]=v.elements[5],M[7]=0,M[8]=v.elements[6],M[9]=v.elements[7],M[10]=v.elements[8],M[11]=0):ArrayBuffer.isView(v)?M.set(new v.constructor(v.buffer,v.byteOffset,M.length)):v.toArray(M,T)}function x(v,M,T,C){let p=v.value,_=M+"_"+T;if(C[_]===void 0)return typeof p=="number"||typeof p=="boolean"?C[_]=p:ArrayBuffer.isView(p)?C[_]=p.slice():C[_]=p.clone(),!0;{let A=C[_];if(typeof p=="number"||typeof p=="boolean"){if(A!==p)return C[_]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(A.equals(p)===!1)return A.copy(p),!0}}return!1}function y(v){let M=v.uniforms,T=0,C=16;for(let _=0,A=M.length;_<A;_++){let E=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,I=E.length;R<I;R++){let P=E[R],D=Array.isArray(P.value)?P.value:[P.value];for(let k=0,O=D.length;k<O;k++){let Y=D[k],F=m(Y),G=T%C,H=G%F.boundary,st=G+H;T+=H,st!==0&&C-st<F.storage&&(T+=C-st),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=T,T+=F.storage}}}let p=T%C;return p>0&&(T+=C-p),v.__size=T,v.__cache={},this}function m(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),M}function S(v){let M=v.target;M.removeEventListener("dispose",S);let T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function b(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:b}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function a_(){return ni===null&&(ni=new En(o_,16,16,Ki,ke),ni.name="DFG_LUT",ni.minFilter=ae,ni.magFilter=ae,ni.wrapS=Oe,ni.wrapT=Oe,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var dl=class{constructor(t={}){let{canvas:e=kf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=pn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=d,y=new Set([Ia,Pa,Ca]),m=new Set([pn,Vn,ir,sr,Ea,Aa]),S=new Uint32Array(4),b=new Int32Array(4),v=new Z,M=null,T=null,C=[],p=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,E=!1,R=null,I=null,P=null,D=null;this._outputColorSpace=Ie;let k=0,O=0,Y=null,F=-1,G=null,H=new le,st=new le,ct=null,vt=new Xt(0),wt=0,At=e.width,Q=e.height,rt=1,bt=null,Ct=null,Rt=new le(0,0,At,Q),et=new le(0,0,At,Q),ot=!1,ut=new Ks,V=!1,z=!1,U=new Yt,q=new Z,it=new le,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function j(){return Y===null?rt:1}let B=n;function dt(N,J){return e.getContext(N,J)}let gt,L,w,K,nt,W,pt,yt,tt,ft,_t,Mt,St,Tt,Lt,Ut,Kt,$,Pt,xt,It,Ft,Et;try{let N={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",In,!1),B===null){let J="webgl2";if(B=dt(J,N),B===null)throw dt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(N){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",In,!1),Zt("WebGLRenderer: "+N.message),N}function qt(){gt=new py(B),gt.init(),It=new t_(B,gt),L=new sy(B,gt,t,It),w=new Jx(B,gt),L.reversedDepthBuffer&&h&&w.buffers.depth.setReversed(!0),I=B.createFramebuffer(),P=B.createFramebuffer(),D=B.createFramebuffer(),K=new yy(B),nt=new Bx,W=new Qx(B,gt,w,nt,L,It,K),pt=new dy(A),yt=new _m(B),Ft=new ny(B,yt),tt=new my(B,yt,K,Ft),ft=new _y(B,tt,yt,Ft,K),$=new xy(B,L,W),Lt=new ry(nt),_t=new Ox(A,pt,gt,L,Ft,Lt),Mt=new s_(A,nt),St=new zx,Tt=new qx(gt),Kt=new ey(A,pt,w,ft,g,l),Ut=new $x(A,ft,L),Et=new r_(B,K,L,w),Pt=new iy(B,gt,K),xt=new gy(B,gt,K),K.programs=_t.programs,A.capabilities=L,A.extensions=gt,A.properties=nt,A.renderLists=St,A.shadowMap=Ut,A.state=w,A.info=K}x!==pn&&(_=new My(x,e.width,e.height,a,i,s));let Ht=new ph(A,B);this.xr=Ht,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let N=gt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=gt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(N){N!==void 0&&(rt=N,this.setSize(At,Q,!1))},this.getSize=function(N){return N.set(At,Q)},this.setSize=function(N,J,mt=!0){if(Ht.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=N,Q=J,e.width=Math.floor(N*rt),e.height=Math.floor(J*rt),mt===!0&&(e.style.width=N+"px",e.style.height=J+"px"),_!==null&&_.setSize(e.width,e.height),this.setViewport(0,0,N,J)},this.getDrawingBufferSize=function(N){return N.set(At*rt,Q*rt).floor()},this.setDrawingBufferSize=function(N,J,mt){At=N,Q=J,rt=mt,e.width=Math.floor(N*mt),e.height=Math.floor(J*mt),this.setViewport(0,0,N,J)},this.setEffects=function(N){if(x===pn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let J=0;J<N.length;J++)if(N[J].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(H)},this.getViewport=function(N){return N.copy(Rt)},this.setViewport=function(N,J,mt,at){N.isVector4?Rt.set(N.x,N.y,N.z,N.w):Rt.set(N,J,mt,at),w.viewport(H.copy(Rt).multiplyScalar(rt).round())},this.getScissor=function(N){return N.copy(et)},this.setScissor=function(N,J,mt,at){N.isVector4?et.set(N.x,N.y,N.z,N.w):et.set(N,J,mt,at),w.scissor(st.copy(et).multiplyScalar(rt).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(N){w.setScissorTest(ot=N)},this.setOpaqueSort=function(N){bt=N},this.setTransparentSort=function(N){Ct=N},this.getClearColor=function(N){return N.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(N=!0,J=!0,mt=!0){let at=0;if(N){let lt=!1;if(Y!==null){let Ot=Y.texture.format;lt=y.has(Ot)}if(lt){let Ot=Y.texture.type,kt=m.has(Ot),Dt=Kt.getClearColor(),zt=Kt.getClearAlpha(),Gt=Dt.r,ee=Dt.g,oe=Dt.b;kt?(S[0]=Gt,S[1]=ee,S[2]=oe,S[3]=zt,B.clearBufferuiv(B.COLOR,0,S)):(b[0]=Gt,b[1]=ee,b[2]=oe,b[3]=zt,B.clearBufferiv(B.COLOR,0,b))}else at|=B.COLOR_BUFFER_BIT}J&&(at|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(at|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&B.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),R=N},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",In,!1),Kt.dispose(),St.dispose(),Tt.dispose(),nt.dispose(),pt.dispose(),ft.dispose(),Ft.dispose(),Et.dispose(),_t.dispose(),Ht.dispose(),Ht.removeEventListener("sessionstart",fu),Ht.removeEventListener("sessionend",du),Qi.stop()};function be(N){N.preventDefault(),Ir("WebGLRenderer: Context Lost."),E=!0}function fe(){Ir("WebGLRenderer: Context Restored."),E=!1;let N=K.autoReset,J=Ut.enabled,mt=Ut.autoUpdate,at=Ut.needsUpdate,lt=Ut.type;qt(),K.autoReset=N,Ut.enabled=J,Ut.autoUpdate=mt,Ut.needsUpdate=at,Ut.type=lt}function In(N){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Xn(N){let J=N.target;J.removeEventListener("dispose",Xn),rp(J)}function rp(N){op(N),nt.remove(N)}function op(N){let J=nt.get(N).programs;J!==void 0&&(J.forEach(function(mt){_t.releaseProgram(mt)}),N.isShaderMaterial&&_t.releaseShaderCache(N))}this.renderBufferDirect=function(N,J,mt,at,lt,Ot){J===null&&(J=X);let kt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Dt=cp(N,J,mt,at,lt);w.setMaterial(at,kt);let zt=mt.index,Gt=1;if(at.wireframe===!0){if(zt=tt.getWireframeAttribute(mt),zt===void 0)return;Gt=2}let ee=mt.drawRange,oe=mt.attributes.position,Vt=ee.start*Gt,de=(ee.start+ee.count)*Gt;Ot!==null&&(Vt=Math.max(Vt,Ot.start*Gt),de=Math.min(de,(Ot.start+Ot.count)*Gt)),zt!==null?(Vt=Math.max(Vt,0),de=Math.min(de,zt.count)):oe!=null&&(Vt=Math.max(Vt,0),de=Math.min(de,oe.count));let De=de-Vt;if(De<0||De===1/0)return;Ft.setup(lt,at,Dt,mt,zt);let we,ve=Pt;if(zt!==null&&(we=yt.get(zt),ve=xt,ve.setIndex(we)),lt.isMesh)at.wireframe===!0?(w.setLineWidth(at.wireframeLinewidth*j()),ve.setMode(B.LINES)):ve.setMode(B.TRIANGLES);else if(lt.isLine){let Ke=at.linewidth;Ke===void 0&&(Ke=1),w.setLineWidth(Ke*j()),lt.isLineSegments?ve.setMode(B.LINES):lt.isLineLoop?ve.setMode(B.LINE_LOOP):ve.setMode(B.LINE_STRIP)}else lt.isPoints?ve.setMode(B.POINTS):lt.isSprite&&ve.setMode(B.TRIANGLES);if(lt.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ve.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Ke=lt._multiDrawStarts,Bt=lt._multiDrawCounts,sn=lt._multiDrawCount,ce=zt?yt.get(zt).bytesPerElement:1,Sn=nt.get(at).currentProgram.getUniforms();for(let qn=0;qn<sn;qn++)Sn.setValue(B,"_gl_DrawID",qn),ve.render(Ke[qn]/ce,Bt[qn])}else if(lt.isInstancedMesh)ve.renderInstances(Vt,De,lt.count);else if(mt.isInstancedBufferGeometry){let Ke=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Bt=Math.min(mt.instanceCount,Ke);ve.renderInstances(Vt,De,Bt)}else ve.render(Vt,De)};function uu(N,J,mt,at){R!==null&&N.isNodeMaterial&&R.setObject(at,N),V===!0&&Lt.setState(N,mt,!1),N.transparent===!0&&N.side===cn&&N.forceSinglePass===!1?(N.side=ln,N.needsUpdate=!0,wo(N,J,at),N.side=ti,N.needsUpdate=!0,wo(N,J,at),N.side=cn):wo(N,J,at)}this.compile=function(N,J,mt=null){mt===null&&(mt=N),R!==null&&R.renderStart(N,J,mt),T=Tt.get(mt),T.init(J),p.push(T),mt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(J.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),N!==mt&&N.traverseVisible(function(lt){lt.isLight&&lt.layers.test(J.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),T.setupLights(),R!==null&&R.updateLights(T.state.lightsArray),z=this.localClippingEnabled,V=Lt.init(this.clippingPlanes,z),V===!0&&Lt.setGlobalState(this.clippingPlanes,J),R!==null&&Ut.render(T.state.shadowsArray,mt,J);let at=new Set;return N.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Ot=lt.material;if(Ot)if(Array.isArray(Ot))for(let kt=0;kt<Ot.length;kt++){let Dt=Ot[kt];uu(Dt,mt,J,lt),at.add(Dt)}else uu(Ot,mt,J,lt),at.add(Ot)}),T=p.pop(),R!==null&&R.renderEnd(),at},this.compileAsync=function(N,J,mt=null){let at=this.compile(N,J,mt);return new Promise(lt=>{function Ot(){if(at.forEach(function(kt){let zt=nt.get(kt).currentProgram;(zt===void 0||zt.isReady())&&at.delete(kt)}),at.size===0){lt(N);return}setTimeout(Ot,10)}gt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Hl=null;function ap(N){Hl&&Hl(N)}function fu(){Qi.stop()}function du(){Qi.start()}let Qi=new pd;Qi.setAnimationLoop(ap),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(N){Hl=N,Ht.setAnimationLoop(N),N===null?Qi.stop():Qi.start()},Ht.addEventListener("sessionstart",fu),Ht.addEventListener("sessionend",du),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;R!==null&&R.renderStart(N,J);let mt=Ht.enabled===!0&&Ht.isPresenting===!0,at=_!==null&&(Y===null||mt)&&_.begin(A,Y);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ht.enabled===!0&&Ht.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(Ht.cameraAutoUpdate===!0&&Ht.updateCamera(J),J=Ht.getCamera()),N.isScene===!0&&N.onBeforeRender(A,N,J,Y),T=Tt.get(N,p.length),T.init(J),T.state.textureUnits=W.getTextureUnits(),p.push(T),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ut.setFromProjectionMatrix(U,On,J.reversedDepth),z=this.localClippingEnabled,V=Lt.init(this.clippingPlanes,z),M=St.get(N,C.length),M.init(),C.push(M),Ht.enabled===!0&&Ht.isPresenting===!0){let kt=A.xr.getDepthSensingMesh();kt!==null&&Gl(kt,J,-1/0,A.sortObjects)}Gl(N,J,0,A.sortObjects),M.finish(),R!==null&&R.updateLights(T.state.lightsArray),A.sortObjects===!0&&M.sort(bt,Ct),ht=Ht.enabled===!1||Ht.isPresenting===!1||Ht.hasDepthSensing()===!1,ht&&Kt.addToRenderList(M,N),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),V===!0&&Lt.beginShadows();let lt=T.state.shadowsArray;if(Ut.render(lt,N,J),V===!0&&Lt.endShadows(),(at&&_.hasRenderPass())===!1){let kt=M.opaque,Dt=M.transmissive;if(T.setupLights(),J.isArrayCamera){let zt=J.cameras;if(Dt.length>0)for(let Gt=0,ee=zt.length;Gt<ee;Gt++){let oe=zt[Gt];mu(kt,Dt,N,oe)}ht&&Kt.render(N);for(let Gt=0,ee=zt.length;Gt<ee;Gt++){let oe=zt[Gt];pu(M,N,oe,oe.viewport)}}else Dt.length>0&&mu(kt,Dt,N,J),ht&&Kt.render(N),pu(M,N,J)}Y!==null&&O===0&&(W.updateMultisampleRenderTarget(Y),W.updateRenderTargetMipmap(Y)),at&&_.end(A),N.isScene===!0&&N.onAfterRender(A,N,J),Ft.resetDefaultState(),F=-1,G=null,p.pop(),p.length>0?(T=p[p.length-1],W.setTextureUnits(T.state.textureUnits),V===!0&&Lt.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?M=C[C.length-1]:M=null,R!==null&&R.renderEnd()};function Gl(N,J,mt,at){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)mt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLightProbeGrid)T.pushLightProbeGrid(N);else if(N.isLight)T.pushLight(N),N.castShadow&&T.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||N.intersectsFrustum(ut)){at&&it.setFromMatrixPosition(N.matrixWorld).applyMatrix4(U);let kt=ft.update(N),Dt=N.material;Dt.visible&&M.push(N,kt,Dt,mt,it.z,null,J)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||N.intersectsFrustum(ut))){let kt=ft.update(N),Dt=N.material;if(at&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),it.copy(N.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),it.copy(kt.boundingSphere.center)),it.applyMatrix4(N.matrixWorld).applyMatrix4(U)),Array.isArray(Dt)){let zt=kt.groups;for(let Gt=0,ee=zt.length;Gt<ee;Gt++){let oe=zt[Gt],Vt=Dt[oe.materialIndex];Vt&&Vt.visible&&M.push(N,kt,Vt,mt,it.z,oe,J)}}else Dt.visible&&M.push(N,kt,Dt,mt,it.z,null,J)}}let Ot=N.children;for(let kt=0,Dt=Ot.length;kt<Dt;kt++)Gl(Ot[kt],J,mt,at)}function pu(N,J,mt,at){let{opaque:lt,transmissive:Ot,transparent:kt}=N;T.setupLightsView(mt),V===!0&&Lt.setGlobalState(A.clippingPlanes,mt),at&&w.viewport(H.copy(at)),lt.length>0&&So(lt,J,mt),Ot.length>0&&So(Ot,J,mt),kt.length>0&&So(kt,J,mt),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function mu(N,J,mt,at){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[at.id]===void 0){let Vt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[at.id]=new $e(1,1,{generateMipmaps:!0,type:Vt?ke:pn,minFilter:dn,samples:Math.max(4,L.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let Ot=T.state.transmissionRenderTarget[at.id],kt=at.viewport||H;Ot.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);let Dt=A.getRenderTarget(),zt=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(Ot),A.getClearColor(vt),wt=A.getClearAlpha(),wt<1&&A.setClearColor(16777215,.5),A.clear(),ht&&Kt.render(mt);let ee=A.toneMapping;A.toneMapping=vn;let oe=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),T.setupLightsView(at),V===!0&&Lt.setGlobalState(A.clippingPlanes,at),So(N,mt,at),W.updateMultisampleRenderTarget(Ot),W.updateRenderTargetMipmap(Ot),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let de=0,De=J.length;de<De;de++){let we=J[de],{object:ve,geometry:Ke,material:Bt,group:sn}=we;if(Bt.side===cn&&ve.layers.test(at.layers)){let ce=Bt.side;Bt.side=ln,Bt.needsUpdate=!0,gu(ve,mt,at,Ke,Bt,sn),Bt.side=ce,Bt.needsUpdate=!0,Vt=!0}}Vt===!0&&(W.updateMultisampleRenderTarget(Ot),W.updateRenderTargetMipmap(Ot))}A.setRenderTarget(Dt,zt,Gt),A.setClearColor(vt,wt),oe!==void 0&&(at.viewport=oe),A.toneMapping=ee}function So(N,J,mt){let at=J.isScene===!0?J.overrideMaterial:null;for(let lt=0,Ot=N.length;lt<Ot;lt++){let kt=N[lt],{object:Dt,geometry:zt,group:Gt}=kt,ee=kt.material;ee.allowOverride===!0&&at!==null&&(ee=at),Dt.layers.test(mt.layers)&&gu(Dt,J,mt,zt,ee,Gt)}}function gu(N,J,mt,at,lt,Ot){R!==null&&lt.isNodeMaterial&&R.setObject(N,lt),N.onBeforeRender(A,J,mt,at,lt,Ot),N.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),lt.onBeforeRender(A,J,mt,at,N,Ot),lt.transparent===!0&&lt.side===cn&&lt.forceSinglePass===!1?(lt.side=ln,lt.needsUpdate=!0,A.renderBufferDirect(mt,J,at,lt,N,Ot),lt.side=ti,lt.needsUpdate=!0,A.renderBufferDirect(mt,J,at,lt,N,Ot),lt.side=cn):A.renderBufferDirect(mt,J,at,lt,N,Ot),N.onAfterRender(A,J,mt,at,lt,Ot)}function wo(N,J,mt){J.isScene!==!0&&(J=X);let at=nt.get(N),lt=T.state.lights,Ot=T.state.shadowsArray,kt=lt.state.version,Dt=_t.getParameters(N,lt.state,Ot,J,mt,T.state.lightProbeGridArray),zt=_t.getProgramCacheKey(Dt),Gt=at.programs;at.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?J.environment:null,at.fog=J.fog;let ee=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;at.envMap=pt.get(N.envMap||at.environment,ee),at.envMapRotation=at.environment!==null&&N.envMap===null?J.environmentRotation:N.envMapRotation,Gt===void 0&&(N.addEventListener("dispose",Xn),Gt=new Map,at.programs=Gt);let oe=Gt.get(zt);if(oe!==void 0){if(at.currentProgram===oe&&at.lightsStateVersion===kt)return xu(N,Dt),oe}else Dt.uniforms=_t.getUniforms(N),R!==null&&N.isNodeMaterial&&R.build(N,mt,Dt),N.onBeforeCompile(Dt,A),oe=_t.acquireProgram(Dt,zt),Gt.set(zt,oe),at.uniforms=Dt.uniforms;let Vt=at.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Vt.clippingPlanes=Lt.uniform),xu(N,Dt),at.needsLights=up(N),at.lightsStateVersion=kt,at.needsLights&&(Vt.ambientLightColor.value=lt.state.ambient,Vt.lightProbe.value=lt.state.probe,Vt.sunLights.value=lt.state.sun,Vt.sunLightShadows.value=lt.state.sunShadow,Vt.directionalLights.value=lt.state.directional,Vt.directionalLightShadows.value=lt.state.directionalShadow,Vt.spotLights.value=lt.state.spot,Vt.spotLightShadows.value=lt.state.spotShadow,Vt.rectAreaLights.value=lt.state.rectArea,Vt.ltc_1.value=lt.state.rectAreaLTC1,Vt.ltc_2.value=lt.state.rectAreaLTC2,Vt.pointLights.value=lt.state.point,Vt.pointLightShadows.value=lt.state.pointShadow,Vt.hemisphereLights.value=lt.state.hemi,Vt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Vt.sunShadowCascade.value=lt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=lt.state.spotLightMatrix,Vt.spotLightMap.value=lt.state.spotLightMap,Vt.pointShadowMatrix.value=lt.state.pointShadowMatrix),at.lightProbeGrid=T.state.lightProbeGridArray.length>0,at.currentProgram=oe,at.uniformsList=null,oe}function yu(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=hr.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function xu(N,J){let mt=nt.get(N);mt.outputColorSpace=J.outputColorSpace,mt.batching=J.batching,mt.batchingColor=J.batchingColor,mt.instancing=J.instancing,mt.instancingColor=J.instancingColor,mt.instancingMorph=J.instancingMorph,mt.skinning=J.skinning,mt.morphTargets=J.morphTargets,mt.morphNormals=J.morphNormals,mt.morphColors=J.morphColors,mt.morphTargetsCount=J.morphTargetsCount,mt.numClippingPlanes=J.numClippingPlanes,mt.numIntersection=J.numClipIntersection,mt.vertexAlphas=J.vertexAlphas,mt.vertexTangents=J.vertexTangents,mt.toneMapping=J.toneMapping}function lp(N,J){if(N.length===0)return null;if(N.length===1)return N[0].texture!==null?N[0]:null;v.setFromMatrixPosition(J.matrixWorld);for(let mt=0,at=N.length;mt<at;mt++){let lt=N[mt];if(lt.texture!==null&&lt.boundingBox.containsPoint(v))return lt}return null}function cp(N,J,mt,at,lt){J.isScene!==!0&&(J=X),W.resetTextureUnits();let Ot=J.fog,kt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?J.environment:null,Dt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ie.workingColorSpace,zt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Gt=pt.get(at.envMap||kt,zt),ee=at.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,oe=!!mt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Vt=!!mt.morphAttributes.position,de=!!mt.morphAttributes.normal,De=!!mt.morphAttributes.color,we=vn;at.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(we=A.toneMapping);let ve=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,Ke=ve!==void 0?ve.length:0,Bt=nt.get(at),sn=T.state.lights;if(V===!0&&(z===!0||N!==G)){let Se=N===G&&at.id===F;Lt.setState(at,N,Se)}let ce=!1;at.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==sn.state.version||Bt.outputColorSpace!==Dt||lt.isBatchedMesh&&Bt.batching===!1||!lt.isBatchedMesh&&Bt.batching===!0||lt.isBatchedMesh&&Bt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Bt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Bt.instancing===!1||!lt.isInstancedMesh&&Bt.instancing===!0||lt.isSkinnedMesh&&Bt.skinning===!1||!lt.isSkinnedMesh&&Bt.skinning===!0||lt.isInstancedMesh&&Bt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Bt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Bt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Bt.instancingMorph===!1&&lt.morphTexture!==null||Bt.envMap!==Gt||at.fog===!0&&Bt.fog!==Ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==Lt.numPlanes||Bt.numIntersection!==Lt.numIntersection)||Bt.vertexAlphas!==ee||Bt.vertexTangents!==oe||Bt.morphTargets!==Vt||Bt.morphNormals!==de||Bt.morphColors!==De||Bt.toneMapping!==we||Bt.morphTargetsCount!==Ke||!!Bt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Bt.__version=at.version);let Sn=Bt.currentProgram;ce===!0&&(Sn=wo(at,J,lt),R&&at.isNodeMaterial&&R.onUpdateProgram(at,Sn,Bt));let qn=!1,Li=!1,Ms=!1,xe=Sn.getUniforms(),Pe=Bt.uniforms;if(w.useProgram(Sn.program)&&(qn=!0,Li=!0,Ms=!0),at.id!==F&&(F=at.id,Li=!0),Bt.needsLights){let Se=lp(T.state.lightProbeGridArray,lt);Bt.lightProbeGrid!==Se&&(Bt.lightProbeGrid=Se,Li=!0)}if(qn||G!==N){w.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),xe.setValue(B,"projectionMatrix",N.projectionMatrix),xe.setValue(B,"viewMatrix",N.matrixWorldInverse);let Di=xe.map.cameraPosition;Di!==void 0&&Di.setValue(B,q.setFromMatrixPosition(N.matrixWorld)),L.logarithmicDepthBuffer&&xe.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&xe.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),G!==N&&(G=N,Li=!0,Ms=!0)}if(Bt.needsLights&&(sn.state.sunShadowMap.length>0&&xe.setValue(B,"sunShadowMap",sn.state.sunShadowMap,W),sn.state.directionalShadowMap.length>0&&xe.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,W),sn.state.spotShadowMap.length>0&&xe.setValue(B,"spotShadowMap",sn.state.spotShadowMap,W),sn.state.pointShadowMap.length>0&&xe.setValue(B,"pointShadowMap",sn.state.pointShadowMap,W)),lt.isSkinnedMesh){xe.setOptional(B,lt,"bindMatrix"),xe.setOptional(B,lt,"bindMatrixInverse");let Se=lt.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),xe.setValue(B,"boneTexture",Se.boneTexture,W))}lt.isBatchedMesh&&(xe.setOptional(B,lt,"batchingTexture"),xe.setValue(B,"batchingTexture",lt._matricesTexture,W),xe.setOptional(B,lt,"batchingIdTexture"),xe.setValue(B,"batchingIdTexture",lt._indirectTexture,W),xe.setOptional(B,lt,"batchingColorTexture"),lt._colorsTexture!==null&&xe.setValue(B,"batchingColorTexture",lt._colorsTexture,W));let Ni=mt.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&$.update(lt,mt,Sn),(Li||Bt.receiveShadow!==lt.receiveShadow)&&(Bt.receiveShadow=lt.receiveShadow,xe.setValue(B,"receiveShadow",lt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&J.environment!==null&&(Pe.envMapIntensity.value=J.environmentIntensity),Pe.dfgLUT!==void 0&&(Pe.dfgLUT.value=a_()),Li){if(xe.setValue(B,"toneMappingExposure",A.toneMappingExposure),Bt.needsLights&&hp(Pe,Ms),Ot&&at.fog===!0&&Mt.refreshFogUniforms(Pe,Ot),Mt.refreshMaterialUniforms(Pe,at,rt,Q,T.state.transmissionRenderTarget[N.id]),Bt.needsLights&&Bt.lightProbeGrid){let Se=Bt.lightProbeGrid;Pe.probesSH.value=Se.texture,Pe.probesMin.value.copy(Se.boundingBox.min),Pe.probesMax.value.copy(Se.boundingBox.max),Pe.probesResolution.value.copy(Se.resolution)}hr.upload(B,yu(Bt),Pe,W)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(hr.upload(B,yu(Bt),Pe,W),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&xe.setValue(B,"center",lt.center),xe.setValue(B,"modelViewMatrix",lt.modelViewMatrix),xe.setValue(B,"normalMatrix",lt.normalMatrix),xe.setValue(B,"modelMatrix",lt.matrixWorld),at.uniformsGroups!==void 0){let Se=at.uniformsGroups;for(let Di=0,bs=Se.length;Di<bs;Di++){let vu=Se[Di];Et.update(vu,Sn),Et.bind(vu,Sn)}}return Sn}function hp(N,J){N.ambientLightColor.needsUpdate=J,N.lightProbe.needsUpdate=J,N.sunLights.needsUpdate=J,N.sunLightShadows.needsUpdate=J,N.directionalLights.needsUpdate=J,N.directionalLightShadows.needsUpdate=J,N.pointLights.needsUpdate=J,N.pointLightShadows.needsUpdate=J,N.spotLights.needsUpdate=J,N.spotLightShadows.needsUpdate=J,N.rectAreaLights.needsUpdate=J,N.hemisphereLights.needsUpdate=J}function up(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(N,J,mt){let at=nt.get(N);at.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),nt.get(N.texture).__webglTexture=J,nt.get(N.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:mt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,J){let mt=nt.get(N);mt.__webglFramebuffer=J,mt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(N,J=0,mt=0){Y=N,k=J,O=mt;let at=null,lt=!1,Ot=!1;if(N){let Dt=nt.get(N);if(Dt.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(B.FRAMEBUFFER,Dt.__webglFramebuffer),H.copy(N.viewport),st.copy(N.scissor),ct=N.scissorTest,w.viewport(H),w.scissor(st),w.setScissorTest(ct),F=-1;return}else if(Dt.__webglFramebuffer===void 0)W.setupRenderTarget(N);else if(Dt.__hasExternalTextures)W.rebindTextures(N,nt.get(N.texture).__webglTexture,nt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let ee=N.depthTexture;if(Dt.__boundDepthTexture!==ee){if(ee!==null&&nt.has(ee)&&(N.width!==ee.image.width||N.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(N)}}let zt=N.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ot=!0);let Gt=nt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Gt[J])?at=Gt[J][mt]:at=Gt[J],lt=!0):N.samples>0&&W.useMultisampledRTT(N)===!1?at=nt.get(N).__webglMultisampledFramebuffer:Array.isArray(Gt)?at=Gt[mt]:at=Gt,H.copy(N.viewport),st.copy(N.scissor),ct=N.scissorTest}else H.copy(Rt).multiplyScalar(rt).floor(),st.copy(et).multiplyScalar(rt).floor(),ct=ot;if(mt!==0&&(at=I),w.bindFramebuffer(B.FRAMEBUFFER,at)&&w.drawBuffers(N,at),w.viewport(H),w.scissor(st),w.setScissorTest(ct),lt){let Dt=nt.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+J,Dt.__webglTexture,mt)}else if(Ot){let Dt=J;for(let zt=0;zt<N.textures.length;zt++){let Gt=nt.get(N.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,mt,Dt)}}else if(N!==null&&mt!==0){let Dt=nt.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dt.__webglTexture,mt)}F=-1};function _u(N){let J=nt.get(N);return(J.__readFormat!==N.format||J.__readType!==N.type)&&(J.__readFormat=N.format,J.__readType=N.type,J.__formatReadable=L.textureFormatReadable(N.format),J.__typeReadable=L.textureTypeReadable(N.type)),J}this.readRenderTargetPixels=function(N,J,mt,at,lt,Ot,kt,Dt=0){if(!(N&&N.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),zt){w.bindFramebuffer(B.FRAMEBUFFER,zt);try{let Gt=N.textures[Dt],ee=Gt.format,oe=Gt.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt);let Vt=_u(Gt);if(Vt.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=N.width-at&&mt>=0&&mt<=N.height-lt&&B.readPixels(J,mt,at,lt,It.convert(ee),It.convert(oe),Ot)}finally{let Gt=Y!==null?nt.get(Y).__webglFramebuffer:null;w.bindFramebuffer(B.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(N,J,mt,at,lt,Ot,kt,Dt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt]),zt)if(J>=0&&J<=N.width-at&&mt>=0&&mt<=N.height-lt){w.bindFramebuffer(B.FRAMEBUFFER,zt);let Gt=N.textures[Dt],ee=Gt.format,oe=Gt.type;N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Dt);let Vt=_u(Gt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.bufferData(B.PIXEL_PACK_BUFFER,Ot.byteLength,B.STREAM_READ),B.readPixels(J,mt,at,lt,It.convert(ee),It.convert(oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let De=Y!==null?nt.get(Y).__webglFramebuffer:null;w.bindFramebuffer(B.FRAMEBUFFER,De);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vf(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,de),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ot),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(de),B.deleteSync(we),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,J=null,mt=0){let at=Math.pow(2,-mt),lt=Math.floor(N.image.width*at),Ot=Math.floor(N.image.height*at),kt=J!==null?J.x:0,Dt=J!==null?J.y:0;W.setTexture2D(N,0),B.copyTexSubImage2D(B.TEXTURE_2D,mt,0,0,kt,Dt,lt,Ot),w.unbindTexture()},this.copyTextureToTexture=function(N,J,mt=null,at=null,lt=0,Ot=0){let kt,Dt,zt,Gt,ee,oe,Vt,de,De,we=N.isCompressedTexture?N.mipmaps[Ot]:N.image;if(mt!==null)kt=mt.max.x-mt.min.x,Dt=mt.max.y-mt.min.y,zt=mt.isBox3?mt.max.z-mt.min.z:1,Gt=mt.min.x,ee=mt.min.y,oe=mt.isBox3?mt.min.z:0;else{let Pe=Math.pow(2,-lt);kt=Math.floor(we.width*Pe),Dt=Math.floor(we.height*Pe),N.isDataArrayTexture?zt=we.depth:N.isData3DTexture?zt=Math.floor(we.depth*Pe):zt=1,Gt=0,ee=0,oe=0}at!==null?(Vt=at.x,de=at.y,De=at.z):(Vt=0,de=0,De=0);let ve=It.convert(J.format),Ke=It.convert(J.type),Bt;J.isData3DTexture?(W.setTexture3D(J,0),Bt=B.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(W.setTexture2DArray(J,0),Bt=B.TEXTURE_2D_ARRAY):(W.setTexture2D(J,0),Bt=B.TEXTURE_2D),w.activeTexture(B.TEXTURE0),w.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,J.flipY),w.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),w.pixelStorei(B.UNPACK_ALIGNMENT,J.unpackAlignment);let sn=w.getParameter(B.UNPACK_ROW_LENGTH),ce=w.getParameter(B.UNPACK_IMAGE_HEIGHT),Sn=w.getParameter(B.UNPACK_SKIP_PIXELS),qn=w.getParameter(B.UNPACK_SKIP_ROWS),Li=w.getParameter(B.UNPACK_SKIP_IMAGES);w.pixelStorei(B.UNPACK_ROW_LENGTH,we.width),w.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we.height),w.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),w.pixelStorei(B.UNPACK_SKIP_ROWS,ee),w.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);let Ms=N.isDataArrayTexture||N.isData3DTexture,xe=J.isDataArrayTexture||J.isData3DTexture;if(N.isDepthTexture){let Pe=nt.get(N),Ni=nt.get(J),Se=nt.get(Pe.__renderTarget),Di=nt.get(Ni.__renderTarget);w.bindFramebuffer(B.READ_FRAMEBUFFER,Se.__webglFramebuffer),w.bindFramebuffer(B.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let bs=0;bs<zt;bs++)Ms&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nt.get(N).__webglTexture,lt,oe+bs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,nt.get(J).__webglTexture,Ot,De+bs)),B.blitFramebuffer(Gt,ee,kt,Dt,Vt,de,kt,Dt,B.DEPTH_BUFFER_BIT,B.NEAREST);w.bindFramebuffer(B.READ_FRAMEBUFFER,null),w.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(lt!==0||N.isRenderTargetTexture||nt.has(N)){let Pe=nt.get(N),Ni=nt.get(J);w.bindFramebuffer(B.READ_FRAMEBUFFER,P),w.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Se=0;Se<zt;Se++)Ms?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,lt,oe+Se):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,lt),xe?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ni.__webglTexture,Ot,De+Se):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ni.__webglTexture,Ot),lt!==0?B.blitFramebuffer(Gt,ee,kt,Dt,Vt,de,kt,Dt,B.COLOR_BUFFER_BIT,B.NEAREST):xe?B.copyTexSubImage3D(Bt,Ot,Vt,de,De+Se,Gt,ee,kt,Dt):B.copyTexSubImage2D(Bt,Ot,Vt,de,Gt,ee,kt,Dt);w.bindFramebuffer(B.READ_FRAMEBUFFER,null),w.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xe?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(Bt,Ot,Vt,de,De,kt,Dt,zt,ve,Ke,we.data):J.isCompressedArrayTexture?B.compressedTexSubImage3D(Bt,Ot,Vt,de,De,kt,Dt,zt,ve,we.data):B.texSubImage3D(Bt,Ot,Vt,de,De,kt,Dt,zt,ve,Ke,we):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ot,Vt,de,kt,Dt,ve,Ke,we.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ot,Vt,de,we.width,we.height,ve,we.data):B.texSubImage2D(B.TEXTURE_2D,Ot,Vt,de,kt,Dt,ve,Ke,we);w.pixelStorei(B.UNPACK_ROW_LENGTH,sn),w.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ce),w.pixelStorei(B.UNPACK_SKIP_PIXELS,Sn),w.pixelStorei(B.UNPACK_SKIP_ROWS,qn),w.pixelStorei(B.UNPACK_SKIP_IMAGES,Li),Ot===0&&J.generateMipmaps&&B.generateMipmap(Bt),w.unbindTexture()},this.initRenderTarget=function(N){nt.get(N).__webglFramebuffer===void 0&&W.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?W.setTextureCube(N,0):N.isData3DTexture?W.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?W.setTexture2DArray(N,0):W.setTexture2D(N,0),w.unbindTexture()},this.resetState=function(){k=0,O=0,Y=null,w.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};function mh(r,t){if(t===qc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===or||t===ao){let e=r.getIndex();if(e===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===or)for(let s=1;s<=n;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}function Md(r){let t=new Map,e=new Map,n=r.clone();return bd(r,n,function(i,s){t.set(s,i),e.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=t.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return e.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function bd(r,t,e){e(r,t);for(let n=0;n<r.children.length;n++)bd(r.children[n],t.children[n],e)}var gl=class extends zn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new bh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new Mh(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new yl(e,re.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new yl(e,re.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Uh(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ai.extractUrlBase(t);o=Ai.resolveURL(c,this.path)}else o=Ai.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new us(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(f){e(f),s.manager.itemEnd(t)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ad){try{o[re.KHR_BINARY_GLTF]=new Fh(t)}catch(u){i&&i(u);return}s=JSON.parse(o[re.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gh(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){let u=s.extensionsUsed[f],h=s.extensionsRequired||[];switch(u){case re.KHR_MATERIALS_UNLIT:o[u]=new vh;break;case re.KHR_DRACO_MESH_COMPRESSION:o[u]=new Oh(s,this.dracoLoader);break;case re.KHR_TEXTURE_TRANSFORM:o[u]=new Bh;break;case re.KHR_MESH_QUANTIZATION:o[u]=new kh;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function l_(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}function Ne(r,t,e){let n=r.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var re={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_h=class{constructor(t){this.parser=t,this.name=re.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,f=new Xt(16777215);l.color!==void 0&&f.setRGB(l.color[0],l.color[1],l.color[2],Re);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ei(f),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zr(f),c.distance=u;break;case"spot":c=new jr(f),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},vh=class{constructor(){this.name=re.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(t,e,n){let i=[];t.color=new Xt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Re),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ie))}return Promise.all(i)}},Mh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(s,s)}return Promise.all(i)}},Sh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Th=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];if(e.sheenColor=new Xt(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],Re)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Ie)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Eh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ah=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new Xt().setRGB(s[0],s[1],s[2],Re),Promise.all(i)}},Rh=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_IOR}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Ch=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new Xt().setRGB(s[0],s[1],s[2],Re),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Ie)),Promise.all(i)}},Ph=class{constructor(t){this.parser=t,this.name=re.EXT_MATERIALS_BUMP}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(i)}},Ih=class{constructor(t){this.parser=t,this.name=re.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ne(this.parser,t,this.name)!==null?Xe:null}extendMaterialParams(t,e){let n=Ne(this.parser,t,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Lh=class{constructor(t){this.parser=t,this.name=re.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Nh=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Dh=class{constructor(t){this.parser=t,this.name=re.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},yl=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,f=i.count,u=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,u,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(f*u);return o.decodeGltfBuffer(new Uint8Array(d),f,u,h,i.mode,i.filter),d})})}else return null}},Uh=class{constructor(t){this.name=re.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==An.TRIANGLES&&c.mode!==An.TRIANGLE_STRIP&&c.mode!==An.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(f=>(l[c]=f,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let f=c.pop(),u=f.isGroup?f.children:[f],h=c[0].count,d=[];for(let g of u){let x=new Yt,y=new Z,m=new me,S=new Z(1,1,1),b=new Or(g.geometry,g.material,h);for(let M=0;M<h;M++)l.TRANSLATION&&y.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&S.fromBufferAttribute(l.SCALE,M),b.setMatrixAt(M,x.compose(y,m,S));let v=null;for(let M in l)if(M==="_COLOR_0"){let T=l[M];b.instanceColor=new _i(T.array,T.itemSize,T.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){let C=b.geometry;v=new Je,v.name=C.name;for(let p in C.attributes)v.setAttribute(p,C.attributes[p]);for(let p in C.morphAttributes)v.morphAttributes[p]=C.morphAttributes[p];C.index!==null&&v.setIndex(C.index),v.morphTargetsRelative=C.morphTargetsRelative;for(let p of C.groups)v.addGroup(p.start,p.count,p.materialIndex);C.boundingBox!==null&&(v.boundingBox=C.boundingBox.clone()),C.boundingSphere!==null&&(v.boundingSphere=C.boundingSphere.clone()),v.drawRange.start=C.drawRange.start,v.drawRange.count=C.drawRange.count,v.userData=Object.assign({},C.userData),b.geometry=v}let T=l[M];v.setAttribute(M,new _i(T.array,T.itemSize,T.normalized))}Ee.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},Ad="glTF",uo=12,Sd={JSON:1313821514,BIN:5130562},Fh=class{constructor(t){this.name=re.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ad)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-uo,s=new DataView(t,uo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Sd.JSON){let c=new Uint8Array(t,uo+o,a);this.content=n.decode(c)}else if(l===Sd.BIN){let c=uo+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Oh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=re.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let f in o){let u=Vh[f]||f.toLowerCase();a[u]=o[f]}for(let f in t.attributes){let u=Vh[f]||f.toLowerCase();if(o[f]!==void 0){let h=n.accessors[t.attributes[f]],d=dr[h.componentType];c[u]=d.name,l[u]=h.normalized===!0}}return e.getDependency("bufferView",s).then(function(f){return new Promise(function(u,h){i.decodeDracoFile(f,function(d){for(let g in d.attributes){let x=d.attributes[g],y=l[g];y!==void 0&&(x.normalized=y)}u(d)},a,c,Re,h)})})}},Bh=class{constructor(){this.name=re.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),i=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*i,t.offset.x,-t.repeat.x*i,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},kh=class{constructor(){this.name=re.KHR_MESH_QUANTIZATION}},xl=class extends Jn{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,f=i-e,u=(n-e)/f,h=u*u,d=h*u,g=t*c,x=g-c,y=-2*d+3*h,m=d-h,S=1-y,b=m-h+u;for(let v=0;v!==a;v++){let M=o[x+v+a],T=o[x+v+l]*f,C=o[g+v+a],p=o[g+v]*f;s[v]=S*M+b*T+y*C+m*p}return s}},c_=new me,zh=class extends xl{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return c_.fromArray(s).normalize().toArray(s),s}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wd={9728:Le,9729:ae,9984:wa,9985:nr,9986:ps,9987:dn},Td={33071:Oe,33648:Hi,10497:Tn},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h_={CUBICSPLINE:void 0,LINEAR:os,STEP:rs},yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function u_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ti})),r.DefaultMaterial}function ys(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function si(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function f_(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,f=t.length;c<f;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,f=t.length;c<f;c++){let u=t[c];if(n){let h=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(h)}if(i){let h=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let f=c[0],u=c[1],h=c[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=h),r.morphTargetsRelative=!0,r})}function d_(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function p_(r){let t,e=r.extensions&&r.extensions[re.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+xh(e.attributes):t=r.indices+":"+xh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+xh(r.targets[n]);return t}function xh(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Hh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function m_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var g_=new Yt,Gh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new l_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Yr(this.options.manager):this.textureLoader=new $r(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ys(s,a,i),si(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,f]of o.children.entries())s(f,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[re.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ai.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=gh[i.type],a=dr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new _e(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=gh[i.type],c=dr[i.componentType],f=c.BYTES_PER_ELEMENT,u=f*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,y;if(d&&d!==u){let m=Math.floor(h/d),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,b=e.cache.get(S);b||(x=new c(a,m*d,i.count*d/f),b=new Xs(x,d/f),e.cache.add(S,b)),y=new qs(b,l,h%d/f,g)}else a===null?x=new c(i.count*l):x=new c(a,h,i.count*l),y=new _e(x,l,g);if(i.sparse!==void 0){let m=gh.SCALAR,S=dr[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,M=new S(o[1],b,i.sparse.count*m),T=new c(o[2],v,i.sparse.count*l);a!==null&&(y=new _e(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let C=0,p=M.length;C<p;C++){let _=M[C];if(y.setX(_,T[C*l]),l>=2&&y.setY(_,T[C*l+1]),l>=3&&y.setZ(_,T[C*l+2]),l>=4&&y.setW(_,T[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=g}return y})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return f.magFilter=wd[h.magFilter]||ae,f.minFilter=wd[h.minFilter]||dn,f.wrapS=Td[h.wrapS]||Tn,f.wrapT=Td[h.wrapT]||Tn,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==Le&&f.minFilter!==ae,i.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(l).then(function(u){return new Promise(function(h,d){let g=h;e.isImageBitmapLoader===!0&&(g=function(x){let y=new Be(x);y.needsUpdate=!0,h(y)}),e.load(Ai.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),si(u,o),u.userData.mimeType=o.mimeType||m_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=f,f}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[re.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[re.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[re.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zs,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new js,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Mi}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[re.KHR_MATERIALS_UNLIT]){let u=i[re.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Xt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Re),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ie)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=cn);let f=s.alphaMode||yh.OPAQUE;if(f===yh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===yh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==kn&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Jt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==kn&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==kn){let u=s.emissiveFactor;a.emissive=new Xt().setRGB(u[0],u[1],u[2],Re)}return s.emissiveTexture!==void 0&&o!==kn&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ie)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),si(u,s),e.associations.set(u,{materials:t}),s.extensions&&ys(i,u,s),u})}createUniqueName(t){let e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[re.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Ed(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],f=p_(c),u=i[f];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[re.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=Ed(new Je,c,e),c.mode===An.TRIANGLE_STRIP?h=h.then(d=>mh(d,ao)):c.mode===An.TRIANGLE_FAN&&(h=h.then(d=>mh(d,or))),i[f]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let f=o[l].material===void 0?u_(this.cache):this.getDependency("material",o[l].material);a.push(f)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),f=l[l.length-1],u=[];for(let d=0,g=f.length;d<g;d++){let x=f[d],y=o[d],m,S=c[d];if(y.mode===An.TRIANGLES||y.mode===An.TRIANGLE_STRIP||y.mode===An.TRIANGLE_FAN||y.mode===void 0){let b=s.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");b&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=b&&v?new Fr(x,S):new Ae(x,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(y.mode===An.LINES)m=new Br(x,S);else if(y.mode===An.LINE_STRIP)m=new hs(x,S);else if(y.mode===An.LINE_LOOP)m=new kr(x,S);else if(y.mode===An.POINTS)m=new zr(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(m.geometry.morphAttributes).length>0&&d_(m,s),m.name=e.createUniqueName(s.name||"mesh_"+t),si(m,s),y.extensions&&ys(i,m,y),e.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return s.extensions&&ys(i,u[0],s),u[0];let h=new xn;s.extensions&&ys(i,h,s),e.associations.set(h,{meshes:t});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Fe(ar.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Qn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),si(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,f=o.length;c<f;c++){let u=o[c];if(u){a.push(u);let h=new Yt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new cs(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],f=[];for(let u=0,h=i.channels.length;u<h;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,y=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",S)),c.push(g),f.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(f)]).then(function(u){let h=u[0],d=u[1],g=u[2],x=u[3],y=u[4],m=[];for(let b=0,v=h.length;b<v;b++){let M=h[b],T=d[b],C=g[b],p=x[b],_=y[b];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let A=n._createAnimationTracks(M,T,C,p,_);if(A)for(let E=0;E<A.length;E++)m.push(A[E])}let S=new Xr(s,void 0,m);return si(S,i),S})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,f=a.length;c<f;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let f=c[0],u=c[1],h=c[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,g_)});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);if(f.userData.pivot!==void 0&&u.length>0){let d=f.userData.pivot,g=u[0];f.pivot=new Z().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],g.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let f;if(s.isBone===!0?f=new Ys:c.length>1?f=new xn:c.length===1?f=c[0]:f=new Ee,f!==c[0])for(let u=0,h=c.length;u<h;u++)f.add(c[u]);if(s.name&&(f.userData.name=s.name,f.name=o),si(f,s),s.extensions&&ys(n,f,s),s.matrix!==void 0){let u=new Yt;u.fromArray(s.matrix),f.applyMatrix4(u)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(f);i.associations.set(f,{...u})}return i.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new xn;n.name&&(s.name=i.createUniqueName(n.name)),si(s,n),n.extensions&&ys(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let f=0,u=l.length;f<u;f++){let h=l[f];h.parent!==null?s.add(Md(h)):s.add(h)}let c=f=>{let u=new Map;for(let[h,d]of i.associations)(h instanceof un||h instanceof Be)&&u.set(h,d);return f.traverse(h=>{let d=i.associations.get(h);d!=null&&u.set(h,d)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Zi[s.path]===Zi.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let f;switch(Zi[s.path]){case Zi.weights:f=Si;break;case Zi.rotation:f=wi;break;case Zi.translation:case Zi.scale:f=Wi;break;default:n.itemSize===1?f=Si:f=Wi;break}let u=i.interpolation!==void 0?h_[i.interpolation]:os,h=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new f(l[d]+"."+Zi[s.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Hh(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof wi?zh:xl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function y_(r,t,e){let n=t.attributes,i=new _n;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new Z(l[0],l[1],l[2]),new Z(c[0],c[1],c[2])),a.normalized){let f=Hh(dr[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new Z,l=new Z;for(let c=0,f=s.length;c<f;c++){let u=s[c];if(u.POSITION!==void 0){let h=e.json.accessors[u.POSITION],d=h.min,g=h.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),h.normalized){let x=Hh(dr[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Ed(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Vh[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ie.workingColorSpace!==Re&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ie.workingColorSpace}" not supported.`),si(r,t),y_(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?f_(r,t.targets,e):r})}var _l=class extends qr{constructor(t){super(t),this.type=ke}parse(t){let o=function(p,_){switch(p){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},u=function(p,_,A){_=_||1024;let R=p.pos,I=-1,P=0,D="",k=String.fromCharCode.apply(null,new Uint16Array(p.subarray(R,R+128)));for(;0>(I=k.indexOf(`
`))&&P<_&&R<p.byteLength;)D+=k,P+=k.length,R+=128,k=String.fromCharCode.apply(null,new Uint16Array(p.subarray(R,R+128)));return-1<I?(A!==!1&&(p.pos+=P+I+1),D+k.slice(0,I)):!1},h=function(p){let _=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},D,k;for((p.pos>=p.byteLength||!(D=u(p)))&&o(1,"no header found"),(k=D.match(_))||o(3,"bad initial token"),P.valid|=1,P.programtype=k[1],P.string+=D+`
`;D=u(p),D!==!1;){if(P.string+=D+`
`,D.charAt(0)==="#"){P.comments+=D+`
`;continue}if((k=D.match(A))&&(P.gamma=parseFloat(k[1])),(k=D.match(E))&&(P.exposure=parseFloat(k[1])),(k=D.match(R))&&(P.valid|=2,P.format=k[1]),(k=D.match(I))&&(P.valid|=4,P.height=parseInt(k[1],10),P.width=parseInt(k[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},d=function(p,_,A){let E=_;if(E<8||E>32767||p[0]!==2||p[1]!==2||p[2]&128)return new Uint8Array(p);E!==(p[2]<<8|p[3])&&o(3,"wrong scanline width");let R=new Uint8Array(4*_*A);R.length||o(4,"unable to allocate buffer space");let I=0,P=0,D=4*E,k=new Uint8Array(4),O=new Uint8Array(D),Y=A;for(;Y>0&&P<p.byteLength;){P+4>p.byteLength&&o(1),k[0]=p[P++],k[1]=p[P++],k[2]=p[P++],k[3]=p[P++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=E)&&o(3,"bad rgbe scanline format");let F=0,G;for(;F<D&&P<p.byteLength;){G=p[P++];let st=G>128;if(st&&(G-=128),(G===0||F+G>D)&&o(3,"bad scanline data"),st){let ct=p[P++];for(let vt=0;vt<G;vt++)O[F++]=ct}else O.set(p.subarray(P,P+G),F),F+=G,P+=G}let H=E;for(let st=0;st<H;st++){let ct=0;R[I]=O[st+ct],ct+=E,R[I+1]=O[st+ct],ct+=E,R[I+2]=O[st+ct],ct+=E,R[I+3]=O[st+ct],I+=4}Y--}return R},g=function(p,_,A,E){let R=p[_+3],I=Math.pow(2,R-128)/255;A[E+0]=p[_+0]*I,A[E+1]=p[_+1]*I,A[E+2]=p[_+2]*I,A[E+3]=1},x=function(p,_,A,E){let R=p[_+3],I=Math.pow(2,R-128)/255;A[E+0]=$n.toHalfFloat(Math.min(p[_+0]*I,65504)),A[E+1]=$n.toHalfFloat(Math.min(p[_+1]*I,65504)),A[E+2]=$n.toHalfFloat(Math.min(p[_+2]*I,65504)),A[E+3]=$n.toHalfFloat(1)},y=new Uint8Array(t);y.pos=0;let m=h(y),S=m.width,b=m.height,v=d(y.subarray(y.pos),S,b),M,T,C;switch(this.type){case qe:C=v.length/4;let p=new Float32Array(C*4);for(let A=0;A<C;A++)g(v,A*4,p,A*4);M=p,T=qe;break;case ke:C=v.length/4;let _=new Uint16Array(C*4);for(let A=0;A<C;A++)x(v,A*4,_,A*4);M=_,T=ke;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:b,data:M,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T,colorSpace:Re,minFilter:ae,magFilter:ae,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var Mn=Uint8Array,pr=Uint16Array,x_=Int32Array,Rd=new Mn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cd=new Mn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),__=new Mn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Pd=function(r,t){for(var e=new pr(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new x_(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},Id=Pd(Rd,2),Ld=Id.b,v_=Id.r;Ld[28]=258,v_[258]=28;var Nd=Pd(Cd,0),M_=Nd.b,nS=Nd.r,qh=new pr(32768);for(ue=0;ue<32768;++ue)Ci=(ue&43690)>>1|(ue&21845)<<1,Ci=(Ci&52428)>>2|(Ci&13107)<<2,Ci=(Ci&61680)>>4|(Ci&3855)<<4,qh[ue]=((Ci&65280)>>8|(Ci&255)<<8)>>1;var Ci,ue,fo=(function(r,t,e){for(var n=r.length,i=0,s=new pr(t);i<n;++i)r[i]&&++s[r[i]-1];var o=new pr(t);for(i=1;i<t;++i)o[i]=o[i-1]+s[i-1]<<1;var a;if(e){a=new pr(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],f=t-r[i],u=o[r[i]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)a[qh[u]>>l]=c}else for(a=new pr(n),i=0;i<n;++i)r[i]&&(a[i]=qh[o[r[i]-1]++]>>15-r[i]);return a}),po=new Mn(288);for(ue=0;ue<144;++ue)po[ue]=8;var ue;for(ue=144;ue<256;++ue)po[ue]=9;var ue;for(ue=256;ue<280;++ue)po[ue]=7;var ue;for(ue=280;ue<288;++ue)po[ue]=8;var ue,Dd=new Mn(32);for(ue=0;ue<32;++ue)Dd[ue]=5;var ue;var b_=fo(po,9,1);var S_=fo(Dd,5,1),Wh=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},Hn=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Xh=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},w_=function(r){return(r+7)/8|0},T_=function(r,t,e){return(t==null||t<0)&&(t=0),(e==null||e>r.length)&&(e=r.length),new Mn(r.subarray(t,e))};var E_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gn=function(r,t,e){var n=new Error(t||E_[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,Gn),!e)throw n;return n},A_=function(r,t,e,n){var i=r.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new Mn(0);var o=!e,a=o||t.i!=2,l=t.i;o&&(e=new Mn(i*3));var c=function(Rt){var et=e.length;if(Rt>et){var ot=new Mn(Math.max(et*2,Rt));ot.set(e),e=ot}},f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,g=t.d,x=t.m,y=t.n,m=i*8;do{if(!d){f=Hn(r,u,1);var S=Hn(r,u+1,3);if(u+=3,S)if(S==1)d=b_,g=S_,x=9,y=5;else if(S==2){var T=Hn(r,u,31)+257,C=Hn(r,u+10,15)+4,p=T+Hn(r,u+5,31)+1;u+=14;for(var _=new Mn(p),A=new Mn(19),E=0;E<C;++E)A[__[E]]=Hn(r,u+E*3,7);u+=C*3;for(var R=Wh(A),I=(1<<R)-1,P=fo(A,R,1),E=0;E<p;){var D=P[Hn(r,u,I)];u+=D&15;var b=D>>4;if(b<16)_[E++]=b;else{var k=0,O=0;for(b==16?(O=3+Hn(r,u,3),u+=2,k=_[E-1]):b==17?(O=3+Hn(r,u,7),u+=3):b==18&&(O=11+Hn(r,u,127),u+=7);O--;)_[E++]=k}}var Y=_.subarray(0,T),F=_.subarray(T);x=Wh(Y),y=Wh(F),d=fo(Y,x,1),g=fo(F,y,1)}else Gn(1);else{var b=w_(u)+4,v=r[b-4]|r[b-3]<<8,M=b+v;if(M>i){l&&Gn(0);break}a&&c(h+v),e.set(r.subarray(b,M),h),t.b=h+=v,t.p=u=M*8,t.f=f;continue}if(u>m){l&&Gn(0);break}}a&&c(h+131072);for(var G=(1<<x)-1,H=(1<<y)-1,st=u;;st=u){var k=d[Xh(r,u)&G],ct=k>>4;if(u+=k&15,u>m){l&&Gn(0);break}if(k||Gn(2),ct<256)e[h++]=ct;else if(ct==256){st=u,d=null;break}else{var vt=ct-254;if(ct>264){var E=ct-257,wt=Rd[E];vt=Hn(r,u,(1<<wt)-1)+Ld[E],u+=wt}var At=g[Xh(r,u)&H],Q=At>>4;At||Gn(3),u+=At&15;var F=M_[Q];if(Q>3){var wt=Cd[Q];F+=Xh(r,u)&(1<<wt)-1,u+=wt}if(u>m){l&&Gn(0);break}a&&c(h+131072);var rt=h+vt;if(h<F){var bt=s-F,Ct=Math.min(F,rt);for(bt+h<0&&Gn(3);h<Ct;++h)e[h]=n[bt+h]}for(;h<rt;++h)e[h]=e[h-F]}}t.l=d,t.p=st,t.b=h,t.f=f,d&&(f=1,t.m=x,t.d=g,t.n=y)}while(!f);return h!=e.length&&o?T_(e,0,h):e.subarray(0,h)};var R_=new Mn(0);var C_=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&Gn(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},P_=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Ud(r,t){var e=C_(r);return e+8>r.length&&Gn(6,"invalid gzip data"),A_(r.subarray(e,-8),{i:2},t&&t.out||new Mn(P_(r)),t&&t.dictionary)}var I_=typeof TextDecoder<"u"&&new TextDecoder,L_=0;try{I_.decode(R_,{stream:!0}),L_=1}catch{}var Te={soft:[.35,.2,"warm"],happy:[.7,.5,"warm"],love:[.8,.35,"warm"],shy:[.45,.45,"warm"],playful:[.6,.6,"warm"],excited:[.8,.85,"warm"],surprised:[.2,.8,"open"],tired:[0,.1,"low"],worried:[-.4,.5,"low"],sad:[-.6,.25,"sad"],hurt:[-.6,.5,"sad"],crying:[-.85,.6,"sad"],pouty:[-.2,.4,"cross"],annoyed:[-.45,.6,"cross"],angry:[-.75,.85,"cross"]},N_=[["soft","happy"],["soft","love"],["soft","shy"],["soft","playful"],["soft","worried"],["soft","sad"],["soft","tired"],["soft","surprised"],["soft","pouty"],["happy","love"],["happy","playful"],["happy","excited"],["happy","shy"],["happy","surprised"],["love","shy"],["playful","shy"],["playful","excited"],["playful","pouty"],["excited","surprised"],["surprised","worried"],["worried","sad"],["worried","hurt"],["worried","annoyed"],["worried","tired"],["tired","sad"],["sad","hurt"],["sad","crying"],["sad","pouty"],["hurt","crying"],["hurt","annoyed"],["hurt","angry"],["hurt","pouty"],["pouty","annoyed"],["annoyed","angry"]],vl={};for(let r of Object.keys(Te))vl[r]=new Set;for(let[r,t]of N_)vl[r].add(t),vl[t].add(r);var mr={grin:2.5,smile:3,giggle:1.2,laugh:1.8,smirk:1.5,wink:.5,sigh:3.5,gasp:.8,eyeroll:1,sniffle:.6},Yh={grin:{cross:"smirk",sad:"smile",low:"smile"},giggle:{cross:"smirk",sad:"smile",low:"smile"},laugh:{cross:"smirk"},wink:{cross:null,sad:null,low:null,open:null},smirk:{sad:null},eyeroll:{sad:null,low:null}},Fd={grin:"happy",smile:"soft",giggle:"playful",laugh:"happy",smirk:"playful",wink:"playful",gasp:"surprised",sniffle:"sad",blush:"shy"},D_={smiling:"smile",smiles:"smile",grins:"grin",grinning:"grin",giggles:"giggle",giggling:"giggle",laughs:"laugh",laughing:"laugh",smirks:"smirk",smirking:"smirk",winks:"wink",winking:"wink",sighs:"sigh",sighing:"sigh",gasps:"gasp","eye roll":"eyeroll","eye-roll":"eyeroll","rolls eyes":"eyeroll",sniff:"sniffle",sniffles:"sniffle",blushes:"blush",blushing:"blush",teary:"crying",tearful:"crying",tears:"crying",cry:"crying",cries:"crying",sobbing:"crying",weeping:"crying",warm:"soft",calm:"soft",gentle:"soft",neutral:"soft",serious:"soft",tender:"love",loving:"love",cheeky:"playful",teasing:"playful",naughty:"playful",pout:"pouty",pouting:"pouty",sulky:"pouty",naraz:"pouty",irritated:"annoyed",cross:"annoyed",mad:"angry",furious:"angry",upset:"hurt",low:"sad",concerned:"worried",sleepy:"tired",shocked:"surprised"},Bd=new Set([...Object.keys(Te),...Object.keys(mr),"blush"]);function kd(r){let t=String(r||"").toLowerCase().split(/\s+/).filter(Boolean).join(" ");return t=D_[t]||t,Bd.has(t)?t:null}var Ml=1.5,zd=.6,U_=20,F_=90,Kh=.6,O_=.3,B_={sad:45,cross:30},bl={tears:{attack:4,half:90},redness:{attack:12,half:360},blush:{attack:8,half:60},flush:{attack:5,half:60}},go=Object.keys(bl),k_={surprised:.55,annoyed:.75,angry:.8,excited:.8,sad:.93,hurt:.92,crying:.88},z_={crying:{tears:1,redness:.8},hurt:{tears:.35,redness:.25},sad:{tears:.2},shy:{blush:.6},love:{blush:.25},angry:{flush:.7},annoyed:{flush:.3}},V_={loving:"love",playful:"playful",caring:"soft",excited:"excited",pouty:"pouty",tired:"tired",thoughtful:"soft",low:"sad"},H_={playful:"playful",pouty:"pouty",low:"sad",excited:"excited",caring:"soft",loving:"love",thoughtful:"soft"},G_=/(?<=[.!?।…])\s+|\n+/u,W_=[["laugh",/\b(?:haha+\w*|lol|lmao)\b|हाहा|😂|🤣/iu],["giggle",/\b(?:hehe+|hihi+)\b|हेहे|🤭/iu],["sigh",/^\W*(?:uff+|haye|hmm+)\b|^\W*(?:उफ़्फ़|उफ़|हाय|हम्म)/iu],["wink",/😉|😜/u],["blush",/\bsharma\w*|शर्मा|😳|☺|🙈/iu],["gasp",/^\W*(?:omg|oh my god)\b|हे भगवान|😱/iu],["crying",/😭|\bro (?:rahi|padi|di)\b|रो (?:रही|पड़ी|दी)/iu],["pouty",/\bhmph\b|😤|😒|\bkutti\b/iu],["sad",/😢|😔|🥺/u]];function jh(r){return String(r||"").split(G_).map(t=>(t||"").trim()).filter(Boolean)}function Sl(r){return W_.filter(([,t])=>t.test(r||"")).map(([t])=>t)}var Od=r=>String(r).toLowerCase().replace(/[^\p{L}\p{N}\p{M}_]/gu,"");function X_(r,t){let e=(i,s,o,a)=>{let l=0,c=0,f=0,u={};for(let h=i;h<s;h++){let d={};for(let g=o;g<a;g++)if(r[h]===t[g]){let x=(u[g-1]||0)+1;d[g]=x,x>l&&(l=x,c=h-x+1,f=g-x+1)}Object.assign(u,{});for(let g in u)delete u[g];Object.assign(u,d)}return l?l+e(i,c,o,f)+e(c+l,s,f+l,a):0},n=r.length+t.length;return n?2*e(0,r.length,0,t.length)/n:0}var q_=(r,t)=>Math.hypot(Te[r][0]-Te[t][0],Te[r][1]-Te[t][1]);function mo(r,t){if(r===t)return[r];let e={[r]:[0,[r]]},n=[[0,[r]]];for(;n.length;){n.sort((a,l)=>a[0]-l[0]);let[i,s]=n.shift(),o=s[s.length-1];if(o===t)return s;if(!(i>e[o][0]))for(let a of[...vl[o]].sort()){let l=i+1e3+q_(o,a)+([Te[r][2],Te[t][2]].includes(Te[a][2])?0:.5);(!(a in e)||l<e[a][0])&&(e[a]=[l,[...s,a]],n.push([l,[...s,a]]))}}return[r,t]}function Vd(r){let t=r||{},e=parseInt(t.level||1,10)||1;return[V_[t.mood]||"soft",Math.round((.25+.1*Math.min(3,Math.max(1,e)))*100)/100,!!t.residue]}function Hd(r=["soft",.35]){return{t:0,emotion:r[0],intensity:r[1],body:Object.fromEntries(go.map(t=>[t,0]))}}var $i=r=>Math.round(r*1e3)/1e3;function Zh(r,t,e=["soft",.35]){if(!r)return Hd(e);let n=Math.max(0,Number(t)-Number(r.t||0)),i={};for(let c of go)i[c]=$i(Number((r.body||{})[c]||0)*Math.pow(.5,n/bl[c].half));let s=r.emotion in Te?r.emotion:e[0],o=mo(s,e[0]),a=B_[Te[s][2]]||U_;s=o[Math.min(o.length-1,Math.floor(n/a))];let l=Number(r.intensity||e[1]);return l=e[1]+(l-e[1])*Math.pow(.5,n/F_),{t:Number(t),emotion:s,intensity:$i(l),body:i}}function Y_(r){let t=(r.toLowerCase().match(/[aeiouy]+/g)||[]).length,e=(r.match(/[अ-औा-ौ]/g)||[]).length+(r.match(/[क-ह](?![ा-्])/g)||[]).length;return t+e}function $h(r){return Math.round((Math.max(.8,Y_(r)/3.95)+.45)*100)/100}function wl(r,t,e=!1){let n=Object.fromEntries(go.map(i=>[i,0]));for(let[i,s]of Object.entries(z_[r]||{}))n[i]=s*t;return e&&(n.blush=Math.max(n.blush,.8)),n}function Jh(r,t,e){let n={};for(let i of go){let s=r[i]||0,o=t[i]||0;i==="redness"&&(o=Math.max(o,.7*(r.tears||0))),o>s?s=o+(s-o)*Math.exp(-e/bl[i].attack):s=o+(s-o)*Math.pow(.5,e/bl[i].half),n[i]=s}return n}function K_(r,t,e,n=.1){let i={...r},s=Math.max(1,Math.round(e/n));for(let o=0;o<s;o++){let a=o/s,l=t.beats.filter(c=>c.at<=a).pop();i=Jh(i,wl(l.emotion,l.intensity,t.blush),n)}return i}function Gd(r,{prev:t=null,now:e=null,base:n=["soft",.35],residue:i=!1,fallbackMood:s=null,durs:o=null,step:a=Ml}={}){e=e===null?Date.now()/1e3:Number(e);let l=t?Zh(t,e,n):Hd(n),c=JSON.parse(JSON.stringify(l)),f=l.emotion,u=Number(l.intensity),h=[];r.forEach((x,y)=>{let m=(x.cues||[]).filter(I=>Bd.has(I)),S="tag";if(!m.length&&(m=Sl(x.text),S="text",s&&!m.some(I=>I in Te))){let I=H_[s(x.text)||""];I&&I!==n[0]&&m.push(I)}let b=m.find(I=>I in Te)||null,v=m.filter(I=>I in mr),M,T;b?(M=b,T={crying:.8,angry:.75}[b]??(S==="tag"?.65:.45),x.want&&(T=x.want),b===f&&(T=Math.min(1,Math.max(T,u+.1)))):v.length&&Fd[v[0]]||m.includes("blush")?(M=v.length?Fd[v[0]]:"shy",T=.5):(T=Math.max(Math.min(n[1],u),u*(k_[f]??.85)),M=T<O_&&f!==n[0]?mo(f,n[0])[1]:f),i&&Te[M][0]>.3&&(T=Math.min(T,.5));let C=Number(o&&y<o.length?o[y]:$h(x.text)),p=mo(f,M).slice(1),_=(p.length?p:[f]).slice(0,Math.max(1,Math.floor(C/a))),A=_.map((I,P)=>({at:$i(a<Ml?Math.min(P/_.length,P*.85/C):P/_.length),emotion:I,intensity:$i(I===M?T:Math.max(.45,Math.min(T,u)))}));f=A[A.length-1].emotion,u=A[A.length-1].intensity;let E=Te[A[0].emotion][2],R=[];for(let I of v){let P=Yh[I]||{},D=E in P?P[E]:I;D===null||D==="sniffle"&&E!=="sad"&&(l.body.tears||0)<.15||R.push({name:D,peak:D==="laugh"&&E==="sad"?.6:1,was:D!==I?I:null})}h.push({text:x.text,cues:m,how:S,dur:C,beats:A,accents:R,blush:m.includes("blush")&&E!=="cross"}),l.body=K_(l.body,h[h.length-1],C)});let d=h.reduce((x,y)=>x+y.dur,0),g={t:$i(e+d),emotion:f,intensity:$i(u),body:Object.fromEntries(go.map(x=>[x,$i(l.body[x])]))};return{v:1,t:$i(e),rest:[...n],residue:!!i,start:c,sentences:h,end:g}}function Wd(r,t,e=0){let n=t.map(Od),i=[],s=e;for(let o of jh(r)){let a=Od(o),l=0,c=-1;for(let f=s;f<t.length;f++){let u=a&&n[f]?X_(a,n[f]):0;u>l&&(l=u,c=f)}c>=0&&l>=.5&&(i.push(c),s=c+1)}return i}var $t=(r,t)=>new RegExp(`(?<![\\p{L}\\p{M}])(?:${r})(?![\\p{L}\\p{M}])${t?"|"+t:""}`,"iu"),j_=[[["namaste"],$t("namaste?y?|namaskar|pranaam|pranam","\u0928\u092E\u0938\u094D\u0924\u0947|\u0928\u092E\u0938\u094D\u0915\u093E\u0930|\u092A\u094D\u0930\u0923\u093E\u092E"),{every:60}],[["wave"],$t("bye+|bye bye|good ?night|see you|see ya|ta-?ta|phir milte|milte hain|shubh raatri","\u092C\u093E\u092F|\u0917\u0941\u0921 ?\u0928\u093E\u0907\u091F|\u0936\u0941\u092D \u0930\u093E\u0924\u094D\u0930\u093F|\u092B\u093F\u0930 \u092E\u093F\u0932\u0924\u0947|\u092E\u093F\u0932\u0924\u0947 \u0939\u0948\u0902"),{every:20,low:1}],[["wave"],/^\W*(?:hi+|hey+ (?:you|there|jaan|baby|babe)|hello+|good (?:morning|evening|afternoon))(?![\p{L}])|^\W*(?:हेलो|हैलो|हाय|गुड मॉर्निंग)/iu,{every:150}],[["kiss"],$t("mu+a+h+|kiss(?:es)?|chumm?[aiy]+|pappi","\u092E\u0941\u0906\u0939|\u091A\u0941\u092E\u094D\u092E\u0940|\u091A\u0941\u092E\u094D\u092E\u093E|\u0915\u093F\u0938 \u0926\u0947|\u{1F618}|\u{1F48B}"),{every:40}],[["clap","yay"],$t("congrat\\w*|well done|shaa?baa?sh|badhai|mubarak|proud of you|you did it|bravo|good job","\u092C\u0927\u093E\u0908|\u0936\u093E\u092C\u093E\u0936|\u092E\u0941\u092C\u093E\u0930\u0915"),{every:25}],[["luck"],$t("good luck|all the best|fingers crossed|best of luck","\u0911\u0932 \u0926 \u092C\u0947\u0938\u094D\u091F|\u0917\u0941\u0921 \u0932\u0915"),{every:30}],[["please"],$t("sorry|maaf\\w*|forgive me|my bad|galti ho gayi","\u0938\u0949\u0930\u0940|\u092E\u093E\u092B\u093C|\u092E\u093E\u092B"),{low:1,every:30}],[["please"],$t("please+|plea?se|plz+|pretty please|maan jao|maan ja na","\u092A\u094D\u0932\u0940\u091C\u093C|\u092A\u094D\u0932\u0940\u091C|\u092E\u093E\u0928 \u091C\u093E\u0913|\u092E\u093E\u0928 \u091C\u093E"),{low:1,every:30}],[["touched"],$t("(?:love|miss(?:ed)?|missing|adore) (?:you|u)|aww+|so sweet|pya+r|yaad aa\\w*|dil se|means a lot|meri jaan|mere paas","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906|\u0926\u093F\u0932 \u0938\u0947|\u0906\u0908 \u0932\u0935|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928"),{low:1,every:22}],[["cheeks","shy"],$t("sharma\\w*|blush\\w*|embarrass\\w*|sharam|you'?re making me|aise mat dekh\\w*|stop teasing|chhedo mat|chhed rahe","\u0936\u0930\u094D\u092E|\u0910\u0938\u0947 \u092E\u0924 \u0926\u0947\u0916|\u091B\u0947\u0921\u093C"),{every:22}],[["touched","cheeks"],$t("so cute|handsome|you'?re (?:so |really |the )?(?:cute|sweet|best|amazing)|kitne (?:cute|pyaa?re|acche|achhe)|cutie|cute ho","\u0915\u093F\u0924\u0928\u0947 \u092A\u094D\u092F\u093E\u0930\u0947|\u0915\u093F\u0924\u0928\u0947 \u0905\u091A\u094D\u091B\u0947|\u0939\u0948\u0902\u0921\u0938\u092E|\u0915\u094D\u092F\u0942\u091F"),{every:25}],[["shh"],$t("shh+|secret|kisi ko mat|don'?t tell|between us|raaz|chupke","\u0915\u093F\u0938\u0940 \u0915\u094B \u092E\u0924|\u0930\u093E\u091C\u093C|\u0938\u0940\u0915\u094D\u0930\u0947\u091F|\u091A\u0941\u092A\u0915\u0947"),{every:30}],[["yay","clap"],$t("ya+y+|wo+hoo+|hurray|finally|let'?s go|maza aa\\w*|khush (?:ho gayi|hoon|hu)|so happy|can'?t wait|party","\u092E\u091C\u093C\u093E \u0906|\u0916\u0941\u0936 \u0939\u094B \u0917\u0908|\u0916\u0941\u0936 \u0939\u0942\u0901|\u092B\u093E\u0907\u0928\u0932\u0940|\u092A\u093E\u0930\u094D\u091F\u0940"),{every:18}],[["wow"],$t("wo+w+|omg|oh my god|arr?e+ wa+h|wa+h|kya baat|unbelievable|no way|amazing|incredible|itna sab|mind ?blow\\w*","\u0905\u0930\u0947 \u0935\u093E\u0939|\u0935\u093E\u0939|\u0915\u094D\u092F\u093E \u092C\u093E\u0924|\u0913\u090F\u092E\u091C\u0940"),{every:16}],[["facepalm"],$t("oh god|hey bhagwan|uff+o?|not again|seriously|buddhu|pagal ho|hadd hai","\u0939\u0947 \u092D\u0917\u0935\u093E\u0928|\u0909\u092B\u093C|\u0909\u092B|\u092C\u0941\u0926\u094D\u0927\u0942|\u092A\u093E\u0917\u0932 \u0939\u094B|\u0939\u0926 \u0939\u0948"),{every:35}],[["hear"],$t("kya bola|kya kaha|say (?:that |it )?again|didn'?t (?:hear|catch)|come again|phir se bolo|sunai nahin?","\u0915\u094D\u092F\u093E \u092C\u094B\u0932\u093E|\u0915\u094D\u092F\u093E \u0915\u0939\u093E|\u0938\u0941\u0928\u093E\u0908 \u0928\u0939\u0940\u0902|\u092B\u093F\u0930 \u0938\u0947 \u092C\u094B\u0932"),{low:1,every:12}],[["nono"],$t("no no|nahin? nahin?|na na|never|bilkul nahin?|kabhi nahin?|not at all|aisa nahin?|mat kar\\w*|mat socho|no way","\u0928\u0939\u0940\u0902 \u0928\u0939\u0940\u0902|\u092C\u093F\u0932\u094D\u0915\u0941\u0932 \u0928\u0939\u0940\u0902|\u0915\u092D\u0940 \u0928\u0939\u0940\u0902|\u092E\u0924 \u0915\u0930\u094B|\u092E\u0924 \u0938\u094B\u091A\u094B|\u0910\u0938\u093E \u0928\u0939\u0940\u0902"),{low:1,every:16}],[["wait"],$t("wait|ruk(?:o|iye)?|ruk ja\\w*|ek (?:min(?:ute)?|sec(?:ond)?)|hold on|one (?:sec(?:ond)?|minute)|hang on|slow down","\u0930\u0941\u0915\u094B|\u0930\u0941\u0915 \u091C\u093E|\u090F\u0915 \u092E\u093F\u0928\u091F|\u090F\u0915 \u0938\u0947\u0915\u0902\u0921"),{every:18}],[["shrug"],$t("no idea|(?:i )?don'?t know|not sure|who knows|pata nahin?|kya pata|idk|koi na|whatever|jo bhi","\u092A\u0924\u093E \u0928\u0939\u0940\u0902|\u0915\u094D\u092F\u093E \u092A\u0924\u093E|\u091C\u094B \u092D\u0940"),{low:1,every:12}],[["hmm","think"],/^\W*(?:hm+|umm*|let me (?:think|see)|sochne do|so+ch(?:ti|ne)?)(?![\p{L}])|(?<![\p{L}])(?:soch rahi|maybe|shayad|i wonder)(?![\p{L}])|^\W*हम्म|सोच रही|शायद/iu,{low:1,every:16}],[["idea"],$t("idea|i know|pata hai(?: kya)?|guess what|suno na|sun na|by the way|ek baat|you know what","\u092A\u0924\u093E \u0939\u0948|\u0938\u0941\u0928\u094B \u0928\u093E|\u0938\u0941\u0928 \u0928\u093E|\u090F\u0915 \u092C\u093E\u0924|\u0906\u0907\u0921\u093F\u092F\u093E"),{every:16}],[["little"],$t("thod[aiy]+(?: s[aie])?|a (?:little|bit)|little bit|just a (?:bit|little)|zara(?: s[aie])?|chhot[aiu]\\w*|tiny|slightly","\u0925\u094B\u0921\u093C|\u091C\u093C\u0930\u093E|\u091C\u0930\u093E|\u091B\u094B\u091F\u093E|\u091B\u094B\u091F\u0940"),{every:16}],[["phone"],$t("call (?:me|you|karo|karna|kar|karungi|back)|phone (?:kar\\w*|pe)","\u0915\u0949\u0932 \u0915\u0930|\u092B\u093C\u094B\u0928 \u0915\u0930|\u092B\u094B\u0928 \u0915\u0930"),{every:30}],[["eat"],$t("eat(?:ing|en)?|food|khana+|kha(?:ya|o|le|liya|ye|yi)|lunch|dinner|breakfast|nashta|hungry|bhook\\w*|pizza|biryani|momos","\u0916\u093E\u0928\u093E|\u0916\u093E\u092F\u093E|\u0916\u093E\u0913|\u0916\u093E \u0932\u0947|\u0916\u093E \u0932\u094B|\u092D\u0942\u0916|\u0928\u093E\u0936\u094D\u0924\u093E|\u0932\u0902\u091A|\u0921\u093F\u0928\u0930"),{every:30,p:.8}],[["hot"],$t("garmi|so hot|hot (?:today|day|weather)|spicy|mirchi|pasina","\u0917\u0930\u094D\u092E\u0940|\u092E\u093F\u0930\u094D\u091A\u0940|\u092A\u0938\u0940\u0928\u093E"),{every:40}],[["yawn"],$t("(?:mujhe|i'?m|so|bahut) (?:neend|sleepy|tired)|neend aa\\w*|sleepy|yawn\\w*","\u0928\u0940\u0902\u0926 \u0906|\u092E\u0941\u091D\u0947 \u0928\u0940\u0902\u0926"),{low:1,every:60}],[["touched"],$t("so ja(?:o|na)|sleep well|rest kar\\w*|take rest|aaram|sweet dreams|soya karo","\u0938\u094B \u091C\u093E\u0913|\u0906\u0930\u093E\u092E|\u0938\u094D\u0935\u0940\u091F \u0921\u094D\u0930\u0940\u092E"),{low:1,every:40}],[["type"],$t("typing|cod(?:e|ing)|laptop|email|office|slack|meeting\\w*|deadline|kaam (?:kar|hai|kaisa|khatam)\\w*","\u0932\u0948\u092A\u091F\u0949\u092A|\u0911\u092B\u093F\u0938|\u092E\u0940\u091F\u093F\u0902\u0917|\u0915\u093E\u092E \u0915\u0930|\u0915\u093E\u092E \u0915\u0948\u0938\u093E"),{every:45,p:.6}],[["write"],$t("note (?:kar|down)\\w*|likh\\w*|write|list|remind\\w*","\u0932\u093F\u0916|\u0928\u094B\u091F \u0915\u0930"),{every:45,p:.6}],[["thumbs","okay"],/^\W*(?:perfect|great|done|nice|sure|deal|got it|ho gaya|set hai|mast|badhiya|superb?|awesome)(?![\p{L}])|^\W*(?:हो गया|बढ़िया|मस्त)/iu,{every:14}],[["okay","thumbs"],/^\W*(?:ok(?:ay)?|okie|theek hai|thik hai|sahi hai|no problem|koi baat nahin?)(?![\p{L}])|^\W*(?:ठीक है|सही है|कोई बात नहीं|ओके)/iu,{every:14,p:.6}],[["come"],$t("batao(?: na)?|bata(?: na)?|bolo(?: na)?|tell me|come (?:here|on|to me)|idhar aa\\w*|aa ?jao|share karo|i'?m listening","\u092C\u0924\u093E\u0913|\u092C\u094B\u0932\u094B|\u0907\u0927\u0930 \u0906|\u0906 \u091C\u093E\u0913|\u0906\u0913 \u0928\u093E"),{low:1,every:9,p:.75}],[["both"],$t("ya phir|either|or maybe|dono|both|this or that|on (?:the|one) (?:other )?hand","\u092F\u093E \u092B\u093F\u0930|\u0926\u094B\u0928\u094B\u0902"),{every:12}]],Z_=$t("i(?:'?m| am| was| will|'?ll| feel| think| really| want| just|'?ve)|main|maine|mujhe|mera|meri|mere|myself","\u092E\u0948\u0902|\u092E\u0948\u0902\u0928\u0947|\u092E\u0941\u091D\u0947|\u092E\u0947\u0930\u093E|\u092E\u0947\u0930\u0940|\u092E\u0947\u0930\u0947"),$_=$t("you(?:'?re| are| did| can| will| should| have)|tum|tumne|tumhara|tumhari|tumhare|tumhe|tumse|aap|aapne|aapka|aapki","\u0924\u0941\u092E|\u0906\u092A"),J_=/[?？]\s*["'”’)]*\s*$|^\W*(?:what|how|when|who|why|where|which|kya|kaise|kaisa|kaisi|kab|kaun|kitn\w*|kyun?|kahan?)(?![\p{L}])|क्या|कैसे|कैसा|कब |कौन|कितन|क्यों|कहाँ|कहां/iu,Q_=/^\W*(?:ha+n+(?: ?ha+n+)*|yes+|yeah|yep|yup|ji|bilkul|exactly|of course|absolutely|right|sahi|sach|true)(?![\p{L}])|^\W*(?:हाँ|हां|जी|बिल्कुल|सही|सच)/iu,tv=/^\W*(?:no+|nope|nah+i?n?|not really|na)(?![\p{L}])|^\W*(?:नहीं|ना )/iu,ev=$t("so|very|really|too|always|never|every|best|most|bahu?t|bohot|sabse|itn[aie]|kitn[aie]|hamesha|sirf|only|sach mein|pakka|promise","\u092C\u0939\u0941\u0924|\u0938\u092C\u0938\u0947|\u0907\u0924\u0928\u093E|\u0907\u0924\u0928\u0940|\u0907\u0924\u0928\u0947|\u0939\u092E\u0947\u0936\u093E|\u0938\u093F\u0930\u094D\u092B\u093C|\u0938\u093F\u0930\u094D\u092B|\u092A\u0915\u094D\u0915\u093E|\u0938\u091A \u092E\u0947\u0902"),nv=[["love",$t("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)|meri? jaan|mere jaan|adore","\u092A\u094D\u092F\u093E\u0930|\u092E\u0947\u0930\u0940 \u091C\u093E\u0928|\u092F\u093E\u0926 \u0906")],["excited",$t("ya+y+|wo+w+|amazing|congrat\\w*|badhai|can'?t wait|wa+h|maza aa\\w*|finally|party","\u0935\u093E\u0939|\u092C\u0927\u093E\u0908|\u092E\u091C\u093C\u093E \u0906")],["shy",$t("sharma\\w*|blush\\w*|aww+|aise mat dekh\\w*|sharam","\u0936\u0930\u094D\u092E")],["playful",$t("ha(?:ha)+h?|he(?:he)+|lol|teas\\w*|pagal|buddhu|shaitan|naughty|dramebaaz|chalu|hmph","\u0939\u093E\u0939\u093E|\u0939\u0947\u0939\u0947|\u092A\u093E\u0917\u0932|\u092C\u0941\u0926\u094D\u0927\u0942|\u0936\u0948\u0924\u093E\u0928")],["worried",$t("worr\\w*|darr?\\w*|scared|not (?:okay|ok|well|feeling)|theek nahin?|hospital|tension|fikar|careful|dhyaa?n|are you ok(?:ay)?|kya hua|theek ho|sab theek|stress\\w*|bimar|sick|hurt","\u091A\u093F\u0902\u0924\u093E|\u0921\u0930 |\u0921\u0930 \u0932|\u0920\u0940\u0915 \u0928\u0939\u0940\u0902|\u0924\u092C\u0940\u092F\u0924|\u091F\u0947\u0902\u0936\u0928|\u092B\u093C\u093F\u0915\u094D\u0930|\u0927\u094D\u092F\u093E\u0928|\u0915\u094D\u092F\u093E \u0939\u0941\u0906|\u0920\u0940\u0915 \u0939\u094B|\u092C\u0940\u092E\u093E\u0930")],["sad",$t("sad|udaa?s|dukh\\w*|sorry|bura laga|akel\\w*|lonely|cry\\w*|rona","\u0909\u0926\u093E\u0938|\u0926\u0941\u0916|\u0938\u0949\u0930\u0940|\u092C\u0941\u0930\u093E \u0932\u0917\u093E|\u0905\u0915\u0947\u0932")],["tired",$t("sleepy|neend|tired|thak\\w*|yawn","\u0928\u0940\u0902\u0926|\u0925\u0915")],["pouty",$t("naraz|gussa|kutti|ignor\\w*|bhool gaye|forgot me|jao main","\u0928\u093E\u0930\u093E\u091C\u093C|\u0928\u093E\u0930\u093E\u091C|\u0917\u0941\u0938\u094D\u0938\u093E|\u092D\u0942\u0932 \u0917\u090F")],["happy",$t("happy|khush\\w*|great|mast|accha laga|achha laga|badhiya|proud|glad|nice|perfect|maza","\u0916\u0941\u0936|\u0905\u091A\u094D\u091B\u093E \u0932\u0917\u093E|\u092C\u0922\u093C\u093F\u092F\u093E|\u092E\u0938\u094D\u0924|\u092E\u091C\u093C\u093E")],["surprised",/(?<![\p{L}])(?:no way|omg)(?![\p{L}])|^\W*(?:arr?e+|what|kya|really|seriously|sach ?(?:mein|me|i)?|sacchi|अरे|सच(?: में)?|सच्ची|क्या)\s*[!?？]/iu]],qd=r=>{let t=nv.find(([,e])=>e.test(r));return t?[t[0]]:[]},iu=new Set(["sad","hurt","crying","tired","worried"]),tu=new Set(["annoyed","angry","pouty"]),iv=r=>iu.has(r)?4.5:["excited","happy","playful"].includes(r)?1.5:2.4,sv={warm:[["tell",3],["tell1",4],["low",3],["both",1.5],["me",.6],["clasp",1]],low:[["clasp",4],["tell1",2],["low",1]],cross:[["tell",2],["both",2],["ask",1],["tell1",2]]},rv={warm:[["ask1",4],["ask",3],["come",1.5]],low:[["ask1",3],["clasp",1]],cross:[["ask",4],["ask1",1]]},Xd={soft:["easy","hip","clasp"],happy:["hip","easy","hips"],love:["clasp","behind","easy"],shy:["behind","clasp"],playful:["hip","hips"],excited:["easy","hip"],surprised:["easy"],tired:["easy","clasp"],worried:["clasp","easy"],sad:["clasp","easy"],hurt:["clasp","cross"],crying:["clasp"],pouty:["cross","hips"],annoyed:["cross","hips"],angry:["cross","hips"]},eu={laugh:"laugh",giggle:"laugh",wink:"peace"},ov={think:"think",soft:"soft",ack:"nod",hello:"wave",quiet:"hear",unclear:"hear",language:"hear",night:"wave",bye:"wave"},av=[[$t("love (?:you|u)|pya+r|miss(?:ed|ing)? (?:you|u)","\u092A\u094D\u092F\u093E\u0930|\u092F\u093E\u0926 \u0906"),"love","touched"],[$t("beautiful|pretty|cute|gorgeous|sundar|khoobsurat|hot|sexy|lovely","\u0938\u0941\u0902\u0926\u0930|\u0916\u0942\u092C\u0938\u0942\u0930\u0924|\u092A\u094D\u092F\u093E\u0930\u0940|\u0915\u094D\u092F\u0942\u091F"),"shy","shy"],[$t("got (?:the |a )?(?:job|promotion)|promoted|i won|we won|passed|good news|it worked|ho gaya|selected","\u0939\u094B \u0917\u092F\u093E|\u091C\u0940\u0924 \u0917\u092F\u093E|\u092A\u093E\u0938 \u0939\u094B"),"excited","yay"],[$t("ha(?:ha)+h?|lol|joke|funny","\u0939\u093E\u0939\u093E|\u092E\u091C\u093C\u093E\u0915"),"playful","laugh"],[$t("sad|upset|tired|stressed|lonely|hurt|sick|thak\\w*|udaa?s|bimar|pareshan|bad day|rough day|headache|dard","\u0925\u0915|\u0909\u0926\u093E\u0938|\u092A\u0930\u0947\u0936\u093E\u0928|\u092C\u0940\u092E\u093E\u0930|\u0926\u0930\u094D\u0926|\u0905\u0915\u0947\u0932"),"worried","touched"],[$t("guess what|no way|really|pata hai","\u092A\u0924\u093E \u0939\u0948"),"surprised",null],[$t("hello|hi+|hey+|good morning|namaste","\u0939\u0947\u0932\u094B|\u0939\u093E\u092F|\u0928\u092E\u0938\u094D\u0924\u0947"),"happy","wave"]],lv={soft:[["smile",3,2],["brows",2,1.1],["glance",1,1.3]],happy:[["grin",3,1.9],["scrunch",2,1],["brows",2,1.1]],love:[["melt",3,2],["smile",2,2.2],["bite",1,1.3]],playful:[["scrunch",3,1.1],["smirk",3,1.6],["onebrow",2,1.4],["wink",1,.5],["glance",1,1.2]],excited:[["grin",3,1.8],["brows",2,1],["scrunch",1.5,1]],shy:[["bite",3,1.5],["glance",2,1.4],["melt",1,1.8]],surprised:[["brows",3,1.1],["onebrow",2,1.3]],pouty:[["puff",2,1.2],["glance",2,1.5],["eyeroll",1,1]],annoyed:[["eyeroll",2,1],["onebrow",2,1.4],["puff",1,1.1]],worried:[["press",2,1.3],["melt",1,1.6]],sad:[["press",2,1.5],["melt",1,1.8]],tired:[["melt",1,2]]},nu=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},Tl=class{constructor(t=Math.random){this.rnd=t,this.seg=null,this.plan=[],this.last={},this.recent=[],this.free=0,this.bits=[],this.state="",this.since=0,this.hello=!1,this.stanceAt=-1e9,this.head=[0,0,0],this.face={},this.gaze=null,this.lean=0,this.leanTo=0,this.nodAt=0,this.log=[]}bit(t,e,n={}){this.bits.push({kind:t,t0:e,dur:{nod:520,nods:950,shake:1e3,tilt:1600,lift:700,flash:520,beat:560,away:1100,dip:900}[t]||800,amp:1,...n})}bitsNow(t){let e=this.head=[0,0,0],n=this.face={},i=(s,o)=>{n[s]=(n[s]||0)+o};this.gaze=null,this.push=0,this.bits=this.bits.filter(s=>t<s.t0+s.dur);for(let s of this.bits){let o=(t-s.t0)/s.dur;if(o<0)continue;let a=ri(Math.min(1,o/.25))*ri(Math.min(1,(1-o)/.35)),l=s.amp,c=Math.sin(Math.PI*o);s.kind==="nod"?e[0]+=6*l*c*c-1.2*l*Math.sin(2*Math.PI*o)*a:s.kind==="nods"?e[0]+=5.5*l*Math.max(0,Math.sin(Math.PI*2*o))+3.6*l*Math.max(0,-Math.sin(Math.PI*2*o))*.9+0:s.kind==="shake"?e[1]+=9*l*Math.sin(2*Math.PI*1.75*o)*(1-o)*a*1.3:s.kind==="tilt"?(e[2]+=5.5*l*a*(s.side||1),e[0]+=.8*l*a):s.kind==="lift"?e[0]-=3*l*a:s.kind==="dip"?e[0]+=5*l*a:s.kind==="beat"?(s.how==="lift"?e[0]-=4.6*l*c:s.how==="turn"?(e[1]+=4.4*l*a*s.side,e[2]+=2.6*l*a*s.side,e[0]+=1.6*l*c):e[0]+=6.4*l*c*c,this.push+=l*c,s.fam==="cross"?(i("browDown",.34*l*a),i("noseSneer",.1*l*a)):s.fam==="low"?i("browInnerUp",.34*l*a):(i("browInnerUp",.24*l*a),i(s.side>0?"browOuterUpLeft":"browOuterUpRight",.4*l*a),i(s.side>0?"browOuterUpRight":"browOuterUpLeft",.26*l*a),i("eyeWide",.16*l*a))):s.kind==="glow"&&(i("mouthSmile",.24*l*a),i("cheekSquint",.24*l*a),i("eyeSquint",.06*l*a)),s.brow&&(n.browOuterUp=(n.browOuterUp||0)+.34*s.brow*a,n.browInnerUp=(n.browInnerUp||0)+.22*s.brow*a),s.look&&(this.gaze=[s.look[0]*a,s.look[1]*a])}return e}family(t){return iu.has(t)?"low":tu.has(t)?"cross":"warm"}ok(t,e,n){return e-(this.last[t]??-1e9)>=n*1e3}play(t,e,n,{size:i=1,mirror:s}={}){let o=t.D.emotes[e];return o?(s===void 0&&(s=!(o.use.L&&o.use.R)&&this.rnd()<.35),t.play(e,{size:i,mirror:s}),this.last[e]=n,this.recent=[e,...this.recent].slice(0,4),this.free=n+t.em.dur*1e3,this.log.push([Math.round(n),e]),this.log.length>60&&this.log.shift(),!0):!1}stance(t,e,n,i=!1){if(!i&&n-this.stanceAt<11e3)return;let s=(Xd[e]||Xd.soft).filter(o=>o!==t.st?.name);!s.length||!t.D.stances[s[0]]||(this.stanceAt=n,t.stance(s[Math.floor(this.rnd()*s.length)],{mirror:this.rnd()<.4,time:2.2}))}read(t,e,n,i){let s=t.seg,o=s.tr;if(this.plan=[],!o)return;let a=s.sum||1,l=s.exact?s.read:null,c=s.read?.how.lean||[],f=(s.read?.T||0)/100,u=f?a/f:1,h=0,d=Math.max(0,(this.free-n)/1e3-.5),g=0;o.sentences.forEach((y,m)=>{let S=s.est[m],b=h,v=y.text||"";h+=S;let M=y.beats?.at(-1)||{},T=M.emotion||t.e,C=this.family(T),p=v.split(/\s+/).filter(Boolean).length,_=H=>(l&&H?i.when(l,m,v,H.index):null)??b+he((H&&H.index||0)/Math.max(1,v.length),0,.92)*Math.max(.2,S-.35),A=(H,st,ct=0)=>this.plan.push({at:H,lead:ct,f:st}),E=J_.test(v),R=Q_.exec(v),I=!R&&tv.exec(v),P=ev.exec(v);R?A(_(R),H=>this.bit("nods",H,{amp:C==="low"?.6:1}),.1):I?A(_(I),H=>this.bit("shake",H,{amp:.85}),.1):!c.length&&(b>0||g)&&A(b,H=>this.bit("lift",H,{amp:.6+.5*this.rnd()}),.15),E&&A(b+S*.55,H=>this.bit("tilt",H,{side:this.rnd()<.5?1:-1,amp:1,brow:1.1,dur:Math.max(1200,S*700)})),c.length||(P&&!(R&&P.index<4)?A(_(P),H=>this.bit("nod",H,{amp:.7,brow:C==="low"?.3:.8}),.12):!E&&p>4&&A(b+S*(.4+.3*this.rnd()),H=>this.bit("nod",H,{amp:.5}))),p>7&&this.rnd()<.45&&A(b+.1,H=>this.bit("away",H,{look:[(this.rnd()<.5?-1:1)*(6+4*this.rnd()),2+3*this.rnd()],dur:700+500*this.rnd()}));let D=(.72+.5*Te[T][1])*(C==="low"?.75:1)*(1+.12*(s.act?.[m]||0)),k=c.filter(H=>H[0]/100*u>=b-.05&&H[0]/100*u<b+S-.05),O=this.rnd()<.5?1:-1;k.forEach((H,st)=>{O=-O;let ct=this.rnd(),vt=O;A(H[0]/100*u,wt=>this.bit("beat",wt,{amp:D*H[1],how:R&&st===0||ct<.5?"nod":ct<.72||H&&S<1.2?"lift":"turn",side:vt,fam:C,dur:470+190*this.rnd()}),.2)});let Y=(lv[T]||[]).filter(([H])=>H!==this.small&&(H!=="wink"||this.ok("wink",n+b*1e3,40)));if(Y.length&&!(y.accents||[]).length&&b-(this.smallAt??-9)>2.6&&this.rnd()<.8){let H=nu(Y,this.rnd),st=Y.find(vt=>vt[0]===H)[2],ct=k.length?k.at(-1)[0]/100*u:b+S*.6;this.small=H,this.smallAt=ct,H==="wink"&&(this.last.wink=n+b*1e3),A(ct,vt=>{H==="glance"&&this.bit("away",vt,{look:[(this.rnd()<.5?-1:1)*(9+4*this.rnd()),-2+5*this.rnd()],dur:st*1e3}),t.acc.push({name:H,t0:vt,dur:st*1e3*(.85+.3*this.rnd()),peak:.85+.2*this.rnd()})},.15)}let F=[],G=null;for(let[H,st,ct]of j_){let vt=st.exec(v);if(!vt||C==="low"&&!ct.low||this.rnd()>(ct.p??1))continue;let wt=H.filter(At=>e.D.emotes[At]&&this.ok(At,n+b*1e3,ct.every));if(wt.length){G=[wt[0]===this.recent[0]&&wt[1]||wt[0],_(vt),1];break}}if(!G){for(let H of y.accents||[])if(eu[H.name]&&this.ok(eu[H.name],n,18)&&this.rnd()<.7){G=[eu[H.name],b+.2,1];break}}if(G)F.push(G);else{let H=E?rv:sv,st=(E?.72:p<4?.18:.66)*(C==="low"?.6:1),ct=$_.exec(v),vt=Z_.exec(v);if(this.rnd()<st){let wt=.86+.14*this.rnd();if(!E&&ct&&ct.index<14&&this.ok("you",n,14)&&this.rnd()<.5&&C!=="low")F.push(["you",_(ct),wt]);else if(!E&&vt&&vt.index<14&&this.ok("me",n,14)&&this.rnd()<.45)F.push(["me",_(vt),wt]);else{let At=H[C].filter(([Q])=>e.D.emotes[Q]&&!this.recent.slice(0,2).includes(Q));At.length&&F.push([nu(At,this.rnd),b+Math.min(.55,S*.3),C==="low"?.85:wt])}}S>5.2&&!E&&F.push([nu(H[C],this.rnd),b+S*.62,.9])}for(let[H,st,ct]of F){let vt=e.D.emotes[H];if(!vt)continue;let wt=Math.min(.9,vt.keys[0].t*.85),At=Math.max(0,st-wt),Q=vt.keys.at(-1).t;At<d&&!(G&&At>d-.9)&&(!G||d-At>1.4)||(d=Math.max(At,0)+Q-.55+iv(T)*(G?.4:1),g++,this.recent=[H,...this.recent].slice(0,4),this.plan.push({at:st,lead:wt,hand:H,f:(rt,bt)=>this.play(bt,H,rt,{size:ct})}))}});let x=s.read?.how.ph||[];this.smallAt=-9,x.forEach((y,m)=>{let S=y[1]/100*u,b=((x[m+1]?.[0]??s.read.T+60)-y[1])/100,v=this.family(t.e);this.rnd()<.7&&this.plan.push({at:S,lead:.03,f:(M,T)=>T._blink()}),b>.25&&this.plan.push({at:S,lead:.05,f:M=>{!iu.has(t.e)&&!tu.has(t.e)&&this.bit("glow",M,{amp:.9+.3*this.rnd(),dur:700+Math.min(900,b*900)}),this.rnd()<.4&&this.bit("tilt",M,{amp:.7,side:this.rnd()<.5?1:-1,dur:1500})}}),y[2]>2.2&&v!=="cross"&&this.plan.push({at:S,lead:.3,f:M=>this.bit("lift",M,{amp:.7,brow:.9,dur:760})})}),this.plan.forEach(y=>{y.u=y.at/a,y.by=y.at}),this.plan.sort((y,m)=>y.by-y.lead-(m.by-m.lead))}heard(t,e,n,i){let s=String(t||""),o=av.find(([a])=>a.test(s));this.said=null,o&&(e.goal={e:o[1],x:.55,until:i+7e3},o[2]&&this.ok(o[2],i,25)&&!n.busy&&(this.play(n,o[2],i+1),this.took=i)),this.bit("nod",i+120,{amp:.8})}turn(t,e,n,i){let s=this.state;if(this.state=t,this.since=i,this.did=0,t==="listening")n.busy&&!["wave","namaste"].includes(n.em.name)&&n.ease(),this.bit("tilt",i,{amp:.5,side:this.rnd()<.5?1:-1,dur:2400,brow:.4}),this.nodAt=i+1800+1200*this.rnd(),(["cross","behind"].includes(n.st?.name)||this.rnd()<.3)&&this.stance(n,"soft",i,!tu.has(e.e));else if(t==="thinking"){let o=this.side=this.rnd()<.5?-1:1;this.bit("away",i+260,{look:[9*o,8],dur:1500}),this.bit("tilt",i+260,{side:o,amp:.7,dur:1900,brow:.5})}else t==="speaking"&&n.busy&&["hmm","think","clasp"].includes(n.em.name)?n.ease():t==="idle"&&s==="speaking"&&(this.nodAt=i+2500)}tick(t,e,{F:n,M:i,audio:s,state:o,quiet:a,lips:l}){let c=s&&!s.paused&&!s.ended,f=c?"speaking":o==="opening"?"listening":o==="speaking"?this.state==="speaking"||!this.state?"speaking":"thinking":o||"idle";f!==this.state&&this.turn(f,n,i,t),this.note&&(this.heard(this.note,n,i,t),this.note=null);let u=t-this.since;if(c&&n.seg&&!n.seg.hold&&n.seg!==this.seg){this.seg=n.seg;let h=/desk-prompts\/([a-z]+)-/.exec(n.seg.src||s.currentSrc||s.src||"")?.[1],d=ov[h];!this.hello&&h!=="think"&&h!=="soft"&&h!=="ack"?(this.hello=!0,/namast|नमस्/i.test(n.seg.tr?.sentences?.[0]?.text||"")||this.play(i,"wave",t)):d==="wave"&&this.ok("wave",t,8)?this.play(i,"wave",t):d==="hear"&&this.ok("hear",t,8)?this.play(i,"hear",t):d==="think"?i.busy||this.play(i,"hmm",t):d==="soft"?this.bit("tilt",t,{amp:1,dur:1800,side:1}):d==="nod"&&this.bit("nods",t,{amp:.8}),a||this.stance(i,n.e,t),this.read(n,i,t,l),a&&(this.plan=this.plan.filter(g=>!g.hand))}if(c&&this.plan.length&&this.seg===n.seg){let h=isFinite(s.duration)&&s.duration>0?s.duration:this.seg.sum,d=s.currentTime;for(;this.plan.length;){let g=this.plan[0],x=g.u*h-g.lead;if(d<x)break;this.plan.shift(),d-x<.7&&(!g.hand||!i.busy||i.em.t>i.em.dur-.9||["_rest","hmm","clasp"].includes(i.em.name))&&g.f(t,i)}}f==="listening"?t>this.nodAt&&(this.bit(this.rnd()<.3?"nods":"nod",t,{amp:.45+.35*this.rnd(),brow:this.rnd()<.35?.5:0}),this.nodAt=t+2100+2600*this.rnd(),this.rnd()<.22&&this.bit("tilt",t+300,{side:this.rnd()<.5?1:-1,amp:.7,dur:2600})):f==="thinking"&&!a&&(!this.did&&u>1300&&!i.busy?(this.did=1,this.play(i,this.rnd()<.7?"hmm":"think",t)):this.did===1&&u>8e3&&!i.busy&&(this.did=2,this.play(i,"hair",t))),this.leanTo=f==="listening"?2.6:f==="thinking"?-.8:0,this.lean+=(this.leanTo-this.lean)*(1-Math.exp(-e/.6)),i.auto=!a&&f==="idle"&&u>6e3,i.auto||(i.nextStance=Math.max(i.nextStance,i.t+5),i.nextFidget=Math.max(i.nextFidget,i.t+4)),this.bitsNow(t)}};var aS=Math.PI/180,he=(r,t,e)=>Math.min(e,Math.max(t,r)),ri=r=>(r=he(r,0,1),r*r*(3-2*r)),gr=(r,t,e)=>r<t?ri(r/t):r>1-e?ri((1-r)/e):1,su={sad:.6,hurt:.55,crying:.45,tired:.6,worried:.8,shy:.8},Yd={giggle:(r,t)=>({h:[-1.2*Math.sin(r*Math.PI*6)*t,0,1.5*t],c:.6*t*Math.abs(Math.sin(r*Math.PI*6))}),laugh:(r,t)=>{let e=Math.abs(Math.sin(r*Math.PI*7));return{h:[(-3-1.2*e)*t,0,2*t],c:1.2*t*e}},smirk:(r,t)=>({h:[0,1.5*t,2*t]}),wink:(r,t)=>({h:[0,0,3*t]}),sigh:(r,t)=>({h:[(r<.4?-1.5*r/.4:-1.5+5*(r-.4)/.6)*t,0,0],c:(r<.4?1.6*r/.4:1.6*(1-(r-.4)/.6))*t}),gasp:(r,t)=>({h:[-2.5*t,0,0],c:.9*t}),eyeroll:(r,t)=>({h:[0,-2.5*t,-2.5*t]}),sniffle:(r,t)=>({h:[-1.5*t,0,0],c:.35*t})},Kd={happy:[0,1],love:[0,-2],shy:[2.5,-3],playful:[0,2.5],tired:[0,1.5],sad:[0,1],hurt:[0,-1],crying:[0,1.5],pouty:[-3,-1.5],annoyed:[-1.5,0]},cv={relieved:"soft",thinking:"soft",celebrate:"excited",sleepy:"tired",confused:"worried",dizzy:"surprised",listening:"soft",idle:"soft",serious:"soft"},hv={excited:"excited",happy:"happy",sad:"sad"},uv=(r,t)=>{let e=r.reduce((n,[,i])=>n+i,0)*t();for(let[n,i]of r)if((e-=i)<=0)return n;return r[0][0]},El=class{constructor(t=Math.random){this.rnd=t,this.past=[],this.base=["soft",.35],this.residue=!1,this.e=this.from="soft",this.tc=-1e9,this.x=.35,this.w=1,this.lastStep=0,this.body={tears:0,redness:0,blush:0,flush:0},this.seg=null,this.acc=[],this.clips=new Map,this.final=null,this.goal=null,this.idleSince=performance.now(),this.home=null}setMood(t){let e=Vd(t);this.base=[e[0],e[1]],this.residue=e[2]}state(t){return{t,emotion:this.e,intensity:this.x,body:{...this.body}}}event(t){if(t.type==="audio"&&t.url){try{this.clips.set(new URL(t.url,location.href).href,{text:t.text||"",face:t.face||null,mood:t.mood||""})}catch{}this.clips.size>30&&this.clips.delete(this.clips.keys().next().value)}else t.type==="final"&&(this.final={text:t.text||"",face:t.face||null})}parsed(t,e){if(e&&e.length)return e.map(([i,s])=>({text:i,cues:s||[]}));let n=this.final?.face;if(n&&n.length){let i=Wd(t,n.map(s=>s[0]));if(i.length)return i.map(s=>({text:n[s][0],cues:n[s][1]||[]}))}return jh(t).map(i=>({text:i,cues:Sl(i).length?[]:qd(i)}))}colour(t,e,n,i,s){let o=n.slice(0,e).reverse().find(c=>c.e)?.e||(this.x>.4?this.e:"soft"),a=Te[o][2],l=hv[i];if(!l){let c=o==="worried"&&e>0;if(i==="serious"||a!=="warm"&&a!=="open"&&!c||Te[this.base[0]][2]!=="warm")return;let f=/[?？]/.test(t.text),u=/!/.test(t.text),h=this.past.slice(0,2),d=c?{love:3,soft:2}:s>.8?{happy:3,playful:2.4,excited:u||s>1.6?2:.5}:s<-.8?{love:3,soft:2,shy:.5}:{soft:2,happy:2+(u?2:0),love:f?.8:1.8,playful:f?2:1.4};l=uv(Object.entries(d).map(([g,x])=>[g,h.includes(g)?x*.3:x]),this.rnd)}t.cues=[l,...t.cues||[]],t.e=l,t.want=he(.5+.09*s+(/!/.test(t.text)?.06:0),.4,.75),this.past.unshift(l),this.past.length=Math.min(3,this.past.length)}clip(t,e,n){let i=this.clips.get(t.currentSrc||t.src)||{text:""},s=this.parsed(i.text,i.face);if(!s.length){this.seg={audio:t,tr:null};return}let o=n?.read(t)||null,a=isFinite(t.duration)&&t.duration>0?t.duration:o?o.T/100:0,l=o&&a?n.starts(o,s.map(x=>x.text)):null,c=l&&l.every(x=>x!==null)&&l.every((x,y)=>!y||x>l[y-1])&&l.at(-1)<a?l.map((x,y)=>(l[y+1]??a)-x):null,f=c||s.map(x=>$h(x.text)),u=f.reduce((x,y)=>x+y,0)||1,h=0;s.forEach((x,y)=>{let m=h/u*(a||u)*100,S=m+f[y]/u*(a||u)*100,b=(o?.how.ph||[]).filter(M=>M[1]>m+8&&M[0]<S-8),v=b.reduce((M,T)=>M+T[1]-T[0],0);h+=f[y],x.act=v?b.reduce((M,T)=>M+T[3]*(T[1]-T[0]),0)/v:0,x.e=x.cues.find(M=>M in Te)||Sl(x.text).find(M=>M in Te)||null,x.e?x.act>.3&&(x.want=x.cues.includes(x.e)?he(.65+.08*x.act,.6,.85):void 0):this.colour(x,y,s,i.mood,x.act)});let d=Gd(s,{step:.75,durs:c,prev:this.state(e/1e3),now:e/1e3,base:this.base,residue:this.residue}),g=d.sentences.map(x=>x.dur);this.seg={audio:t,tr:d,est:g,sum:g.reduce((x,y)=>x+y,0)||1,i:-1,read:o,exact:!!c,act:s.map(x=>x.act)}}cue(t,e){let n=kd(cv[t]||t);n&&(n in mr?this.accent(n,1,e):n==="blush"?this.goal={e:"shy",x:.5,until:e+5e3,blush:!0}:this.seg?.tr||(this.goal={e:n,x:.5,until:e+6e3}))}accent(t,e,n){let i=Te[this.e][2],s=Yh[t]||{},o=i in s?s[i]:t;o&&this.acc.push({name:o,t0:n,dur:(mr[o]||1)*1e3,peak:e})}tick(t,e,n,i=null){if(n&&!n.paused&&!n.ended&&(!this.seg||this.seg.audio!==n||(n.currentSrc||n.src)!==this.seg.src)&&(this.seg={audio:n,tr:null,hold:!0,src:n.currentSrc||n.src}),this.seg?.hold&&!(i&&i.waiting(this.seg.audio))){let u=this.seg.src;this.clip(this.seg.audio,e,i),this.seg.src=u}let s=this.e,o=this.x,a=!1,l=this.seg?.audio,c=l&&!l.paused&&!l.ended;if(c&&this.seg.tr){let u=this.seg,h=isFinite(l.duration)&&l.duration>0?l.duration:u.sum,d=l.currentTime/h*u.sum,g=0,x=0;for(;g<u.est.length-1&&x+u.est[g]<=d;)x+=u.est[g],g++;let y=u.tr.sentences[g],m=he((d-x)/(u.est[g]||1),0,1),S=y.beats.filter(b=>b.at<=m).pop()||y.beats[0];if(g!==u.i){u.i=g;for(let b of y.accents)this.acc.push({name:b.name,t0:e,dur:(mr[b.name]||1)*1e3,peak:b.peak})}s=S.emotion,o=S.intensity,a=!!y.blush,this.idleSince=e,this.home=null,this.goal=null}else{if(this.seg&&!c&&e-this.idleSince>600&&(this.seg=null),c&&(this.idleSince=e),!this.home&&e-this.idleSince>1500&&(this.home=this.state(e/1e3)),this.goal&&e<this.goal.until)s=this.goal.e,o=this.goal.x,a=!!this.goal.blush;else if(this.home){let u=Zh(this.home,e/1e3,this.base);s=u.emotion,o=u.intensity,this.goal=null}s!==this.e&&(s=e-this.lastStep>=Ml*1e3?mo(this.e,s)[1]:this.e)}s!==this.e&&(this.from=this.e,this.tc=e,this.e=s,this.lastStep=e),this.x+=he(o-this.x,-Kh*t,Kh*t),this.w=ri((e-this.tc)/(zd*1e3));let f=wl(this.e,this.x,a);if(this.from!==this.e&&this.w<1){let u=wl(this.from,this.x);for(let h in f)f[h]=this.w*f[h]+(1-this.w)*u[h]}this.body=Jh(this.body,f,t),this.acc=this.acc.filter(u=>e-u.t0<u.dur)}};var oi=Math.PI*2,ru=r=>r-oi*Math.round(r/oi),Al={face:{V:.66,top:.075},waist:{V:1.16,top:.1},full:{V:0,top:0}},Rl=class{constructor(t){this.K=t,this.v=this.read(),this.s=null,this.pts=new Map,this.spin=0,this.room=null,this.taps=[]}read(){let t={};try{t=JSON.parse(this.K.get("kosmos.momo.view")||"{}")||{}}catch{}let e=(s,o,a,l=0)=>Number.isFinite(s)?he(s,o,a):l,n=e(t.z,.4,6,1),i=Math.max(0,1-1/n);return{m:Al[t.m]?t.m:"waist",z:n,x:e(t.x,-.3*i,.3*i),y:e(t.y,-1.2*i,1.2*i),t:e(t.t,-Math.PI,Math.PI)}}keep(){clearTimeout(this.saving),this.saving=setTimeout(()=>{this.room||this.K.set("kosmos.momo.view",JSON.stringify({...this.v,t:ru(this.v.t)})),this.K.tell?.()},400)}pick(t){Al[t]&&(this.spin=0,this.v={m:t,z:1,x:0,y:0,t:oi*Math.round(this.v.t/oi)},this.keep())}reset(){this.pick(this.v.m)}enter(t=.36){this.room||(this.room={back:{...this.v},low:t,at:null}),this.v={m:"room",z:1,x:0,y:0,t:oi*Math.round(this.v.t/oi)},this.spin=0}leave(){if(!this.room)return;let t=this.room.back;this.room=null,this.spin=0,this.v={...t,t:t.t+oi*Math.round((this.v.t-t.t)/oi)}}toward(t){this.room&&(this.room.at=t,Object.assign(this.v,{z:1,x:0,y:0}),t&&t.t!==void 0&&(this.v.t=t.t+oi*Math.round((this.v.t-t.t)/oi)),this.spin=0)}base(t,e){if(this.v.m==="room"){let s=this.room?.at,o=this.room?.low||0,a=Math.max(t+.17,.95/e*(1-o)),l=s?Math.max(s.V,s.W/e*(1-o)):a,c=l/(1-o);return[c,(s?s.floor?l/2-s.floor:s.y:t/2+.03)-c*o/2]}let n=Al[this.v.m]||Al.waist;if(this.v.m==="full"){let s=Math.max((t+.02)*1.12,.86/e);return[s,s*.45]}let i=Math.max(n.V,n.V*.46/e*.9);return[i,t+n.top-i/2]}frame(t,e,n,i,s=!1){let o=t.aspect||.46,a=this.v,l=this.pts.size>0,[c,f]=this.base(n,o);!l&&Math.abs(this.spin)>.02&&(a.t+=this.spin*i,this.spin*=Math.exp(-i/.45),Math.abs(this.spin)<=.02&&this.keep());let u=c/a.z,h=ri((1.3-u)/.7),d={V:u,px:a.x,cy:f+a.y,t:a.t},g=this.s||(this.s={x:e.x*.6,...d}),x=s?1:1-Math.exp(-i/(l?.045:.16));g.x+=(e.x*(.35+.5*h)-g.x)*(s?1:1-Math.exp(-i/.9));for(let M in d)g[M]+=(d[M]-g[M])*x;let y=g.V/2/Math.tan(t.fov*Math.PI/360),m=Math.cos(g.t),S=Math.sin(g.t),b=g.x+m*g.px,v=-S*g.px;t.position.set(b+S*y,g.cy+y*.02,v+m*y),t.lookAt(b,g.cy,v),this.now={V:g.V,asp:o,t:ru(g.t)}}hold(t){let e=this.v,n=this.now?.asp||.46,[i,s]=this.base(t,n);e.z=he(e.z,i/2.9,i/.24);let o=i/e.z,a=Math.max(.12,.3-o*n*.12);if(e.x=he(e.x,-a,a),e.y=he(s+e.y,Math.min(.35,s),Math.max(t-.03,s))-s,!this.room){let l=Math.max(0,i-o)/2;e.x=he(e.x,-l*n,l*n),e.y=he(e.y,-l,l)}}bind({on:t,top:e,tap:n,twice:i,down:s}){let o=()=>this.now?this.now.V/innerHeight:.001,a=this.pts,l=()=>{let[h,d]=[...a.values()];return{d:Math.hypot(h.x-d.x,h.y-d.y)||1,a:Math.atan2(d.y-h.y,d.x-h.x),x:(h.x+d.x)/2,y:(h.y+d.y)/2}},c=h=>h.isTrusted!==!1&&t(h),f=h=>{h.stopImmediatePropagation(),h.preventDefault()};addEventListener("pointerdown",h=>{!c(h)||h.button!==void 0&&h.button>0||(f(h),!(a.size>=2)&&(s?.(),a.set(h.pointerId,{x:h.clientX,y:h.clientY}),this.spin=0,a.size===1?this.one={id:h.pointerId,x:h.clientX,y:h.clientY,at:h.timeStamp||performance.now(),moved:!1,vx:0,t:performance.now()}:(this.g={...l(),turn:0,slide:0,mode:""},this.one&&(this.one.moved=!0))))},!0),addEventListener("pointermove",h=>{let d=a.get(h.pointerId);if(!d)return;f(h);let g=h.clientX-d.x,x=h.clientY-d.y;d.x=h.clientX,d.y=h.clientY;let y=this.v,m=o(),S=e();if(a.size===1){let P=this.one;if(!P||P.id!==h.pointerId)return;if(!P.moved){if(Math.hypot(d.x-P.x,d.y-P.y)<9)return;P.moved=!0;return}let D=performance.now(),k=Math.max(4,D-P.t);P.t=D,y.t-=g*.0105,P.vx+=(-g*.0105/k*1e3-P.vx)*.4,this.room&&(y.y+=x*m,this.hold(S));return}let b=this.g,v=l();if(!b)return;let M=y.z,T=!this.room,C=T?0:ru(v.a-b.a),p=v.d/b.d,_=T?0:v.x-b.x,A=T?0:v.y-b.y;b.turn+=C,b.slide+=_,b.grow=(b.grow||1)*p,!b.mode&&(Math.abs(b.turn)>.14||Math.abs(b.slide)>26)?b.mode=Math.abs(Math.log(b.grow))>.16?"zoom":"turn":!b.mode&&Math.abs(Math.log(b.grow))>.1&&(b.mode="zoom"),y.z*=p,this.hold(S);let E=m*innerHeight,R=E*M/y.z,I=(E-R)/innerHeight;b.mode!=="turn"?(y.x+=(v.x-innerWidth/2)*I-_*m,y.y+=-(v.y-innerHeight/2)*I+A*m):(y.t+=-C*1.15-_*.0075,y.y+=A*m),this.hold(S),Object.assign(b,v)},!0);let u=h=>{if(!a.delete(h.pointerId))return;f(h);let d=this.one;if(a.size){this.g=null;let[g,x]=[...a.entries()][0];this.one={id:g,x:x.x,y:x.y,at:0,moved:!0,vx:0,t:performance.now()}}else{if(d&&!d.moved&&h.type==="pointerup"){let g=h.timeStamp||performance.now(),x=this.last,y=this.room?300:320;if(this.last={t:g,x:h.clientX,y:h.clientY},x&&g-x.t<y&&Math.hypot(x.x-h.clientX,x.y-h.clientY)<40)this.last=null,clearTimeout(this.wait),i();else{clearTimeout(this.wait);let m=h.clientX,S=h.clientY,b=g-d.at>600;this.wait=setTimeout(()=>n(m,S,b),y+10)}}else d&&Math.abs(d.vx)>.6&&performance.now()-d.t<60&&(this.spin=he(d.vx,-9,9));this.one=this.g=null,this.keep()}};for(let h of["pointerup","pointercancel"])addEventListener(h,u,!0);for(let h of["blur","pagehide"])addEventListener(h,()=>{a.clear(),this.one=this.g=null})}};var fv={lit:1,wrap:1,ao:1,menv:.15,msharp:!0,hspec:1,henv:2.4,hsat:.5,hcol:1.2,hrough:null,cspec:!0,mrough:.35,menvm:.15,aniso:8};function bn(r,t,e){let n=r.userData.momoHooks||=[];return n.some(i=>i.key===t)||(n.push({key:t,fn:e}),r.onBeforeCompile=i=>{for(let s of n)s.fn(i)},r.customProgramCacheKey=()=>n.map(i=>i.key).join("|"),r.needsUpdate=!0),r}function dv(r){bn(r,"momo-dxl",t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb;
 diffuseColor.rgb = vec3( 0.0 );`)})}var pv=new Set(["phone_Teeth","phone_Mouth","phone_Mouth Cavity"]);function ou(r,t,e){r.envMap=t.environment,r.envMapRotation.copy(t.environmentRotation),r.envMapIntensity=t.environmentIntensity*e}function mv(r,t){bn(r,"momo-skin-"+t,e=>{let n=te.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );",`float nlS = dot( momoSoftN, directLight.direction );
       vec3 w = vec3( 0.50, 0.24, 0.16 ) * ${t.toFixed(3)};
       vec3 lit = vec3( saturate( nlS ) );
       vec3 wr = saturate( ( vec3( nlS ) + w ) / ( 1.0 + w ) );
       vec3 irrD = ( lit + ( wr - lit ) * vec3( 1.0, 0.55, 0.40 ) ) * directLight.color;
       reflectedLight.directDiffuse += irrD * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );`);e.fragmentShader=e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`vec3 momoSoftN;
`+n).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 momoSoftN = normalize( mix( normal, nonPerturbedNormal, 0.55 ) );`)})}function Cl(r,t,e,n={}){let i={...fv,...n},s=t.looks,o=s.lit_mode==="DxL",a=new Set(Object.keys(s.skin)),l=new Set(s.moist),c=new Set(Object.keys(s.hair));return r.traverse(f=>{if(!f.isMesh)return;f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;let u=f.material,h=u.name,d=(s.lit||{})[h],g=d!==void 0&&i.lit>0&&u.emissiveMap;d!==void 0&&(g&&o?(u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):g?(u.color.setScalar(0),u.emissive.setScalar(1),u.emissiveIntensity=d*i.lit):(u.emissive.setScalar(0),u.emissiveMap=null),u.needsUpdate=!0);for(let S of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"])u[S]&&(u[S].anisotropy=i.aniso);a.has(h)&&!g&&mv(u,i.wrap),u.aoMap&&(u.aoMapIntensity=i.ao),l.has(h)&&(f.castShadow=!1,Object.assign(u,{transparent:!0,blending:Qr,depthWrite:!1}),u.color.set(0),u.roughness=.04,ou(u,e,i.menv),i.msharp&&bn(u,"momo-moist-sharp",S=>{S.fragmentShader=S.fragmentShader.replace("#include <lights_physical_fragment>",te.lights_physical_fragment.replace("material.roughness += geometryRoughness;",""))})),pv.has(h)&&(u.roughnessMap=null,u.roughness=i.mrough,ou(u,e,i.menvm),u.needsUpdate=!0),(c.has(h)||s.cloth.includes(h))&&(u.side=cn);let x=(s.alpha||{})[h];x==="clip"&&Object.assign(u,{transparent:!1,alphaTest:.5,depthWrite:!0}),x==="cover"&&Object.assign(u,{transparent:!1,alphaTest:.15,alphaToCoverage:!0,depthWrite:!0}),x==="blend"&&(Object.assign(u,{transparent:!0,depthWrite:!1}),f.castShadow=!1);let y=(s.hair_shine||{})[h];if(y){let S=new Xe({name:h,color:u.color.clone(),side:cn,roughness:h==="phone_Hair"&&i.hrough!=null?i.hrough:y[0],specularIntensity:Math.min(1,y[1]/.5)*i.hspec});ou(S,e,i.henv);let b=i.hsat,v=S.color.r*.2126+S.color.g*.7152+S.color.b*.0722;S.color.setRGB(v+(S.color.r-v)*b,v+(S.color.g-v)*b,v+(S.color.b-v)*b),h==="phone_Hair"&&S.color.multiplyScalar(i.hcol),f.material=S,u.dispose();return}let m=(s.spec||{})[h];if(m!==void 0&&i.cspec){let S=new Xe;Mi.prototype.copy.call(S,u),S.defines={STANDARD:"",PHYSICAL:""},S.specularIntensity=Math.min(1,m/.5),f.material=S}g&&o&&dv(f.material)}),r}var jd=7;function gv(r){r.userData.cover={value:0},bn(r,"momo-cover",t=>{t.uniforms.momoCover=r.userData.cover,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float _mh;
uniform float momoCover;
varying float vMomoHide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMomoHide = ( ( int( _mh + 0.5 ) & int( momoCover + 0.5 ) ) != 0 ) ? 1.0 : 0.0;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoHide;`).replace("#include <clipping_planes_fragment>",`if ( vMomoHide > 0.5 ) discard;
#include <clipping_planes_fragment>`)})}var Pl=[0,6e-4,.0018,.003,.0035,.0035,.004];function yv(r,t){r.userData.lift={value:Pl[Math.min(t||0,Pl.length-1)]},bn(r,"momo-lift",e=>{e.uniforms.momoLift=r.userData.lift,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float momoLift;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 q = projectionMatrix * vec4( mvPosition.xy, mvPosition.z + momoLift, 1.0 ); gl_Position.z = q.z / q.w * gl_Position.w; }`)})}var xv=new Set(["sdbelt","sdpant","mscheer","oliheels"]),Zd={mscheer:{Wear_cc06_0:"Wear_mscheer_1",Wear_cc06_1:"Wear_mscheer_0"}};function au(r,t,e=[]){let n=r.items.cc06?.meshes||{},i=s=>t.some(o=>r.items[o]&&!e.includes(Zd[o]?.[s])&&((r.items[o].replaces||[]).includes(s)||(n[s]?.mh||[]).includes(o)));return i("Wear_cc06_0")&&i("Wear_cc06_1")}var Il=class{constructor({root:t,wardrobe:e,base:n="/av/",loader:i,scene:s,look:o={}}){Object.assign(this,{root:t,W:e,base:n,loader:i,scene:s,look:o}),this.bones={},t.traverse(a=>{a.isBone&&(this.bones[a.name]=a)}),this.rest={};for(let a of e.shoe_bones||[])this.bones[a]&&(this.rest[a]=this.bones[a].quaternion.clone());this.y0=t.position.y,this.lift=0,this.pending={},this.got={},this.choice=structuredClone(e.choice||e.default||{}),this.share={value:.6},this.nails=[],t.traverse(a=>{if(a.isMesh&&(e.nail_materials||[]).includes(a.material.name)&&!this.nails.includes(a.material)){let l=a.material;l.userData.natural={map:l.map,color:l.color.clone(),rough:l.roughness,rmap:l.roughnessMap},this.nails.push(l)}})}slots(){return this.W.slots}worn(t=this.choice){if(t.items)return t.items.filter(n=>this.W.items[n]);let e=[];for(let n of this.W.slots){let i=n.options.find(s=>s.key===t[n.key]);for(let s of i?i.items:[])this.W.items[s]&&!e.includes(s)&&e.push(s)}return e}load(t){return this.pending[t]||=this.loader.loadAsync(this.base+this.W.items[t].glb).then(e=>this.got[t]=this.#t(t,e)).catch(e=>{throw delete this.pending[t],e})}#t(t,e){let n=this.W.items[t],i={};return e.scene.traverse(s=>{if(s.isSkinnedMesh){let o=s.skeleton;s.bind(new cs(o.bones.map(a=>this.bones[a.name]||a),o.boneInverses),s.bindMatrix)}if(s.isMesh){let o=s;for(;o&&!n.meshes[o.name];)o=o.parent;(i[o?o.name:s.name]||=[]).push(s)}}),Cl(e.scene,{looks:{skin:{},moist:[],hair:{},cloth:[],...n.looks,lit_mode:"DxL"}},this.scene,this.look),e.scene.traverse(s=>{s.isMesh&&(/^ij/.test(t)?s.castShadow=s.receiveShadow=!1:s.layers.enable(jd),s.geometry.attributes._mh&&gv(s.material),yv(s.material,n.layer),xv.has(t)&&(s.material.alphaTest=0))}),e.scene.visible=!1,this.root.add(e.scene),{scene:e.scene,meshes:i}}async wear(t={}){let e={...this.choice,...t};if(!t.items&&this.W.slots.some(h=>h.key in t)&&(delete e.items,delete e.hide),e.items&&!au(this.W,e.items,e.hide))throw new Error("not dressed");this.choice=e;let n=new Set(e.items&&e.hide||[]),i=this.worn();await Promise.all(i.map(h=>this.load(h)));let s=this.W.items,o=(h,d)=>!n.has(Zd[h]?.[d]),a=new Set(i.flatMap(h=>(s[h].replaces||[]).filter(d=>o(h,d)))),l=h=>{let d=(this.W.cover_bits||[]).indexOf(h);return d<0?0:2**d},c=0,f={};for(let[h,d]of Object.entries(this.got)){let g=i.includes(h);if(d.scene.visible=g,!!g){if(/neck|curb|deco|twist/.test(h))for(let x of Object.values(d.meshes).flat())x.material.userData.lift.value=i.includes("mscheer")&&!n.has("Wear_mscheer_1")?.016:Pl[6];if(h==="mbshirt"&&i.some(x=>["sdbody","egdress","olitop","mscheer"].includes(x)&&o(x,"Wear_cc06_0")))for(let x of Object.values(d.meshes).flat())x.material.userData.lift.value=.03;else if(h==="mbshirt")for(let x of Object.values(d.meshes).flat())x.material.userData.lift.value=Pl[3];for(let[x,y]of Object.entries(d.meshes))for(let m of y){let S=0;for(let b of i)s[b].layer>s[h].layer&&o(b,x)&&(S|=l(b));m.visible=!a.has(x)&&!n.has(x),m.material.userData.cover&&(m.material.userData.cover.value=S);for(let[b,v]of Object.entries(m.morphTargetDictionary||{}))b.startsWith("over:")&&(m.morphTargetInfluences[v]=i.includes(b.slice(5))?1:0)}Object.assign(f,s[h].pose||{}),c=Math.max(c,s[h].lift||0)}}for(let[h,d]of Object.entries(this.rest)){let g=this.bones[h];g.quaternion.copy(d),f[h]&&g.quaternion.multiply(new me(...f[h]))}this.lift=c,this.shoePose=f,this.root.position.y=this.y0+c;let u=(this.W.nails||{})[this.choice.nails];for(let h of this.nails){let d=h.userData.natural;u?(Object.assign(h,{map:null,roughnessMap:null,roughness:.2}),h.color.setRGB(...u,Re)):(Object.assign(h,{map:d.map,roughnessMap:d.rmap,roughness:d.rough}),h.color.copy(d.color)),h.needsUpdate=!0}return i}barefoot(){let t=Object.keys(this.rest).map(n=>[this.bones[n],this.bones[n].quaternion.clone(),this.rest[n]]),e=this.root.position.y;for(let[n,,i]of t)n.quaternion.copy(i);return this.root.position.y=this.y0,this.root.updateMatrixWorld(!0),()=>{for(let[n,i]of t)n.quaternion.copy(i);this.root.position.y=e,this.root.updateMatrixWorld(!0)}}drop(t){let e=this.got[t];!e||this.worn().includes(t)||(delete this.got[t],delete this.pending[t],this.root.remove(e.scene),e.scene.traverse(n=>{if(n.isMesh){n.geometry.dispose(),n.skeleton?.dispose?.();for(let i of Object.values(n.material))i?.isTexture&&i.dispose();n.material.dispose()}}))}coverLight(t,{size:e=2048,index:n=1}={}){let i=new Ei(0,0);i.position.copy(t.position),i.target=t.target,i.castShadow=!0,i.shadow.mapSize.set(e,e),i.shadow.camera.copy(t.shadow.camera),i.shadow.camera.layers.set(jd),Object.assign(i.shadow,{radius:t.shadow.radius,blurSamples:t.shadow.blurSamples,bias:t.shadow.bias,normalBias:t.shadow.normalBias}),t.parent.add(i),this.cover=i;let s=this.share;return this.root.traverse(o=>{let a=o.isMesh&&o.material;!a||!a.userData.momoHooks?.some(l=>l.key==="momo-dxl")||bn(a,"momo-covershade-"+n,l=>{l.uniforms.momoCoverShare=s,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float momoCoverShare;`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > ${n}
  {
    DirectionalLightShadow cs = directionalLightShadows[ ${n} ];
    float s = getShadow( directionalShadowMap[ ${n} ], cs.shadowMapSize, cs.shadowIntensity, cs.shadowBias, cs.shadowRadius, vDirectionalShadowCoord[ ${n} ] );
    totalEmissiveRadiance *= mix( 1.0, s, momoCoverShare );
  }
#endif`)})}),i}};var _v={tops:{V:.92,top:-.42,W:.78},bottoms:{V:1.24,floor:.05,W:.84},feet:{V:.62,floor:.07,W:.74,t:.35},necklace:{V:.5,top:-.38,W:.38},earrings:{V:.34,top:-.19,W:.32,t:.75},head:{V:.36,top:-.15,W:.34},bracelet:{V:.58,top:-.66,W:.56},nails:{V:.5,top:-.66,W:.5}},vv={bracelet:1,nails:1},$d=["top","over","low","belt"],Mv={sets:["down","peace","hair"],tops:["down","peace"],bottoms:["down"],feet:["down"],necklace:["touched"],earrings:["hair"],head:["cheeks","hair"]},Ll=r=>r[Math.floor(Math.random()*r.length)],yo=class{constructor(t,e){Object.assign(this,{m:t,K:e,shelves:[],P:null,on:new Set,nails:t.wr.choice.nails||"none",tab:"sets",busy:null,old:[],seq:0,open:!1,why:"",top:"redtop",low:"jeans"})}static last(t,e){let n={};try{n=JSON.parse(t.get("kosmos.momo.wear")||"{}")||{}}catch{}let i=e.nails?.[n.nails]?n.nails:"none";if(Array.isArray(n.items)){let a=n.items.filter(c=>e.items[c]),l=Array.isArray(n.hide)?n.hide:[];if(au(e,a,l))return{items:a,hide:l,nails:i}}let s={...e.default},o=[];if(!n.items)for(let a of e.slots)a.options.some(l=>l.key===n[a.key])&&!(n[a.key]==="none"&&a.key==="outfit")&&(s[a.key]=n[a.key]);["a","a2"].includes(s.outfit)||(s.inner=e.default.inner);for(let a of e.slots)for(let l of a.options.find(c=>c.key===s[a.key])?.items||[])e.items[l]&&!o.includes(l)&&o.push(l);return{items:o,hide:[],nails:i}}async learn(){if(this.P)return;let t=JSON.parse(new TextDecoder().decode(await this.m.file("momo-pieces.json"))),e=this.m.cfg.wardrobe;if(this.P)return;this.shelves=t.shelves.map(o=>({...o,options:o.options.filter(a=>!a.items||a.items.every(l=>e.items[l]))})),this.P=new Map(this.shelves.filter(o=>o.key!=="sets"&&o.key!=="nails").flatMap(o=>o.options.map(a=>[a.key,a]))),this.K.post?.({thumbs:t.thumbs});let n=this.m.wr.choice,i=this.m.wr.worn(),s=n.items&&n.hide||[];this.on=new Set([...this.P.values()].filter(o=>o.items.every(a=>i.includes(a))&&!s.includes(o.mesh)).map(o=>o.key)),this.keep()}keep(){for(let t of this.on){let e=this.P.get(t).has||[];e.includes("top")&&!e.includes("low")&&(this.top=t),e.includes("low")&&!e.includes("top")&&(this.low=t)}}worn(t){if(t.key==="nails")return[this.nails];if(t.key!=="sets")return t.options.filter(n=>this.on.has(n.key)).map(n=>n.key);let e=[...this.on].filter(n=>this.P.get(n).at.some(i=>$d.includes(i))).sort().join();return t.options.filter(n=>[...n.on].sort().join()===e).map(n=>n.key)}state(){return{open:this.open,bare:!!this.bare,tab:this.tab,busy:this.busy,why:this.why,slots:this.shelves.map(t=>({key:t.key,name:t.name,need:!!t.need,on:this.worn(t),options:t.options.map(e=>({key:e.key,name:e.name,color:e.color}))}))}}enter(t){let e=this.m;this.open=!0,this.bare=!1,this.why="",e.stage.enter(t),e.moves.ease(),this.go(this.tab="sets"),this.learn().catch(n=>{console.warn("Momo: wardrobe",n),this.why="Her clothes didn't load. Is Moo on?"}).then(()=>this.K.tell?.())}clear(t=!this.bare){this.bare=t,this.K.tell?.()}leave(){this.open&&(this.open=this.bare=!1,this.m.stage.leave(),this.m.moves.st?.name==="clasp"&&this.m.moves.stance("easy",{time:1.8}),this.free(2),this.K.tell?.())}go(t){let e=_v[t],n=this.m,i=n.box.top+n.wr.lift;this.tab=t,this.why="",n.stage.toward(e?{V:e.V,W:e.W,y:e.floor?null:i+e.top,floor:e.floor,t:e.t||0}:null),e||(n.stage.v.t=Math.PI*2*Math.round(n.stage.v.t/(Math.PI*2))),n.moves.stance(vv[t]?"clasp":"easy",{time:1.6}),this.K.tell?.()}has(t,e){return[...t].some(n=>this.P.get(n).has?.includes(e))}add(t,e){let n=this.P.get(e);for(let i of t)i!==e&&this.P.get(i).at.some(s=>n.at.includes(s))&&t.delete(i);return t.add(e),t}whole(t){return this.has(t,"top")||this.add(t,this.top),this.has(t,"low")||this.add(t,this.low),this.has(t,"legs")||t.add("inner"),t}no(t){this.why=t,this.K.tell?.()}async wear(t,e){let n=this.shelves.find(a=>a.key===t),i=n?.options.find(a=>a.key===e);if(!n||!i&&e!=="none")return;let s=new Set(this.on),o=this.nails;if(t==="nails")o=e===o?"none":e;else if(t==="sets"){if(!i)return;for(let a of s)this.P.get(a).at.some(l=>$d.includes(l))&&s.delete(a);for(let a of i.on)this.add(s,a);this.whole(s)}else if(i&&!s.has(e))this.whole(this.add(s,e));else{for(let a of i?[i]:n.options)s.delete(a.key);if(!this.has(s,"top"))return this.no("One top stays on: tap another");if(!this.has(s,"low"))return this.no("One stays on: tap another");if(!s.has("inner")&&!this.has(s,"legs"))return this.no("Stays on under a skirt")}await this.put(s,o,t,e)}build(t,e){let n=[...t].map(s=>this.P.get(s)),i=[...new Set(n.flatMap(s=>s.items))];return{items:i,hide:[...this.P.values()].filter(s=>s.mesh&&!t.has(s.key)&&i.includes(s.items[0])).map(s=>s.mesh),nails:e}}async put(t,e=this.nails,n="",i=""){let s=this.m,o=s.wr,a=++this.seq,l=[this.on,this.nails],c=[...t].some(u=>!this.on.has(u)),f=this.build(t,e);this.on=t,this.nails=e,this.busy=n+"."+i,this.why="",this.K.tell?.();try{if(await Promise.all(f.items.map(h=>o.load(h))),a!==this.seq||s.wr!==o)return;await o.wear(f),s.contact.dress(),s.nodes.dress(),s.shine=performance.now(),s.settle?.(),this.keep(),this.K.set("kosmos.momo.wear",JSON.stringify(f));let u=(Mv[n]||[]).filter(h=>s.talk.ok(h,performance.now(),9));s.feel.accent("smile",1,performance.now()+250),c&&u.length&&!s.moves.busy&&setTimeout(()=>{a===this.seq&&s.ready&&s.talk.play(s.moves,Ll(u),performance.now())},350),this.old=[...o.worn(),...this.old].filter((h,d,g)=>g.indexOf(h)===d),this.free(6)}catch(u){console.warn("Momo: wardrobe",u),a===this.seq&&([this.on,this.nails]=l,this.why="That one didn't load. Is Moo on?")}a===this.seq&&(this.busy=null,this.K.tell?.())}free(t){let e=this.m.wr,n=e.worn(),i=this.old.filter(s=>!n.includes(s)&&s!=="jeans");for(let s of i.slice(t))e.drop(s),this.m.nodes.forget(s);this.old=this.old.filter(s=>e.got[s])}shuffle(){if(!this.P)return;let t=o=>this.shelves.find(a=>a.key===o)?.options||[],e=new Set,n=Math.random()<.25,i=(o,a,l=.7)=>{let c=t(o).filter(a);c.length&&Math.random()<l&&this.add(e,Ll(c).key)};if(Math.random()<.5)for(let o of Ll(t("sets").filter(a=>!this.worn({key:"sets",options:t("sets")}).includes(a.key))).on)this.add(e,o);else i("tops",()=>!0,1),this.has(e,"low")||i("bottoms",o=>o.has?.includes("low"),1);e.add("inner");let s=o=>{for(let a of t(o))a.desi&&e.add(a.key)};if(n){s("necklace"),s("earrings"),s("bracelet"),e.add("tikka");for(let o of t("feet"))o.desi&&e.add(o.key)}else i("necklace",o=>!o.desi),i("earrings",o=>!o.desi,.85),i("bracelet",o=>!o.desi),i("feet",o=>o.at.includes("footL")&&!o.desi,1);for(let o of e)this.P.has(o)||e.delete(o);return this.go("sets"),this.put(this.whole(e),Ll([...t("nails").map(o=>o.key),"none"]),"sets","")}reset(){if(!this.P)return;let t=this.m.cfg.wardrobe,e=t.slots.flatMap(n=>n.options.find(i=>i.key===t.default[n.key])?.items||[]);return this.go("sets"),this.put(new Set([...this.P.values()].filter(n=>n.items.every(i=>e.includes(i))).map(n=>n.key)),"none","sets","")}tick(){}};function Pi(){let r="_aAxeEiIoOuURpbmfvwTDtdnlrszSJckgNhy",t=r.length,e=Object.fromEntries([...r].map((et,ot)=>[et,ot])),n={AA:"a",AE:"A",AH:"x",AO:"O",AW:"aU",AY:"aI",B:"b",CH:"c",D:"d",DH:"D",EH:"E",ER:"R",EY:"e",F:"f",G:"g",HH:"h",IH:"I",IY:"i",JH:"J",K:"k",L:"l",M:"m",N:"n",NG:"N",OW:"o",OY:"OI",P:"p",R:"r",S:"s",SH:"S",T:"t",TH:"T",UH:"U",UW:"u",V:"v",W:"w",Y:"y",Z:"z",ZH:"J"},i=new Set("aAxeEiIoOuUR"),s="",o=et=>{let ot=s.indexOf(`
`+et+" ");return ot<0?null:s.slice(ot+et.length+2,s.indexOf(`
`,ot+1))},a={\u0915:"k",\u0916:"k",\u0917:"g",\u0918:"g",\u0919:"N",\u091A:"c",\u091B:"c",\u091C:"J",\u091D:"J",\u091E:"n",\u091F:"t",\u0920:"t",\u0921:"d",\u0922:"d",\u0923:"n",\u0924:"T",\u0925:"T",\u0926:"D",\u0927:"D",\u0928:"n",\u092A:"p",\u092B:"f",\u092C:"b",\u092D:"b",\u092E:"m",\u092F:"y",\u0930:"r",\u0932:"l",\u0933:"l",\u0935:"v",\u0936:"S",\u0937:"S",\u0938:"s",\u0939:"h",\u0915\u093C:"k",\u0916\u093C:"k",\u0917\u093C:"g",\u091C\u093C:"z",\u0921\u093C:"r",\u0922\u093C:"r",\u092B\u093C:"f",\u0929:"n",\u0931:"r"},l={"\u093E":"a","\u093F":"I","\u0940":"i","\u0941":"U","\u0942":"u","\u0943":"rI","\u0947":"e","\u0948":"E","\u094B":"o","\u094C":"O","\u0949":"O","\u0945":"A","\u0946":"e","\u094A":"o"},c={\u0905:"x",\u0906:"a",\u0907:"I",\u0908:"i",\u0909:"U",\u090A:"u",\u090B:"rI",\u090F:"e",\u0910:"E",\u0913:"o",\u0914:"O",\u0911:"O",\u090D:"A",\u0912:"o",\u090E:"e"};function f(et){let ot=et.normalize("NFC").replace(/([कखगजडढफनर])़/g,(it,X)=>({\u0921:"\u0921\u093C",\u0922:"\u0922\u093C",\u091C:"\u091C\u093C",\u092B:"\u092B\u093C",\u0915:"\u0915\u093C",\u0916:"\u0916\u093C",\u0917:"\u0917\u093C",\u0928:"\u0929",\u0930:"\u0931"})[X]).replace(/[‌‍]/g,""),ut=[];for(let it=0;it<ot.length;it++){let X=ot[it];ot[it+1]==="\u093C"&&(X={\u0921:"\u0921\u093C",\u0922:"\u0922\u093C",\u091C:"\u091C\u093C",\u092B:"\u092B\u093C",\u0915:"\u0915\u093C",\u0916:"\u0916\u093C",\u0917:"\u0917\u093C"}[X]?X+"\u093C":X,it++);let ht=X.length>1?{\u0921:"r",\u0922:"r",\u091C:"z",\u092B:"f",\u0915:"k",\u0916:"k",\u0917:"g"}[X[0]]:a[X];if(ht){ut.push([ht,0]);let j=ot[it+1];j==="\u094D"?it++:j in l?(ut.push([l[j],0]),it++):ut.push(["x",1])}else if(X in c)ut.push([c[X],0]);else if(X==="\u0902"){let j=a[ot[it+1]];if(!j)continue;ut.push([/[pbmf]/.test(j)?"m":/[kg]/.test(j)?"N":"n",0])}else X==="\u0903"&&ut.push(["h",0])}let V=it=>i.has(it[0][it[0].length-1]),z=it=>it.map(X=>X[0]).join(""),U=ut.slice();U.length>2&&U.at(-1)[1]&&U.pop();let q=U.slice();for(let it=q.length-2;it>1;it--)q[it][1]&&it+2<q.length&&!V(q[it-1])&&V(q[it-2])&&!V(q[it+1])&&V(q[it+2])&&q.splice(it,1);return[...new Set([z(q),z(U)])]}let u=[["chh","c"],["tion","Sxn"],["sion","Jxn"],["igh","aI"],["aa","a"],["ai","E"],["au","O"],["aw","O"],["ay","e"],["ee","i"],["ea","i"],["ei","e"],["ey","e"],["ii","i"],["oo","u"],["uu","u"],["ou","aU"],["ow","aU"],["oy","OI"],["oi","OI"],["ch","c"],["ck","k"],["kh","k"],["gh","g"],["jh","J"],["th","T"],["dh","D"],["ph","f"],["bh","b"],["sh","S"],["zh","J"],["ng","Ng"],["qu","kv"],["wh","v"]];function h(et,ot){let ut="",V=0;for(ot&&(et=et.replace(/([^aeiou])e$/,"$1").replace(/([^aeiou])\1/g,"$1"));V<et.length;){let z=u.find(([X])=>et.startsWith(X,V));if(z){ut+=z[1],V+=z[0].length;continue}let U=et[V],q=V===et.length-1,it=et[V+1];ut+=U==="a"?q||et.length<3?"a":ot?"A":"x":U==="e"?ot?"E":"e":U==="i"?q?"i":"I":U==="o"?ot?"O":"o":U==="u"?q?"u":ot?"x":"U":U==="y"?q?"i":"y":U==="t"?ot?"t":"T":U==="d"?ot?"d":"D":U==="c"?/[eiy]/.test(it||"")?"s":"k":U==="w"?ot?"w":"v":U==="q"?"k":U==="x"?"ks":U==="j"?"J":/[bfghklmnprsvz]/.test(U)?U:"",V++}return ut.replace(/(.)\1+/g,"$1")}let d={a:"e",b:"bi",c:"si",d:"di",e:"i",f:"Ef",g:"Ji",h:"ec",i:"aI",j:"Je",k:"ke",l:"El",m:"Em",n:"En",o:"o",p:"pi",q:"kyu",r:"ar",s:"Es",t:"ti",u:"yu",v:"vi",w:"dxblyu",x:"Eks",y:"vaI",z:"zEd"},g={hmm:"hm",hm:"hm",hmmm:"hm",mm:"m",mmm:"m",mhm:"mhm",umm:"xm",um:"xm",uh:"x",uhh:"x",ugh:"xg",aww:"O",aw:"O",awww:"O",ooh:"u",oh:"o",ohh:"o",ohhh:"o",ah:"a",ahh:"a",haha:"haha",hahaha:"hahaha",hehe:"hehe",hehehe:"hehehe",hihi:"hihi",shh:"S",shhh:"S",psst:"pst",boo:"bu",moo:"mu",na:"na",naa:"na",yaar:"yar",uff:"xf",arre:"are",arrey:"are",haan:"ha",han:"ha",nahi:"nxhi",nahin:"nxhi",hai:"hE",main:"mE",mein:"me",kya:"kya",kyun:"kyu",kyu:"kyu",toh:"To",woh:"vo",yeh:"ye",hoon:"hu",hun:"hu",hu:"hu",aur:"Or",bhi:"bi",hi:"hi",ho:"ho",ka:"ka",ki:"ki",ke:"ke",ko:"ko",se:"se",me:"me",mai:"mE"},x=new Set(["hi","me","ho","hu","ki","oh","ah","mm","um","na","main","han","hun","boo","moo"]);function y(et){if(/[ऀ-ॿ]/.test(et))return f(et);let ot=et.toLowerCase().replace(/[’`]/g,"'").replace(/^'+|'+$/g,"");if(!ot)return[];let ut=[],V=o(ot);if(!V&&/'s$|s'$/.test(ot)){let q=o(ot.replace(/'s$|'$/,""));q&&(V=q+(/[ptkfT]$/.test(q)?"s":"z"))}if(!V){for(let[q,it]of[[/s$/,"z"],[/ed$/,"d"],[/d$/,"d"],[/ing$/,"IN"],[/in'?$/,"In"],[/er$/,"R"],[/ly$/,"li"]])if(q.test(ot)&&ot.length>4){let X=o(ot.replace(q,""))||q.source!=="s$"&&o(ot.replace(q,"e"));if(X){V=X+it;break}}}let z=ot.replace(/'/g,""),U=z.replace(/(.)\1{2,}/g,"$1$1");return V&&ut.push(V),z in g&&(x.has(z)?ut.push(g[z]):ut.unshift(g[z])),/^[A-Z]{2,4}$/.test(et)&&ut.push([...ot].map(q=>d[q]||"").join("")),!V&&U!==z&&o(U.replace(/(.)\1/g,"$1"))&&ut.push(o(U.replace(/(.)\1/g,"$1"))),z in g&&!x.has(z)||(ut.push(h(U,!1)),V||ut.push(h(U,!0))),[...new Set(ut)].filter(Boolean)}let m="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),S="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" "),b=et=>et<20?m[et]:et<100?S[et/10|0]+(et%10?" "+m[et%10]:""):et<1e3?m[et/100|0]+" hundred"+(et%100?" "+b(et%100):""):et<1e5?b(et/1e3|0)+" thousand"+(et%1e3?" "+b(et%1e3):""):"";function v(et){let ot=String(et||"").normalize("NFC").replace(/(\d),(?=\d)/g,"$1").replace(/\[[^\]]*\]|\([^)]*\)|\*[^*]*\*|https?:\S+/g," "),ut=[];for(let V of ot.matchAll(/[ऀ-ॣ॰-ॿ‌‍]+|[A-Za-z][A-Za-z'’]*|\d+|[%&+]/g)){let z=V[0];if(/^\d+$/.test(z)){let q=+z,it=q<1e5?b(q).split(" ").map(X=>y(X)[0]||"").join(""):"";ut.push(it?[it,"*"]:["*"]);continue}if(/^[%&+]$/.test(z)){ut.push([z==="&"?"And":z==="%"?"pRsEnt":"plxs","*"]);continue}let U=y(z);U.length&&ut.push(U)}return ut}let M=16e3,T=160,C=400,p=512,_=40,A=null;function E(){if(A)return A;let et=new Float32Array(C),ot=new Float32Array(p/2),ut=new Float32Array(p/2),V=new Uint16Array(p),z=[];for(let ht=0;ht<C;ht++)et[ht]=.5-.5*Math.cos(2*Math.PI*ht/(C-1));for(let ht=0;ht<p/2;ht++)ot[ht]=Math.cos(2*Math.PI*ht/p),ut[ht]=Math.sin(2*Math.PI*ht/p);for(let ht=0,j=9;ht<p;ht++){let B=0;for(let dt=0;dt<j;dt++)ht>>dt&1&&(B|=1<<j-1-dt);V[ht]=B}let U=ht=>1127*Math.log(1+ht/700),q=U(60),it=U(7600),X=[];for(let ht=0;ht<_+2;ht++)X.push(700*(Math.exp((q+(it-q)*ht/(_+1))/1127)-1)*p/M);for(let ht=0;ht<_;ht++){let[j,B,dt]=X.slice(ht,ht+3),gt=[];for(let L=Math.ceil(j);L<=dt;L++){let w=L<=B?(L-j)/(B-j):(dt-L)/(dt-B);w>0&&gt.push(L,w)}gt.length||gt.push(Math.round(B),1),z.push(gt)}return A={win:et,cs:ot,sn:ut,rev:V,bank:z}}function R(et){let{win:ot,cs:ut,sn:V,rev:z,bank:U}=E(),q=Math.max(1,Math.ceil(et.length/T)),it=new Float32Array(q*_),X=new Float32Array(q),ht=new Float32Array(p),j=new Float32Array(p),B=new Float32Array(p/2+1);for(let w=0;w<q;w++){let K=w*T-C/2,nt=0;ht.fill(0),j.fill(0);for(let W=0;W<C;W++){let pt=K+W,yt=pt>0&&pt<et.length?et[pt]-.97*et[pt-1]:0,tt=pt>=0&&pt<et.length?et[pt]:0;nt+=tt*tt,ht[z[W]]=yt*ot[W]}for(let W=2;W<=p;W<<=1){let pt=W>>1,yt=p/W;for(let tt=0;tt<p;tt+=W)for(let ft=0;ft<pt;ft++){let _t=tt+ft,Mt=_t+pt,St=ut[ft*yt],Tt=V[ft*yt],Lt=ht[Mt]*St+j[Mt]*Tt,Ut=j[Mt]*St-ht[Mt]*Tt;ht[Mt]=ht[_t]-Lt,j[Mt]=j[_t]-Ut,ht[_t]+=Lt,j[_t]+=Ut}}for(let W=0;W<=p/2;W++)B[W]=ht[W]*ht[W]+j[W]*j[W];for(let W=0;W<_;W++){let pt=U[W],yt=0;for(let tt=0;tt<pt.length;tt+=2)yt+=B[pt[tt]]*pt[tt+1];it[w*_+W]=Math.log(yt+1e-7)}X[w]=Math.sqrt(nt/C)}let dt=new Float32Array(q);for(let w=0;w<q;w++){let K=0;for(let nt=0;nt<_;nt++)K+=it[w*_+nt];dt[w]=K/_}let gt=[...dt].sort((w,K)=>K-w),L=gt[Math.min(q-1,q*.15|0)];for(let w=0;w<it.length;w++)it[w]=Math.max(-3,(it[w]-L)/4+.5);return{F:it,L:X,T:q}}let I=null;function P(et){let ot=atob(et),ut=ot.length>>1,V=new Float32Array(ut);for(let z=0;z<ut;z++){let U=ot.charCodeAt(2*z)|ot.charCodeAt(2*z+1)<<8;U>32767&&(U-=65536),V[z]=U}return V}function D(et){et.her&&(At=et.her),et.dict&&(s=`
`+et.dict+`
`),et.net&&(I={layers:et.net.layers.map(ot=>{let ut=P(ot.w),V=P(ot.b);for(let z=0;z<ut.length;z++)ut[z]*=ot.ws;for(let z=0;z<V.length;z++)V[z]*=ot.bs;return{...ot,w:ut,b:V}}),prior:et.net.prior})}function k({F:et,T:ot}){let ut=et,V=_;I.layers.forEach((z,U)=>{let{out:q,k:it,d:X,w:ht,b:j}=z,B=new Float32Array(ot*q),dt=it>>1;for(let L=0;L<ot;L++)for(let w=0;w<it;w++){let K=Math.min(ot-1,Math.max(0,L+(w-dt)*X))*V,nt=w*q*V;for(let W=0;W<q;W++){let pt=0,yt=nt+W*V;for(let tt=0;tt<V;tt++)pt+=ht[yt+tt]*ut[K+tt];B[L*q+W]+=pt}}let gt=U===I.layers.length-1;for(let L=0;L<ot;L++)for(let w=0;w<q;w++){let K=B[L*q+w]+j[w];B[L*q+w]=gt||K>0?K:.05*K}if(z.skip)for(let L=0;L<B.length;L++)B[L]+=ut[L];ut=B,V=q});for(let z=0;z<ot;z++){let U=-1e9,q=0;for(let it=0;it<t;it++)U=Math.max(U,ut[z*t+it]);for(let it=0;it<t;it++)q+=Math.exp(ut[z*t+it]-U);q=U+Math.log(q);for(let it=0;it<t;it++)ut[z*t+it]-=q}return ut}function O(et,ot,ut,{prior:V=I?.prior,scale:z=.7}={}){let U=new Float32Array(ot*(t+1));for(let Mt=0;Mt<ot;Mt++){let St=-1e9;for(let Tt=0;Tt<t;Tt++){let Lt=Math.max(-9,et[Mt*t+Tt]-z*(V?V[Tt]:0));U[Mt*(t+1)+Tt]=Lt,Tt&&(St=Math.max(St,Lt))}U[Mt*(t+1)+t]=St-.9}let q=[],it=(Mt,St,Tt,Lt=0)=>(q.push({p:Mt,from:St,w:Tt,cost:Lt}),q.length-1),X=[],ht=it(0,[[-1,0]],-1),B=[[ht,0],[-1,0]];ut.forEach((Mt,St)=>{X=[],Mt.forEach((Ut,Kt)=>{let $=Ut==="*",Pt=B.map(([xt,It])=>[xt,It+($?6:Kt?1.2:0)]);for(let xt of $?"*":Ut){let It=$?t:e[xt],Ft=it(It,Pt,St),Et=it(It,[[Ft,0]],St);q[Et].stay=!0,$&&(q[Et].stay=!0),Pt=[[Et,0]]}X.push(...Pt)}),ht=it(0,X.map(([Ut])=>[Ut,1]),-1),q[ht].stay=!0;let Tt=it(t,[...X.map(([Ut])=>[Ut,14]),[ht,14]],-2),Lt=it(t,[[Tt,0]],-2);q[Lt].stay=!0,B=[...X,[ht,0],[Lt,1]]}),q[0].stay=!0;let dt=q.length,gt=new Set(B.map(([Mt])=>Mt));if(ot<ut.length)return null;let L=new Float32Array(dt).fill(-1e9),w=new Float32Array(dt),K=new Int32Array(ot*dt),nt=Mt=>(St,Tt)=>Tt+U[Mt*(t+1)+q[St].p];for(let Mt=0;Mt<dt;Mt++)for(let[St,Tt]of q[Mt].from)St===-1&&(L[Mt]=nt(0)(Mt,-Tt),K[Mt]=-1);for(let Mt=1;Mt<ot;Mt++){let St=nt(Mt),Tt=Mt*dt;for(let Lt=0;Lt<dt;Lt++){let Ut=-1e9,Kt=Lt,$=q[Lt];$.stay&&(Ut=L[Lt]);for(let[Pt,xt]of $.from)Pt>=0&&L[Pt]-xt>Ut&&(Ut=L[Pt]-xt,Kt=Pt);w[Lt]=Ut<=-1e8?-1e9:St(Lt,Ut),K[Tt+Lt]=Kt}[L,w]=[w,L]}let W=-1,pt=-1e9;for(let Mt of gt)Mt>=0&&L[Mt]>pt&&(pt=L[Mt],W=Mt);if(W<0||pt<=-1e8)return null;let yt=new Int32Array(ot);for(let Mt=ot-1;Mt>=0;Mt--)yt[Mt]=W,W=K[Mt*dt+W];let tt=[],ft=0,_t=0;for(let Mt=0;Mt<ot;Mt++){let St=q[yt[Mt]],Tt=tt.at(-1);if(Tt&&(yt[Mt]===yt[Mt-1]||q[yt[Mt]].from.some(([Ut])=>Ut===yt[Mt-1])&&St.p===Tt.p&&St.w===Tt.w&&St.stay)?Tt.e=Mt+1:tt.push({p:St.p,s:Mt,e:Mt+1,w:St.w}),St.p&&St.p<t){let Ut=-1e9;for(let Kt=0;Kt<t;Kt++)Ut=Math.max(Ut,U[Mt*(t+1)+Kt]);ft+=U[Mt*(t+1)+St.p]-Ut,_t++}else St.p===t&&(ft-=1.5,_t++)}return{seg:tt,fit:_t?ft/_t:0}}function Y(et,ot,{prior:ut=I?.prior,scale:V=.5,sw:z=3.2}={}){let U=new Float32Array(t),q=new Float32Array(t),it=new Int8Array(ot*t),X=(dt,gt)=>Math.max(-9,et[dt*t+gt]-V*(ut?ut[gt]:0));for(let dt=0;dt<t;dt++)U[dt]=X(0,dt);for(let dt=1;dt<ot;dt++){let gt=0;for(let L=1;L<t;L++)U[L]>U[gt]&&(gt=L);for(let L=0;L<t;L++){let w=U[gt]-z>U[L];q[L]=(w?U[gt]-z:U[L])+X(dt,L),it[dt*t+L]=w?gt:L}[U,q]=[q,U]}let ht=0;for(let dt=1;dt<t;dt++)U[dt]>U[ht]&&(ht=dt);let j=new Int8Array(ot);for(let dt=ot-1;dt>=0;dt--)j[dt]=ht,ht=it[dt*t+ht];let B=[];for(let dt=0;dt<ot;dt++){let gt=B.at(-1);gt&&gt.p===j[dt]?gt.e=dt+1:B.push({p:j[dt],s:dt,e:dt+1,w:-1})}return{seg:B,fit:0}}function F(et,ot,ut){if(!et.seg.some(z=>z.p===t))return et;let V=[];for(let z of et.seg)if(z.p!==t)V.push(z);else{let U=z.e-z.s,q=Y(ot.subarray(z.s*t,z.e*t),U);for(let it of q.seg)V.push({p:it.p,s:it.s+z.s,e:it.e+z.s,w:z.w})}return{...et,seg:V}}let G=["jaw","low","up","wide","fun","puc","tip","out","shut","tuck"],H=G.length,st={_:[0,0,0,0,0,0,0,0,.55,.3],a:[.31,.06,.13,.02,0,0,0,0,1,.75],A:[.26,.07,.16,.14,0,0,0,0,1,.8],x:[.15,.05,.1,.04,0,0,0,0,.62,.35],e:[.16,.08,.15,.24,0,0,0,0,.9,.8],E:[.2,.07,.14,.15,0,0,0,0,.95,.75],i:[.07,.1,.15,.32,0,0,0,0,.9,.9],I:[.11,.08,.13,.18,0,0,0,0,.75,.6],o:[.15,.03,.03,0,.2,.46,0,0,.95,1],O:[.23,.04,.05,0,.18,.3,0,0,1,.9],u:[.05,.02,0,0,.12,.74,0,0,.95,1.15],U:[.09,.04,.02,0,.14,.48,0,0,.8,.9],R:[.11,.04,.06,0,.13,.26,.3,0,.8,.6],p:[.05,0,0,0,0,0,0,0,.45,.1],b:[.05,0,0,0,0,0,0,0,.45,.1],m:[.04,0,0,0,0,0,0,0,.5,.1],f:[.04,0,0,.04,0,0,0,0,.75,.35],v:[.05,0,0,.03,0,0,0,0,.65,.25],w:[.05,.01,0,0,.06,.78,0,0,.8,1.2],T:[.085,.08,.1,.05,0,0,0,.9,.75,.15],D:[.08,.08,.1,.05,0,0,0,.8,.65,.12],t:[.045,.13,.07,.09,0,0,1,0,.8,.14],d:[.05,.13,.07,.08,0,0,1,0,.75,.14],n:[.055,.11,.06,.07,0,0,1,0,.7,.12],l:[.1,.11,.06,.05,0,0,1,0,.6,.14],r:[.085,.06,.04,0,.1,.16,.5,0,.6,.28],s:[.025,.17,.11,.17,0,0,.3,0,1,.4],z:[.03,.16,.1,.15,0,0,.3,0,.95,.35],S:[.04,.05,.05,0,.3,.24,0,0,1,.7],c:[.04,.06,.05,0,.26,.2,.5,0,.95,.6],J:[.045,.06,.05,0,.24,.18,.5,0,.9,.55],k:[.09,.07,.05,.03,0,0,0,0,.35,.08],g:[.09,.07,.05,.03,0,0,0,0,.35,.08],N:[.08,.06,.04,.03,0,0,0,0,.35,.08],h:[.1,.05,.03,0,0,0,0,0,.12,.04],y:[.07,.12,.08,.24,0,0,0,0,.6,.5]},ct=[0,0,0,1,1,1,0,0];function vt(et,ot,ut){let V=new Float32Array(ot*H),z=et.map(([j,B,dt])=>({c:j,s:B,e:dt,m:st[j],v:i.has(j)})),U=new Float32Array(ot),q=[];for(let j=0;j<ot;j++)U[j]=20*Math.log10((ut[j]||0)+1e-5);for(let j of z){j.p=-100;for(let B=j.s;B<j.e;B++)j.p=Math.max(j.p,U[B]);j.v&&q.push(j.p)}q.sort((j,B)=>j-B);let it=q.length?q[q.length>>1]:-20;for(let j of z)j.g=j.v?Math.min(1.38,Math.max(.66,1.1+(j.p-it)*.045+Math.min(.12,(j.e-j.s-9)*.012))):1;for(let j=0,B=0;j<ot;j++){for(;B<z.length-1&&z[B].e<j-34;)B++;let dt=new Float32Array(8),gt=new Float32Array(8);for(let L=B;L<z.length&&z[L].s<=j+34;L++){let w=z[L],K=w.e-w.s,nt=Math.min(3,K*.22),W=w.s+nt,pt=w.e-1-nt,yt=j<W?W-j:j>pt?j-pt:0,tt=j<W;for(let ft=0;ft<8;ft++){let _t=ct[ft],Mt=_t?tt?6.5:5:tt?3.9:3.5,St=w.m[_t?9:8]*Math.exp(-Math.pow(yt/Mt,1.35));if(St<1e-4)continue;let Tt=w.m[ft];w.c==="_"&&ft===0&&K<22&&(Tt=.035),dt[ft]+=St*Tt*(ft<4||ft===4?w.g:1),gt[ft]+=St}}for(let L=0;L<8;L++)V[j*H+L]=gt[L]?dt[L]/Math.max(gt[L],.18):0}z.forEach((j,B)=>{let dt="pbm".includes(j.c),gt="fv".includes(j.c);if(!dt&&!gt)return;let L=dt?8:9,w=j.s-.8,K=j.e-(dt&&j.c!=="m"?1.2:.6),nt=dt?4.6:4.2;if(K-w<nt){let tt=(w+K)/2;w=tt-nt/2,K=tt+nt/2}let W=dt?4.6:5,pt=dt?4.2:4.6,yt=dt?1:j.c==="v"?.8:1;for(let tt=Math.max(0,Math.floor(w-W));tt<Math.min(ot,K+pt+1);tt++){let ft=tt<w?1-(w-tt)/W:tt>K?1-(tt-K)/pt:1;ft>0&&(V[tt*H+L]=Math.max(V[tt*H+L],yt*ft*ft*(3-2*ft)))}});let X=new Float32Array(ot*H),ht=[.06,.24,.4,.24,.06];for(let j=0;j<ot;j++)for(let B=0;B<H;B++){if(B>7){X[j*H+B]=V[j*H+B];continue}let dt=0;for(let gt=-2;gt<=2;gt++)dt+=ht[gt+2]*V[Math.min(ot-1,Math.max(0,j+gt))*H+B];X[j*H+B]=dt}return X}function wt(et,ot){let ut=et.length>>1,V=new Float32Array(ut);for(let dt=0;dt<ut;dt++)V[dt]=(et[2*dt]+et[2*dt+1])/2;let z=ot.length,U=new Float32Array(z),q=[...ot].sort((dt,gt)=>gt-dt)[z*.1|0]||0,it=280,X=16,ht=62,j=new Float32Array(ht+2);for(let dt=0;dt<z;dt++){if(ot[dt]<q*.12)continue;let gt=dt*80-it/2;if(gt<0||gt+it+ht+2>ut)continue;let L=1e-9;for(let _t=0;_t<it;_t++)L+=V[gt+_t]*V[gt+_t];let w=0,K=0,nt=L;for(let _t=1;_t<ht+2;_t++){if(nt+=V[gt+it+_t-1]**2-V[gt+_t-1]**2,_t<X-1)continue;let Mt=0;for(let St=0;St<it;St++)Mt+=V[gt+St]*V[gt+St+_t];j[_t]=Mt/Math.sqrt(L*Math.max(nt,1e-9))}for(let _t=X;_t<=ht;_t++)j[_t]>j[_t-1]&&j[_t]>=j[_t+1]&&j[_t]>w+.04&&(w=j[_t],K=_t);if(w<.55)continue;let W=j[K-1],pt=j[K],yt=j[K+1],tt=W-2*pt+yt,ft=K+(tt?.5*(W-yt)/tt:0);U[dt]=12*Math.log2(8e3/ft/100)}let B=U.slice();for(let dt=2;dt<z-2;dt++)if(U[dt]){let gt=[U[dt-2],U[dt-1],U[dt],U[dt+1],U[dt+2]].filter(Boolean).sort((L,w)=>L-w);B[dt]=gt.length>2?gt[gt.length>>1]:0}return B}let At={st:14,sd:2.5,range:6,rsd:2.5},Q=et=>{let ot=et.filter(ut=>ut).sort((ut,V)=>ut-V);return ot.length?ot[ot.length>>1]:0},rt=(et,ot)=>{let ut=et.filter(V=>V).sort((V,z)=>V-z);return ut.length?ut[Math.min(ut.length-1,ut.length*ot|0)]:0};function bt(et,ot,ut,V){let z=W=>20*Math.log10((ut[W]||0)+1e-5),U=[],q=null,it=0;et.forEach(([W,pt,yt,tt])=>{if(W==="_"){q=null;return}tt>=0&&(it=Math.max(it,tt+1)),(!q||tt!==q.w||tt<0&&i.has(W))&&U.push(q={w:tt,s:pt,e:yt,v:[],n:0}),q.e=yt,q.n++,i.has(W)&&q.v.push([pt,yt])});let X=[];et.forEach(([W,pt,yt])=>{let tt=X.at(-1);if(W==="_"){yt-pt>=14&&X.push(null);return}tt?tt.e=yt:(X.length&&X.pop(),X.push({s:pt,e:yt}))});let ht=X.filter(Boolean),j=Q([...V]);for(let W of ht){let pt=[...V.slice(W.s,W.e)],yt=Q(pt),tt=[...V.slice(Math.max(W.s,W.e-22),W.e)];W.rise=Q(tt)&&yt?Q(tt)-yt:0,W.st=yt,W.range=rt(pt,.92)-rt(pt,.08),W.act=yt?Math.max(-2.5,Math.min(2.5,(yt-At.st)/At.sd*.6+(W.range-At.range)/At.rsd*.5)):0}for(let W of U){let pt=null;for(let[yt,tt]of W.v){let ft=-99,_t=0,Mt=yt;for(let Tt=yt;Tt<tt;Tt++){let Lt=z(Tt);Lt>ft&&(ft=Lt,Mt=Tt),V[Tt]>_t&&(_t=V[Tt])}let St=ft+(tt-yt)*.5;(!pt||St>pt.z)&&(pt={z:St,L:ft,p:_t,at:Mt,n:tt-yt})}W.b=pt}let B=U.filter(W=>W.b),dt=W=>{let pt=B.map(W),yt=pt.reduce((ft,_t)=>ft+_t,0)/(pt.length||1),tt=Math.sqrt(pt.reduce((ft,_t)=>ft+(_t-yt)**2,0)/(pt.length||1))||1;return ft=>(ft-yt)/Math.max(tt,.001)},gt=dt(W=>W.b.p||j),L=dt(W=>W.b.L),w=dt(W=>W.b.n);for(let W of B)W.k=.6*gt(W.b.p||j)+.45*L(W.b.L)+.2*w(W.b.n)-(W.e-W.s<16||W.n<3?.35:0);let K=[];for(let W of B)W.k<.15&&B.length>2||B.some(pt=>pt!==W&&Math.abs(pt.b.at-W.b.at)<38&&pt.k>W.k)||K.push([W.b.at,Math.min(1,Math.max(.25,.35+W.k*.4)),W.w]);let nt=Array.from({length:it},()=>null);for(let W of U)W.w>=0&&(nt[W.w]=nt[W.w]?[nt[W.w][0],W.e]:[W.s,W.e]);return{words:nt,lean:K,ph:ht.map(W=>[W.s,W.e,+W.rise.toFixed(1),+W.act.toFixed(2),+W.st.toFixed(1),+W.range.toFixed(1)])}}function Ct(et,ot){let ut=new Float32Array(ot);for(let[U,q,it]of et)if(U!=="_"||it-q<14)for(let X=q;X<it;X++)ut[X]=1;let V=new Float32Array(ot),z=0;for(let U=0;U<ot;U++){let q=ut[Math.min(ot-1,U+7)];z+=(q-z)*(q>z?.22:.09),V[U]=z}return V}function Rt(et,ot){let ut=R(et),V=k(ut),z=v(ot),U=z.length?O(V,ut.T,z):null,q=U?U.fit<-1.1?"heard":"words":"heard",it=U?U.fit:null;return q==="heard"?U=Y(V,ut.T):U=F(U,V,ut.T),{way:q,fit:it,T:ut.T,loud:ut.L,seg:U.seg.map(X=>[r[X.p],X.s,X.e,X.w]),tune:wt(et,ut.L)}}return{PH:r,N:t,MEL:_,CH:G,NC:H,SHAPES:st,mouth:vt,tune:wt,how:bt,busy:Ct,ID:e,ARPA:n,load:D,words:v,word:y,hindi:f,roman:h,bands:R,hear:k,lay:O,free:Y,fill:F,read:Rt,setDict:et=>{s=`
`+et+`
`}}}var yr=(r,t,e)=>Math.min(e,Math.max(t,r)),bv=.03,Sv=`(${Pi.toString()})`,wv=`const L = ${Sv}(); onmessage = e => { const m = e.data; try { if (m.J) { L.load(JSON.parse(m.J)); return postMessage({ ready: true }); } const r = L.read(m.x, m.text); postMessage({ id: m.id, T: r.T, way: r.way, fit: r.fit, seg: r.seg, loud: r.loud, Y: L.mouth(r.seg, r.T, r.loud), how: L.how(r.seg, r.T, r.loud, r.tune), busy: L.busy(r.seg, r.T) }); } catch (err) { postMessage({ id: m.id, no: String(err && err.message || err) }); } };`,Nl=class{constructor(t){this.K=t,this.clips=new Map,this.n=0,this.wait=[],this.lag=0,this.late=0,this.heard=[],this.mix=0,this.o={}}async start(t){if(!this.went){this.went=!0;try{let e=new TextDecoder().decode(await t("momo-lips.json")),n=()=>{let i=this.L=Pi();i.load(JSON.parse(e)),this.ask=s=>setTimeout(()=>{try{let o=i.read(s.x,s.text);this.got({id:s.id,...o,Y:i.mouth(o.seg,o.T,o.loud),how:i.how(o.seg,o.T,o.loud,o.tune),busy:i.busy(o.seg,o.T)})}catch(o){this.got({id:s.id,no:String(o)})}},0),this.go()};try{let i=this.w=new Worker(URL.createObjectURL(new Blob([wv],{type:"text/javascript"})));i.onmessage=s=>{s.data.ready?(this.ask=o=>i.postMessage(o,[o.x.buffer]),this.go()):this.got(s.data)},i.onerror=s=>{s.preventDefault?.(),this.ask||n()},i.postMessage({J:e})}catch{n()}}catch(e){this.went=!1,console.warn("Momo: her lips go by loudness",e)}}}go(){for(let t of this.wait.splice(0))this.ask(t)}event(t){t.type==="final"?this.final=t.text||"":t.type==="audio"&&t.url&&this.want(t.url,t.text||this.final||"")}want(t,e){let n;try{n=new URL(t,location.href).href}catch{return null}let i=this.clips.get(n);if(i)return i;let s={u:n,text:e,at:performance.now()};for(this.clips.set(n,s);this.clips.size>24;)this.clips.delete(this.clips.keys().next().value);return(async()=>{let o=await fetch(n);if(!o.ok)throw new Error("clip "+o.status);let a=await o.arrayBuffer(),l,c,f=window.OfflineAudioContext||window.webkitOfflineAudioContext,u=y=>{let m=new f(1,1,y);return new Promise((S,b)=>{m.decodeAudioData(a.slice(0),S,b)?.then?.(S,b)})};try{l=await u(16e3)}catch{l=await u(44100)}let h=l.length,d=l.getChannelData(0),g=l.numberOfChannels>1?l.getChannelData(1):null;c=new Float32Array(h);for(let y=0;y<h;y++)c[y]=g?(d[y]+g[y])/2:d[y];if(l.sampleRate!==16e3){let y=l.sampleRate/16e3,m=Math.floor(h/y),S=new Float32Array(m),b=Math.ceil(y);for(let v=0;v<m;v++){let M=v*y,T=0,C=0;for(let p=Math.max(0,Math.floor(M-b));p<=Math.min(h-1,M+b);p++){let _=Math.max(0,1-Math.abs(p-M)/b);T+=c[p]*_,C+=_}S[v]=C?T/C:0}c=S}s.id=++this.n;let x={id:s.id,x:c,text:e};this.ask?this.ask(x):this.wait.push(x),this.wait.length>6&&this.wait.shift()})().catch(o=>{s.no=String(o&&o.message||o)}),s}got(t){for(let e of this.clips.values())e.id===t.id&&(t.no?e.no=t.no:(Object.assign(e,{Y:t.Y,T:t.T,loud:t.loud,seg:t.seg,how:t.how,busy:t.busy,way:t.way,fit:t.fit,took:Math.round(performance.now()-e.at)}),this.last=e))}read(t){let e=t&&this.clips.get(t.currentSrc||t.src);return e?.Y?e:null}waiting(t){let e=this.want(t.currentSrc||t.src,"");return!!e&&!e.Y&&!e.no&&!!(this.ask||this.went)&&t.currentTime<.35}count(t){return(this.plain||(this.plain=Pi())).words(t).length}starts(t,e){let n=t.how?.words;if(t.way!=="words"||!n?.length)return null;let i=e.map(a=>this.count(a)),s=i.reduce((a,l)=>a+l,0);if(Math.abs(s-n.length)>1)return null;let o=0;return t.first=[],i.map((a,l)=>{t.first.push(o);let c=n.slice(o,o+a).find(Boolean);return o+=a,l&&c?Math.max(0,c[0]/100-.1):l?null:0})}when(t,e,n,i){let s=t?.first&&t.how.words[t.first[e]+this.count(n.slice(0,i))];return s?s[0]/100:null}clock(t,e){let n=t.currentTime,i=this.p;if(!i||i.a!==t||i.src!==t.currentSrc)return this.p={a:t,src:t.currentSrc,t:n,now:e,last:n,seen:[[e,n]]},this.heard=[],this.K.post?.({lag:1}),n;let s=t.playbackRate||1,o=(e-i.now)/1e3*s,a=i.t+o;if(i.now=e,n<i.last-.05)return i.last=i.t=n,i.seen=[[e,n]],n;for(i.last=n,i.seen.push([e,n]);i.seen.length>2&&e-i.seen[0][0]>400;)i.seen.shift();let l=-1e9;for(let[f,u]of i.seen)l=Math.max(l,u+(e-f)/1e3*s);let c=l-a;return i.t=c>.3?l:Math.max(i.t,a+yr(c*.08,-o*.5,o*.5)),i.t}meter(t){let e=this.p;e&&this.cur?.loud&&this.heard.length<400&&this.heard.push(e.t+(performance.now()-e.now)/1e3*(e.a.playbackRate||1),t)}sync(t){let e=this.heard,n=e.length/2;if(n<45||n-(t.synced||0)<45)return;t.synced=n;let i=0,s=0,o=new Float32Array(n),a=0;for(let c=0;c<n;c++)a+=e[2*c+1];a/=n;let l=0;for(let c=0;c<n;c++)l+=(e[2*c+1]-a)**2;if(!(l/n<.002)){for(let c=-.26;c<=.2601;c+=.01){let f=0,u=0;for(let x=0;x<n;x++){let y=yr((e[2*x]+c-.006)*100,0,t.T-1.001),m=y|0,S=Math.min(1,(t.loud[m]+(t.loud[m+1]-t.loud[m])*(y-m))*5.5);f+=(S-f)*(S>f?.5:.23),o[x]=f,u+=f}u/=n;let h=0,d=0;for(let x=0;x<n;x++)h+=(o[x]-u)*(e[2*x+1]-a),d+=(o[x]-u)**2;let g=d?h/Math.sqrt(d*l):0;g>i&&(i=g,s=c)}i>.86&&(this.lag+=(s-this.lag)*(this.known?.5:1),this.known=!0),this.fitted=[+i.toFixed(3),+s.toFixed(2)]}}at(t,e,n){let i=!!t&&!t.paused&&!t.ended,s=this.o,o=null;if(i){o=this.want(t.currentSrc||t.src,""),this.cur=o;let l=this.clock(t,e);if(o?.Y){this.sync(o);let c=this.lag-(this.K.outLag||0);this.late=this.mix>0?this.late+yr(c-this.late,-n*.5,n*.5):c,s.t=l+this.late+bv}}let a=o?.Y?1:0;if(this.mix+=yr(a-this.mix,-n/.12,n/.1),this.mix<=0)return null;if(o?.Y){let l=Pi.NC,c=yr(s.t*100,0,o.T-1.001),f=c|0,u=c-f,h=o.Y;for(let g=0;g<l;g++)s[Pi.CH[g]]=h[f*l+g]*(1-u)+h[(f+1)*l+g]*u;let d=[o.T-c,c+12].reduce((g,x)=>Math.min(g,x));s.talk=yr(d/12,0,1)*(o.busy?.25+.75*o.busy[f]:1)}else for(let l of Pi.CH)s[l]*=Math.exp(-n/.06);return s.beat=(s.beat||0)+(s.jaw-(s.beat||0))*(1-Math.exp(-n/.09)),s.on=this.mix,s}};Pi.CH=["jaw","low","up","wide","fun","puc","tip","out","shut","tuck"];Pi.NC=10;var Tv=(r,t)=>Math.max(0,r<=t?r/t:(1-r)/(1-t)),Ii=r=>Math.min(1,Math.max(0,r)),Dl=class r{constructor(t,e){let n=e?.looks?.face||{};this.names=new Set([...n.arkit||[],...n.extra||[]]),this.slots=[],t.traverse(i=>{if(!(!i.isMesh||!i.morphTargetDictionary))for(let[s,o]of Object.entries(i.morphTargetDictionary))this.slots.push([i,o,r.rule(s)])}),this.eyes=[],t.traverse(i=>{let s=i.isBone&&/^(l|r)_eye$/.exec(i.name);s&&this.eyes.push([i,i.rotation.clone(),s[1]==="l"?1:-1])}),this.w={},this.look={yaw:0,pitch:0},this.dirty=!0}static rule(t){if(t.includes("*")){let[e,n]=t.split("*");return i=>Ii(i[e]||0)*Ii(i[n]||0)}if(t.includes("@")){let[e,n]=t.split("@");return i=>i[e]?Tv(Ii(i[e]),+n):0}return e=>Ii(e[t]||0)}set(t){return this.w={...t},this.dirty=!0,this}gaze(t=0,e=0){return this.look={yaw:+t||0,pitch:+e||0},this.dirty=!0,this}update(){if(!this.dirty)return;this.dirty=!1;let{yaw:t,pitch:e}=this.look,n={...this.w},i=Ii(e/20),s=Ii(-e/20),o=Ii(t/20),a=Ii(-t/20),l=(c,f)=>{f&&(n[c]=Ii((n[c]||0)+f))};l("eyeLookUpLeft",i),l("eyeLookUpRight",i),l("eyeLookDownLeft",s),l("eyeLookDownRight",s),l("eyeLookOutLeft",o),l("eyeLookInRight",o),l("eyeLookInLeft",a),l("eyeLookOutRight",a);for(let[c,f,u]of this.slots)c.morphTargetInfluences[f]=u(n);for(let[c,f]of this.eyes)c.rotation.set(f.x-e*Math.PI/180,f.y,f.z+t*Math.PI/180,f.order)}missing(){let t=new Set(this.slots.map(([e,n])=>Object.keys(e.morphTargetDictionary).find(i=>e.morphTargetDictionary[i]===n).split(/[@*]/)[0]));return[...this.names].filter(e=>!t.has(e))}};async function Jd(r,t,e=65){let n=typeof t=="string"?await fetch(t).then(u=>u.arrayBuffer()):t,i=new Gs(new Uint16Array(n),e,e,e);Object.assign(i,{format:ze,type:ke,minFilter:ae,magFilter:ae,wrapS:Oe,wrapT:Oe,wrapR:Oe,unpackAlignment:1,generateMipmaps:!1}),i.needsUpdate=!0,r.toneMapping=vn;let s=r.getDrawingBufferSize(new Jt),o=new $e(s.x,s.y,{type:ke,samples:4}),a=new We({uniforms:{src:{value:o.texture},lut:{value:i},exposure:{value:1},N:{value:e},bg:{value:new Xt(0,0,0)},bg2:{value:new Xt(0,0,0)},useBg:{value:0},tint:{value:new Z(1,1,1)}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }",fragmentShader:`precision highp float; precision highp sampler3D;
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
      }`,depthTest:!1,depthWrite:!1,toneMapped:!1}),l=new Ae(new vi(2,2),a);l.frustumCulled=!1;let c=new ls,f=new Qn(-1,1,1,-1,0,1);return c.add(l),{exposure(u){return a.uniforms.exposure.value=u,this},tint(u,h,d){return a.uniforms.tint.value.set(u,h,d),this},dispose(){o.dispose(),i.dispose(),a.dispose()},background(u,h=u){return a.uniforms.bg.value.copy(u),a.uniforms.bg2.value.copy(h),a.uniforms.useBg.value=1,this},setSize(u,h){return o.setSize(u,h),this},render(u,h){let d=new Xt,g=r.getClearAlpha();r.getClearColor(d),r.setRenderTarget(o),a.uniforms.useBg.value&&r.setClearColor(0,0),r.render(u,h),r.setRenderTarget(null),r.setClearColor(d,g),r.render(c,f)}}}var Ev={pectoral:{stiff:85,damp:4.2,limit:.38,gain:1.35,grav:.22,soft:.45},glute:{stiff:120,damp:5.5,limit:.26,gain:1.2,grav:.12,soft:.35}},Av={skirt:{pullRoot:.3,pullTip:.012,keep:.985,grav:1,margin:.012},hair:{pullRoot:.2,pullTip:.006,keep:.982,grav:1,margin:.01}},Rn=new Z,Cn=new Z,xr=new me,xo=new me,Ul=new Yt,ai=new Z,Fl=new Z,Ol=new Z,xs=new Z,_r=new Z,_s=new me,_o=new Z,Qd=new me,Rv=new Z,tp=new me,Bl=class{constructor(t,e={},n={}){this.root=t,this.strength=1,this.step=1/120,this.acc=0,this.springs=[],this.chains=[],this.gravity=new Z(0,-9.8,0),t.updateMatrixWorld(!0);let i={};for(let[s,o]of Object.entries(e)){let a=t.getObjectByName(s);if(!a||!a.isBone)continue;let l=o.kind||(s.includes("glute")?"glute":"pectoral");if(l==="skirt"||l==="hair"){i[s]={b:a,kind:l,tip:new Z(...o.tip),parent:o.parent};continue}this.springs.push({b:a,rest:a.quaternion.clone(),tip:new Z(...o.tip),cfg:{...Ev[l],...n[l]||{}},pos:new Z,vel:new Z,ready:!1,q0:a.parent.getWorldQuaternion(new me).invert(),dg:new Z})}for(let[s,o]of Object.entries(i)){if(i[o.parent])continue;let a=[],l=s;for(;l;){let f=i[l];a.push({b:f.b,rest:f.b.quaternion.clone(),tip:f.tip}),l=Object.keys(i).find(u=>i[u].parent===l)}let c=a.length;this.chains.push({kind:o.kind,cfg:{...Av[o.kind],...n[o.kind]||{}},bones:a,dg:new Z,q0:a[0].b.parent.getWorldQuaternion(new me).invert(),p:Array.from({length:c+1},()=>new Z),o:Array.from({length:c+1},()=>new Z),T:Array.from({length:c+1},()=>new Z),len:new Float32Array(c),ready:!1})}if(this.contact=n.contact||null,this.press=n.press??190,this.contact)for(let s of this.springs)/pectoral/.test(s.b.name)&&(s.pts=this.contact.points(s.b),s.hit=new Z);this.colliders=[];for(let s of n.colliders||[]){let o=t.getObjectByName(s.bone);o&&this.colliders.push({b:o,a:new Z(...s.a),e:new Z(...s.b),r:s.r,A:new Z,B:new Z,R:s.r})}}reset(){for(let t of this.springs)t.ready=!1,t.b.quaternion.copy(t.rest);for(let t of this.chains){t.ready=!1;for(let e of t.bones)e.b.quaternion.copy(e.rest)}}#t(t,e){let n=t.b;return Ul.compose(n.position,t.rest,n.scale),Ul.premultiply(n.parent.matrixWorld),e.copy(t.tip).applyMatrix4(Ul)}#i(t){let e=null;for(let n=0;n<t.bones.length;n++){let i=t.bones[n],s=new Yt().compose(i.b.position,i.rest,i.b.scale);e=n===0?s.premultiply(i.b.parent.matrixWorld):s.premultiply(e),n===0&&t.T[0].setFromMatrixPosition(e),t.T[n+1].copy(i.tip).applyMatrix4(e)}}#e(t,e,n){return t.getWorldQuaternion(tp).multiply(e),n.copy(this.gravity).sub(Rv.copy(this.gravity).applyQuaternion(tp))}#n(t,e){Fl.subVectors(t.B,t.A);let n=ar.clamp(Ol.subVectors(e,t.A).dot(Fl)/Math.max(Fl.lengthSq(),1e-9),0,1);return _o.copy(t.A).addScaledVector(Fl,n),Ol.subVectors(e,_o),Ol.length()}#s(t,e,n){for(let i=0;i<this.colliders.length;i++){let s=this.colliders[i],o=e[i]*n,a=this.#n(s,t);a<o&&a>1e-6&&t.addScaledVector(Ol,(o-a)/a)}}#r(t,e,n){let i=0,s=0;Cn.set(0,0,0),_o.setFromMatrixPosition(t.b.matrixWorld);for(let o of t.pts){Rn.copy(o).applyMatrix4(t.b.matrixWorld);let a=this.contact.depth(Rn,ai)+.006*e;a>0&&(Cn.addScaledVector(Rn.sub(_o).cross(ai),a),s+=a,i=Math.max(i,a))}if(s>0){Cn.divideScalar(s);let o=Cn.lengthSq();Cn.multiplyScalar(Math.min(i,.03*e)/(o+(.03*e)**2)),Rn.copy(t.tip).applyMatrix4(t.b.matrixWorld).sub(_o),Cn.cross(Rn).multiplyScalar(this.press)}t.hit.lerp(Cn,1-Math.exp(-n/.03))}update(t){if(!this.springs.length&&!this.chains.length)return;let e=this.strength;if(this.root.updateMatrixWorld(!0),this.contact&&this.contact.update(),e<=0){this.reset();return}let n=this.root.getWorldScale(ai).y;for(let o of this.colliders)o.A.copy(o.a).applyMatrix4(o.b.matrixWorld),o.B.copy(o.e).applyMatrix4(o.b.matrixWorld),o.R=o.r*n;for(let o of this.springs)this.#e(o.b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n);for(let o of this.chains){for(let a of o.bones)a.b.quaternion.copy(a.rest);if(this.#e(o.bones[0].b.parent,o.q0,o.dg).multiplyScalar(o.cfg.grav*n),this.#i(o),!o.ready){for(let a=0;a<o.p.length;a++)o.p[a].copy(o.T[a]),o.o[a].copy(o.T[a]);for(let a=0;a<o.len.length;a++)o.len[a]=o.T[a].distanceTo(o.T[a+1]);o.rad=o.rad||o.T.map(a=>this.colliders.map(l=>Math.min(l.R+o.cfg.margin*n,this.#n(l,a))/n)),o.ready=!0}}if(this.contact)for(let o of this.springs)o.pts&&this.#r(o,n,t);this.acc=Math.min(this.acc+t,.1);let i=Math.floor(this.acc/this.step),s=this.step;for(let o=0;o<i;o++){this.acc-=s;for(let a of this.springs){let l=this.#t(a,Rn);if(!a.ready){a.pos.copy(l),a.vel.set(0,0,0),a.ready=!0;continue}let c=a.cfg,f=c.damp/Math.sqrt(Math.max(.3,e));Cn.subVectors(l,a.pos);let u=Math.min(1,Cn.length()/(.02*n)),h=c.stiff/Math.max(.3,e)*(1-c.soft*(1-u));Cn.multiplyScalar(h).addScaledVector(a.vel,-f).add(a.dg),a.hit&&Cn.add(a.hit),a.vel.addScaledVector(Cn,s),a.pos.addScaledVector(a.vel,s)}for(let a of this.chains){let l=a.cfg,c=a.p.length-1,f=Math.min(1,1/Math.max(.4,e));a.p[0].copy(a.T[0]),a.o[0].copy(a.T[0]);for(let u=1;u<=c;u++){let h=a.p[u],d=a.o[u];Rn.subVectors(h,d).multiplyScalar(l.keep),d.copy(h),h.add(Rn).addScaledVector(a.dg,s*s);let g=u/c,x=(l.pullRoot+(l.pullTip-l.pullRoot)*g)*f;h.lerp(a.T[u],x)}for(let u=0;u<2;u++)for(let h=1;h<=c;h++){Rn.subVectors(a.p[h],a.p[h-1]);let d=Rn.length()||1e-9;a.p[h].copy(a.p[h-1]).addScaledVector(Rn,a.len[h-1]/d),this.#s(a.p[h],a.rad[h],n)}}}for(let o of this.springs){let a=this.#t(o,Rn);ai.setFromMatrixPosition(Ul.compose(o.b.position,o.rest,o.b.scale).premultiply(o.b.parent.matrixWorld));let l=xs.subVectors(a,ai).length();if(l<1e-6)continue;xs.divideScalar(l);let c=_r.subVectors(o.pos,ai).length();if(c<1e-6)continue;_r.divideScalar(c);let f=Math.acos(ar.clamp(xs.dot(_r),-1,1));if(f<1e-6){o.b.quaternion.copy(o.rest);continue}_s.setFromUnitVectors(xs,_r);let u=o.cfg.limit*Math.max(1,e),h=u*Math.tanh(f*o.cfg.gain/u)/f;f*o.cfg.gain>2*u&&(xr.slerpQuaternions(Qd,_s,2*u/o.cfg.gain/f),o.pos.copy(xs).applyQuaternion(xr).multiplyScalar(l).add(ai),o.vel.multiplyScalar(.6)),xr.slerpQuaternions(Qd,_s,h),o.b.parent.getWorldQuaternion(xo),_s.copy(xo).invert().multiply(xr).multiply(xo),o.b.quaternion.copy(_s.multiply(o.rest))}for(let o of this.chains)for(let a=0;a<o.bones.length;a++){let l=o.bones[a];l.b.quaternion.copy(l.rest),l.b.updateMatrixWorld(!0),ai.setFromMatrixPosition(l.b.matrixWorld),xs.copy(l.tip).applyMatrix4(l.b.matrixWorld).sub(ai).normalize(),_r.subVectors(o.p[a+1],ai).normalize(),xr.setFromUnitVectors(xs,_r),l.b.getWorldQuaternion(_s),l.b.parent.getWorldQuaternion(xo),l.b.quaternion.copy(xo.invert().multiply(xr).multiply(_s)),l.b.updateMatrixWorld(!0)}}};var tn=Math.PI/180,Ce=me,jt=Z,ne=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),nn=r=>(r=ne(r),ne(r*r*r*(r*(6*r-15)+10))),li=r=>{let t=nn(r);return 1-Math.pow(1-t,1.25)},vs=r=>r<=0||r>=1?0:Math.sin(Math.PI*r)**2,en=(r,t,e=1)=>(Math.sin(r*.61*e+t*1.7)+.6*Math.sin(r*1.13*e+t*3.1)+.35*Math.sin(r*2.03*e+t*5.3))/1.95,Cv=[[/^(hip|pelvis)$/,"hips",0],[/^spine1/,"torso",.02],[/^spine2/,"torso",.04],[/^spine3/,"torso",.06],[/^spine4/,"torso",.08],[/^neck/,"head",.08],[/^head$/,"head",.1],[/_shoulder$/,"arm",.05],[/_upperarm/,"arm",.07],[/_forearm/,"arm",.12],[/_hand$/,"arm",.18],[/metacarpal|thumb|index|mid|ring|pinky/,"fingers",.22]],vo=.24,kl=r=>/^[lr]_/.test(r)?(r[0]==="l"?"r":"l")+r.slice(1):r,zl=class{constructor(t,e,{face:n=null,skeleton:i=null,contact:s=null,seed:o=7}={}){this.root=t,this.D=e,this.face=n,this.give=s?.006:0,this.bust=s&&s.surface(),this.contact=s,this.thick=s&&s.caps.filter(u=>u.side==="L"),i||t.traverse(u=>{!i&&u.isSkinnedMesh&&/Body/.test(u.name)&&(i=u.skeleton)});let a={};for(let u of i.bones)a[u.name]=u;let l=Object.keys(e.rest).filter(u=>a[u]),c=["l_thigh","l_shin","l_foot","r_thigh","r_shin","r_foot"].filter(u=>a[u]),f=u=>{let h=0;for(;u.parent;)u=u.parent,h++;return h};this.order=[...l,...c].sort((u,h)=>f(a[u])-f(a[h])),this.B={};for(let u of this.order){let h=a[u],d=Cv.find(g=>g[0].test(u))||[0,"leg",0];this.B[u]={n:u,b:h,par:h.parent.name,part:d[1],lag:d[2],side:/^l_/.test(u)?"L":/^r_/.test(u)?"R":"",rest:e.rest[u]?new Ce(...e.rest[u]).normalize():h.quaternion.clone(),t:h.position.clone(),q:new Ce,w:new Ce,p:new jt,R:new Ce,P:new jt}}this.poses={};for(let[u,h]of Object.entries(e.poses)){let d={};for(let g of l)d[g]=new Ce(...h[g]).normalize();this.poses[u]=d}for(let u of this.order){let h=this.B[u],d=this.B[h.par];h.q.copy(h.rest),this._fk(h,d),h.R.copy(h.w),h.P.copy(h.p)}this.leg={};for(let u of["l","r"]){let h=this.B[u+"_thigh"].P,d=this.B[u+"_shin"].P,g=this.B[u+"_foot"].P,x={a:h.distanceTo(d),b:d.distanceTo(g),foot:g.clone(),reach:h.distanceTo(g)*.9995};x.f0=this._legFrames(h,g,new jt(0,0,1),x),this.leg[u]=x}if(s){this.skinH={};for(let u of["l","r"])this.skinH[u]=s.hand(u).map(([h,d])=>{if(!this.B[d]){let g=/^[lr]_(index|mid|ring|pinky)(metacarpal|\d)/.exec(d),x=g&&u+"_"+g[1]+g[2];d=this.B[x]?x:u+"_hand"}return[h,d]})}this.hipY=this.B.hip.P.y,this.rel={},this._torso(),this.rnd=(()=>{let u=o>>>0;return()=>{u=u+1831565813>>>0;let h=Math.imul(u^u>>>15,1|u);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296}})(),this.t=0,this.eye=null,this.shoes={},this.auto=!0,this.energy=1,this.mood="soft",this.extraFace={},this.extraTurn={},this.look=[0,0],this.talk=0,this.em=null,this.queue=[],this.w={},this.blinkAt=1.4,this.blinkT=-1,this.gz={yaw:0,pitch:0,ty:0,tp:0,next:4,hy:0,hp:0,vy:0,vp:0,k:1},this.lookNow=1,this.offNow=[0,0],this.st=null,this._setStance("easy",!1,0),this.nextStance=16,this.nextFidget=11}_torso(){let s=new Float32Array(1080),o=new Float32Array(30).fill(9),a=new Float32Array(30).fill(-9),l=[],c=new jt;this.root.updateMatrixWorld(!0);let f=this.root.matrixWorld.clone().invert(),u=new Yt;this.root.traverse(d=>{if(!d.isSkinnedMesh||!/Body/.test(d.name))return;let g=d.skeleton.bones.map(m=>/shoulder|arm|hand|carpal|thumb|index|mid|ring|pinky|neck|head|shin|foot|toe/.test(m.name)),x=d.geometry.attributes.skinIndex,y=d.geometry.attributes.skinWeight;u.multiplyMatrices(f,d.matrixWorld);for(let m=0;m<x.count;m++){let S=0;for(let v=0;v<4;v++)g[x.getComponent(m,v)]&&(S+=y.getComponent(m,v));if(S>.45)continue;d.getVertexPosition(m,c),c.applyMatrix4(u);let b=Math.floor((c.y-.8)/.02);b<0||b>=30||(l.push([b,c.x,c.z]),o[b]=Math.min(o[b],c.z),a[b]=Math.max(a[b],c.z))}});let h=Array.from(o,(d,g)=>d<9?(d+a[g])/2:0);for(let[d,g,x]of l){let y=Math.atan2(g,x-h[d]),m=(Math.round(y/(2*Math.PI)*36)%36+36)%36,S=d*36+m;s[S]=Math.max(s[S],Math.hypot(g,x-h[d]))}for(let d=0;d<4;d++)for(let g=0;g<s.length;g++)if(!s[g]){let x=Math.floor(g/36),y=g%36,m=[s[x*36+(y+1)%36],s[x*36+(y+36-1)%36]].filter(Boolean);m.length&&(s[g]=m.reduce((S,b)=>S+b)/m.length)}this.tor={Y0:.8,DY:.02,NY:30,NA:36,r:s,cz:h,top:1.38}}_round(t,e){let n=this.tor,i=ne((t-n.Y0)/n.DY-.5,0,n.NY-1.001),s=Math.floor(i),o=i-s,a=(e/(2*Math.PI)*n.NA%n.NA+n.NA)%n.NA,l=Math.floor(a),c=a-l,f=(u,h)=>n.r[u*n.NA+h%n.NA];return[(f(s,l)*(1-c)+f(s,l+1)*c)*(1-o)+(f(s+1,l)*(1-c)+f(s+1,l+1)*c)*o,n.cz[s]*(1-o)+n.cz[s+1]*o]}_around(t,e,n){let i=this.B.spine4,s=t.a[2]+(t.e[2]-t.a[2])*n,o=t.a[0]+(t.e[0]-t.a[0])*n,[a,l]=this._round(s,o),c=.055*vs(n*.5+0)+.03*n,f=Math.max(t.a[1]+(t.e[1]-t.a[1])*n,(a+.03+c)*Math.min(1,n*6)),u=i.w.clone().multiply(i.R.clone().invert());return{p:new jt(Math.sin(o)*f,s,Math.cos(o)*f+l).sub(i.P).applyQuaternion(u).add(i.p),q:u.multiply(new Ce().setFromAxisAngle(new jt(0,1,0),o-t.a[0])).multiply(i.R).multiply(t.q)}}_turn(t,e,n,i){let s=e.clone().multiply(t.clone().invert());s.w<0&&s.set(-s.x,-s.y,-s.z,-s.w),s.w<.8&&s.y*i<0&&s.set(-s.x,-s.y,-s.z,-s.w);let o=new jt(s.x,s.y,s.z),a=o.length();return a<1e-5||n<=0?t.clone():new Ce().setFromAxisAngle(o.divideScalar(a),2*Math.atan2(a,s.w)*n).multiply(t)}_way(t,e,n){let i=this.B.spine4,s=(o,a)=>{let l=this._touch(o,e,"spine4",a).p.clone().applyQuaternion(i.R).add(i.P),c=this._round(l.y,0)[1],f=Math.atan2(l.x,l.z-c);return e==="R"&&f>Math.PI/2&&(f-=2*Math.PI),e==="L"&&f<-Math.PI/2&&(f+=2*Math.PI),[f,Math.hypot(l.x,l.z-c),l.y]};return{a:s(t,n),e:s("easy",!1),q:this._touch(t,e,"spine4",n).q.clone()}}_inside(t,e,n){let i=this.tor,s=0,o=0;n.set(0,0,0);for(let[a,l,c]of[["spine4",1.2,9],["spine2",1.06,1.2],["pelvis",-9,1.06]]){let f=this.B[a],u=t.clone().sub(f.p).applyQuaternion(f.w.clone().invert()).applyQuaternion(f.R).add(f.P),h=ne((u.y-l)/.05+.5)*ne((c-u.y)/.05+.5);if(h<=0)continue;o+=h;let d=ne((u.y-i.Y0)/i.DY-.5,0,i.NY-1.001),g=Math.floor(d),x=d-g,y=i.cz[g]*(1-x)+i.cz[g+1]*x,m=u.x,S=u.z-y,b=(Math.atan2(m,S)/(2*Math.PI)*i.NA+i.NA)%i.NA,v=Math.floor(b),M=b-v,T=(A,E)=>i.r[A*i.NA+E%i.NA],C=(T(g,v)*(1-M)+T(g,v+1)*M)*(1-x)+(T(g+1,v)*(1-M)+T(g+1,v+1)*M)*x,p=Math.hypot(m,S)||1e-4,_=(C+e-p)*ne((i.top-u.y)/.06)*ne((u.y-i.Y0)/.04);_<=0||(s+=_*h,n.addScaledVector(new jt(m/p,0,S/p).applyQuaternion(f.R.clone().invert()).applyQuaternion(f.w),_*h))}return o>0&&(s/=o,n.divideScalar(o)),s}_swing(t,e){let n=this.B[t+"_upperarm"],i=this.B[t+"_forearm"],s=this.B[t+"_hand"],o=new Ce().setFromAxisAngle(s.p.clone().sub(n.p).normalize(),e),a=s.w.clone(),l=o.clone().multiply(i.w);n.q.copy(this.B[n.par].w.clone().invert().multiply(o.multiply(n.w)));let c=!1;for(let f of this.order){let u=this.B[f];u===n&&(c=!0),!(!c||u.side!==n.side||u.part!=="arm"&&u.part!=="fingers")&&(u===i&&u.q.copy(this.B[u.par].w.clone().invert().multiply(l)),u===s&&u.q.copy(this.B[u.par].w.clone().invert().multiply(a)),this._fk(u,this.B[u.par]))}}_skirt(t){let e=t==="L"?"l":"r",n=this.B,i=n[e+"_hand"],s=n[e+"_mid1"],o=n[e+"_mid3"],a=n[e+"_forearm"],l=new jt,c=new jt,f=new jt,u=[[i,s,0,.022],[i,s,1,.016],[o,o,0,.01],[a,i,.7,.026],[a,i,.4,.03]],h=new jt,d=n.pelvis,g=d.w.clone().multiply(d.R.clone().invert()).invert(),x=this.contact&&this.contact.pants||[0,0];for(let y=0;y<4;y++){let m=0,S=0;h.set(0,0,0);for(let[b,v,M,T]of u){c.lerpVectors(b.p,v.p,M);let C=x[0]&&f.copy(c).sub(d.p).applyQuaternion(g).y+d.P.y,p=T+x[0]*ne((x[1]+.01-C)/.03),_=this._inside(c,p+.012,l)-.012;if(l.lengthSq()<1e-10)continue;let A=_-.004,E=.006,R=A<=-E?0:A>=E?A:(A+E)*(A+E)/(4*E);R<=0||(l.normalize(),h.addScaledVector(l,R*R),S+=R*R,m=Math.max(m,R))}if(m<5e-4)break;h.divideScalar(S),h.normalize().multiplyScalar(m),this._reach(t,{to:i.p.clone().add(h),hw:i.w.clone(),w:1},1)}}_clear(t,e=0){let n=t==="L"?"l":"r",i=this.B,s=i[n+"_upperarm"],o=i[n+"_hand"],a=i[n+"_forearm"],l=i[n+"_mid1"],c=i[n+"_mid3"],f=new jt,u=new jt,h=new jt,d=new jt,g=new jt,x=i.spine4,y=x.w.clone().multiply(x.R.clone().invert()),m=(this.off||(this.off={L:{p:new jt,a:0},R:{p:new jt,a:0}}))[t],S=o.p.clone(),b=this.order.map(Y=>i[Y]).filter(Y=>Y.side===t&&(Y.part==="arm"||Y.part==="fingers")),v=b.map(Y=>Y.q.clone()),M=(Y,F)=>{b.forEach((G,H)=>{G.q.copy(v[H]),this._fk(G,i[G.par])}),Y.lengthSq()>1e-9&&this._reach(t,{to:S.clone().add(Y),w:1},1),Math.abs(F)>1e-4&&this._swing(n,F)},T=m.p.clone().applyQuaternion(y),C=this.give,p=m.a,_=0,A=[[s,a,.5,.041,.5],[s,a,.72,.04,.72],[s,a,.92,.038,.92],[a,o,.12,.038,.88],[a,o,.3,.036,.7],[a,o,.5,.032,.5],[a,o,.72,.027,.28]],E=[[o,l,0,.024],[o,l,1,.018],[c,c,0,.012]],R=this.bust,I=R&&R.c&&R.c.distanceTo(a.p)<.42,P=(Y,F,G,H,st,ct,vt,wt,At)=>({x:Y,y:F,a:G,b:H,r0:st,r1:ct,k0:vt,k1:wt,lim:At}),D=this.thick,k=I?[P(s,a,.34,1,D[0].r0,D[0].r1,.34,1,C),P(a,o,0,.5,D[1].r0,D[1].r1,1,.5,C),P(a,o,.5,1,D[2].r0,D[2].r1,.5,0,C),P(o,l,0,1,.017,.0125,0,0,.002),P(l,c,0,1,.0095,.006,0,0,.001)]:[];T.multiplyScalar(.5),p*=.5;for(let Y=0;Y<6;Y++){M(T,p),_=0,h.subVectors(o.p,s.p).normalize(),d.subVectors(a.p,s.p),d.addScaledVector(h,-d.dot(h));let F=d.length();g.crossVectors(h,d).divideScalar(F||1);let G=0,H=0,st=0,ct=new jt;for(let[vt,wt,At,Q,rt]of A){let bt=this._inside(u.lerpVectors(vt.p,wt.p,At),Q,f)-C;bt>0&&(_=Math.max(_,bt),G+=bt*bt*f.dot(g)*rt,H+=bt*rt*rt,ct.addScaledVector(f,bt*bt*(2-rt)),st+=bt)}for(let[vt,wt,At,Q]of E){let rt=this._inside(u.lerpVectors(vt.p,wt.p,At),Q,f);rt>0&&(_=Math.max(_,rt),ct.addScaledVector(f,rt*rt),st+=rt)}for(let vt of k){let wt=vt.x.p,At=vt.y.p.x-wt.x,Q=vt.y.p.y-wt.y,rt=vt.y.p.z-wt.z,bt=At*At+Q*Q+rt*rt,Ct=0,Rt=0,et=0;f.set(0,0,0);for(let ot of R.pts){let ut=ot.w.x-wt.x,V=ot.w.y-wt.y,z=ot.w.z-wt.z,U=ne((ut*At+V*Q+z*rt)/bt,vt.a,vt.b),q=(U-vt.a)/(vt.b-vt.a),it=ut-At*U,X=V-Q*U,ht=z-rt*U,j=vt.r0+(vt.r1-vt.r0)*q-Math.sqrt(it*it+X*X+ht*ht)-vt.lim;j<=0||(Ct=Math.max(Ct,j),f.addScaledVector(ot.m,j*j),Rt+=j*j*(vt.k0+(vt.k1-vt.k0)*q),et+=j*j)}Ct&&(f.normalize(),Rt/=et,_=Math.max(_,Ct),G+=Ct*Ct*f.dot(g)*Rt,H+=Ct*Rt*Rt,ct.addScaledVector(f,Ct*Ct*(2-Rt)),st+=Ct)}if(_<8e-4)break;F>.05&&H>0&&(p=ne(p+ne(G/H/F*1.3,-.25,.25),-.85,.85)),st>0&&T.addScaledVector(ct,(Y<2&&F>.05?.5:1.1)*(1-e)/st)}T.applyQuaternion(y.clone().invert());let O=1-Math.exp(-this.dt/.07);m.p.add(T.sub(m.p).multiplyScalar(O).clampLength(0,.9*this.dt)),m.a+=ne((p-m.a)*O,-4*this.dt,4*this.dt),M(m.p.clone().applyQuaternion(y),m.a)}_apart(){let t=this.B;if(!this.contact)return;let e=this.arms||(this.arms=this.contact.caps.filter(x=>t[x.b.name]).map(x=>{let y=t[x.b.name],m=y.R.clone().invert();return{n:x.b.name,side:x.side,r0:x.r0,r1:x.r1,a:x.lo.clone().sub(y.P).applyQuaternion(m),e:x.hi.clone().sub(y.P).applyQuaternion(m),A:new jt,E:new jt}})),n=t.spine4,i=n.w.clone().multiply(n.R.clone().invert()),s=i.clone().invert(),o=this.gone||(this.gone={L:new jt,R:new jt}),a={L:o.L.clone().applyQuaternion(i).multiplyScalar(.6),R:o.R.clone().applyQuaternion(i).multiplyScalar(.6)},l={};for(let x of["L","R"]){let y=x==="L"?"l":"r";l[x]={h:t[y+"_hand"].p.clone(),m:this.order.map(m=>t[m]).filter(m=>m.side===x&&(m.part==="arm"||m.part==="fingers"))},l[x].q=l[x].m.map(m=>m.q.clone())}let c=(x,y)=>{let m=l[x];m.m.forEach((S,b)=>{S.q.copy(m.q[b]),this._fk(S,t[S.par])}),y.lengthSq()>1e-9&&this._reach(x,{to:m.h.clone().add(y),w:1},1)},f=new jt,u=new jt,h=new jt,d=new jt;for(let x=0;x<6;x++){c("L",a.L),c("R",a.R);for(let b of e){let v=t[b.n];b.A.copy(b.a).applyQuaternion(v.w).add(v.p),b.E.copy(b.e).applyQuaternion(v.w).add(v.p)}let y=0,m={L:new jt,R:new jt},S={L:0,R:0};for(let b of e)if(b.side==="L"){for(let v of e)if(v.side==="R"){f.subVectors(b.E,b.A),u.subVectors(v.E,v.A),h.subVectors(b.A,v.A);let M=f.dot(f),T=u.dot(u),C=u.dot(h),p=f.dot(h),_=f.dot(u),A=M*T-_*_,E=A>1e-12?ne((_*C-p*T)/A):0,R=(_*E+C)/T;R<0?(R=0,E=ne(-p/M)):R>1&&(R=1,E=ne((_-p)/M)),d.copy(h).addScaledVector(f,E).addScaledVector(u,-R);let I=d.length(),P=b.r0+(b.r1-b.r0)*E+v.r0+(v.r1-v.r0)*R-I-.004;if(P<=0)continue;y=Math.max(y,P),d.divideScalar(I||1);let D=b.n.includes("upper")?0:1,k=v.n.includes("upper")?0:1;if(!D&&!k)continue;let O=b.A.clone().addScaledVector(f,E).sub(n.p).applyQuaternion(s),Y=v.A.clone().addScaledVector(u,R).sub(n.p).applyQuaternion(s),F=d.clone().applyQuaternion(s).dot(new jt(O.x*.3,0,O.z).normalize()),G=D&&k?ne(.5+.6*F,.15,.85):D;m.L.addScaledVector(d,P*P*G),S.L+=P,m.R.addScaledVector(d,-P*P*(1-G)),S.R+=P}}if(y<8e-4)break;for(let b of["L","R"])S[b]>0&&a[b].addScaledVector(m[b],1.15/S[b])}let g=1-Math.exp(-this.dt/.07);for(let x of["L","R"])o[x].add(a[x].applyQuaternion(s).sub(o[x]).multiplyScalar(g).clampLength(0,.6*this.dt)),c(x,o[x].clone().applyQuaternion(i))}_palm(t){let e=this.B,n=e[t+"_hand"],i=n.w.clone().invert(),s=_=>_.p.clone().sub(n.p).applyQuaternion(i),o=s(e[t+"_mid1"]),a=s(e[t+"_index1"]).sub(s(e[t+"_pinky1"])).normalize(),l=new jt().crossVectors(o,a).normalize();t==="r"&&l.negate();let c=this.skinH[t],f=c.map(([_,A])=>{let E=e[A];return[_.clone().sub(E.P).applyQuaternion(E.R.clone().invert()).applyQuaternion(E.w).add(E.p).sub(n.p).applyQuaternion(i),A]}),u=o.clone().normalize(),h=o.length(),d=l.clone(),g=new jt().crossVectors(u,l),x=[],y=[],m=[],S=[],b=[];for(let[_,A]of f){let E=_.dot(u)/h;E<.12||(b.push([_,A]),E<.5&&/hand|meta/.test(A)&&x.push(_),/(mid|ring)3$/.test(A)&&y.push(_),/index[12]$/.test(A)&&m.push(_),/(ring|pinky)[12]$/.test(A)&&S.push(_))}for(let[_,A]of[[x,/hand|meta/],[y,/(mid|ring)3$/],[m,/index[12]$/],[S,/(ring|pinky)[12]$/]])if(!_.length)for(let[E,R]of f)A.test(R)&&_.push(E);b.length||b.push(...f);let v=_=>_.reduce((A,E)=>E.dot(l)>A.dot(l)?E:A);for(let _=0;_<3;_++)for(let[A,E,R]of[[x,y,u],[m,S,g]]){let I=v(E).clone().sub(v(A)),P=I.dot(R);Math.abs(P)<.01||l.addScaledVector(R,-ne(I.dot(l)/P,-.3,.3)).normalize()}let M=l.clone(),T=M.angleTo(d);T>.5&&l.copy(d).lerp(M,.5/T).normalize();let C=v(x).clone().lerp(v(y),.5),p=Math.max(...b.map(([_])=>_.dot(l)));return C.addScaledVector(l,p-C.dot(l)),C.addScaledVector(g,o.dot(g)*.5-C.dot(g)),u.addScaledVector(l,-u.dot(l)).normalize(),{n:l,f:u,c:C,gaps:b.map(([_,A])=>[p-_.dot(l),A])}}_palms(t,e,n=0){let i=this.B,s=i.spine4,o=s.w.clone().multiply(s.R.clone().invert()),a=o.clone().invert(),l={};for(let u of this.order){let h=i[u];if(h.side!=="L"||h.part!=="fingers")continue;let d=i[kl(u)].q;h.q.slerp(new Ce(d.x,-d.y,-d.z,d.w),t),this._fk(h,i[h.par])}for(let u of["l","r"]){let h=this._palm(u),d=i[u+"_hand"];l[u]={P:h,H:d,c:h.c.clone().applyQuaternion(d.w).add(d.p).sub(s.p).applyQuaternion(a),f:h.f.clone().applyQuaternion(d.w).applyQuaternion(a)}}let c=l.l.c.clone().add(l.r.c).multiplyScalar(.5),f=l.l.f.clone().add(l.r.f);f.x=0,f.normalize();for(let[u,h]of[["l",1],["r",-1]]){let d=l[u],g=new jt(-h,0,0),x=f.clone().applyAxisAngle(new jt(1,0,0),h*n*tn/2),y=(b,v)=>new Ce().setFromRotationMatrix(new Yt().makeBasis(b,v,new jt().crossVectors(b,v))),m=o.clone().multiply(y(g,x)).multiply(y(d.P.n,d.P.f).invert()),S=new jt(h*(e/2-.0012),c.y,c.z).applyQuaternion(o).add(s.p).sub(d.P.c.clone().applyQuaternion(m));this._reach(u==="l"?"L":"R",{to:d.H.p.clone().lerp(S,t),hw:d.H.w.clone().slerp(m,t),w:1},1)}}play(t,{mirror:e=!1,size:n=1}={}){if(!this.D.emotes[t])return!1;let i=this.D.emotes[t],s=this.st;if(s&&!this.em&&s.to.far.length===1&&!(i.use.L&&i.use.R)){let a=i.use.R?"R":"L",l=e?a==="L"?"R":"L":a;s.to.far[0]===l&&(e=!e)}let o=this.em?this._snap():null;return this.em={name:t,e:this.D.emotes[t],mirror:e,size:n,t:0,snap:o,dur:Math.max(this.D.emotes[t].keys.at(-1).t,o?1.15:0)},this.nextFidget=this.t+this.em.dur+8+8*this.rnd(),this.nextStance=Math.max(this.nextStance,this.t+this.em.dur+5),!0}stance(t,{mirror:e=!1,time:n=2.3}={}){this.D.stances[t]&&this._setStance(t,e,n)}_far(t){let e=this.st,n=this.D.stances[e.name];return[...Object.keys(n.touch||{}),...n.far||[]].map(s=>e.mirror?s==="L"?"R":"L":s).some(s=>t.e.use[t.mirror?s==="L"?"R":"L":s]&&!(t.snap&&t.snap.arm[s]>.5))}get busy(){return!!this.em}ease(){this.em&&this.em.name!=="_rest"&&(this.D.emotes._rest||={use:{},keys:[{t:1.05,p:null}],face:[],look:[]},this.play("_rest"))}release(){for(let t of this.order)/foot$/.test(t)||this.B[t].b.quaternion.copy(this.B[t].rest);this.B.hip.b.position.copy(this.B.hip.P),this.face&&this.face.set({}).gaze(0,0)}_touch(t,e,n,i){let s=[t,e,n,i].join(),o=this.rel[s];if(o)return o;let a=this.poses[t];for(let d of this.order){let g=this.B[d];g.part!=="leg"&&(g.q.copy(a[d]?this._pose(a,d,i):g.rest),d==="hip"&&g.t.copy(g.P),this._fk(g,this.B[g.par]))}let l=this.B[n],c=this.B[(e==="L"?"l":"r")+"_hand"],f=l.w.clone().invert(),u=this.B.spine4,h=u.w.clone().invert();return this.rel[s]={anchor:n,p:c.p.clone().sub(l.p).applyQuaternion(f),q:f.multiply(c.w),cq:h.multiply(c.w)}}_touches(t,e,n){let i={};for(let[s,o]of Object.entries(t||{})){let a=n?s==="L"?"R":"L":s;i[a]=this._touch(e,a,o,n)}return i}_reach(t,e,n){let i=t==="L"?"l":"r",s=this.B[i+"_upperarm"],o=this.B[i+"_forearm"],a=this.B[i+"_hand"],l=this.B[e.anchor],c=e.to||a.p.clone().lerp(e.p.clone().applyQuaternion(l.w).add(l.p),n),f=e.hw||a.w.clone();if(l){let C=l.w.clone().multiply(e.q),p=C.clone().multiply(this.B.spine4.w.clone().multiply(e.cq).invert());f=new Ce().slerp(p,n).multiply(a.w).slerp(C,nn((n-.8)/.2))}let u=o.p.clone().sub(s.p),h=a.p.clone().sub(o.p),d=u.length(),g=h.length(),x=ne(c.distanceTo(s.p),Math.abs(d-g)+.01,(d+g)*.999),y=u.clone().cross(h).normalize(),m=u.angleTo(h),S=Math.PI-Math.acos(ne((d*d+g*g-x*x)/(2*d*g),-1,1)),b=new Ce().setFromAxisAngle(y,S-m),v=h.applyQuaternion(b).add(o.p).sub(s.p).normalize(),M=new Ce().setFromUnitVectors(v,c.sub(s.p).normalize());o.q.copy(s.w.clone().invert().multiply(b).multiply(o.w)),s.q.copy(this.B[s.par].w.clone().invert().multiply(M).multiply(s.w));let T=!1;for(let C of this.order){let p=this.B[C];p.side!==t||p.part!=="arm"&&p.part!=="fingers"||p===this.B[i+"_shoulder"]||(p===a&&p.q.copy(this.B[p.par].w.clone().invert().multiply(f)),this._fk(p,this.B[p.par]),T=!0)}return T}_setStance(t,e,n){let i=this.D.stances[t],s=this.poses[i.p],o={q:{},feet:{},hips:e?[-i.hips[0],i.hips[1]]:[...i.hips],add:this._add(i.add,e),touch:this._touches(i.touch,i.p,e),far:(i.far||[]).map(h=>e?h==="L"?"R":"L":h)};for(let h in s){let d=this.B[h],g=this._pose(s,h,e).clone();(d.part==="hips"||d.part==="torso"||d.part==="head")&&i.torso<1&&g.copy(d.rest.clone().slerp(g,i.torso)),o.q[h]=g}for(let h of["l","r"]){let d=i.feet[e?h==="l"?"r":"l":h];o.feet[h]=e?[-d[0],d[1],-d[2]]:[...d]}o.front=!!i.front,o.way={};for(let h of o.far)o.way[h]=this._way(i.p,h,e);let a=this.st?this._stanceNow():o;if(this.st)for(let h of["l","r"]){let d=a.feet[h],g=o.feet[h];Math.hypot(d[0]-g[0],d[1]-g[1])<.018&&Math.abs(d[2]-g[2])<5&&(o.feet[h]=[...d])}let l=h=>Math.hypot(a.feet[h][0]-o.feet[h][0],a.feet[h][1]-o.feet[h][1])+Math.abs(a.feet[h][2]-o.feet[h][2])*.002,c=a.hips[0]-(a.feet.l[0]+a.feet.r[0])/2>0?"r":"l",f={},u=[c,c==="l"?"r":"l"].filter(h=>l(h)>.001);u.forEach((h,d)=>{f[h]=u.length===1?[.22,.66]:[.1+.42*d,.5+.42*d]}),this.st={name:t,mirror:e,from:a,to:o,t:n?0:1,T:n||1,steps:f},n&&(this.nextStance=this.t+15+13*this.rnd())}_stanceNow(){let t=this.st,e=ne(t.t/t.T),n={q:{},feet:{},hips:[0,0],add:{},touch:{},front:e<.5?t.from.front:t.to.front,far:e<.5?t.from.far:t.to.far,way:e<.5?t.from.way:t.to.way,out:{L:null,R:null},lift:{l:0,r:0},pitch:{l:0,r:0}};for(let s in t.to.q){let o=this.B[s],a=li((e-o.lag)/(1-vo));n.q[s]=o.part==="arm"&&t.from.far.includes(o.side)!==t.to.far.includes(o.side)?this._drop(t.from.q[s],this.poses.easy[s],t.to.q[s],a):o.part==="arm"&&t.from.front!==t.to.front&&(t.from.touch[o.side]||t.to.touch[o.side])?this._drop(t.from.q[s],this._pose(this.poses.via,s,o.side==="L"),t.to.q[s],a):t.from.q[s].clone().slerp(t.to.q[s],a)}{let s=li((e-.18)/(1-vo)),o=[];for(let[a,l]of Object.entries(t.from.touch)){let c=l.w===void 0?1:l.w;c*(1-s)>.001&&o.push([a,l,c*(1-s)])}for(let[a,l]of Object.entries(t.to.touch))s>.001&&o.push([a,l,s]);n.list=o;for(let[a,l,c]of o)(!n.touch[a]||c>n.touch[a].w)&&(n.touch[a]={...l,w:c})}for(let s of["L","R"])if(t.from.far.includes(s)!==t.to.far.includes(s)){let o=li((e-.12)/(1-vo)),a=t.from.far.includes(s);n.out[s]=[(a?t.from:t.to).way[s],a?o:1-o]}let i=nn(e);for(let s of new Set([...Object.keys(t.from.add),...Object.keys(t.to.add)])){let o=t.from.add[s]||[0,0,0],a=t.to.add[s]||[0,0,0];n.add[s]=o.map((l,c)=>l+(a[c]-l)*i)}n.hips=t.from.hips.map((s,o)=>s+(t.to.hips[o]-s)*i);for(let s of["l","r"]){let o=t.steps[s],a=t.from.feet[s],l=t.to.feet[s];if(!o){n.feet[s]=[...l];continue}let c=ne((e-o[0])/(o[1]-o[0])),f=nn(c),u=Math.hypot(a[0]-l[0],a[1]-l[1]);n.feet[s]=a.map((h,d)=>h+(l[d]-h)*f),n.lift[s]=vs(c)*ne(.014+u*.16,0,.035),n.pitch[s]=11*Math.sin(Math.PI*Math.min(1,c*1.15))*(c<.87?1:0)*vs(Math.min(1,c*1.15)),n.hips[0]+=(s==="l"?-1:1)*.022*vs((e-o[0]+.12)/(o[1]-o[0]+.2))}return n}_drop(t,e,n,i){let s=(l,c)=>l.clone().slerp(c,i),o=s(t,e),a=s(e,n);return s(s(o,e),s(e,a))}_pose(t,e,n){if(!n)return t[e];let i=t[kl(e)];return new Ce(i.x,-i.y,-i.z,i.w)}_add(t,e){let n={};for(let[i,s]of Object.entries(t||{}))n[e?kl(i):i]=e?[s[0],-s[1],-s[2]]:s;return n}_target(t,e,n){return t&&!Array.isArray(t)&&typeof t=="object"&&(t=e.part==="fingers"?t.fingers:t.arm),t?Array.isArray(t)?this._pose(this.poses[t[0]],e.n,n).clone().slerp(this._pose(this.poses[t[1]],e.n,n),t[2]):this._pose(this.poses[t],e.n,n):null}_emoteAt(t){let e=this.em,n=e.e,i=n.keys,s=e.t,o={},a={},l=0,c=M=>(n.use[e.mirror&&M==="L"?"R":e.mirror&&M==="R"?"L":M]||0)*e.size,f=M=>{let T=null,C=0;for(let p of i){let _=p.t-C,A=M*Math.min(_,.9),E=(s-C-A)/Math.max(.05,_-vo*Math.min(_,.9));if(E<1)return[T,p,Math.max(0,E)];T=p,C=p.t+(p.hold||0)}return[i.at(-1),i.at(-1),1]},u={},h={L:!!e.snap&&!c("L"),R:!!e.snap&&!c("R")},d=M=>li((s/1.15-M)/(1-vo));for(let M in t.q){let T=this.B[M];if(h[T.side]&&(T.part==="arm"||T.part==="fingers")){o[M]=T.part==="arm"&&t.far.includes(T.side)&&e.snap.arm[T.side]>.5?this._drop(e.snap.q[M],this.poses.easy[M],t.q[M],d(T.lag)):e.snap.q[M].clone().slerp(t.q[M],d(T.lag)),u[T.lag]=u[T.lag]||f(T.lag);continue}let C=u[T.lag]||(u[T.lag]=f(T.lag)),[p,_,A]=C,E=T.part==="arm"||T.part==="fingers"?c(T.side):T.part==="torso"?c("torso"):T.part==="head"?c("head"):0,R=Y=>{let F=t.q[M];if(!Y)return e.snap?e.snap.q[M]:F;let G=E?this._target(Y.p,T,e.mirror):null;return G?T.part==="arm"||T.part==="fingers"?E>=1?G:F.clone().slerp(G,E):F.clone().multiply(new Ce().slerp(T.rest.clone().invert().multiply(G),E)):F},I=li(A);_.over&&T.part==="arm"&&(I+=_.over*vs(ne((A-.6)/.4))*1.2);let P=R(p),D=R(_),k=T.part==="arm"||T.part==="fingers",O=Y=>!!(Y?Y.p:e.snap&&e.snap.arm[T.side]>.5);if(P===D)o[M]=P.clone();else if(k&&T.part==="arm"&&E&&O(p)!==O(_)){let Y=this._pose(this.poses.via,M,T.side==="L"),F=ne(I),G=P,H=D;if(t.far.includes(T.side)){let st=this.poses.easy[M];O(_)?G=P.clone().slerp(st,nn(F*2.2)):H=D.clone().slerp(st,nn((1-F)*2.2))}o[M]=G.clone().slerp(Y,F).slerp(Y.clone().slerp(H,F),F),I>1&&o[M].slerp(new Ce().slerpQuaternions(P,D,I),1)}else o[M]=new Ce().slerpQuaternions(P,D,I)}let g=new Set;for(let M of i)for(let T in M.add||{})g.add(T);for(let M of g){let T=e.mirror?kl(M):M,C=this.B[T];if(!C)continue;let[p,_,A]=u[C.lag]||f(C.lag),E=li(A),R=p&&p.add&&p.add[M]||[0,0,0],I=_.add&&_.add[M]||[0,0,0],P=R.map((D,k)=>D+(I[k]-D)*E);a[T]=e.mirror?[P[0],-P[1],-P[2]]:P}if(e.snap)for(let M in e.snap.add){let[T,,C]=f(this.B[M].lag);if(!T){let p=1-li(C),_=a[M]||[0,0,0];a[M]=_.map((A,E)=>A+e.snap.add[M][E]*p)}}let x={},y={},m={L:0,R:0},S={L:null,R:null},b=this._mirTouch(e);for(let M of["L","R"]){let[T,C,p]=f(.18),_=li(p),A=I=>I?I.p?c(M):0:e.snap?e.snap.arm[M]:0;if(h[M]){let I=d(.18);x[M]=e.snap.arm[M]*(1-I),m[M]=e.snap.arm[M]*vs(I),t.far.includes(M)&&e.snap.arm[M]>.5&&(S[M]=[t.way[M],1-I]),y[M]=(e.snap.touch[M]||[]).map(([P,D])=>[P,D*(1-I)]).filter(P=>P[1]>.001);continue}x[M]=A(T)*(1-_)+A(C)*_,m[M]=Math.abs(A(T)-A(C))*vs(_),m[M]&&t.far.includes(M)&&!(e.snap&&!T&&e.snap.arm[M]>.02)&&(S[M]=[t.way[M],A(C)>A(T)?_:1-_]);let E=I=>I&&I.p&&!I.free&&b[M]?1:0,R=E(T)*(1-_)+E(C)*_;if(R>.001?y[M]=[[b[M],R]]:y[M]=[],!T&&e.snap&&e.snap.touch[M])for(let[I,P]of e.snap.touch[M])P*(1-_)>.001&&y[M].unshift([I,P*(1-_)])}let v=null;if(this.contact){let[M,T,C]=f(.18),p=E=>!!E&&E.palms!==void 0,_=p(M),A=p(T);if(_||A){let E=A?T.palms:M.palms+.12,R=_?M.palms:T.palms+.12;v=[(_?1:0)+((A?1:0)-(_?1:0))*li(C),R+(E-R)*(E<R&&_?Math.pow(C,1.7):li(C)),n.twist||0]}}{let[M,T,C]=f(0),p=nn(C);l=(M&&M.dip||0)*(1-p)+(T.dip||0)*p}if(n.shake){let[M,T,C,p]=n.shake,_=ne((s-M)/.25)*ne((T-s)/.9),A=Math.sin(2*Math.PI*C*(s-M))*_*p,E=(R,I,P)=>{let D=[...a[R]||[0,0,0]];D[I]+=P,a[R]=D};E("spine3",0,A*.8),E("neck1",0,-A*.5),E("l_shoulder",2,A),E("r_shoulder",2,-A),l+=.0025*Math.abs(A)}return{q:o,add:a,dip:l,arm:x,touch:y,arc:m,out:S,palms:v}}_mirTouch(t){return t.tk||(t.tk=t.e.touch?this._touches(t.e.touch,t.e.touchPose||t.e.keys[0].p,t.mirror):{})}_snap(){let t=this._stanceNow(),e=this._emoteAt(t);return{q:e.q,add:e.add,arm:e.arm,touch:e.touch}}_track(t,e,n){let i=n;for(let s of t||[])e>=s[0]&&(i=s);return i}_fk(t,e){t.q.normalize(),e?(t.w.copy(e.w).multiply(t.q),t.p.copy(t.t).applyQuaternion(e.w).add(e.p)):(t.w.copy(t.q),t.p.copy(t.t)),t.w.normalize()}_frame(t,e,n){let i=new jt().crossVectors(t,e).normalize(),s=new jt().crossVectors(i,t);return n.setFromRotationMatrix(new Yt().makeBasis(t,s,i))}_legFrames(t,e,n,i){let s=e.clone().sub(t),o=Math.min(s.length(),(i.a+i.b)*.99999);s.normalize();let a=ne((i.a*i.a+o*o-i.b*i.b)/(2*i.a*o),-1,1),l=Math.sqrt(1-a*a),c=n.clone().addScaledVector(s,-n.dot(s)).normalize(),f=new jt().crossVectors(c,s).normalize(),u=t.clone().addScaledVector(s,i.a*a).addScaledVector(c,i.a*l);return{t:this._frame(u.clone().sub(t).normalize(),f,new Ce),s:this._frame(e.clone().sub(u).normalize(),f,new Ce)}}update(t){this.dt=t,this.t+=t;let e=this.t,n=this.st;if(n.t+=t,this.em){let V=this.em,z=V.e.keys,U=this._far(V),q=z.length>1&&(V.t<z[0].t||V.t>z.at(-2).t+(z.at(-2).hold||0));V.t+=t*(U&&q?n.to.far.length?.55:.7:1),V.t>=V.dur&&(this.em=null)}if(this.auto&&!this.em)if(e>this.nextStance){let V=Object.keys(this.D.stances).filter(U=>U!==n.name),z=V[Math.floor(this.rnd()*V.length)];this.rnd()<.35&&(z="easy"),z===n.name&&(z="hip"),this._setStance(z,this.rnd()<.35,2.1+.6*this.rnd())}else e>this.nextFidget&&n.t>n.T+1&&(["hair","shift","shift"][Math.floor(this.rnd()*3)]==="hair"?this.play("hair"):(this.shiftT=e,this.shiftS=this.rnd()<.5?-1:1),this.nextFidget=e+14+14*this.rnd());let i=this._stanceNow(),s=this.em?this._emoteAt(i):{q:i.q,add:{},dip:0,arm:{L:0,R:0},touch:{L:[],R:[]},arc:{L:0,R:0},out:{L:null,R:null}},o=this.B,a=this.energy,l={},c=(V,z,U,q)=>{let it=l[V]||(l[V]=[0,0,0]);it[0]+=z,it[1]+=U,it[2]+=q},f={};for(let[V,z]of Object.entries(i.add))c(V,...z.map(U=>U*(1-(o[V].part==="arm"?s.arm[o[V].side]:0))));for(let[V,z]of Object.entries(s.add))o[V].part==="head"?f[V]=z:c(V,...z);for(let[V,z]of Object.entries(this.extraTurn))if(o[V])o[V].part==="head"?f[V]=f[V]?f[V].map((U,q)=>U+z[q]):z:c(V,...z);else continue;let u=e*14/60%1,h=(u<.4?nn(u/.4):1-nn((u-.4)/.6))*a;c("spine2",-.35*h,0,0),c("spine3",-.75*h,0,0),c("spine4",-.7*h,0,0),c("neck1",.9*h,0,0),c("head",.75*h,0,0),c("l_shoulder",0,0,.9*h),c("r_shoulder",0,0,-.9*h),c("l_upperarm",0,0,-.7*h),c("r_upperarm",0,0,.7*h);let d=en(e,1,.55)*a,g=en(e,2,.5)*a,x=i.hips[0]+.007*d,y=i.hips[1]+.004*g;if(this.shiftT){let V=(e-this.shiftT)/3.6;if(V>=1)this.shiftT=0;else{let z=nn(V/.35)*(1-nn((V-.6)/.4));x+=.018*z*this.shiftS,c("hip",0,0,-1.6*z*this.shiftS),c("spine2",0,0,2*z*this.shiftS)}}c("hip",0,.8*en(e,3,.4)*a,-.5*d),c("spine2",.4*en(e,4,.6)*a,0,.45*d),c("spine4",0,-.7*en(e,3,.4)*a,.3*en(e,5,.5)*a),c("neck2",.5*en(e,6,.9)*a,.9*en(e,7,.7)*a,.5*en(e,8,.6)*a),c("head",.6*en(e,9,.8)*a,1*en(e,10,.75)*a,.8*en(e,11,.55)*a);for(let V of["l","r"]){let z=V==="l"?1:-1;c(V+"_forearm",.7*en(e,12+z,.6)*a,0,.4*en(e,15+z,.5)*a),c(V+"_hand",.9*en(e,18+z,.8)*a,0,.6*en(e,21+z,.7)*a)}let m=o.hip,S=V=>{let z=l[V];return z?new Ce().setFromEuler(new an(z[0]*tn,z[1]*tn,z[2]*tn,"YXZ")):null},b=V=>{let z=o[V.par],U=S(V.n);if(V.q.copy(s.q[V.n]||V.rest),U){let q=z?z.w:new Ce,it=U.multiply(q.clone().multiply(V.q));V.q.copy(q.clone().invert().multiply(it))}this._fk(V,z)},v={};for(let V of["l","r"]){let z=i.feet[V],U=(this.shoes||{})[V+"_foot"];v[V]={a:new jt(z[0],this.leg[V].foot.y+i.lift[V],this.leg[V].foot.z+z[1]),yaw:z[2]*tn,pitch:i.pitch[V]*tn,sh:U}}m.t.set(x,this.hipY,y),b(m),b(o.pelvis);let M=[];for(let V of["l","r"]){let z=o[V+"_thigh"];z.p.copy(z.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);let U=v[V].a,q=z.p.x-U.x,it=z.p.z-U.z,X=this.leg[V].reach;M.push(U.y-i.lift[V]+Math.sqrt(Math.max(.2,X*X-q*q-it*it))-(z.p.y-this.hipY))}let T=.008,C=ne(.5+.5*(M[1]-M[0])/T),p=M[1]+(M[0]-M[1])*C-T*C*(1-C);m.t.y=p-.001-s.dip,this._fk(m,null),this._fk(o.pelvis,m);let _=new jt(0,0,1).applyQuaternion(m.w.clone().multiply(m.R.clone().invert())),A=Math.atan2(_.x,_.z);for(let V of["l","r"]){let z=o[V+"_thigh"],U=o[V+"_shin"],q=o[V+"_foot"],it=this.leg[V],X=v[V],ht=A*.45+X.yaw*.55,j=new jt(Math.sin(ht),0,Math.cos(ht)),B=X.a.clone();z.p.copy(z.t).applyQuaternion(o.pelvis.w).add(o.pelvis.p);for(let gt=0;gt<3;gt++){let L=this._legFrames(z.p,B,j,it);z.w.copy(L.t).multiply(it.f0.t.clone().invert()).multiply(z.R),U.p.copy(U.t).applyQuaternion(z.w).add(z.p),U.w.copy(L.s).multiply(it.f0.s.clone().invert()).multiply(U.R),q.p.copy(q.t).applyQuaternion(U.w).add(U.p),B.add(X.a).sub(q.p)}let dt=o[z.par].w;z.q.copy(dt.clone().invert().multiply(z.w)),U.q.copy(z.w.clone().invert().multiply(U.w)),q.w.setFromEuler(new an(X.pitch,X.yaw,0,"YXZ")).multiply(q.R),X.sh&&q.w.multiply(new Ce(...X.sh)),q.q.copy(U.w.clone().invert().multiply(q.w)).normalize(),z.q.normalize(),U.q.normalize()}let E=this.gz,R=this.em,I=R?this._track(R.e.look,R.t,[0,1,0,0]):[0,1,0,0],P=R&&R.mirror?-1:1,D=(V,z,U)=>V+(z-V)*(1-Math.exp(-t/U));!R&&e>E.next?(E.away?(E.away=0,E.ty=E.tp=0,E.next=e+3.5+5*this.rnd()):(E.away=1,E.ty=(this.rnd()<.5?-1:1)*(10+14*this.rnd()),E.tp=-9+14*this.rnd(),E.next=e+.7+1.3*this.rnd()),this.rnd()<.6&&this._blink()):R&&(E.away=0,E.ty=E.tp=0,E.next=e+2.5+3*this.rnd()),this.lookNow=D(this.lookNow,I[1],.22);let k=E.ty+I[2]*P+this.look[0],O=E.tp+I[3]+this.look[1];for(let V of this.order.map(z=>o[z]))V.part==="torso"&&b(V);let Y=["neck1","neck2","head"].map(V=>o[V]),F=o.head;for(let V of Y)b(V);let G=0,H=0;if(this.eye){let V=this.root.worldToLocal(this.eye.clone()),z=F.p.clone().add(new jt(0,.075,.08).applyQuaternion(F.w)),U=V.sub(z);G=ne(Math.atan2(U.x,U.z)/tn,-70,70),H=ne(Math.atan2(U.y,Math.hypot(U.x,U.z))/tn,-35,35)}let st=new jt(0,0,1).applyQuaternion(F.w.clone().multiply(F.R.clone().invert())),ct=Math.atan2(st.x,st.z)/tn,vt=Math.asin(ne(st.y,-1,1))/tn,wt=ne((G+E.ty*.45-ct)*.72,-38,38)*this.lookNow,At=ne((H+E.tp*.4-vt)*.6,-16,16)*this.lookNow,Q=(V,z,U,q)=>{let it=q*q*(z-V)-2*q*U;return[V+(U+it*t)*t,U+it*t]};[E.hy,E.vy]=Q(E.hy,wt,E.vy,6.5),[E.hp,E.vp]=Q(E.hp,At,E.vp,6.5),Y.forEach((V,z)=>{let U=[.22,.26,.52][z];c(V.n,-E.hp*U,E.hy*U,E.hy*U*-.06),f[V.n]&&c(V.n,...f[V.n]),b(V)});let rt=new jt(0,0,1).applyQuaternion(F.w.clone().multiply(F.R.clone().invert())),bt=F.w.clone().multiply(F.R.clone().invert()).invert(),Ct=(G*this.lookNow+(1-this.lookNow)*Math.atan2(rt.x,rt.z)/tn+k)*tn,Rt=(H*this.lookNow+(1-this.lookNow)*Math.asin(ne(rt.y,-1,1))/tn+O)*tn,et=new jt(Math.sin(Ct)*Math.cos(Rt),Math.sin(Rt),Math.cos(Ct)*Math.cos(Rt)).applyQuaternion(bt),ot=ne(Math.atan2(et.x,et.z)/tn,-24,24),ut=ne(Math.asin(ne(et.y,-1,1))/tn,-16,13);E.yaw=D(E.yaw,ot,.035),E.pitch=D(E.pitch,ut,.035);for(let V of this.order.map(z=>o[z]))(V.part==="arm"||V.part==="fingers")&&b(V);for(let V of["L","R"]){let z=s.arc[V],U=s.out[V]||i.out[V];if(z<.002&&!U)continue;let q=o[(V==="L"?"l":"r")+"_hand"],it=o.spine4,X=V==="L"?1:-1,ht=new jt(q.p.x-it.p.x,0,q.p.z-it.p.z).length(),j=ne((.34-ht)/.16),B=new jt(X*.04,-.02,.12).multiplyScalar(z*j);if(this._reach(V,{to:q.p.clone().add(B.applyQuaternion(it.R.clone().invert()).applyQuaternion(it.w)),w:1},1),U&&U[0]&&U[1]>0&&U[1]<.8){let dt=this._around(U[0],V,nn(U[1]*1.9)),gt=1-nn((U[1]-.45)/.35);this._reach(V,{to:q.p.clone().lerp(dt.p,gt),hw:this._turn(q.w,dt.q,1-nn((U[1]-.12)/.5),Math.sign(U[0].e[0]-U[0].a[0])),w:1},1)}}for(let[V,z,U]of i.list)U*(1-s.arm[V])>.002&&this._reach(V,z,U*(1-s.arm[V]));for(let V of["L","R"])for(let[z,U]of s.touch[V])this._reach(V,z,U);if(s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.bust){let V=o[this.bust.par],z=V.w.clone().multiply(V.R.clone().invert()),U=this.bust.c||(this.bust.c=new jt);U.set(0,0,0);for(let q of this.bust.pts)q.w.copy(q.p).sub(V.P).applyQuaternion(z).add(V.p),q.m.copy(q.n).applyQuaternion(z),U.add(q.w);U.divideScalar(this.bust.pts.length)}if(this.clear!==!1)for(let V of["L","R"])this._skirt(V);if(this.clear!==!1)for(let V of["L","R"])this._clear(V,Math.max(0,...s.touch[V].map(z=>z[1]),...i.list.filter(z=>z[0]===V).map(z=>z[2]*(1-s.arm[V]))));if(this.clear!==!1&&!(s.palms&&s.palms[0]>.5)&&this._apart(),s.palms&&s.palms[0]>.002&&this._palms(...s.palms),this.clear!==!1&&s.palms&&s.palms[0]>.002&&s.palms[0]<.97)for(let V of["L","R"])this._skirt(V);for(let V of this.order)o[V].b.quaternion.copy(o[V].q);if(m.b.position.copy(m.t),this.face){let V=R?this._track(R.e.face,R.t,null):null,z=V?V[1]:this.D.faces[this.mood]||{};if(R&&R.mirror){let q={};for(let[it,X]of Object.entries(z))q[it.endsWith("Left")?it.slice(0,-4)+"Right":it.endsWith("Right")?it.slice(0,-5)+"Left":it]=X;z=q}for(let q of new Set([...Object.keys(this.w),...Object.keys(z)])){let it=z[q]||0,X=q.startsWith("eyeBlink");this.w[q]=D(this.w[q]||0,it,X?.045:R?.11:.28),!it&&this.w[q]<.002&&delete this.w[q]}e>this.blinkAt&&this._blink();let U={...this.w};if(this.talk>0)for(let q in U)/^(jaw|mouth(Upper|Lower|Pucker|Funnel|Shrug|Press|Roll|Close))/.test(q)&&(U[q]*=1-this.talk);for(let[q,it]of Object.entries(this.extraFace))U[q]=ne((U[q]||0)+it);if(this.blinkT>=0){let q=e-this.blinkT,it=q<.075?nn(q/.075):q<.11?1:1-nn((q-.11)/.17);if(q>.28)this.blinkT=-1;else for(let X of["eyeBlinkLeft","eyeBlinkRight"])U[X]=Math.max(U[X]||0,it)}this.face.set(U).gaze(E.yaw,E.pitch)}}_blink(){this.blinkT<0&&(this.blinkT=this.t),this.blinkAt=this.t+(this.rnd()<.14?.35:2+3.6*this.rnd())}};var Ye=Z,Pv=[["upperarm",.17,"forearm",0,1,/_upperarm/],["forearm",0,"hand",.5,1,/_forearm/],["forearm",.5,"hand",0,1,/_forearm/],["hand",.12,"index1",0,1,/_hand|index_meta|mid_meta/],["hand",.12,"pinky1",0,1,/_hand|ring_meta|pinky_meta/],["index1",0,"index3",0,1.35,/_index/],["mid1",0,"mid3",0,1.35,/_mid\d/],["ring1",0,"ring3",0,1.35,/_ring\d/],["thumb1",.3,"thumb3",0,1.35,/_thumb/]],Ji=class r{constructor(t){this.root=t,t.updateMatrixWorld(!0);let e=null,n=[];t.traverse(u=>{u.isSkinnedMesh&&/Momo_Body/.test(u.name)&&(n.push(u),e=e||u.skeleton)});let i={};for(let u of e.bones)i[u.name]=u;this.caps=[];let s=t.matrixWorld.clone().invert(),o=u=>new Ye().setFromMatrixPosition(i[u].matrixWorld).applyMatrix4(s);for(let u of["l","r"])for(let[h,d,g,,x,y]of Pv){let m=i[u+"_"+h],S=i[u+"_"+g];if(!m||!S)continue;let b=o(u+"_"+h),v=o(u+"_"+g),M=h==="forearm",T=b.clone().lerp(v,d),C=b.clone().lerp(v,M&&!d?.5:x),p=new Yt().copy(m.matrixWorld).invert().multiply(t.matrixWorld);this.caps.push({side:u==="l"?"L":"R",part:h,re:y,pre:u+"_",b:m,a:T.clone().applyMatrix4(p),e:C.clone().applyMatrix4(p),lo:T,hi:C,r0:0,r1:0,A:new Ye,B:new Ye,ds:[[],[]]})}let a=new Ye,l=new Ye,c=new Ye;for(let u of n){let h=u.skeleton.bones.map(y=>y.name),d=u.geometry.attributes.skinIndex,g=u.geometry.attributes.skinWeight,x=s.clone().multiply(u.matrixWorld);for(let y=0;y<d.count;y++){let m=0,S=0;for(let M=0;M<4;M++)g.getComponent(y,M)>m&&(m=g.getComponent(y,M),S=d.getComponent(y,M));let b=h[S];if(!/^[lr]_/.test(b))continue;let v=!1;for(let M of this.caps){if(!b.startsWith(M.pre)||!M.re.test(b))continue;v||(u.getVertexPosition(y,a),a.applyMatrix4(x),v=!0),l.subVectors(M.hi,M.lo);let T=c.subVectors(a,M.lo).dot(l)/l.lengthSq();T<-.02||T>1.02||(c.copy(M.lo).addScaledVector(l,T).sub(a),T<.35&&M.ds[0].push(c.length()),T>.65&&M.ds[1].push(c.length()))}}}let f=(u,h)=>(u.sort((d,g)=>d-g),u.length?u[Math.floor((u.length-1)*h)]:.01);for(let u of this.caps){let h=u.part==="hand";u.r0=h?.0135:f(u.ds[0],.6),u.r1=h?.0125:f(u.ds[1],.6),delete u.ds}this.u={momoCapA:{value:this.caps.map(()=>new le)},momoCapB:{value:this.caps.map(()=>new le)}},this.mesh=n[0],this.dress(),this.update()}dress(){let t=this.caps.length;this.root.traverse(e=>{if(!e.isSkinnedMesh||e.geometry.attributes.momoGive)return;let n=e.skeleton.bones.map(h=>h.name),i=n.map(h=>/^[lr]_(upperarm|forearm|hand|thumb|index|mid|ring|pinky)/.test(h)&&!/toe/.test(h)?h[0]==="l"?1:-1:0),s=n.map(h=>/shoulder|neck|head|ear|chin|jaw|lip|eye|brow|cheek|nos/.test(h)),o=e.geometry,a=o.attributes.skinIndex,l=o.attributes.skinWeight,c=new Float32Array(a.count*3),f=/Momo_Body/.test(e.name);if(/Hair|Scalp|Brow|Lash|Eye|Mouth/.test(e.name))return;let u=0;for(let h=0;h<a.count;h++){let d=0,g=0;for(let S=0;S<4;S++){let b=l.getComponent(h,S),v=a.getComponent(h,S);d+=b*i[v],s[v]&&(g+=b)}let x=Math.abs(d),y=x>.5?Math.sign(d):0,m=y?1:Math.max(0,1-(g+x)/.5);c[3*h]=m*m*(3-2*m),c[3*h+1]=f&&!y?r.SKIN:0,c[3*h+2]=y,c[3*h]>0&&u++}if(u){o.setAttribute("momoGive",new _e(c,3));for(let h of[e.material].flat())bn(h,"momo-give",d=>{d.uniforms.momoCapA=this.u.momoCapA,d.uniforms.momoCapB=this.u.momoCapB,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)})}})}give(t,e,n){if(!(e[0]>0))return;let i=this.u.momoCapA.value,s=this.u.momoCapB.value,o=r.M,a=i.length;for(let l=0;l<a;l++){if(e[2]*(l<a/2?1:-1)>.5)continue;let c=i[l],f=s[l],u=f.x-c.x,h=f.y-c.y,d=f.z-c.z,g=t.x-c.x,x=t.y-c.y,y=t.z-c.z,m=Math.min(1,Math.max(0,(g*u+x*h+y*d)/(u*u+h*h+d*d)));g-=u*m,x-=h*m,y-=d*m;let S=Math.hypot(g,x,y),b=c.w+(f.w-c.w)*m+e[1]-S;if(b>-o){let v=b>o?b:(b+o)**2/(4*o);if(Math.abs(e[2])>.5||!n){let _=v*e[0]*.5/Math.max(S,1e-4);t.x+=g*_,t.y+=x*_,t.z+=y*_;continue}let M=r.n.set(g,x,y).divideScalar(Math.max(S,1e-4)),T=Math.min(1,Math.max(0,(M.dot(n)+.2)/.7)),C=M.multiplyScalar(1-T*T*(3-2*T)).addScaledVector(n,-T*T*(3-2*T)).normalize(),p=C.x*g+C.y*x+C.z*y;t.addScaledVector(C,(Math.sqrt(p*p+v*(2*S+v))-p)*e[0])}}}dent(t,e){let n=new Ye,i=new Ye,s=this.s.y,o=r.M*s;for(let a of this.caps){i.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,n.subVectors(t,a.A).dot(i)/i.lengthSq()));n.addScaledVector(i,-l);let c=n.length(),f=a.R0+(a.R1-a.R0)*l+(e?r.SKIN*s:0)-c;f>-o&&t.addScaledVector(n,(f>o?f:(f+o)**2/(4*o))/Math.max(c,1e-4))}}points(t,e=70){let n=[],i=new Ye,s=t.matrixWorld.clone().invert();this.root.traverse(l=>{if(!l.isSkinnedMesh||!/Momo_Body/.test(l.name))return;let c=l.skeleton.bones.map(h=>h.name===t.name),f=l.geometry.attributes.skinIndex,u=l.geometry.attributes.skinWeight;for(let h=0;h<f.count;h++){let d=0;for(let g=0;g<4;g++)c[f.getComponent(h,g)]&&(d+=u.getComponent(h,g));d>.45&&(l.getVertexPosition(h,i),n.push(i.clone().applyMatrix4(l.matrixWorld).applyMatrix4(s)))}});let o=Math.max(1,n.length/e),a=[];for(let l=0;l<n.length;l+=o)a.push(n[Math.floor(l)]);return a}surface(t=150){let e=[],n=new Ye,i=new Ye,s=this.root.matrixWorld.clone().invert(),o=null;this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones,u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight,d=c.geometry.attributes.normal,g=f.map(x=>/pectoral/.test(x.name));if(!o){let x=f.find(y=>/pectoral$/.test(y.name));o=x&&x.parent.name}for(let x=0;x<u.count;x++){let y=0;for(let m=0;m<4;m++)g[u.getComponent(x,m)]&&(y+=h.getComponent(x,m));y>.12&&(c.getVertexPosition(x,n),i.fromBufferAttribute(d,x),e.push([n.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),i.clone().transformDirection(c.matrixWorld).transformDirection(s)]))}});let a=[e[0]],l=e.map(()=>9);for(;a.length<t;){let c=a.at(-1)[0],f=0;e.forEach((u,h)=>{l[h]=Math.min(l[h],u[0].distanceToSquared(c)),l[h]>l[f]&&(f=h)}),a.push(e[f])}return{par:o,pts:a.map(([c,f])=>({p:c,n:f,w:new Ye,m:new Ye}))}}hand(t,e=900){let n=[],i=new Ye,s=this.root.matrixWorld.clone().invert(),o=new RegExp("^"+t+"_(hand|index|mid|ring|pinky)");this.root.traverse(c=>{if(!c.isSkinnedMesh||!/Momo_Body/.test(c.name))return;let f=c.skeleton.bones.map(d=>o.test(d.name)&&!/toe/.test(d.name)?d.name:""),u=c.geometry.attributes.skinIndex,h=c.geometry.attributes.skinWeight;for(let d=0;d<u.count;d++){let g=0,x=0;for(let y=0;y<4;y++)h.getComponent(d,y)>g&&(g=h.getComponent(d,y),x=u.getComponent(d,y));g>.5&&f[x]&&(c.getVertexPosition(d,i),n.push([i.clone().applyMatrix4(c.matrixWorld).applyMatrix4(s),f[x]]))}});let a=Math.max(1,n.length/e),l=[];for(let c=0;c<n.length;c+=a)l.push(n[Math.floor(c)]);return l}update(){this.root.getWorldScale(this.s||(this.s=new Ye));for(let t of this.caps)t.A.copy(t.a).applyMatrix4(t.b.matrixWorld),t.B.copy(t.e).applyMatrix4(t.b.matrixWorld),t.R0=t.r0*this.s.y,t.R1=t.r1*this.s.y;if(this.mesh){let t=(this.im||(this.im=new Yt)).copy(this.mesh.matrixWorld).invert(),e=r.n;this.caps.forEach((n,i)=>{e.copy(n.A).applyMatrix4(t),this.u.momoCapA.value[i].set(e.x,e.y,e.z,n.r0),e.copy(n.B).applyMatrix4(t),this.u.momoCapB.value[i].set(e.x,e.y,e.z,n.r1)})}}depth(t,e,n){let i=-9,s=r.n,o=r.d;for(let a of this.caps){if(n&&a.side!==n)continue;o.subVectors(a.B,a.A);let l=Math.min(1,Math.max(0,s.subVectors(t,a.A).dot(o)/o.lengthSq()));s.copy(t).addScaledVector(o,-l).sub(a.A);let c=s.length(),f=a.R0+(a.R1-a.R0)*l-c;f>i&&(i=f,e&&(e.copy(s).divideScalar(c||1),e.cap=a))}return i}};Ji.M=.012;Ji.SKIN=.0035;Ji.n=new Ye;Ji.d=new Ye;var Wn=Z,Mo=(r,t=0,e=1)=>Math.min(e,Math.max(t,r)),mn=r=>(r=Mo(r),r*r*(3-2*r)),ci={out:4.5,down:8,soft:130,form:500,shear:1800,give:.1,valley:.05,grav:.22,step:1/240},lu={sdbody:{gather:5,lift:1,side:.004,under:.004,h:.018,attach:2600,stretch:.06,short:.55,bend:2400,loose:90,tau:8e-4},jeans:{trim:.17,over:.008,line:1,h:.03,attach:900,loose:70,tau:.003},cc06:{h:.022,attach:1200,loose:150,tau:6e-4},cjcurb:{h:.012,attach:160,loose:120,tau:.001,rope:1},default:{h:.022,attach:1500,loose:90,tau:.0015}},Vl=class{constructor(t,e,n={}){this.wear=n,this.root=t,this.contact=e,this.on=!0,this.items={},this.W=64;let i=[];t.traverse(s=>{s.isSkinnedMesh&&/Momo_Body/.test(s.name)&&/Legs|Arms|_Body$/.test(s.material.name)&&i.push(s)}),this.mesh=i[0],this.tex={value:null},this.pl={value:new le(1,0,0,0)},this.body=this._item("body",i,s=>s.h),this._soft(this.body),this.dress()}_item(t,e,n,i=0){let s=[],o=[],a=[],l=[],c=[],f=new Map,u=[],h=new Wn,d=new Wn,g=[],x=0;for(let S of e){let b=S.geometry,v=b.attributes.skinIndex,M=b.attributes.skinWeight,T=b.attributes.normal,C=v.count,p=b.index,_=new Int32Array(C),A=S.skeleton.bones.map(R=>/^l_pectoral/.test(R.name)?1:/^r_pectoral/.test(R.name)?-1:0);for(let R=0;R<C;R++){Ae.prototype.getVertexPosition.call(S,R,h),d.fromBufferAttribute(T,R);let I=(Math.round(h.x*5e3)+8192)*2**28+(Math.round(h.y*5e3)+4096)*2**14+(Math.round(h.z*5e3)+8192),P=0;for(let O=0;O<4;O++)P+=A[v.getComponent(R,O)]*M.getComponent(R,O);let D=I+(P>.002?"l":P<-.002?"r":""),k=f.get(D);if(!Number.isFinite(h.x+h.y+h.z))throw new Error("a point without a place");k===void 0?(k=s.length/3,f.set(D,k),s.push(h.x,h.y,h.z),o.push(d.x,d.y,d.z),l.push(S.skeleton),a.push([0,1,2,3].map(O=>[v.getComponent(R,O),M.getComponent(R,O)]).filter(O=>O[1]>0))):(o[3*k]+=d.x,o[3*k+1]+=d.y,o[3*k+2]+=d.z),_[R]=k}let E=p?p.count:C;for(let R=0;R<E;R+=3){let I=_[p?p.getX(R):R],P=_[p?p.getX(R+1):R+1],D=_[p?p.getX(R+2):R+2];I!==P&&P!==D&&I!==D&&g.push(I,P,D)}c.push({o:S,local:_}),x+=C}let y=s.length/3,m={sew:i,name:t,meshes:c,n:y,P:new Float32Array(s),N:new Float32Array(o),B:a,K:l,tris:g};for(let S=0;S<y;S++){let b=Math.hypot(m.N[3*S],m.N[3*S+1],m.N[3*S+2])||1;m.N[3*S]/=b,m.N[3*S+1]/=b,m.N[3*S+2]/=b}m.info=S=>this._info(m,S),t==="body"&&this._split(m),m.h=new Float32Array(y);for(let S=0;S<y;S++)m.h[S]=n(m.info(S),S,m);return this._spread(m),m}_info(t,e){let n={pecL:0,pecR:0,gluL:0,gluR:0,thi:0,shin:0,arm:0,fore:0,hand:0,foot:0,head:0,belly:0,chest:0,side:0};for(let[i,s]of t.B[e]){let o=t.K[e].bones[i].name,a=o[0]==="l"&&o[1]==="_",l=o[0]==="r"&&o[1]==="_";a&&(n.side+=s),l&&(n.side-=s),/pectoral/.test(o)?n[a?"pecL":"pecR"]+=s:/glute/.test(o)?n[a?"gluL":"gluR"]+=s:/thigh/.test(o)?n.thi+=s:/shin/.test(o)?n.shin+=s:/upperarm/.test(o)?n.arm+=s:/forearm/.test(o)?n.fore+=s:/hand|carpal|thumb|index|mid|ring|pinky/.test(o)&&!/toe/.test(o)?n.hand+=s:/foot|toe|metatarsal/.test(o)?n.foot+=s:/neck|head|ear|chin/.test(o)?n.head+=s:/spine1|spine2|pelvis|hip/.test(o)?n.belly+=s:n.chest+=s}return n.pec=n.pecL+n.pecR,n.glu=n.gluL+n.gluR,n.h=n.pec>.04?.016:n.glu>.04?.022:n.hand+n.head+n.foot>.6?.05:n.fore>.5?.035:.028,n}_split(t){let{P:e,N:n,n:i,tris:s}=t,o=t.sd=new Int8Array(i),a=new Float32Array(i),l=[],c=9,f=-9;for(let S=0;S<i;S++){let b=e[3*S];if(Math.abs(b)>.06||e[3*S+2]<0)continue;let v=t.info(S),M=v.pecL-v.pecR;o[S]=Math.abs(M)>.002?Math.sign(M):Math.abs(b)<.001&&e[3*S+1]>1.12&&e[3*S+1]<1.37&&e[3*S+2]>.035?2:0,o[S]===2&&(l.push([e[3*S+1],e[3*S+2]]),c=Math.min(c,e[3*S+1]),f=Math.max(f,e[3*S+1]))}if(!l.length)return;l.sort((S,b)=>S[0]-b[0]);let u=S=>{let b=1;for(;b<l.length-1&&l[b][0]<S;)b++;let[v,M]=[l[b-1],l[b]],T=Mo((S-v[0])/Math.max(1e-6,M[0]-v[0]));return v[1]+(M[1]-v[1])*T},h=new Map,d=S=>(h.has(S)||h.set(S,new Set),h.get(S));for(let S=0;S<s.length;S+=3){let b=[s[S],s[S+1],s[S+2]];if(b.every(v=>Math.abs(e[3*v])<.07&&e[3*v+2]>0))for(let v of b)for(let M of b)v!==M&&d(v).add(M)}let g=new Float32Array(i),x=[...h.keys()];for(let S of x)Math.abs(o[S])===1&&e[3*S+1]>c-.004&&e[3*S+1]<f+.004&&(g[S]=Mo((e[3*S+2]-u(e[3*S+1]))*ci.valley,2e-4,.003));for(let S=0;S<30;S++)for(let b of x){if(o[b]===2){a[b]=-e[3*b];continue}if(Math.abs(e[3*b])>.05)continue;let v=0,M=h.get(b);for(let C of M)v+=o[C]===2?0:a[C];v/=M.size;let T=o[b];Math.abs(T)===1&&g[b]>0&&(e[3*b]+v)*T<g[b]&&(v=T*g[b]-e[3*b]),a[b]=v}let y=new Uint8Array(i);for(let S of x)if(Math.abs(a[S])>1e-5){y[S]=1,e[3*S]+=a[S];for(let b of h.get(S))y[b]=1}let m=new Map;for(let S=0;S<s.length;S+=3){let b=s[S],v=s[S+1],M=s[S+2];if(!y[b]&&!y[v]&&!y[M])continue;let T=e[3*v]-e[3*b],C=e[3*v+1]-e[3*b+1],p=e[3*v+2]-e[3*b+2],_=e[3*M]-e[3*b],A=e[3*M+1]-e[3*b+1],E=e[3*M+2]-e[3*b+2];for(let R of[b,v,M]){m.has(R)||m.set(R,[0,0,0]);let I=m.get(R);I[0]+=C*E-p*A,I[1]+=p*_-T*E,I[2]+=T*A-C*_}}for(let[S,b]of m){let v=Math.hypot(...b);y[S]&&v>0&&n.set(b.map(M=>M/v),3*S)}for(let{o:S,local:b}of t.meshes){let v=S.geometry.attributes.position,M=S.geometry.attributes.normal;for(let T=0;T<b.length;T++){let C=b[T];y[C]&&(v.setX(T,v.getX(T)+a[C]),M.setXYZ(T,n[3*C],n[3*C+1],n[3*C+2]))}v.needsUpdate=M.needsUpdate=!0}}_spread(t){let{P:e,n,tris:i}=t,s=.02,o=new Map,a=(p,_,A)=>(p+512)*1048576+(_+512)*1024+(A+512),l=[],c=new Int32Array(n).fill(-1),f=new Float32Array(n).fill(9),u=p=>[Math.floor(e[3*p]/s),Math.floor(e[3*p+1]/s),Math.floor(e[3*p+2]/s)],h=Array.from({length:n},(p,_)=>_);for(let p=n-1,_=9;p>0;p--){_=_*16807%2147483647;let A=_%(p+1);[h[p],h[A]]=[h[A],h[p]]}for(let p of h){let _=t.h[p],A=Math.ceil(_/s),[E,R,I]=u(p),P=!0;for(let k=-A;k<=A&&P;k++)for(let O=-A;O<=A&&P;O++)for(let Y=-A;Y<=A&&P;Y++)for(let F of o.get(a(E+k,R+O,I+Y))||[]){let G=l[F];if(Math.hypot(e[3*p]-e[3*G],e[3*p+1]-e[3*G+1],e[3*p+2]-e[3*G+2])<_&&t.N[3*p]*t.N[3*G]+t.N[3*p+1]*t.N[3*G+1]+t.N[3*p+2]*t.N[3*G+2]>-.2){P=!1;break}}if(!P)continue;let D=a(E,R,I);o.has(D)||o.set(D,[]),o.get(D).push(l.length),l.push(p)}let d=new Int32Array(n+1);for(let p=0;p<i.length;p++)d[i[p]+1]+=2;for(let p=0;p<n;p++)d[p+1]+=d[p];let g=new Int32Array(d[n]),x=d.slice();for(let p=0;p<i.length;p+=3)for(let _=0;_<3;_++){let A=i[p+_],E=i[p+(_+1)%3],R=i[p+(_+2)%3];g[x[A]++]=E,g[x[A]++]=R}let y=new Map;if(t.sew){let p=new Int32Array(n).fill(-1),_=0;for(let A=0;A<n;A++)if(p[A]<0){let E=[A];for(p[A]=_;E.length;){let R=E.pop();for(let I=d[R];I<d[R+1];I++)p[g[I]]<0&&(p[g[I]]=_,E.push(g[I]))}_++}if(_>1){let A=new Map,E=t.sew;for(let R=0;R<n;R++){let I=a(Math.floor(e[3*R]/E),Math.floor(e[3*R+1]/E),Math.floor(e[3*R+2]/E));A.has(I)||A.set(I,[]),A.get(I).push(R)}for(let R=0;R<n;R++){let I=Math.floor(e[3*R]/E),P=Math.floor(e[3*R+1]/E),D=Math.floor(e[3*R+2]/E),k=new Map;for(let O=-1;O<2;O++)for(let Y=-1;Y<2;Y++)for(let F=-1;F<2;F++)for(let G of A.get(a(I+O,P+Y,D+F))||[]){if(p[G]===p[R])continue;let H=Math.hypot(e[3*R]-e[3*G],e[3*R+1]-e[3*G+1],e[3*R+2]-e[3*G+2]);H<E&&H<(k.get(p[G])||[9])[0]&&k.set(p[G],[H,G])}for(let[,O]of k.values())y.has(R)||y.set(R,[]),y.get(R).push(O),y.has(O)||y.set(O,[]),y.get(O).push(R)}}}let m=[];for(l.forEach((p,_)=>{c[p]=_,f[p]=0,m.push(p)});m.length;){let p=[];for(let _ of m){let A=y.get(_),E=d[_+1]-d[_],R=E+(A?A.length:0);for(let I=0;I<R;I++){let P=I<E?g[d[_]+I]:A[I-E],D=f[_]+Math.hypot(e[3*_]-e[3*P],e[3*_+1]-e[3*P+1],e[3*_+2]-e[3*P+2]);D<f[P]-1e-7&&(f[P]=D,c[P]=c[_],p.push(P))}}m=p}let S=l.map(()=>new Set),b=new Map;for(let p=0;p<i.length;p+=3){let _=c[i[p]],A=c[i[p+1]],E=c[i[p+2]];if(!(_<0||A<0||E<0)&&(_!==A&&(S[_].add(A),S[A].add(_)),A!==E&&(S[A].add(E),S[E].add(A)),_!==E&&(S[_].add(E),S[E].add(_)),_!==A&&A!==E&&_!==E)){let R=[_,A,E].sort((I,P)=>I-P).join();b.has(R)||b.set(R,[_,A,E])}}for(let[p,_]of y)for(let A of _){let E=c[p],R=c[A];E>=0&&R>=0&&E!==R&&(S[E].add(R),S[R].add(E))}t.node=l,t.nb=S,t.ct=[...b.values()];let v=t.bi=new Int32Array(8*n),M=t.bw=new Float32Array(8*n),T=p=>{let[_,A,E]=u(p),R=[];for(let I=1;I<7&&R.length<9;I++){R.length=0;for(let P=-I;P<=I;P++)for(let D=-I;D<=I;D++)for(let k=-I;k<=I;k++)R.push(...o.get(a(_+P,A+D,E+k))||[])}return R},C=l.map((p,_)=>{let A=new Set([_,...S[_]]);for(let E of S[_])for(let R of S[E])A.add(R);return[...A]});for(let p=0;p<n;p++){let _=c[p]>=0?C[c[p]]:T(p),A=_.map(I=>[Math.hypot(e[3*p]-e[3*l[I]],e[3*p+1]-e[3*l[I]+1],e[3*p+2]-e[3*l[I]+2]),I]).sort((I,P)=>I[0]-P[0]),E=(A.length>8?A[8][0]:(A.at(-1)||[0])[0]*1.15)+1e-4,R=0;for(let I=0;I<8&&I<A.length;I++){let P=(1-(A[I][0]/E)**2)**3;v[8*p+I]=A[I][1],M[8*p+I]=P,R+=P}for(let I=0;I<8;I++)M[8*p+I]/=R||1}}_soft(t){let e=t.node.length;t.s=new Float32Array(e),t.part=new Array(e).fill(""),t.off=new Float32Array(3*e),t.armOf=new Int8Array(e);let n=this.piv={};for(let i of["l","r"]){let s=this.root.getObjectByName(i+"_pectoral");n[i]=new Wn().setFromMatrixPosition(s.matrixWorld).applyMatrix4(this.mesh.matrixWorld.clone().invert())}t.node.forEach((i,s)=>{let o=t.info(i),a=t.N[3*i+2],l=o.side>0?"L":"R",c=[];if(c.push([mn(o.pec/.7),"bust"+(o.pecL>=o.pecR?"L":"R")],[.72*mn(o.glu/.6),"seat"+(o.gluL>=o.gluR?"L":"R")],[.4*mn(o.thi/.8)*(1-mn(o.shin/.3)),"thigh"+l],[.3*mn((o.arm-.45)/.4),"arm"+l],[(.34+.06*a)*mn((o.belly-.3)/.5)*(a<-.2?.7:1),"belly"],[.3*mn((o.shin-.6)/.3)*mn(.5-a),"calf"+l]),c.sort((f,u)=>u[0]-f[0]),c[0][0]>.07&&(t.s[s]=c[0][0],t.part[s]=c[0][1]),t.armOf[s]=o.arm+o.fore+o.hand>.4?o.side>0?1:-1:0,o.pec>.01){let f=o.pecL>=o.pecR,u=n[f?"l":"r"],h=new Wn(t.P[3*i],t.P[3*i+1],t.P[3*i+2]).sub(u),d=new me().setFromEuler(new an(ci.down*Math.PI/180,(f?1:-1)*ci.out*Math.PI/180,0,"YXZ")),g=h.clone().applyQuaternion(d).sub(h).multiplyScalar(mn(o.pec/.7));t.off.set([g.x,g.y,g.z],3*s)}})}dress(){let t={};this.root.traverse(n=>{if(!n.isSkinnedMesh||!/^Wear_/.test(n.name))return;let i=n.visible;for(let o=n.parent;o;o=o.parent)i=i&&o.visible;if(!i)return;let s=n.name.split("_")[1];(this.wear[s]?.kind||"cloth")!=="cloth"&&!lu[s]?.rope||(t[s]=t[s]||[]).push(n)});let e=Object.entries(t).map(([n,i])=>n+":"+i.map(s=>s.name+(s.morphTargetInfluences||[]).map(o=>+(o>.5)).join("")).join()).join("|");e!==this.key&&(this.key=e,this.cloth=Object.entries(t).map(([n,i])=>{let s=n+"|"+i.map(a=>a.uuid+(a.morphTargetInfluences||[]).map(l=>+(l>.5)).join("")).join(),o=lu[n]||lu.default;if(!this.items[s])try{let a=this._item(n,i,()=>o.h,.006);a.C=o,o.line&&this._lining(a),this._onSkin(a),this.items[s]=a}catch(a){console.warn("Momo: "+n+" goes on without physics",a)}return this.items[s]}).filter(Boolean),this._join())}forget(t){for(let e in this.items)e.startsWith(t+"|")&&delete this.items[e]}_skinGrid(){if(this.sg)return this.sg;let t=this.body,e=new Map,n=.02;for(let i=0;i<t.n;i++){let s=(Math.floor(t.P[3*i]/n)+512)*1048576+(Math.floor(t.P[3*i+1]/n)+512)*1024+Math.floor(t.P[3*i+2]/n)+512;e.has(s)||e.set(s,[]),e.get(s).push(i)}return this.sg=e}_under(t,e,n){let i=this._skinGrid(),s=this.body,o=.02,a=Math.floor(t/o)+512,l=Math.floor(e/o)+512,c=Math.floor(n/o)+512,f=9,u=-1;for(let h=0;h<7&&!(f<(h-1)*o);h++)for(let d=-h;d<=h;d++)for(let g=-h;g<=h;g++)for(let x=-h;x<=h;x++)if(Math.max(Math.abs(d),Math.abs(g),Math.abs(x))===h)for(let y of i.get((a+d)*1048576+(l+g)*1024+c+x)||[]){let m=Math.hypot(s.P[3*y]-t,s.P[3*y+1]-e,s.P[3*y+2]-n);m<f&&(f=m,u=y)}return[u,f]}_lining(t){let e=this.body,{P:n}=t,i=.02,s=(o,a,l)=>(Math.floor(o/i)+512)*1048576+(Math.floor(a/i)+512)*1024+Math.floor(l/i)+512;for(let{o,local:a}of t.meshes){let l=o.geometry,c=l.index;if(!c||l.userData.lined!==void 0)continue;let f=c.count/3,u=new Float32Array(9*f),h=new Float32Array(3*f),d=new Float32Array(3*f),g=new Float32Array(f),x=new Map;l.userData.lined=0;for(let F=0;F<f;F++){[0,1,2].map(X=>3*a[c.getX(3*F+X)]).forEach((X,ht)=>{for(let j=0;j<3;j++)u[9*F+3*ht+j]=n[X+j]});let[H,st,ct,vt,wt,At,Q,rt,bt]=u.subarray(9*F,9*F+9),Ct=vt-H,Rt=wt-st,et=At-ct,ot=Q-H,ut=rt-st,V=bt-ct,z=[Rt*V-et*ut,et*ot-Ct*V,Ct*ut-Rt*ot],U=[(H+vt+Q)/3,(st+wt+rt)/3,(ct+At+bt)/3],[q]=this._under(...U);if(h.set(z,3*F),q<0)continue;let it=Math.hypot(...z)||1;g[F]=(z[0]*e.N[3*q]+z[1]*e.N[3*q+1]+z[2]*e.N[3*q+2])/it;for(let X=0;X<3;X++)d[3*F+X]=e.N[3*q+X];if(g[F]>.1){let X=[0,1,2].map(j=>Math.floor(Math.min(u[9*F+j],u[9*F+3+j],u[9*F+6+j])/i)),ht=[0,1,2].map(j=>Math.floor(Math.max(u[9*F+j],u[9*F+3+j],u[9*F+6+j])/i));for(let j=X[0];j<=ht[0];j++)for(let B=X[1];B<=ht[1];B++)for(let dt=X[2];dt<=ht[2];dt++){let gt=(j+512)*1048576+(B+512)*1024+dt+512;x.has(gt)||x.set(gt,[]),x.get(gt).push(F)}}}let y=new Map,m=new Map;for(let F=0;F<f;F++)if(g[F]>.1)for(let G=0;G<3;G++){let H=a[c.getX(3*F+G)],st=a[c.getX(3*F+(G+1)%3)],ct=H<st?H*1048576+st:st*1048576+H;y.set(ct,(y.get(ct)||0)+1)}let S=new Uint8Array(f),b=new xi,v=new Wn,M=new Wn,T=new Wn,C=new Wn,p=new Wn,_=[[1/3,1/3],[.9,.05],[.05,.9],[.05,.05],[.48,.48],[.48,.04],[.04,.48]],A=.005,E=(F,G)=>{let H=new Set;for(let st=0;st<3;st++){p.copy(b.origin).addScaledVector(b.direction,.006*st);for(let ct of x.get(s(p.x,p.y,p.z))||[])if(!(ct===F||H.has(ct))&&(H.add(ct),b.intersectTriangle(v.fromArray(u,9*ct),M.fromArray(u,9*ct+3),T.fromArray(u,9*ct+6),!1,C))){let vt=C.distanceTo(b.origin);if(vt>G&&vt<.0135)return!0}}return!1};for(let[F,G]of y){if(G>1)continue;let H=3*Math.floor(F/1048576),st=3*(F%1048576),ct=Math.ceil(Math.hypot(n[H]-n[st],n[H+1]-n[st+1],n[H+2]-n[st+2])/.003);for(let vt=0;vt<=ct;vt++){let wt=[0,1,2].map(rt=>n[H+rt]+(n[st+rt]-n[H+rt])*vt/Math.max(1,ct)),At=s(...wt),[Q]=this._under(...wt);Q>=0&&(b.origin.fromArray(wt),b.direction.set(e.N[3*Q],e.N[3*Q+1],e.N[3*Q+2]),E(-1,.0012))||(m.has(At)||m.set(At,[]),m.get(At).push(wt))}}let R=()=>{let F=b.origin;for(let G=-1;G<2;G++)for(let H=-1;H<2;H++)for(let st=-1;st<2;st++)for(let ct of m.get(s(F.x+G*A,F.y+H*A,F.z+st*A))||[])if(Math.hypot(ct[0]-F.x,ct[1]-F.y,ct[2]-F.z)<A)return!0;return!1};for(let F=0;F<f;F++){let G=g[F]<-.2;b.direction.set(d[3*F],d[3*F+1],d[3*F+2]);let H=!0;for(let[st,ct]of _){let vt=1-st-ct;for(let wt=0;wt<3;wt++)b.origin.setComponent(wt,u[9*F+wt]*st+u[9*F+3+wt]*ct+u[9*F+6+wt]*vt);if(R()){H=!1;break}if(G&&b.origin.addScaledVector(b.direction,-.0015),!E(F,G?0:.0012)){H=!1;break}}H&&(S[F]=1)}let I=new Map;for(let F=0;F<f;F++)for(let G=0;G<3;G++){let H=a[c.getX(3*F+G)];I.set(H,(I.get(H)||0)|(g[F]>.3?1:g[F]<-.3?2:0))}let P=t.C.trim?this._trims(t):null,D=[],k=new Set,O=new Map;for(let F=0;F<f;F++)for(let G=0;G<3;G++){let H=c.getX(3*F+G),st=a[H];if(S[F]){k.add(st),l.userData.lined++;continue}if(D.push(H),I.get(st)===3&&(k.add(st),g[F]<0))continue;P&&P[st]&&k.delete(st);let ct=O.get(st);ct||O.set(st,ct=[0,0,0]);for(let vt=0;vt<3;vt++)ct[vt]+=h[3*F+vt]}if(!l.userData.lined)continue;let Y=l.attributes.normal;for(let F=0;F<a.length;F++){let G=k.has(a[F])&&O.get(a[F]);if(!G)continue;let H=Math.hypot(...G);H>1e-12&&Y.setXYZ(F,G[0]/H,G[1]/H,G[2]/H)}Y.needsUpdate=!0,l.setIndex(D),l.userData.lined/=3,l.groups.length<2&&l.clearGroups(),l.groups.length===0&&Array.isArray(o.material)&&l.addGroup(0,D.length,0)}}_onSkin(t){let e=this.body,n=t.node.length;if(t.skin=new Int32Array(n).fill(-1),t.gap=new Float32Array(n),t.tight=new Float32Array(n),t.C.rope){t.under=new Float32Array(n);let i=new Float32Array(t.n),s=new Int32Array(t.n);for(let o=0;o<t.n;o++){let[a]=this._under(t.P[3*o],t.P[3*o+1],t.P[3*o+2]);s[o]=a,i[o]=a<0?9:(t.P[3*o]-e.P[3*a])*e.N[3*a]+(t.P[3*o+1]-e.P[3*a+1])*e.N[3*a+1]+(t.P[3*o+2]-e.P[3*a+2])*e.N[3*a+2]}t.node.forEach((o,a)=>{for(let l=0;l<t.n;l++)Math.hypot(t.P[3*l]-t.P[3*o],t.P[3*l+1]-t.P[3*o+1],t.P[3*l+2]-t.P[3*o+2])<.01&&(t.under[a]=Math.max(t.under[a],Math.min(.011,i[o]-i[l])))})}t.node.forEach((i,s)=>{let o=t.P[3*i],a=t.P[3*i+1],l=t.P[3*i+2],[c,f]=this._under(o,a,l);t.gap[s]=.12,!(c<0)&&(t.skin[s]=c,t.gap[s]=Math.max((o-e.P[3*c])*e.N[3*c]+(a-e.P[3*c+1])*e.N[3*c+1]+(l-e.P[3*c+2])*e.N[3*c+2],-.004),f>.03&&(t.gap[s]=Math.max(t.gap[s],f*.8)),t.tight[s]=1-mn((t.gap[s]-.006)/.03))})}_join(){let t=[this.body,...this.cloth],e=0;for(let p of t)p.at=e,e+=p.node.length;this.n=e;let n=this.cloth.reduce((p,_)=>p+_.skin.filter(A=>A>=0).length*(_.C.rope?28:1),0),i=e+n,s=p=>new Float32Array(p*i);Object.assign(this,{X:s(3),Q:s(3),Y:s(3),S:s(3),T:s(3),T0:s(3),U:s(3),M:s(9),NN:s(3),im:s(1),w2:s(1),dm:s(1),mx:s(1),gr:s(1),th:s(1),of:s(3),rest:s(3),rn:s(3),sk:[],sb:new Int32Array(4*i),sw:s(4),armOf:new Int8Array(e),beside:new Int8Array(e),kind:new Uint8Array(e),lazy:new Uint8Array(e),held:new Uint8Array(e),D0:new Float32Array(3*e)});let o=new Map,a=[],l=[],c=[],f=[],u=[],h=[];this.vol={},this.pair=[];for(let p of t){let _=p.C;p.node.forEach((A,E)=>{let R=p.at+E;o.has(p.K[A])||(o.set(p.K[A],this.sk.length),this.sk.push(p.K[A]));let I=o.get(p.K[A]);this.kind[R]=_?2:p.s[E]>0?1:0,p.B[A].forEach(([P,D],k)=>{this.sb[4*R+k]=I*1024+P,this.sw[4*R+k]=D});for(let P=0;P<3;P++)this.rest[3*R+P]=p.P[3*A+P],this.rn[3*R+P]=p.N[3*A+P],p.off&&(this.of[3*R+P]=p.off[3*E+P]);if(_){let P=p.tight[E],D=p.skin[E],k=D<0?null:this.body.info(D);if(D>=0)for(let O=0;O<3;O++)this.rn[3*R+O]=this.body.N[3*D+O];{let O=p.info(A);this.armOf[R]=O.arm+O.fore+O.hand>.4?O.side>0?1:-1:0;let Y=this.rest[3*R],F=this.rest[3*R+1];this.beside[R]=F>1.12&&Math.abs(Y)>.095?Math.sign(Y):0}if(k&&k.pec>.01&&(_.gather||_.lift||_.side||_.under)){let O=this.rest[3*R]>0,Y=this.piv[O?"l":"r"],F=new Wn(this.rest[3*R],this.rest[3*R+1],this.rest[3*R+2]).sub(Y),G=new me().setFromEuler(new an(-(_.lift||0)*Math.PI/180,(O?-1:1)*(_.gather||0)*Math.PI/180,0,"YXZ")),H=F.clone().applyQuaternion(G).sub(F).multiplyScalar(mn(k.pec/.7)*mn(Math.abs(this.rest[3*R])/.03)),st=this.rn[3*R],ct=this.rn[3*R+1],vt=this.rn[3*R+2],wt=-mn(k.pec/.5)*((_.side||0)*Math.max(0,O?st:-st)+(_.under||0)*Math.max(0,-ct));H.x+=wt*st,H.y+=wt*ct,H.z+=wt*vt,this.of.set([H.x,H.y,H.z],3*R)}this.im[R]=1,this.w2[R]=_.loose+(_.attach-_.loose)*P,this.dm[R]=7,this.mx[R]=P>.5?.03:.03+Math.min(.05,p.gap[E]),this.gr[R]=.35,this.th[R]=.001,this.lazy[R]=_.rope?1:0}else{let P=p.s[E],D=/bust/.test(p.part[E]);this.armOf[R]=p.armOf[E],this.im[R]=P>0?1:0,this.w2[R]=ci.soft/Math.max(.004,P*P),this.dm[R]=D?6.5:10,this.mx[R]=D?.012+.05*P:.01+.035*P,this.gr[R]=D||/seat/.test(p.part[E])?ci.grav:1,this.th[R]=6e-4}}),p.nb.forEach((A,E)=>{for(let R of A)if(R>E){let I=p.at+E,P=p.at+R;if(this.im[I]+this.im[P]===0)continue;a.push(I,P),l.push(Math.hypot(this.rest[3*I]-this.rest[3*P],this.rest[3*I+1]-this.rest[3*P+1],this.rest[3*I+2]-this.rest[3*P+2])),c.push(_?1:0),f.push(_?_.short||.8:1-ci.give),u.push(_?1+(_.stretch||.03):1+ci.give)}})}let d=p=>(o.has(p)||(o.set(p,this.sk.length),this.sk.push(p)),o.get(p));this.E=new Int32Array(a),this.EL=new Float32Array(l),this.L=new Float32Array(l.length),this.EK=new Uint8Array(c),this.ES=new Float32Array(f),this.EH=new Float32Array(u),this.form=["bustL","bustR","seatL","seatR"].map(p=>{let _=[];for(let A=0;A<this.body.node.length;A++)(p[0]==="b"?this.body.part[A]===p:this.body.part[A]===p)&&_.push(A);return{l:new Int32Array(_),w:new Float32Array(_.map(A=>Math.min(1,this.body.s[A]/(p[0]==="b"?1:.72))))}}).filter(p=>p.l.length>8);let g=[],x=[],y=[];this.ns=[];for(let p of t)p.nb.forEach((_,A)=>{let E=p.at+A;if(!(this.im[E]===0||!_.size)){this.ns.push(E),g.push(x.length);for(let R of _)x.push(p.at+R);y.push(p.C?p.C.bend||1200:ci.shear)}});g.push(x.length),this.na_=new Int32Array(g),this.ni=new Int32Array(x),this.nk=new Float32Array(y),this.dd=new Float32Array(3*e);let m=this.body;for(let p of m.ct)for(let _ of new Set(p.map(A=>m.part[A]).filter(Boolean)))(this.vol[_]=this.vol[_]||{t:[]}).t.push(...p);for(let p in this.vol){let _=this.vol[p],A=[...new Set(_.t)];_.t=new Int32Array(_.t),_.n=new Int32Array(A.filter(E=>m.part[E]===p)),_.rim=new Int32Array(A.filter(E=>m.part[E]!==p)),_.rim.length||(_.rim=_.n)}this.tri=new Int32Array(m.ct.filter(p=>p.some(_=>m.s[_]>0)).flat()),this.nsoft=[];for(let p=0;p<m.node.length;p++)m.s[p]>0&&this.nsoft.push(p);let S=(p,_,A,E)=>{let R=[],I=[],P=e+h.length,D=d(m.K[A]);for(let k=0;k<8;k++){let O=m.bw[8*A+k];O>.01&&(R.push(m.bi[8*A+k]),I.push(O))}{let k=I.reduce((O,Y)=>O+Y,0);I.forEach((O,Y)=>I[Y]=O/k)}for(let k=0;k<3;k++)this.rest[3*P+k]=m.P[3*A+k],this.rn[3*P+k]=m.N[3*A+k];if(m.B[A].forEach(([k,O],Y)=>{this.sb[4*P+Y]=D*1024+k,this.sw[4*P+Y]=O}),h.push({i:p.at+_,ids:R,ws:I,d:p.C.tau+(p.C.rope?p.under[_]:0),g:p.C.rope?0:.85*p.tight[_]}),p.gap[_]<.012)for(let k of R)this.th[k]=Math.max(this.th[k],.003+p.C.tau);h.at(-1).lim=E};for(let p of this.cloth)p.node.forEach((_,A)=>{let E=p.skin[A];if(E<0)return;if(!p.C.rope)return S(p,A,E,0);let R=[E];for(let I=0;I<m.n;I++)Math.abs(m.P[3*I+1]-m.P[3*E+1])>.035||Math.hypot(m.P[3*I]-m.P[3*E],m.P[3*I+1]-m.P[3*E+1],m.P[3*I+2]-m.P[3*E+2])>.035||R.length<26&&R.every(P=>Math.hypot(m.P[3*I]-m.P[3*P],m.P[3*I+1]-m.P[3*P+1],m.P[3*I+2]-m.P[3*P+2])>.012)&&R.push(I);for(let I of R)S(p,A,I,.0085)});this.nc=h.length,this.na=e+h.length,this.cl=new Float32Array(h.map(p=>p.lim*p.lim)),this.ci=new Int32Array(h.map(p=>p.i)),this.cb=new Int32Array(8*h.length).fill(-1),this.cw=new Float32Array(8*h.length),this.cd=new Float32Array(h.map(p=>p.d)),this.cg=new Float32Array(h.map(p=>p.g)),h.forEach((p,_)=>p.ids.forEach((A,E)=>{this.cb[8*_+E]=A,this.cw[8*_+E]=p.ws[E]}));let b=m.node.map((p,_)=>[Math.abs(m.P[3*p])+Math.abs(m.info(p).pec-.05)*.1+(m.N[3*p+2]<.3?9:0)+(m.info(p).pec>.01?0:1),_]).sort((p,_)=>p[0]-_[0])[0][1];this.mid=b,this.bust=[];for(let p=0;p<m.node.length;p++)if(/bust/.test(m.part[p])){let _=m.part[p]==="bustL"?1:-1;this.bust.push([p,_,Math.min(4e-4,Math.max(0,_*m.P[3*m.node[p]]))])}let v=Math.ceil(e/this.W);this.tex.value&&this.tex.value.dispose(),this.D=new Float32Array(this.W*v*4);let M=new En(this.D,this.W,v,ze,qe);M.needsUpdate=!0,this.tex.value=M;for(let p of t)for(let{o:_,local:A}of p.meshes)this._bind(p,_,A);{let p=-9,_=[];for(let A of this.cloth)A.C.over&&A.node.forEach((E,R)=>{A.skin[R]>=0&&A.gap[R]<.04&&(_.push([A.P[3*E+1],A.gap[R]]),p=Math.max(p,A.P[3*E+1]))});_=_.filter(A=>A[0]>p-.15).map(A=>A[1]).sort((A,E)=>A-E),this.contact.pants=_.length?[_[Math.floor(_.length*.6)],p]:null}let T=new Map,C=(p,_,A)=>(Math.floor(p/.025)+512)*1048576+(Math.floor(_/.025)+512)*1024+Math.floor(A/.025)+512;for(let p of this.cloth)if(p.C.over)for(let _=0;_<p.n;_++){let A=C(p.P[3*_],p.P[3*_+1],p.P[3*_+2]);T.set(A,Math.max(T.get(A)||0,p.C.over))}for(let{o:p,local:_}of this.body.meshes){let A=p.geometry.attributes.momoGive;if(!A)continue;let E=p.geometry.userData.giveY||(p.geometry.userData.giveY=Float32Array.from({length:A.count},(I,P)=>A.getY(P))),R=this.body.P;for(let I=0;I<A.count;I++){let P=0;if(T.size&&A.getZ(I)===0&&A.getX(I)>0){let D=3*_[I];for(let k=-1;k<2;k++)for(let O=-1;O<2;O++)for(let Y=-1;Y<2;Y++)P=Math.max(P,T.get(C(R[D]+k*.025,R[D+1]+O*.025,R[D+2]+Y*.025))||0)}A.setY(I,Math.max(E[I],P))}A.needsUpdate=!0}this.ready=!1}_trims(t){if(t.trim)return t.trim;let{n:e,P:n,tris:i}=t,s=new Int32Array(e).map((l,c)=>c),o=l=>{for(;s[l]!==l;)l=s[l]=s[s[l]];return l},a=new Map;for(let l=0;l<i.length;l+=3)s[o(i[l])]=o(i[l+1]),s[o(i[l+1])]=o(i[l+2]);for(let l=0;l<e;l++){let c=o(l);a.has(c)||a.set(c,[9,9,9,-9,-9,-9]);let f=a.get(c);for(let u=0;u<3;u++)f[u]=Math.min(f[u],n[3*l+u]),f[u+3]=Math.max(f[u+3],n[3*l+u])}t.trim=new Uint8Array(e);for(let l=0;l<e;l++){let c=a.get(o(l));t.trim[l]=Math.max(c[3]-c[0],c[4]-c[1],c[5]-c[2])<t.C.trim?1:0}return t.trim}_bind(t,e,n){let i=e.geometry,s=n.length,o=new Float32Array(4*s),a=new Float32Array(4*s),l=(h,d,g,x,y,m)=>{for(let S=0;S<8;S++)(S<4?h:d)[4*g+(S&3)]=x+y.bi[8*m+S]+Math.min(.999,y.bw[8*m+S])},c=0;for(let h=0;h<s;h++){let d=n[h];l(o,a,h,t.at,t,d);for(let g=0;g<8&&!c;g++)t.bw[8*d+g]>0&&this.im[t.at+t.bi[8*d+g]]>0&&(c=1)}if(i.attributes.momoN)i.attributes.momoN.array.set(o),i.attributes.momoN.needsUpdate=!0,i.attributes.momoW.array.set(a),i.attributes.momoW.needsUpdate=!0;else{if(!c)return;i.setAttribute("momoN",new _e(o,4)),i.setAttribute("momoW",new _e(a,4))}if(t.C&&!t.C.rope&&!i.attributes.momoB){let h=this.body,d=new Float32Array(4*s),g=new Float32Array(4*s),x=new Float32Array(4*s),y=new Map;for(let m=0;m<s;m++){let S=n[m];if(!y.has(S)){let M=t.P[3*S],T=t.P[3*S+1],C=t.P[3*S+2],[p,_]=this._under(M,T,C);y.set(S,p<0||_>.035?null:[p,(M-h.P[3*p])*h.N[3*p]+(T-h.P[3*p+1])*h.N[3*p+1]+(C-h.P[3*p+2])*h.N[3*p+2]])}let b=y.get(S);if(!b)continue;l(d,g,m,0,h,b[0]),x.set([h.N[3*b[0]],h.N[3*b[0]+1],h.N[3*b[0]+2],Math.max(0,b[1]-t.C.tau)],4*m);let v=i.attributes.momoGive;if(v&&Math.abs(v.getZ(m))<.5){let M=i.attributes.normal;v.setZ(m,M.getX(m)*h.N[3*b[0]]+M.getY(m)*h.N[3*b[0]+1]+M.getZ(m)*h.N[3*b[0]+2]<0?-.25:0)}}i.setAttribute("momoB",new _e(d,4)),i.setAttribute("momoC",new _e(g,4)),i.setAttribute("momoL",new _e(x,4))}let f=!!(t.C&&t.C.rope),u=!!t.C&&!f;if(u&&t.C.trim&&i.attributes.momoGive){let h=this._trims(t),d=i.attributes.momoGive;for(let g=0;g<s;g++)h[n[g]]&&d.setX(g,0);d.needsUpdate=!0}if(!t.C&&!i.attributes.momoS){let h=new Float32Array(s);for(let d=0;d<s;d++)h[d]=t.sd[n[d]];i.setAttribute("momoS",new _e(h,1))}for(let h of[e.material].flat())bn(h,u?"momo-nodes-cloth":f?"momo-nodes-rope":"momo-nodes",d=>{d.uniforms.momoTex=this.tex,d.uniforms.momoP=this.pl,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform highp sampler2D momoTex; attribute vec4 momoN, momoW;${u?" attribute vec4 momoB, momoC; attribute vec4 momoL;":f?"":" attribute float momoS; uniform vec4 momoP; varying float vMomoV;"}
vec3 momoAt( float i ) { int k = int( i + 0.5 ); return texelFetch( momoTex, ivec2( k & 63, k >> 6 ), 0 ).xyz; }
vec4 momoG( vec4 v ) { vec4 k = floor( v ), w = v - k; return vec4( momoAt( k.x ) * w.x + momoAt( k.y ) * w.y + momoAt( k.z ) * w.z + momoAt( k.w ) * w.w, w.x + w.y + w.z + w.w ); }
vec3 momoE( vec4 a, vec4 b ) { vec4 s = momoG( a ) + momoG( b ); return s.xyz / max( s.w, 1e-4 ); }`).replace("#include <skinning_vertex>",`#include <skinning_vertex>
  vec3 momoD = momoE( momoN, momoW );
  ${u?"if ( momoB.x > 0.0 ) { vec3 b = momoE( momoB, momoC ) - momoD, m = normalize( ( skinMatrix * vec4( momoL.xyz, 0.0 ) ).xyz ); momoD += m * max( 0.0, dot( b, m ) - momoL.w + 0.35 * min( momoL.w, 0.012 ) ); }   // pressed, the layers come nearer but keep their order: lining under denim":""}
  transformed += momoD;${t.C?"":" vMomoV = 0.0; if ( momoS > 1.5 ) { vMomoV = 1.0; transformed -= momoP.xyz * ( dot( transformed, momoP.xyz ) - momoP.w ); } else if ( momoS != 0.0 ) { float d = ( dot( transformed, momoP.xyz ) - momoP.w ) * momoS, m = 0.0035; if ( d < m ) transformed += momoP.xyz * momoS * ( ( d > 0.0 ? d * smoothstep( 0.0, m, d ) : 0.0 ) - d ); vMomoV = 1.0 - smoothstep( 0.0, 0.006, d ); }"}`),t.C||(d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vMomoV;`).replace("#include <opaque_fragment>",`outgoingLight = mix( outgoingLight, max( outgoingLight, diffuseColor.rgb * vec3( 0.20, 0.085, 0.06 ) ), vMomoV );
#include <opaque_fragment>`))})}_pose(){let{S:t,T:e,M:n,NN:i,rest:s,rn:o,of:a,sb:l,sw:c,sk:f}=this,u=this.na,h=this.mesh.matrixWorld.clone().invert().elements,d=f.map(g=>(g.update(),g.boneMatrices));for(let g=0;g<u;g++){let x=0,y=0,m=0,S=0,b=0,v=0,M=0,T=0,C=0,p=0,_=0,A=0;for(let At=4*g;At<4*g+4;At++){let Q=c[At];if(Q===0)continue;let rt=l[At],bt=d[rt>>10],Ct=(rt&1023)*16;x+=Q*bt[Ct],y+=Q*bt[Ct+1],m+=Q*bt[Ct+2],S+=Q*bt[Ct+4],b+=Q*bt[Ct+5],v+=Q*bt[Ct+6],M+=Q*bt[Ct+8],T+=Q*bt[Ct+9],C+=Q*bt[Ct+10],p+=Q*bt[Ct+12],_+=Q*bt[Ct+13],A+=Q*bt[Ct+14]}let E=3*g,R=9*g,I=s[E],P=s[E+1],D=s[E+2],k=(At,Q,rt,bt)=>[h[0]*At+h[4]*Q+h[8]*rt+h[12]*bt,h[1]*At+h[5]*Q+h[9]*rt+h[13]*bt,h[2]*At+h[6]*Q+h[10]*rt+h[14]*bt],O=x*I+S*P+M*D+p,Y=y*I+b*P+T*D+_,F=m*I+v*P+C*D+A;t[E]=h[0]*O+h[4]*Y+h[8]*F+h[12],t[E+1]=h[1]*O+h[5]*Y+h[9]*F+h[13],t[E+2]=h[2]*O+h[6]*Y+h[10]*F+h[14];for(let At=0;At<3;At++){let Q=At===0?x:At===1?S:M,rt=At===0?y:At===1?b:T,bt=At===0?m:At===1?v:C;n[R+At]=h[0]*Q+h[4]*rt+h[8]*bt,n[R+3+At]=h[1]*Q+h[5]*rt+h[9]*bt,n[R+6+At]=h[2]*Q+h[6]*rt+h[10]*bt}let G=a[E],H=a[E+1],st=a[E+2],ct=o[E],vt=o[E+1],wt=o[E+2];e[E]=t[E]+n[R]*G+n[R+1]*H+n[R+2]*st,e[E+1]=t[E+1]+n[R+3]*G+n[R+4]*H+n[R+5]*st,e[E+2]=t[E+2]+n[R+6]*G+n[R+7]*H+n[R+8]*st,i[E]=n[R]*ct+n[R+1]*vt+n[R+2]*wt,i[E+1]=n[R+3]*ct+n[R+4]*vt+n[R+5]*wt,i[E+2]=n[R+6]*ct+n[R+7]*vt+n[R+8]*wt}}_normals(){let{X:t,NN:e,tri:n,nsoft:i}=this;for(let o of i)e[3*o]=e[3*o+1]=e[3*o+2]=0;let s=this.im;for(let o=0;o<n.length;o+=3){let a=3*n[o],l=3*n[o+1],c=3*n[o+2],f=t[l]-t[a],u=t[l+1]-t[a+1],h=t[l+2]-t[a+2],d=t[c]-t[a],g=t[c+1]-t[a+1],x=t[c+2]-t[a+2],y=u*x-h*g,m=h*d-f*x,S=f*g-u*d;for(let b of[a,l,c])s[b/3]>0&&(e[b]+=y,e[b+1]+=m,e[b+2]+=S)}for(let o of i){let a=Math.hypot(e[3*o],e[3*o+1],e[3*o+2])||1;e[3*o]/=a,e[3*o+1]/=a,e[3*o+2]/=a}}_vol(t,e){let n=t.rim,i=0,s=0,o=0;for(let c of n)i+=e[3*c],s+=e[3*c+1],o+=e[3*c+2];i/=n.length,s/=n.length,o/=n.length,t.c=[i,s,o];let a=0,l=t.t;for(let c=0;c<l.length;c+=3){let f=3*l[c],u=3*l[c+1],h=3*l[c+2],d=e[f]-i,g=e[f+1]-s,x=e[f+2]-o,y=e[u]-i,m=e[u+1]-s,S=e[u+2]-o,b=e[h]-i,v=e[h+1]-s,M=e[h+2]-o;a+=d*(m*M-S*v)+g*(S*b-y*M)+x*(y*v-m*b)}return a}update(t){if(!this.on||!this.n)return;this.root.updateMatrixWorld(!0),this.contact.update();let{n:e,X:n,Q:i,Y:s,S:o,T:a,T0:l,U:c,M:f,im:u,w2:h,dm:d,mx:g,gr:x,th:y,NN:m,E:S,EL:b,L:v,EK:M,ES:T,EH:C,armOf:p,beside:_,kind:A,lazy:E,held:R}=this;l.set(a),this._pose();let I=0;if(this.ready)for(let et=0;et<e;et+=7)I=Math.max(I,Math.abs(a[3*et]-l[3*et])+Math.abs(a[3*et+1]-l[3*et+1])+Math.abs(a[3*et+2]-l[3*et+2]));(!this.ready||I>.35)&&(n.set(a),l.set(a),c.fill(0),this.ready=!0,this.settle=60);let P=this.settle?1:Math.min(10,Math.max(2,Math.round(t/ci.step))),D=(this.settle?1/30:t)/P,k=this.settle?90:1;if(this.settle=0,!(D>1e-6))return;for(let et=0;et<v.length;et++){let ot=3*S[2*et],ut=3*S[2*et+1],V=Math.hypot(a[ot]-a[ut],a[ot+1]-a[ut+1],a[ot+2]-a[ut+2]);v[et]=M[et]?Math.max(V,b[et]):V}for(let et in this.vol)this.vol[et].v0=this._vol(this.vol[et],a);this._normals();let O=this.im4||(this.im4=new Yt),Y=this.contact.caps,F=[];O.copy(this.mesh.matrixWorld).invert();let G=new Wn;Y.forEach((et,ot)=>{G.copy(et.A).applyMatrix4(O);let ut=[G.x,G.y,G.z];G.copy(et.B).applyMatrix4(O);let V=[G.x,G.y,G.z],z=et.was||{a:ut,b:V};et.was={a:ut,b:V},et.go={a0:z.a,b0:z.b,a:ut,b:V,step:k>1?1:.0015+Math.max(Math.hypot(ut[0]-z.a[0],ut[1]-z.a[1],ut[2]-z.a[2]),Math.hypot(V[0]-z.b[0],V[1]-z.b[1],V[2]-z.b[2]))/P};let U=Math.max(et.r0,et.r1)+.05,q=et.side==="L"?1:-1,it=et.part==="upperarm",X=[V[0]-ut[0],V[1]-ut[1],V[2]-ut[2]],ht=X[0]**2+X[1]**2+X[2]**2;for(let j=0;j<e;j++){if(u[j]===0||p[j]===q||it&&_[j]===q)continue;let B=n[3*j]-ut[0],dt=n[3*j+1]-ut[1],gt=n[3*j+2]-ut[2],L=Mo((B*X[0]+dt*X[1]+gt*X[2])/ht);(B-X[0]*L)**2+(dt-X[1]*L)**2+(gt-X[2]*L)**2<U*U&&F.push(j,ot)}});let H=9*this.mid,st=f[H],ct=f[H+3],vt=f[H+6],wt=Math.hypot(st,ct,vt)||1,At=o[3*this.mid]-this.rest[3*this.mid]*st,Q=o[3*this.mid+1]-this.rest[3*this.mid]*ct,rt=o[3*this.mid+2]-this.rest[3*this.mid]*vt;this.pl.value.set(st/wt,ct/wt,vt/wt,(At*st+Q*ct+rt*vt)/wt),this.hits=F.length/2;for(let et=0;et<k;et++)for(let ot=1;ot<=P;ot++){let ut=k>1?1:ot/P,V=k>1?1:(ot-1)/P;for(let z=0;z<e;z++){let U=3*z;if(u[z]===0){for(let gt=0;gt<3;gt++)n[U+gt]=l[U+gt]+(a[U+gt]-l[U+gt])*ut;continue}let q=9*z,it=-9.8*x[z],X=-f[q+1]*it,ht=it-f[q+4]*it,j=-f[q+7]*it,B=D*D*h[z],dt=Math.exp(-d[z]*D);for(let gt=0;gt<3;gt++){let L=l[U+gt]+(a[U+gt]-l[U+gt])*ut,w=k>1?0:(a[U+gt]-l[U+gt])/(D*P),K=(w+(c[U+gt]-w)*dt)*(k>1?.8:1)+(gt===0?X:gt===1?ht:j)*D;i[U+gt]=n[U+gt],n[U+gt]=(n[U+gt]+K*D+B*L)/(1+B),s[U+gt]=L}}for(let z=0;z<v.length;z++){let U=S[2*z],q=S[2*z+1],it=3*U,X=3*q,ht=n[X]-n[it],j=n[X+1]-n[it+1],B=n[X+2]-n[it+2],dt=Math.sqrt(ht*ht+j*j+B*B)||1e-9,gt=M[z]===0,L=v[z],w=L*T[z],K=L*C[z],nt=dt<w?dt-w:dt>K?dt-K:0;if(nt===0)continue;let W=gt?.5:.85,pt=W*nt/dt/(u[U]+u[q]),yt=pt*u[U],tt=pt*u[q];n[it]+=ht*yt,n[it+1]+=j*yt,n[it+2]+=B*yt,n[X]-=ht*tt,n[X+1]-=j*tt,n[X+2]-=B*tt}this._hold(D*D),this._form(D*D);for(let z in this.vol){let U=this.vol[z],q=this._vol(U,n)-U.v0,[it,X,ht]=U.c,j=U.t;if(Math.abs(q)<1e-9)continue;let B=this.gv||(this.gv=new Float32Array(3*this.body.node.length));for(let L of U.n)B[3*L]=B[3*L+1]=B[3*L+2]=0;for(let L=0;L<j.length;L+=3)for(let w=0;w<3;w++){let K=j[L+w];if(u[K]===0)continue;let nt=3*j[L+(w+1)%3],W=3*j[L+(w+2)%3],pt=n[nt]-it,yt=n[nt+1]-X,tt=n[nt+2]-ht,ft=n[W]-it,_t=n[W+1]-X,Mt=n[W+2]-ht;B[3*K]+=yt*Mt-tt*_t,B[3*K+1]+=tt*ft-pt*Mt,B[3*K+2]+=pt*_t-yt*ft}let dt=0;for(let L of U.n)dt+=B[3*L]**2+B[3*L+1]**2+B[3*L+2]**2;if(dt<1e-12)continue;let gt=-.6*q/dt;for(let L of U.n)n[3*L]+=gt*B[3*L],n[3*L+1]+=gt*B[3*L+1],n[3*L+2]+=gt*B[3*L+2]}this._touch(F,Y,ut,V);for(let[z,U,q]of this.bust){let it=3*z,X=((n[it]-At)*st+(n[it+1]-Q)*ct+(n[it+2]-rt)*vt)/wt*U-q;X<0&&(n[it]-=U*X*st/wt,n[it+1]-=U*X*ct/wt,n[it+2]-=U*X*vt/wt)}if(this._lie(),R.fill(0),this._touch(F,Y,ut,V,2),k===1)for(let z=0;z<e;z++){if(E[z]===0)continue;let U=3*z,q=(a[U]-l[U])/P,it=(a[U+1]-l[U+1])/P,X=(a[U+2]-l[U+2])/P,ht=n[U]-i[U]-q,j=n[U+1]-i[U+1]-it,B=n[U+2]-i[U+2]-X,dt=Math.sqrt(ht*ht+j*j+B*B),gt=3e-5+.7*Math.sqrt(q*q+it*it+X*X);if(dt>gt){let L=gt/dt;n[U]=i[U]+q+ht*L,n[U+1]=i[U+1]+it+j*L,n[U+2]=i[U+2]+X+B*L}}for(let z=0;z<e;z++){if(u[z]===0)continue;let U=3*z,q=n[U]-s[U],it=n[U+1]-s[U+1],X=n[U+2]-s[U+2],ht=Math.sqrt(q*q+it*it+X*X),j=R[z]?.15:g[z];if(ht>j){let B=(j+(ht-j)*.2)/ht;n[U]=s[U]+q*B,n[U+1]=s[U+1]+it*B,n[U+2]=s[U+2]+X*B}if(c[U]=(n[U]-i[U])/D,c[U+1]=(n[U+1]-i[U+1])/D,c[U+2]=(n[U+2]-i[U+2])/D,R[z]&&k===1)for(let B=0;B<3;B++){let dt=(a[U+B]-l[U+B])/(D*P);c[U+B]=dt+(c[U+B]-dt)*.25}}}let bt=this.D,Ct=this.D0,Rt=k>1;for(let et=0;et<e;et++){let ot=3*et,ut=4*et,V=!(Math.abs(n[ot]-o[ot])+Math.abs(n[ot+1]-o[ot+1])+Math.abs(n[ot+2]-o[ot+2])<.6);if(V){this.lost=(this.lost||0)+1;for(let z=0;z<3;z++)n[ot+z]=a[ot+z],c[ot+z]=0}for(let z=0;z<3;z++){let U=n[ot+z]-o[ot+z];bt[ut+z]=Rt||V?U:(U+Ct[ot+z])/2,Ct[ot+z]=U}}this.tex.value.needsUpdate=!0}_hold(t){let{X:e,Y:n,dd:i,ns:s,na_:o,ni:a,nk:l,im:c,n:f}=this;for(let u=0;u<f;u++){let h=3*u;if(c[u]===0){i[h]=i[h+1]=i[h+2]=0;continue}i[h]=e[h]-n[h],i[h+1]=e[h+1]-n[h+1],i[h+2]=e[h+2]-n[h+2]}for(let u=0;u<s.length;u++){let h=3*s[u],d=o[u],g=o[u+1],x=1-1/(1+t*l[u]),y=x/(g-d),m=0,S=0,b=0;for(let v=d;v<g;v++){let M=3*a[v];m+=i[M],S+=i[M+1],b+=i[M+2]}e[h]+=m*y-x*i[h],e[h+1]+=S*y-x*i[h+1],e[h+2]+=b*y-x*i[h+2]}}_form(t){let{X:e,Y:n,form:i}=this,s=1-1/(1+t*ci.form);for(let{l:o,w:a}of i){let l=0,c=0,f=0,u=0;for(let D=0;D<o.length;D++){let k=3*o[D],O=a[D]*a[D];l+=O,c+=O*n[k],f+=O*n[k+1],u+=O*n[k+2]}c/=l,f/=l,u/=l;let h=0,d=0,g=0,x=0,y=0,m=0,S=0,b=0,v=0,M=0,T=0,C=0;for(let D=0;D<o.length;D++){let k=3*o[D],O=a[D],Y=n[k]-c,F=n[k+1]-f,G=n[k+2]-u,H=(e[k]-n[k])*O,st=(e[k+1]-n[k+1])*O,ct=(e[k+2]-n[k+2])*O,vt=O*O;h+=H,d+=st,g+=ct,x+=F*ct-G*st,y+=G*H-Y*ct,m+=Y*st-F*H,S+=vt*(F*F+G*G),b+=vt*(Y*Y+G*G),v+=vt*(Y*Y+F*F),M-=vt*Y*F,T-=vt*Y*G,C-=vt*F*G}h/=l,d/=l,g/=l;let p=b*v-C*C,_=T*C-M*v,A=M*C-T*b,E=S*p+M*_+T*A||1,R=(p*x+_*y+A*m)/E,I=(_*x+(S*v-T*T)*y+(M*T-S*C)*m)/E,P=(A*x+(M*T-S*C)*y+(S*b-M*M)*m)/E;for(let D=0;D<o.length;D++){let k=3*o[D],O=a[D],Y=n[k]-c,F=n[k+1]-f,G=n[k+2]-u;e[k]+=s*(O*(h+I*G-P*F)-e[k]+n[k]),e[k+1]+=s*(O*(d+P*Y-R*G)-e[k+1]+n[k+1]),e[k+2]+=s*(O*(g+R*F-I*Y)-e[k+2]+n[k+2])}}}_touch(t,e,n,i,s){let{X:o,th:a,kind:l}=this;for(let c=0;c<t.length;c+=2){let f=t[c];if(s&&l[f]!==s)continue;let u=e[t[c+1]],h=u.go,d=3*f,g=h.a0[0]+(h.a[0]-h.a0[0])*n,x=h.a0[1]+(h.a[1]-h.a0[1])*n,y=h.a0[2]+(h.a[2]-h.a0[2])*n,m=h.b0[0]+(h.b[0]-h.b0[0])*n-g,S=h.b0[1]+(h.b[1]-h.b0[1])*n-x,b=h.b0[2]+(h.b[2]-h.b0[2])*n-y,v=o[d]-g,M=o[d+1]-x,T=o[d+2]-y,C=Mo((v*m+M*S+T*b)/(m*m+S*S+b*b));v-=m*C,M-=S*C,T-=b*C;let p=Math.sqrt(v*v+M*M+T*T)||1e-6,_=u.r0+(u.r1-u.r0)*C+a[f],A=_-p;if(A<=0)continue;if(s&&(this.held[f]=1),this.armOf[f]){let G=A/p*.5;o[d]+=v*G,o[d+1]+=M*G,o[d+2]+=T*G;continue}let E=this.NN,R=mn(((v*E[d]+M*E[d+1]+T*E[d+2])/p+.2)/.7),I=(1-R)/p,P=v*I-E[d]*R,D=M*I-E[d+1]*R,k=T*I-E[d+2]*R,O=Math.sqrt(P*P+D*D+k*k)||1;P/=O,D/=O,k/=O;let Y=v*P+M*D+T*k,F=Math.sqrt(Y*Y+_*_-p*p)-Y;l[f]===2&&(F=Math.min(F,h.step)),o[d]+=P*F,o[d+1]+=D*F,o[d+2]+=k*F}}_lie(){let{X:t,S:e,NN:n,ci:i,cb:s,cw:o,cd:a,cg:l,cl:c,im:f,nc:u,n:h}=this;for(let d=0;d<u;d++){if(c[d]>0){let I=3*i[d],P=c[d],D=i[d],k=0,O=0,Y=0,F=0,G=0;for(;d<u&&i[d]===D;d++){let H=3*(h+d),st=n[H],ct=n[H+1],vt=n[H+2],wt=t[I]-e[H],At=t[I+1]-e[H+1],Q=t[I+2]-e[H+2];for(let Rt=8*d,et=Rt+8;Rt<et;Rt++){let ot=s[Rt];if(ot<0)break;if(f[ot]===0)continue;let ut=o[Rt],V=3*ot;wt-=ut*(t[V]-e[V]),At-=ut*(t[V+1]-e[V+1]),Q-=ut*(t[V+2]-e[V+2])}let rt=wt*st+At*ct+Q*vt,bt=1-(wt*wt+At*At+Q*Q-rt*rt)/(3*P);if(bt<=0||rt<-.03)continue;let Ct=bt*bt*bt;k+=Ct,O+=Ct*(a[d]-rt),Y+=Ct*st,F+=Ct*ct,G+=Ct*vt}if(d--,k>0&&O>0){let H=Math.sqrt(Y*Y+F*F+G*G)||1,st=O/k/H;t[I]+=Y*st,t[I+1]+=F*st,t[I+2]+=G*st}continue}let g=3*i[d],x=3*(h+d),y=n[x],m=n[x+1],S=n[x+2],b=e[x],v=e[x+1],M=e[x+2],T=1;for(let I=8*d,P=I+8;I<P;I++){let D=s[I];if(D<0)break;if(f[D]===0)continue;let k=o[I],O=3*D;b+=k*(t[O]-e[O]),v+=k*(t[O+1]-e[O+1]),M+=k*(t[O+2]-e[O+2]),T+=k*k}if(l[d]>.02&&T>1){let I=l[d]/T,P=(b-e[x]-t[g]+e[g])*I,D=(v-e[x+1]-t[g+1]+e[g+1])*I,k=(M-e[x+2]-t[g+2]+e[g+2])*I;t[g]+=P,t[g+1]+=D,t[g+2]+=k;let O=T-1;b-=P*O,v-=D*O,M-=k*O;for(let Y=8*d,F=Y+8;Y<F;Y++){let G=s[Y];if(G<0)break;if(f[G]===0)continue;let H=o[Y],st=3*G;t[st]-=P*H,t[st+1]-=D*H,t[st+2]-=k*H}}let C=t[g]-b,p=t[g+1]-v,_=t[g+2]-M,A=C*y+p*m+_*S,E=a[d]-A;if(E<=0)continue;let R=E/T;t[g]+=y*R,t[g+1]+=m*R,t[g+2]+=S*R;for(let I=8*d,P=I+8;I<P;I++){let D=s[I];if(D<0)break;if(f[D]===0)continue;let k=o[I]*R,O=3*D;t[O]-=y*k,t[O+1]-=m*k,t[O+2]-=S*k}}}};var Iv="/api/avatar/",cu="momo3d",ge=window.KosmosFace||(window.KosmosFace={on(){},get(){return null},set(){}}),Pn=Z,Lv={mouthSmile:.55,cheekSquint:.32,momoSmileWide:.22,momoNasolabial:.12,eyeSquint:.1,mouthDimple:.08},ep={soft:{mouthSmile:.62,cheekSquint:.26,mouthDimple:.14,eyeSquint:.05},happy:{mouthSmile:1.05,momoSmileWide:.62,cheekSquint:.75,eyeSquint:.38,mouthUpperUp:.42,mouthLowerDown:.12,momoNasolabial:.32,browInnerUp:.12,browOuterUp:.14,jaw:.03},love:{mouthSmile:.86,momoSmileWide:.26,cheekSquint:.5,eyeSquint:.28,browInnerUp:.34,momoNasolabial:.16},shy:{mouthSmile:.74,cheekSquint:.38,mouthPress:.18,mouthRollLower:.12,browInnerUp:.26,eyeBlink:.1,down:6,pitch:3.5},playful:{mouthSmileLeft:1.05,mouthSmileRight:.66,momoSmileWideLeft:.4,cheekSquint:.46,eyeSquint:.18,browOuterUpLeft:.55,browInnerUp:.06,mouthDimple:.16},excited:{mouthSmile:1,momoSmileWide:.5,cheekSquint:.5,eyeWide:.3,mouthUpperUp:.3,browInnerUp:.42,browOuterUp:.45,momoNasolabial:.26,jaw:.08},surprised:{eyeWide:.66,browInnerUp:.86,browOuterUp:.95,mouthFunnel:.14,jaw:.13,pitch:-1.5},tired:{eyeBlink:.34,browInnerUp:.16,mouthFrown:.08,mouthShrugLower:.08,down:3,pitch:2.5},worried:{browInnerUp:1,browDown:.16,eyeWide:.14,mouthStretch:.28,mouthPress:.26,mouthFrown:.2},sad:{browInnerUp:1.2,browDown:.12,eyeBlink:.18,mouthFrown:.5,mouthShrugLower:.4,mouthPress:.1,down:6,pitch:4},hurt:{browInnerUp:1,browDown:.24,eyeSquint:.2,eyeBlink:.14,mouthFrown:.42,mouthShrugLower:.42,mouthPress:.2,mouthStretch:.14,down:5,pitch:3.5},crying:{browInnerUp:1,browDown:.34,eyeSquint:.42,eyeBlink:.24,cheekSquint:.2,mouthFrown:.6,mouthShrugLower:.55,mouthStretch:.3,noseSneer:.16,down:7,pitch:5},pouty:{mouthPucker:.52,mouthShrugLower:.55,mouthFrown:.14,browInnerUp:.36,browDown:.16,down:2},annoyed:{browDown:1.2,eyeSquint:.36,mouthPress:.45,mouthFrown:.26,noseSneer:.14},angry:{browDown:1.3,eyeSquint:.46,noseSneer:.38,mouthPress:.55,mouthFrown:.4,pitch:2}},ip={grin:[{mouthSmile:.42,momoSmileWide:.46,cheekSquint:.34,eyeSquint:.12,mouthUpperUp:.3,momoNasolabial:.12},.25,.8],smile:[Lv,.5,.8],giggle:[{mouthSmile:.35,momoSmileWide:.2,cheekSquint:.4,eyeSquint:.24,jaw:.06},.12,.5],laugh:[{mouthSmile:.4,momoSmileWide:.35,cheekSquint:.5,eyeSquint:.34,mouthUpperUp:.25,jaw:.16},.1,.6],smirk:[{mouthSmileLeft:.5,cheekSquintLeft:.25,mouthDimpleLeft:.2,browOuterUpLeft:.15},.2,.5],wink:[{eyeBlinkLeft:1,cheekSquintLeft:.55,mouthSmileLeft:.35},.08,.15],sigh:[{eyeBlink:.35,browInnerUp:.2,mouthFunnel:.1,jaw:.04},.3,.6],gasp:[{eyeWide:.55,browInnerUp:.45,browOuterUp:.45,jaw:.18},.12,.6],eyeroll:[{browOuterUp:.25,eyeBlink:.12,mouthPress:.15,up:12},.2,.3],sniffle:[{noseSneer:.35,mouthUpperUp:.1,mouthShrugLower:.15},.08,.25]};Object.assign(ip,{brows:[{browInnerUp:.34,browOuterUp:.5,eyeWide:.18,mouthSmile:.1},.18,.5],onebrow:[{browOuterUpLeft:.72,browInnerUp:.1,browDownRight:.22,mouthSmileLeft:.22,mouthDimpleLeft:.18},.22,.5],scrunch:[{noseSneer:.4,cheekSquint:.42,eyeSquint:.22,mouthSmile:.26,momoNasolabial:.12},.16,.4],melt:[{browInnerUp:.46,eyeBlink:.2,mouthSmile:.24,cheekSquint:.16,down:1},.5,.9],bite:[{mouthRollLower:.42,mouthSmile:.22,cheekSquint:.2,browInnerUp:.2},.3,.5],puff:[{cheekPuff:.3,mouthPucker:.3,mouthShrugLower:.34,browDown:.24,mouthFrown:.1},.25,.5],press:[{mouthPress:.4,mouthRollLower:.16,browInnerUp:.34,mouthFrown:.12},.3,.6]});var Nv={soft:[{browInnerUp:.2,browOuterUp:.16,mouthSmile:.16,tilt:2.5},{cheekSquint:.3,eyeSquint:.14,mouthSmile:.26,momoSmileWide:.1},{browOuterUpLeft:.34,mouthSmileLeft:.22,mouthDimpleLeft:.16,turn:3,tilt:-1.5},{eyeWide:.14,browOuterUp:.2,mouthSmile:.12,pitch:-1.5}],happy:[{eyeSquint:.12,cheekSquint:.16,noseSneer:.12,tilt:3},{browInnerUp:.26,browOuterUp:.34,eyeWide:.14,pitch:-2},{mouthUpperUp:-.34,momoSmileWide:-.42,browInnerUp:.12,tilt:-3,pitch:1.5},{browOuterUpRight:.36,turn:-3,tilt:1.5}],love:[{eyeBlink:.13,browInnerUp:.2,mouthSmile:.08,tilt:-4},{cheekSquint:.24,eyeSquint:.1,momoSmileWide:.16,tilt:2},{browInnerUp:.34,mouthRollLower:.12,down:2,pitch:2}],playful:[{noseSneer:.3,cheekSquint:.24,eyeSquint:.14,tilt:4},{browOuterUpRight:.52,browOuterUpLeft:-.4,mouthSmileRight:.36,mouthSmileLeft:-.34,turn:-4},{browInnerUp:.28,browOuterUp:.34,eyeWide:.18,pitch:-2},{browDown:.3,eyeSquint:.16,mouthDimple:.12,pitch:5,up:4}],excited:[{eyeWide:.22,browOuterUp:.2,pitch:-2.5},{eyeSquint:.24,cheekSquint:.3,noseSneer:.14,browOuterUp:-.22,eyeWide:-.28,tilt:3}],surprised:[{mouthSmile:.44,cheekSquint:.18},{browDown:.3,eyeSquint:.26,eyeWide:-.5,browInnerUp:-.4,browOuterUpRight:-.5,tilt:4,turn:-3},{}],shy:[{browInnerUp:.16,turn:5,tilt:-2},{mouthRollLower:.16,cheekSquint:.16,turn:-5,tilt:2}],worried:[{eyeSquint:.14,tilt:3.5},{mouthPress:.12,browDown:.1,pitch:1.5},{eyeWide:.14,browOuterUp:.14,pitch:-1.5}],sad:[{},{mouthRollLower:.14,turn:3},{mouthSmile:.16,browInnerUp:.1,tilt:-3}],hurt:[{},{turn:5,mouthRollLower:.12}],tired:[{},{mouthSmile:.2,tilt:3}],pouty:[{mouthPucker:-.3,mouthFrown:.22,eyeSquint:.24,turn:-6},{noseSneer:.14,browInnerUp:.16,tilt:3},{}],annoyed:[{browOuterUpLeft:.44,browDownLeft:-.5,tilt:-3.5,turn:2},{eyeBlink:.14,pitch:-2},{}],angry:[{},{eyeWide:.18,pitch:2}]},Dv=/^mouth(Frown|Shrug|Press|Stretch|Pucker|Roll|Upper|Funnel)/,Uv=[-.1,-.22,-.3,-.3],Fv={jawOpen:.42,eyeSquint:.6,noseSneer:.4,mouthUpperUp:.58,eyeWide:.75,browInnerUp:1.25,browOuterUp:1.3,browDown:1.35,mouthSmile:1.12,momoSmileWide:1.1},bo={studio:{name:"Soft studio",bg:["#7d766f","#4d4742"],tint:[1,1,1],exp:1},warm:{name:"Warm lamp",bg:["#3b2d24","#1c1613"],tint:[1.1,.9,.7],exp:.92},daylight:{name:"Daylight",bg:["#e9eff4","#c9d4dd"],tint:[.97,1,1.06],exp:1.08},night:{name:"Evening",bg:["#1b2233","#0c1019"],tint:[.8,.88,1.1],exp:.74}},sp=!0,np={33071:Oe,33648:Hi,10497:Tn},Ov=r=>({name:"MOMO_astc",loadTexture(t){let e=r.json.textures[t],n=e.extensions?.MOMO_astc;return n?(sp||ge.trouble?.("This phone can\u2019t read her skin and cloth pictures (no ASTC)."),r.getDependency("bufferView",n.bufferView).then(i=>{let s=0,o=n.levels.map(([c,f,u])=>{let h={data:new Uint8Array(i,s,u),width:c,height:f};return s+=u,h}),a=new Vr(o,o[0].width,o[0].height,rr),l=r.json.samplers?.[e.sampler]||{};return Object.assign(a,{wrapS:np[l.wrapS]||Tn,wrapT:np[l.wrapT]||Tn,flipY:!1,magFilter:ae,minFilter:o.length>1?dn:ae,needsUpdate:!0}),a.onUpdate=()=>{for(let c of o)c.data=null;a.onUpdate=null},r.associations.set(a,{textures:t}),a})):null}}),hu=class{constructor(){this.hidden=!0,this.ready=!1,this.stage=new Rl(ge),this.talk=new Tl,this.lips=new Nl(ge),this.voice={v:0,round:0,hum:!1,at:0},this.lip={j:0,r:0,h:0,w:0,peak:0,want:0},this.feel=new El,this.look=ge.get("kosmos.momo.look")||"studio",this.bright=parseFloat(ge.get("kosmos.momo.bright")||"1")||1,this.touchKick=null,this.last=0,this.raf=0,this.step=0,this.q={level:0,sum:0,n:0,was:0,done:!1},this.tq=new me,this.tx=new Pn(1,0,0),this.loop=this.loop.bind(this),ge.on(t=>{t.type==="heard"?this.talk.note=t.text:t.type==="line"?this.lips.event({...t,type:"audio"}):(this.lips.event(t),this.feel.event(t))}),this.stage.bind({on:t=>this.here(t),top:()=>(this.box?.top||1.7)+(this.wr?.lift||0),tap:(t,e,n)=>this.tap(t,e,n),twice:()=>{this.stage.room?this.closet?.go(this.closet.tab):this.stage.reset()},down:()=>{try{ge.touch?.onTouchStart?.()}catch{}}}),document.addEventListener("visibilitychange",()=>{!document.hidden&&!this.hidden&&this.start()}),this.mood(),setInterval(()=>this.mood(),6e4)}async mood(){try{let t=await fetch("/api/mood",{cache:"no-store"});t.ok&&this.feel.setMood(await t.json())}catch{}}speak(t,e=0,n=!1){this.voice={v:+t||0,round:+e||0,hum:!!n,at:performance.now()},this.lips.meter(+t||0)}set(t){this.feel.cue(String(t||""),performance.now())}blink(){this.moves?._blink()}touch(t,e="left"){let n=performance.now(),i=e==="right"?1:-1,s=this.feel,o=this.moves,a=this.talk,l=this.pokes=(this.pokes||[]).filter(u=>n-u<9e3).concat(n);if(!o||!this.ready)return;let c=!o.busy&&!(ge.playing&&!ge.playing.paused),f=(u,h)=>c&&a.ok(u,n,h)&&a.play(o,u,n);this.touchKick={side:i,t0:n,k:{noseboop:.3,chinrub:.4,body:.5}[t]??1,up:t==="chinrub"?1:0},t==="praise"?(s.cue("blush",n),s.accent("smile",1,n),f(Math.random()<.5?"cheeks":"touched",15)):t==="headpat"||t==="headstroke"?(s.accent("smile",.9,n),this.lids={t0:n,dur:900,k:.55},l.length>2&&s.cue("blush",n)):t==="noseboop"?(s.accent("sniffle",1,n),setTimeout(()=>s.accent("giggle",.9,performance.now()),260),this.lids={t0:n,dur:260,k:.9},l.length>2&&f("laugh",20)):t==="eyepoke"?(this.lids={t0:n,dur:420,k:1},s.accent("grin",.6,n+300)):t==="lips"?(s.cue("blush",n),s.accent("smile",.8,n),l.length>1&&f("kiss",25)):t==="chinrub"?(s.accent("smile",1,n),this.lids={t0:n,dur:1100,k:.45}):t==="body"?(s.accent("giggle",1,n),l.length>2&&f("laugh",20)):t==="tease"?(s.cue("pouty",n),f("nono",20)||this.talk.stance(o,"annoyed",n,!0)):t==="earpoke"||t==="cheekpoke"||t==="cheekpull"||t==="cheekstroke"?(s.accent(l.length>1?"giggle":"smile",.9,n),t==="cheekstroke"&&s.cue("blush",n)):s.accent("smile",.6,n)}releaseTouch(){}sideView(){}frameView(t){let e={closeup:"face",face:"face",waist:"waist",full:"full"}[t];e&&!this.stage.room&&this.stage.pick(e)}gazeTo(t=0,e=0){(t||e)&&(this.glance={x:he(+t||0,-1,1)*9,y:he(-(+e||0),-1,1)*6,until:performance.now()+1500})}here(t){if(this.hidden||!this.ready||document.documentElement.dataset.deskDialog)return!1;let e=document.getElementById("face"),n=t.target;return!!e&&(n===e||e.contains(n))&&!n.closest?.("button,a,input,select,dialog")}tap(t,e,n){let i=ge.touch,s=this.spot(t,e);if(this.stage.room){n?s.area!=="background"&&this.touch(s.kind==="tap"?"body":s.kind,s.side):this.closet?.clear();return}if(!i||i.canInteract?.()===!1)return;let o=n&&s.kind==="headpat"?"praise":s.kind,a=Date.now(),l=this.pats||(this.pats=[]),c=this.boops||(this.boops=[]);if(o==="headpat"){for(;l.length&&a-l[0]>2600;)l.shift();l.push(a),l.length>=3&&(o="praise",l.length=0)}if(["cheekpoke","eyepoke","noseboop"].includes(o)){for(;c.length&&a-c[0]>2600;)c.shift();c.push(a),c.length>=4&&(o="tease",c.length=0)}this.touch(o,s.side);let f={lips:"chinrub",body:"tap"}[o]||o;f!=="tap"&&i.onGesture?.({type:f,gesture:f,side:s.side,area:s.area}),i.onTouchEnd?.()}spot(t,e){let n=this.eyes||(this.eyes=[this.root.getObjectByName("l_eye"),this.root.getObjectByName("r_eye")]),i=n[0].getWorldPosition(new Pn).add(n[1].getWorldPosition(new Pn)).multiplyScalar(.5),s=i.clone().project(this.cam),o=this.stage.now.V/innerHeight,a=Math.abs(this.stage.now.t)>1.1,l=((s.x+1)/2*innerWidth-t)*-o,c=((1-s.y)/2*innerHeight-e)*o,f=l>0?"left":"right",u=Math.abs(l),h=(d,g)=>({kind:d,area:g,side:f});if(c>.03&&c<.21&&u<.12)return h("headpat","head");if(a){if(u<.1&&c>-.12&&c<=.03)return h("headpat","head")}else{if(u<.016&&c<-.018&&c>-.052)return h("noseboop","nose");if(u<.03&&c<=-.052&&c>-.082)return h("lips","mouth");if(u<.035&&c<=-.082&&c>-.125)return h("chinrub","chin");if(u>.012&&u<.055&&c<=.022&&c>-.016)return h("eyepoke","eye-"+f);if(u>.016&&u<.075&&c<=-.012&&c>-.1)return h("cheekpoke","cheek-"+f);if(u>=.06&&u<.1&&c<.03&&c>-.06)return h("earpoke","ear-"+f)}return c<=-.1&&u<(c<-.75?.2:.24)&&i.y+c>0?h("body","body"):h("tap","background")}show(t){this.off&&(clearTimeout(this.off),this.off=0),!(!this.canvas&&(this.mount(t),!this.canvas))&&this.hidden&&(this.hidden=!1,this.canvas.style.display="block",this.note&&(this.note.hidden=this.ready),this.start())}hide(){!this.canvas||this.hidden||(this.hidden=!0,this.canvas.style.display="none",this.note.hidden=!0,cancelAnimationFrame(this.raf),this.off=setTimeout(()=>this.free(),5e3))}start(){cancelAnimationFrame(this.raf),this.last=0,this.raf=requestAnimationFrame(this.loop)}free(){if(!(!this.hidden||!this.canvas)){this.run=(this.run||0)+1,this.ready=!1,this.watch?.disconnect(),this.tone?.dispose(),this.scene?.traverse(t=>{if(t.isMesh){t.geometry.dispose();for(let e of Object.values(t.material))e?.isTexture&&e.dispose();t.material.dispose()}}),this.renderer?.dispose(),this.renderer?.forceContextLoss(),this.canvas.remove(),this.note.remove();for(let t of["renderer","canvas","scene","tone","root","moves","nodes","contact","springs","face","wr","spots","note","key","eyes","closet"])this[t]=null;this.stage.leave(),this.stage.s=null}}mount(t){let e=this.canvas=document.createElement("canvas");e.id="momo3d",e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;touch-action:none;",t.insertBefore(e,t.firstChild),e.addEventListener("webglcontextlost",()=>{if(this.canvas!==e)return;let a=Date.now();if(this.lost=(this.lost||[]).filter(l=>a-l<6e4).concat(a),this.lost.length>2)return this.fail("The phone stopped her graphics three times in a minute. Close a few apps, then pick her again.");cancelAnimationFrame(this.raf),this.hidden=!0,this.free()});let n=this.note=document.createElement("div");if(n.style.cssText="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:600 17px -apple-system,system-ui,sans-serif;color:rgba(255,255,255,.86);",n.textContent="Momo is getting ready",n.hidden=!0,t.insertBefore(n,e.nextSibling),!document.getElementById("momo3d-css")){let a=document.createElement("style");a.id="momo3d-css",a.textContent=`[data-style="${cu}"] #art,[data-style="${cu}"] #photo{visibility:hidden!important} #momo3d~[hidden]{display:none!important}`,document.head.appendChild(a)}let i=bo[this.look]||bo.studio;t.style.background=`linear-gradient(${i.bg[0]},${i.bg[1]})`;try{this.renderer=new dl({canvas:e,antialias:!1,powerPreference:"high-performance"})}catch(a){this.fail("The phone gives no 3D graphics here ("+(a&&a.message||a)+").");return}let s=this.renderer;s.outputColorSpace=Ie,s.shadowMap.enabled=!0,s.shadowMap.type=Xi,s.shadowMap.autoUpdate=!1,s.debug.onShaderError=(a,l,c,f)=>{let u=[a.getProgramInfoLog(l),a.getShaderInfoLog(c),a.getShaderInfoLog(f)].map(h=>(h||"").replace(/\0/g,"").trim()).filter(Boolean).join(" \xB7 ");console.error("Momo shader:",u),ge.trouble?.("A part of Momo can\u2019t be drawn: "+u.slice(0,220))},sp=s.extensions.has("WEBGL_compressed_texture_astc"),this.scene=new ls,this.cam=new Fe(24,1,.05,30);let o=this.run=(this.run||0)+1;this.load(o).catch(a=>{o===this.run&&this.fail(a&&a.say&&/\.$/.test(a.say)?a.say:"Momo couldn\u2019t load: "+String(a&&a.message||a).slice(0,220))})}fail(t){console.warn("Momo:",t),this.why=t,this.hide(),clearTimeout(this.off),this.off=0,this.free(),ge.fallback?.(cu,t)}size(){let t=this.canvas,e=t?.clientWidth||innerWidth,n=t?.clientHeight||innerHeight,i=this.renderer;if(!i||!e||!n)return;i.setPixelRatio(Math.min([2,1.6,1.3][this.q.level],window.devicePixelRatio||1)),i.setSize(e,n,!1);let s=i.getDrawingBufferSize(new Jt);this.tone?.setSize(s.x,s.y),this.cam.aspect=e/n,this.cam.updateProjectionMatrix()}async file(t){let e=this.run;for(let n=0;;n++)try{return await this.fetched(t)}catch(i){if(i.last||n>2||e!==this.run||(this.note&&(this.note.textContent="Momo is getting ready. Trying again"),await new Promise(s=>setTimeout(s,[1500,4e3,8e3][n])),e!==this.run))throw i}}async fetched(t){let e=(o,a)=>Object.assign(new Error(o),{last:a,say:o}),n=await fetch(Iv+t);if(n.status===401)throw e("This phone isn\u2019t paired with Moo. Pair it in Setup, then pick Momo again.",!0);if(n.status===404)throw e("Moo doesn\u2019t have Momo\u2019s file "+t+".",!0);if(n.status>=500)throw e("Moo\u2019s PC can\u2019t be reached just now ("+n.status+"). Pick Momo again when it is on.");if(!n.ok)throw e(t+": "+n.status);let i=+n.headers.get("content-length")||0,s;if(n.body&&i>5e6){let o=n.body.getReader(),a=new Uint8Array(i),l=0;for(;;){let{done:c,value:f}=await o.read();if(c)break;if(l+f.length>i)throw new Error(t+" size");a.set(f,l),l+=f.length;let u=Math.round(l/i*100);this.note&&u%5===0&&(this.note.textContent="Momo is getting ready, "+u+"%")}if(l<i)throw e(t+" stopped at "+Math.round(l/i*100)+"%");s=a}else s=new Uint8Array(await n.arrayBuffer());if(!s.length)throw e(t+" came empty");return s[0]!==31||s[1]!==139?s:typeof DecompressionStream>"u"?Ud(s):new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}async model(t){let e=await this.file(t);return new gl().register(Ov).parseAsync(e.buffer.byteLength===e.length?e.buffer:e.slice().buffer,"")}async her(){let t=await this.model("momo.glb"),e=t.parser.json.extras,n=i=>t.parser.getDependency("bufferView",i);return[t.scene,await n(e.lut),await n(e.hdr)]}async load(t){let e=this.renderer,n=()=>t!==this.run,i=this.cfg=JSON.parse(new TextDecoder().decode(await this.file("momo.json")));if(n())return;let[s,o,a]=await this.her();if(n())return;this.root=s,this.tone=await Jd(e,o);let l=new _l().parse(a),c=new En(l.data,l.width,l.height,ze,l.type);Object.assign(c,{colorSpace:Re,minFilter:ae,magFilter:ae,flipY:!0,mapping:er,needsUpdate:!0});let f=new ur(e),u=this.scene;u.environment=f.fromEquirectangular(c).texture,f.dispose(),c.dispose();let h=i.light,d=R=>new Pn(R[0],R[2],-R[1]),g=d(h.key.at),x=d(h.key.loc),y=x.distanceTo(g),m=h.key.size/2,S=.85;u.environmentIntensity=h.hdri_strength*.3*S,u.environmentRotation.set(0,Math.PI+(h.hdri_turn||0)*Math.PI/180,0);let b=this.key=new Ei(new Xt().setRGB(...h.key.color,Re),h.key.power/(Math.PI*(y*y+m*m))*S);b.position.copy(x),b.target.position.copy(g),u.add(b,b.target),b.castShadow=!0,b.shadow.mapSize.set(1024,1024),Object.assign(b.shadow.camera,{left:-1.2,right:1.2,top:1.2,bottom:-1.2,near:y-1.5,far:y+1.5}),b.shadow.camera.updateProjectionMatrix(),Object.assign(b.shadow,{radius:6.25,blurSamples:10,bias:-4e-4,normalBias:.003});let v=new xn;v.add(s),u.add(v),this.holder=v,Cl(s,i.cfg,u,{aniso:4});let M=this.face=new Dl(s,i.cfg);this.names=M.names,M.update(),this.blushOn(s);let T=this.wr=new Il({root:s,wardrobe:i.wardrobe,base:"",loader:{loadAsync:R=>this.model(R)},scene:u,look:{aniso:4}});if(T.coverLight(b,{size:1024}),s.traverse(R=>{R.isMesh&&/Legs/.test(R.material.name)&&(R.receiveShadow=!1)}),await T.wear(yo.last(ge,i.wardrobe)).catch(()=>T.wear(i.wardrobe.default)),n())return;let C=T.barefoot(),p=this.contact=new Ji(s),_=this.nodes=new Vl(s,p,i.wardrobe.items);p.dress(),_.dress(),this.springs=new Bl(s,Object.fromEntries(Object.entries(i.cfg.looks.jiggle||{}).filter(([R])=>!/pectoral|glute/.test(R))),{colliders:i.cfg.looks.colliders||[],contact:null});let A=this.moves=new zl(s,i.moves,{face:M,contact:p,seed:Math.random()*1e9|0});A.mood="none",this.box={top:0,low:0},s.updateMatrixWorld(!0),this.tongue=["tongue02","tongue03","tongue04","tongue05"].map(R=>s.getObjectByName(R)).filter(Boolean).map(R=>[R,R.quaternion.clone()]);let E=s.getObjectByName("head");this.headBone=E,this.box.top=E.getWorldPosition(new Pn).y+.2,this.feet(),C(),this.applyLook(),this.size(),this.frameNow(1,!0),this.closet=new yo(this,ge),this.watch=new ResizeObserver(()=>this.size()),this.watch.observe(this.canvas);for(let R=0;R<3;R++)this.pose(1/60,performance.now());e.shadowMap.needsUpdate=!0,e.compileAsync&&await e.compileAsync(u,this.cam).catch(()=>{}),!n()&&(this.draw(1/60),s.traverse(R=>{if(!/^Wear_/.test(R.name))for(let I of Object.values(R.geometry?.morphAttributes||{}))for(let P of I)P.isBufferAttribute&&(P.array=new P.array.constructor(0))}),this.lips.start(R=>this.fetched(R)),this.ready=!0,this.note.hidden=!0,document.getElementById("face").style.background="",ge.tell?.())}blushOn(t){let e=null;t.traverse(b=>{b.isMesh&&b.material.name==="phone_Head"&&(e=b)});let n=t.getObjectByName("l_eye"),i=t.getObjectByName("r_eye");if(this.blush={value:new Jt(0,0)},!e||!n||!i)return;t.updateMatrixWorld(!0);let s=e.geometry.attributes.position,o=e.geometry.attributes.uv,a=n.getWorldPosition(new Pn),l=i.getWorldPosition(new Pn),c=new Pn,f=a.clone().add(l).multiplyScalar(.5),u=(b,v,M)=>{let T=-1,C=-1;for(let p=0;p<s.count;p++)c.fromBufferAttribute(s,p).applyMatrix4(e.matrixWorld),Math.hypot(c.x-b,c.y-v)<.004&&c.z>C&&p!==M&&(C=c.z,T=p);return T},h=(b,v)=>{let M=u(b,v),T=u(b,v-.012,M),C=u(b*.86,v,M);if(M<0||T<0||C<0)return null;let p=new Jt(o.getX(M),o.getY(M));return[p,Math.hypot(o.getX(T)-p.x,o.getY(T)-p.y)/.012]},d=h(a.x*1.22,a.y-.036),g=h(l.x*1.22,l.y-.036),x=h(f.x+.001,f.y-.042);if(!d||!g||!x)return;let y=b=>b.toFixed(5),m=(b,v,M)=>`exp( - dot( ( vMapUv - vec2( ${y(b[0].x)}, ${y(b[0].y)} ) ) / vec2( ${y(b[1]*v)}, ${y(b[1]*M)} ), ( vMapUv - vec2( ${y(b[0].x)}, ${y(b[0].y)} ) ) / vec2( ${y(b[1]*v)}, ${y(b[1]*M)} ) ) )`,S=this.blush;bn(e.material,"momo-blush",b=>{b.uniforms.momoBlush=S,b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform vec2 momoBlush;`).replace("#include <map_fragment>",`#include <map_fragment>
 { float k = ( ${m(d,.022,.017)} + ${m(g,.022,.017)} ) * momoBlush.x + ${m(x,.012,.011)} * momoBlush.y; diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.0, 0.60, 0.62 ), clamp( k, 0.0, 1.0 ) ); }`)})}feet(){let t=new vi(1,1).rotateX(-Math.PI/2),e=this.root;this.spots=["l_foot","r_foot"].map(i=>{let s=new Ae(t,new We({transparent:!0,depthWrite:!1,uniforms:{k:{value:.6}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",fragmentShader:"varying vec2 v; uniform float k; void main() { float d = 1.0 - clamp( length( v ), 0.0, 1.0 ); gl_FragColor = vec4( 0.0, 0.0, 0.0, k * d * d * ( 3.0 - 2.0 * d ) ); }"}));return s.scale.set(.46,1,.62),s.position.y=.002,s.renderOrder=-5,this.scene.add(s),[s,e.getObjectByName(i)]}).filter(([,i])=>i);let n=new Pn;this.spots.forEach(([,i],s)=>{this.spots[s].push(i.getWorldPosition(n).y)})}feetNow(){let t=this.tmp||(this.tmp=new Pn);for(let[e,n,i]of this.spots||[])n.getWorldPosition(t),e.position.x=t.x,e.position.z=t.z+.06,e.material.uniforms.k.value=.72*he(1-(t.y-i)/.12,.15,1)}applyLook(){let t=bo[this.look]||bo.studio;this.tone?.exposure(Math.pow(2,this.cfg?.light?.exposure||0)*t.exp*this.bright).tint(...t.tint).background(new Xt(t.bg[0]),new Xt(t.bg[1]))}frameNow(t=1/60,e=!1){this.stage.frame(this.cam,this.headBone.getWorldPosition(this.hp||(this.hp=new Pn)),this.box.top+this.wr.lift,t,e)}light(t,e){bo[t]&&(this.look=t,ge.set("kosmos.momo.look",t)),e&&(this.bright=he(+e||1,.6,1.5),ge.set("kosmos.momo.bright",this.bright)),this.applyLook()}loop(t){if(this.raf=requestAnimationFrame(this.loop),this.hidden||document.hidden||!this.ready||this.q.level===2&&this.last&&t-this.last<30)return;let e=this.last?(t-this.last)/1e3:1/60;this.last=t;let n=Math.min(.05,e);try{this.pose(n,t),this.draw(n)}catch(i){this.fail("drawing stopped ("+(i&&i.message||i)+")");return}this.pace(e)}draw(t){this.frameNow(t),this.feetNow(),this.step++%2===0&&(this.renderer.shadowMap.needsUpdate=!0),this.tone.render(this.scene,this.cam)}pace(t){let e=this.q;if(e.done||t>.25||(e.sum+=t,++e.n<150))return;let n=e.sum/e.n*1e3;if(e.sum=e.n=0,this.ms=n,e.was&&n>e.was*.9){e.level=Math.max(0,e.level-1),e.done=!0,this.size();return}n>23&&e.level<2?(e.was=e.level===1?0:n,e.level++,this.size(),e.level===2&&(e.done=!0)):e.was=0}pose(t,e){let n=this.feel,i=this.moves;n.tick(t,e,ge.playing,this.lips);let s=this.talk,o=document.body.classList.contains("quiet"),a=!!this.stage.room;s.tick(e,t,{F:n,M:i,audio:ge.playing,state:document.getElementById("face")?.dataset.state,quiet:o||a,lips:this.lips}),a&&(i.auto=!1,this.closet?.tick(e));let l={},c={jaw:0,down:0,up:0,pitch:0,turn:0,tilt:0},f=[0,0,0],u=0,h=(X,ht)=>{if(ht)for(let j in X)j in c?c[j]+=X[j]*ht:l[j]=(l[j]||0)+X[j]*ht},d=n.x,g=this.own=(this.own??1)+((i.busy&&i.em.e.face.length?.5:1)-(this.own??1))*(1-Math.exp(-t/.22)),x=X=>Math.min(1.05,.42+X*.9),y=1+.18*gr(he((e-n.tc-250)/1300,0,1),.25,.65),m=ge.playing&&!ge.playing.paused?this.lips.read(ge.playing):null,S=this.en=(this.en||0)+((m?he(m.loud[Math.min(m.T-1,Math.max(0,Math.round((ge.playing.currentTime||0)*100)))]*9,0,1):.55)-(this.en||0))*(1-Math.exp(-t/.28));h(ep[n.e],n.w*x(d)*g*y*(.86+.26*S)),n.from!==n.e&&h(ep[n.from],(1-n.w)*x(d)*g);let b=!!ge.playing&&!ge.playing.paused&&!ge.playing.ended,v=this.vary||(this.vary={e:"",i:-1,n:-1,t:0,on:[]}),M=Nv[n.e]||[];if(n.e!==v.e||b&&n.seg?.tr&&n.seg.i!==v.i&&e-v.t>1100||e-v.t>(b?4600:7500)){let X=M.map((ht,j)=>j).filter(ht=>n.e!==v.e||ht!==v.n);v.n=X.length?X[Math.floor(Math.random()*X.length)]:-1,v.e=n.e,v.i=n.seg?.i??-1,v.t=e,v.n>=0&&!v.on.some(ht=>ht.k===M[v.n])&&v.on.push({k:M[v.n],w:0})}for(let X of v.on)X.w+=((X.k===M[v.n]?1:0)-X.w)*(1-Math.exp(-t/.24)),h(X.k,X.w*x(d)*g*(o?.5:1));v.on=v.on.filter(X=>X.w>.004||X.k===M[v.n]);let T=(X,ht)=>Math.sin(e*X+ht)*.6+Math.sin(e*X*2.3+ht*3)*.4,C=b?1:.55,p=this.lv=(this.lv||0)+((b?1:0)-(this.lv||0))*(1-Math.exp(-t/.5));h({browInnerUp:.07*T(.0011,1),browOuterUpLeft:.08*T(9e-4,2),browOuterUpRight:.08*T(83e-5,5),mouthSmileLeft:.06*p*T(7e-4,3),mouthSmileRight:.06*p*T(76e-5,7),cheekSquint:.05*p*T(6e-4,4)},C);let _=n.w*(su[n.e]??1)+(1-n.w)*(su[n.from]??1),A=(X,ht)=>{let j=Kd[X];j&&(f[1]+=j[0]*ht,f[2]+=j[1]*ht)};A(n.e,n.w*d*1.6),n.from!==n.e&&A(n.from,(1-n.w)*d*1.6);for(let X of n.acc){let ht=(e-X.t0)/X.dur,j=ip[X.name],B=X.peak||1;if(j){let gt=X.dur/1e3;h(j[0],B*g*gr(ht,Math.min(.45,j[1]/gt),Math.min(.5,j[2]/gt)))}let dt=Yd[X.name]?.(ht,B);if(dt){let gt=gr(ht,.1,.3);if(dt.h)for(let L=0;L<3;L++)f[L]+=dt.h[L]*gt;u+=(dt.c||0)*gt}}let E=this.lip,R=e-this.voice.at<160,I=R?this.voice.v:0,P=he((I-.05)*.5,0,.3),D=R?ri((this.voice.round-.5)/.45)*.85:0,k=(X,ht,j)=>X+(ht-X)*(1-Math.exp(-t/j));I>E.peak+.06?(E.rise||(E.rise=!0,E.want=Math.random()*2-1),E.peak=I):I<E.peak-.08&&(E.rise=!1,E.peak=I),E.j=k(E.j,P,P>E.j?.035:.06),E.r=k(E.r,D,.07),E.h=k(E.h,R&&this.voice.hum?1:0,.04),E.w=k(E.w,R?E.want:0,.07);let O=this.lips.at(ge.playing,e,t),Y=O?O.on:0,F=this.say=k(this.say||0,O?O.on*O.talk:0,O&&O.on*O.talk>(this.say||0)?.04:.16),G=1-Y,H=O?O.shut*Y:0,st=O?O.tuck*Y:0,ct=E.j*G,vt=E.r,wt=he((ct+(O?O.jaw*Y:0))/.3,0,1),At=he(ct/.05,0,1),Q=E.h*G,rt=Math.max(0,E.w)*(1-vt),bt=Math.max(0,-E.w),Ct=he((ct+(O?O.beat*Y:0))/.3,0,1),Rt=this.fm||(this.fm={});for(let X in Rt)X in l||(l[X]=0);for(let X in l)if(/^(mouth|momo|jaw|cheek)/.test(X)){let ht=Rt[X]=k(Rt[X]||0,l[X],.085);l[X]=ht,Math.abs(ht)<1e-4&&delete Rt[X]}let et=1-Math.max(H,st*.7),ot=O?he((O.puc+O.fun)*1.3,0,1)*Y:0;for(let X in l)Dv.test(X)?l[X]*=(1-.7*he(ct/.14,0,1))*(1-.85*F)*et:/^mouth(Smile|Dimple)|^momoSmile/.test(X)&&(l[X]*=(1-.38*wt)*(1-.25*F)*(1-.55*ot)*(/Wide/.test(X)?et:1));if(c.jaw*=(1-At)*(1-F),O){let X=O.jaw*Y*(1-.3*st)+c.jaw;c.jaw=0,l.mouthLowerDown=(l.mouthLowerDown||0)*(1-F),h({jawOpen:X,mouthClose:X*Math.max(H,.75*st),mouthLowerDown:O.low*Y*et*(1-st),mouthUpperUp:O.up*Y*et+.24*st,mouthStretch:O.wide*.8*Y*(1-.6*H),mouthFunnel:O.fun*Y*et,mouthPucker:O.puc*Y*(1-.35*H),mouthPress:.2*H,mouthRollLower:.09*H+.5*st,mouthRollUpper:.07*H,tongueOut:O.out*.36*Y},1)}let ut=O?O.tip*Y:0;if(ut>0||this.tipped){this.tipped=ut>0;for(let[X,[ht,j]]of this.tongue.entries())ht.quaternion.copy(j).multiply(this.tq.setFromAxisAngle(this.tx,Uv[X]*ut))}h({jawOpen:ct*(1-.35*vt)*(1-Q)+c.jaw,mouthLowerDown:(.03+.1*wt)*At*(1-.7*vt),mouthUpperUp:(.06+.16*wt)*At*(1-.7*vt),mouthStretch:.26*rt*At,mouthFunnel:(.46*vt+.1*bt)*At,mouthPucker:(.5*vt+.12*bt)*At,mouthPress:.4*Q,mouthRollLower:.22*Q,mouthClose:0},1);let V=e/1e3;f[0]+=-2.2*(ct+(O?O.beat*Y:0))*_*2+(R?1.1*Math.sin(V*2.1)*Ct*_:0),f[1]+=1.6*Math.sin(V*1.3)*Ct,f[2]+=1.1*Math.sin(V*.9+1)*Ct,R&&(l.browInnerUp=(l.browInnerUp||0)+.16*he((I-.5)*2,0,1)),h(s.face,1);for(let X=0;X<3;X++)f[X]+=s.head[X];if(s.state==="listening"&&h({browInnerUp:.16,browOuterUp:.16,mouthSmile:.14,eyeWide:.06},he((e-s.since)/700,0,1)),this.lids){let X=(e-this.lids.t0)/this.lids.dur;X>1?this.lids=null:h({eyeBlink:this.lids.k,cheekSquint:.3*this.lids.k},gr(X,.22,.4))}if(this.touchKick){let X=this.touchKick,ht=(e-X.t0)/900;if(ht>1)this.touchKick=null;else{let j=gr(ht,.2,.5)*X.k;f[2]+=6*X.side*j,f[1]+=3*X.side*j,f[0]-=5*X.up*j}}f[0]+=c.pitch,f[1]+=c.turn,f[2]+=c.tilt,this.H=(this.H||[0,0,0]).map((X,ht)=>k(X,f[ht],.075)),this.P=k(this.P||0,s.push||0,.12);let z={};for(let X in l)for(let ht of this.keys(X))z[ht]=(z[ht]||0)+l[X];for(let X in z){let ht=Fv[X.replace(/(Left|Right)$/,"")]??1,j=z[X]/ht;z[X]=ht*Math.max(0,j<.86?j:1-.14*Math.exp(-(j-.86)/.3))}let U=this.eye||(this.eye=new Pn),q=this.glance&&e<this.glance.until?this.glance:s.gaze?{x:s.gaze[0],y:s.gaze[1]}:null;i.extraFace=z,i.talk=Math.max(he(ct/.08,0,1)*.8,F*.95),i.shoes=this.wr.shoePose||{},i.eye=this.cam.getWorldPosition(U),i.look=[q?q.x:0,(q?q.y:0)-c.down+c.up],i.energy=(.85+.4*Te[n.e][1])*(o?.6:1),i.extraTurn={neck1:this.H.map(X=>X*.25),neck2:this.H.map(X=>X*.25),head:this.H.map(X=>X*.5),spine4:[-.5*u+s.lean*.6+1.5*this.P,this.H[1]*.12,this.H[2]*.14],spine3:[s.lean*.4+.8*this.P,this.H[1]*.08,0]},i.update(t);let it=n.body;this.blush.value.set(he(it.blush*.75+it.flush*.4+(n.e==="shy"||n.e==="love"?.12*d:0),0,.8),he(it.redness*.5,0,.5)),this.holder.updateMatrixWorld(!0),this.springs.update(t),this.nodes.update(t),this.face.update()}keys(t){let e=this.kn||(this.kn=new Map),n=e.get(t);return n||(n=this.names.has(t)?[t]:this.names.has(t+"Left")?[t+"Left",t+"Right"]:[],e.set(t,n),n.length||console.warn("Momo: no face key",t)),n}};ge.momo3d||(ge.momo3d=new hu);var GS=ge.momo3d;export{GS as default};
