(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const pl="184",Hh=0,nc=1,kh=2,qr=1,Wh=2,Hr=3,mi=0,Qt=1,Sn=2,Xn=0,_r=1,ic=2,rc=3,sc=4,Xh=5,wi=100,qh=101,Yh=102,$h=103,jh=104,Zh=200,Kh=201,Jh=202,Qh=203,go=204,_o=205,ef=206,tf=207,nf=208,rf=209,sf=210,af=211,of=212,lf=213,cf=214,xo=0,vo=1,Mo=2,yr=3,So=4,yo=5,Eo=6,bo=7,ml=0,uf=1,hf=2,Un=0,Tu=1,Au=2,wu=3,Ru=4,Cu=5,Pu=6,Lu=7,Du=300,zi=301,Er=302,wa=303,Ra=304,da=306,Js=1e3,Wn=1001,To=1002,Ot=1003,ff=1004,cs=1005,Xt=1006,Ca=1007,Li=1008,rn=1009,Iu=1010,Uu=1011,Zr=1012,gl=1013,Nn=1014,En=1015,Fn=1016,_l=1017,xl=1018,Kr=1020,Nu=35902,Fu=35899,Ou=1021,Bu=1022,bn=1023,$n=1026,Di=1027,vl=1028,Ml=1029,Gi=1030,Sl=1031,yl=1033,Gs=33776,Vs=33777,Hs=33778,ks=33779,Ao=35840,wo=35841,Ro=35842,Co=35843,Po=36196,Lo=37492,Do=37496,Io=37488,Uo=37489,Qs=37490,No=37491,Fo=37808,Oo=37809,Bo=37810,zo=37811,Go=37812,Vo=37813,Ho=37814,ko=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,$o=37820,jo=37821,Zo=36492,Ko=36494,Jo=36495,Qo=36283,el=36284,ea=36285,tl=36286,df=3200,zu=3201,ta=0,pf=1,li="",un="srgb",na="srgb-linear",ia="linear",tt="srgb",$i=7680,ac=519,mf=512,gf=513,_f=514,El=515,xf=516,vf=517,bl=518,Mf=519,nl=35044,oc="300 es",In=2e3,Jr=2001;function Sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){const i=Qr("canvas");return i.style.display="block",i}const lc={};function ra(...i){const e="THREE."+i.shift();console.log(e,...i)}function Gu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=Gu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Gu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function il(...i){const e=i.join(" ");e in lc||(lc[e]=!0,Ce(...i))}function Ef(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const bf={[xo]:vo,[Mo]:Eo,[So]:bo,[yr]:yo,[vo]:xo,[Eo]:Mo,[bo]:So,[yo]:yr};class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const Yr=Math.PI/180,es=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function Tl(i,e){return(i%e+e)%e}function Tf(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Af(i,e,t){return i!==e?(t-i)/(e-i):0}function $r(i,e,t){return(1-t)*i+t*e}function wf(i,e,t,n){return $r(i,e,1-Math.exp(-t*n))}function Rf(i,e=1){return e-Math.abs(Tl(i,e*2)-e)}function Cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Df(i,e){return i+Math.random()*(e-i)}function If(i){return i*(.5-Math.random())}function Uf(i){i!==void 0&&(cc=i);let e=cc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nf(i){return i*Yr}function Ff(i){return i*es}function Of(i){return(i&i-1)===0&&i!==0}function Bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gf(i,e,t,n,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),h=a((e-n)/2),m=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*x,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*x,o*c);break;case"ZYZ":i.set(l*x,l*m,o*u,o*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Vf={DEG2RAD:Yr,RAD2DEG:es,generateUUID:qn,clamp:$e,euclideanModulo:Tl,mapLinear:Tf,inverseLerp:Af,lerp:$r,damp:wf,pingpong:Rf,smoothstep:Cf,smootherstep:Pf,randInt:Lf,randFloat:Df,randFloatSpread:If,seededRandom:Uf,degToRad:Nf,radToDeg:Ff,isPowerOfTwo:Of,ceilPowerOfTwo:Bf,floorPowerOfTwo:zf,setQuaternionFromProperEuler:Gf,normalize:nt,denormalize:yn},kl=class kl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kl.prototype.isVector2=!0;let Ie=kl;class wr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],h=s[a+0],m=s[a+1],x=s[a+2],M=s[a+3];if(f!==M||l!==h||c!==m||u!==x){let p=l*h+c*m+u*x+f*M;p<0&&(h=-h,m=-m,x=-x,M=-M,p=-p);let d=1-o;if(p<.9995){const S=Math.acos(p),T=Math.sin(S);d=Math.sin(d*S)/T,o=Math.sin(o*S)/T,l=l*d+h*o,c=c*d+m*o,u=u*d+x*o,f=f*d+M*o}else{l=l*d+h*o,c=c*d+m*o,u=u*d+x*o,f=f*d+M*o;const S=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=S,c*=S,u*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],h=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+u*f+l*m-c*h,e[t+1]=l*x+u*h+c*f-o*m,e[t+2]=c*x+u*m+o*h-l*f,e[t+3]=u*x-o*f-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),h=l(n/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=h*u*f+c*m*x,this._y=c*m*f-h*u*x,this._z=c*u*x+h*m*f,this._w=c*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+c*m*x,this._y=c*m*f-h*u*x,this._z=c*u*x-h*m*f,this._w=c*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-c*m*x,this._y=c*m*f+h*u*x,this._z=c*u*x+h*m*f,this._w=c*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-c*m*x,this._y=c*m*f+h*u*x,this._z=c*u*x-h*m*f,this._w=c*u*f+h*m*x;break;case"YZX":this._x=h*u*f+c*m*x,this._y=c*m*f+h*u*x,this._z=c*u*x-h*m*f,this._w=c*u*f-h*m*x;break;case"XZY":this._x=h*u*f-c*m*x,this._y=c*m*f-h*u*x,this._z=c*u*x+h*m*f,this._w=c*u*f+h*m*x;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Wl=class Wl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pa.copy(this).projectOnVector(e),this.sub(Pa)}reflect(e){return this.sub(Pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wl.prototype.isVector3=!0;let F=Wl;const Pa=new F,uc=new wr,Xl=class Xl{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],M=r[0],p=r[3],d=r[6],S=r[1],T=r[4],E=r[7],R=r[2],b=r[5],C=r[8];return s[0]=a*M+o*S+l*R,s[3]=a*p+o*T+l*b,s[6]=a*d+o*E+l*C,s[1]=c*M+u*S+f*R,s[4]=c*p+u*T+f*b,s[7]=c*d+u*E+f*C,s[2]=h*M+m*S+x*R,s[5]=h*p+m*T+x*b,s[8]=h*d+m*E+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*s,m=c*s-a*l,x=t*f+n*h+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return e[0]=f*M,e[1]=(r*c-u*n)*M,e[2]=(o*n-r*a)*M,e[3]=h*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=m*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xl.prototype.isMatrix3=!0;let Fe=Xl;const La=new Fe,hc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hf(){const i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===tt&&(r.r=Yn(r.r),r.g=Yn(r.g),r.b=Yn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===li?ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return il("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return il("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:hc,fromXYZ:fc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:tt,toXYZ:hc,fromXYZ:fc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const Ke=Hf();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ji;class kf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ji===void 0&&(ji=Qr("canvas")),ji.width=e.width,ji.height=e.height;const r=ji.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Yn(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wf=0;class Al{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Da(r[a].image)):s.push(Da(r[a]))}else s=Da(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}let Xf=0;const Ia=new F;class Bt extends Hi{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=Wn,r=Wn,s=Xt,a=Li,o=bn,l=rn,c=Bt.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=qn(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ia).x}get height(){return this.source.getSize(Ia).y}get depth(){return this.source.getSize(Ia).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Du;Bt.DEFAULT_ANISOTROPY=1;const ql=class ql{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],x=l[9],M=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,E=(m+1)/2,R=(d+1)/2,b=(u+h)/4,C=(f+M)/4,_=(x+p)/4;return T>E&&T>R?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=b/n,s=C/n):E>R?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=b/r,s=_/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=C/s,r=_/s),this.set(n,r,s,t),this}let S=Math.sqrt((p-x)*(p-x)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(f-M)/S,this.z=(h-u)/S,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ql.prototype.isVector4=!0;let St=ql;class qf extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Bt(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Al(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends qf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vu extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yf extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fa=class fa{constructor(e,t,n,r,s,a,o,l,c,u,f,h,m,x,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,h,m,x,M,p)}set(e,t,n,r,s,a,o,l,c,u,f,h,m,x,M,p){const d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=x,d[11]=M,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Zi.setFromMatrixColumn(e,0).length(),s=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*u,m=a*f,x=o*u,M=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+x*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,m=l*f,x=c*u,M=c*f;t[0]=h+M*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,m=l*f,x=c*u,M=c*f;t[0]=h-M*o,t[4]=-a*f,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,m=a*f,x=o*u,M=o*f;t[0]=l*u,t[4]=x*c-m,t[8]=h*c+M,t[1]=l*f,t[5]=M*c+h,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,m=a*c,x=o*l,M=o*c;t[0]=l*u,t[4]=M-h*f,t[8]=x*f+m,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*f+x,t[10]=h-M*f}else if(e.order==="XZY"){const h=a*l,m=a*c,x=o*l,M=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+M,t[5]=a*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($f,e,jf)}lookAt(e,t,n){const r=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ti.crossVectors(n,ln),ti.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ti.crossVectors(n,ln)),ti.normalize(),us.crossVectors(ln,ti),r[0]=ti.x,r[4]=us.x,r[8]=ln.x,r[1]=ti.y,r[5]=us.y,r[9]=ln.y,r[2]=ti.z,r[6]=us.z,r[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],M=n[6],p=n[10],d=n[14],S=n[3],T=n[7],E=n[11],R=n[15],b=r[0],C=r[4],_=r[8],A=r[12],U=r[1],w=r[5],D=r[9],H=r[13],X=r[2],L=r[6],G=r[10],B=r[14],K=r[3],J=r[7],te=r[11],ve=r[15];return s[0]=a*b+o*U+l*X+c*K,s[4]=a*C+o*w+l*L+c*J,s[8]=a*_+o*D+l*G+c*te,s[12]=a*A+o*H+l*B+c*ve,s[1]=u*b+f*U+h*X+m*K,s[5]=u*C+f*w+h*L+m*J,s[9]=u*_+f*D+h*G+m*te,s[13]=u*A+f*H+h*B+m*ve,s[2]=x*b+M*U+p*X+d*K,s[6]=x*C+M*w+p*L+d*J,s[10]=x*_+M*D+p*G+d*te,s[14]=x*A+M*H+p*B+d*ve,s[3]=S*b+T*U+E*X+R*K,s[7]=S*C+T*w+E*L+R*J,s[11]=S*_+T*D+E*G+R*te,s[15]=S*A+T*H+E*B+R*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],M=e[7],p=e[11],d=e[15],S=l*m-c*h,T=o*m-c*f,E=o*h-l*f,R=a*m-c*u,b=a*h-l*u,C=a*f-o*u;return t*(M*S-p*T+d*E)-n*(x*S-p*R+d*b)+r*(x*T-M*R+d*C)-s*(x*E-M*b+p*C)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],M=e[13],p=e[14],d=e[15],S=t*o-n*a,T=t*l-r*a,E=t*c-s*a,R=n*l-r*o,b=n*c-s*o,C=r*c-s*l,_=u*M-f*x,A=u*p-h*x,U=u*d-m*x,w=f*p-h*M,D=f*d-m*M,H=h*d-m*p,X=S*H-T*D+E*w+R*U-b*A+C*_;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/X;return e[0]=(o*H-l*D+c*w)*L,e[1]=(r*D-n*H-s*w)*L,e[2]=(M*C-p*b+d*R)*L,e[3]=(h*b-f*C-m*R)*L,e[4]=(l*U-a*H-c*A)*L,e[5]=(t*H-r*U+s*A)*L,e[6]=(p*E-x*C-d*T)*L,e[7]=(u*C-h*E+m*T)*L,e[8]=(a*D-o*U+c*_)*L,e[9]=(n*U-t*D-s*_)*L,e[10]=(x*b-M*E+d*S)*L,e[11]=(f*E-u*b-m*S)*L,e[12]=(o*A-a*w-l*_)*L,e[13]=(t*w-n*A+r*_)*L,e[14]=(M*T-x*R-p*S)*L,e[15]=(u*R-f*T+h*S)*L,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,h=s*c,m=s*u,x=s*f,M=a*u,p=a*f,d=o*f,S=l*c,T=l*u,E=l*f,R=n.x,b=n.y,C=n.z;return r[0]=(1-(M+d))*R,r[1]=(m+E)*R,r[2]=(x-T)*R,r[3]=0,r[4]=(m-E)*b,r[5]=(1-(h+d))*b,r[6]=(p+S)*b,r[7]=0,r[8]=(x+T)*C,r[9]=(p-S)*C,r[10]=(1-(h+M))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinant();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Zi.set(r[0],r[1],r[2]).length();const o=Zi.set(r[4],r[5],r[6]).length(),l=Zi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),xn.copy(this);const c=1/a,u=1/o,f=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=u,xn.elements[5]*=u,xn.elements[6]*=u,xn.elements[8]*=f,xn.elements[9]*=f,xn.elements[10]*=f,t.setFromRotationMatrix(xn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=In,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),m=(n+r)/(n-r);let x,M;if(l)x=s/(a-s),M=a*s/(a-s);else if(o===In)x=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Jr)x=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=In,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),m=-(n+r)/(n-r);let x,M;if(l)x=1/(a-s),M=a/(a-s);else if(o===In)x=-2/(a-s),M=-(a+s)/(a-s);else if(o===Jr)x=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fa.prototype.isMatrix4=!0;let dt=fa;const Zi=new F,xn=new dt,$f=new F(0,0,0),jf=new F(1,1,1),ti=new F,us=new F,ln=new F,dc=new dt,pc=new wr;class jn{constructor(e=0,t=0,n=0,r=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pc.setFromEuler(this),this.setFromQuaternion(pc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";let wl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zf=0;const mc=new F,Ki=new wr,zn=new dt,hs=new F,Pr=new F,Kf=new F,Jf=new wr,gc=new F(1,0,0),_c=new F(0,1,0),xc=new F(0,0,1),vc={type:"added"},Qf={type:"removed"},Ji={type:"childadded",child:null},Ua={type:"childremoved",child:null};class Tt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new F,t=new jn,n=new wr,r=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Fe}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(gc,e)}rotateY(e){return this.rotateOnAxis(_c,e)}rotateZ(e){return this.rotateOnAxis(xc,e)}translateOnAxis(e,t){return mc.copy(e).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gc,e)}translateY(e){return this.translateOnAxis(_c,e)}translateZ(e){return this.translateOnAxis(xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hs.copy(e):hs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Pr,hs,this.up):zn.lookAt(hs,Pr,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(zn),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qf),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new F(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class kr extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ed={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),d=this._getHandJoint(c,M);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ed)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ke.workingColorSpace){if(e=Tl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Fa(a,s,e+1/3),this.g=Fa(a,s,e),this.b=Fa(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=un){function n(s){s!==void 0&&parseFloat(s)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ke.workingToColorSpace(Vt.copy(this),e),Math.round($e(Vt.r*255,0,255))*65536+Math.round($e(Vt.g*255,0,255))*256+Math.round($e(Vt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,r=Vt.g,s=Vt.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=un){Ke.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,r=Vt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(fs);const n=$r(ni.h,fs.h,t),r=$r(ni.s,fs.s,t),s=$r(ni.l,fs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Pe;Pe.NAMES=Hu;class Rl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new Rl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ku extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vn=new F,Gn=new F,Oa=new F,Vn=new F,Qi=new F,er=new F,Mc=new F,Ba=new F,za=new F,Ga=new F,Va=new St,Ha=new St,ka=new St;class mn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vn.subVectors(e,t),r.cross(vn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){vn.subVectors(r,t),Gn.subVectors(n,t),Oa.subVectors(e,t);const a=vn.dot(vn),o=vn.dot(Gn),l=vn.dot(Oa),c=Gn.dot(Gn),u=Gn.dot(Oa),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const h=1/f,m=(c*l-o*u)*h,x=(a*u-o*l)*h;return s.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Va.setScalar(0),Ha.setScalar(0),ka.setScalar(0),Va.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Va,s.x),a.addScaledVector(Ha,s.y),a.addScaledVector(ka,s.z),a}static isFrontFacing(e,t,n,r){return vn.subVectors(n,t),Gn.subVectors(e,t),vn.cross(Gn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),vn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Qi.subVectors(r,n),er.subVectors(s,n),Ba.subVectors(e,n);const l=Qi.dot(Ba),c=er.dot(Ba);if(l<=0&&c<=0)return t.copy(n);za.subVectors(e,r);const u=Qi.dot(za),f=er.dot(za);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Qi,a);Ga.subVectors(e,s);const m=Qi.dot(Ga),x=er.dot(Ga);if(x>=0&&m<=x)return t.copy(s);const M=m*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(er,o);const p=u*x-m*f;if(p<=0&&f-u>=0&&m-x>=0)return Mc.subVectors(s,r),o=(f-u)/(f-u+(m-x)),t.copy(r).addScaledVector(Mc,o);const d=1/(p+M+h);return a=M*d,o=h*d,t.copy(n).addScaledVector(Qi,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ki{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(s,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ds.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)),ds.applyMatrix4(e.matrixWorld),this.union(ds)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),ps.subVectors(this.max,Lr),tr.subVectors(e.a,Lr),nr.subVectors(e.b,Lr),ir.subVectors(e.c,Lr),ii.subVectors(nr,tr),ri.subVectors(ir,nr),xi.subVectors(tr,ir);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-xi.z,xi.y,ii.z,0,-ii.x,ri.z,0,-ri.x,xi.z,0,-xi.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-xi.y,xi.x,0];return!Wa(t,tr,nr,ir,ps)||(t=[1,0,0,0,1,0,0,0,1],!Wa(t,tr,nr,ir,ps))?!1:(ms.crossVectors(ii,ri),t=[ms.x,ms.y,ms.z],Wa(t,tr,nr,ir,ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hn=[new F,new F,new F,new F,new F,new F,new F,new F],Mn=new F,ds=new ki,tr=new F,nr=new F,ir=new F,ii=new F,ri=new F,xi=new F,Lr=new F,ps=new F,ms=new F,vi=new F;function Wa(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){vi.fromArray(i,s);const o=r.x*Math.abs(vi.x)+r.y*Math.abs(vi.y)+r.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),u=n.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const At=new F,gs=new Ie;let td=0;class gn extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:td++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nl,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gs.fromBufferAttribute(this,t),gs.applyMatrix3(e),this.setXY(t,gs.x,gs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Wu extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xu extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Lt extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const nd=new ki,Dr=new F,Xa=new F;class rs{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):nd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);const t=Dr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Dr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Xa)),this.expandByPoint(Dr.copy(e.center).sub(Xa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let id=0;const dn=new dt,qa=new Tt,rr=new F,cn=new ki,Ir=new ki,Ut=new F;class sn extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sf(e)?Xu:Wu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return qa.lookAt(e),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(cn.min,Ir.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,Ir.max),cn.expandByPoint(Ut)):(cn.expandByPoint(Ir.min),cn.expandByPoint(Ir.max))}cn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ut.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ut));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(e,c),Ut.add(rr)),r=Math.max(r,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<n.count;_++)o[_]=new F,l[_]=new F;const c=new F,u=new F,f=new F,h=new Ie,m=new Ie,x=new Ie,M=new F,p=new F;function d(_,A,U){c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,U),h.fromBufferAttribute(s,_),m.fromBufferAttribute(s,A),x.fromBufferAttribute(s,U),u.sub(c),f.sub(c),m.sub(h),x.sub(h);const w=1/(m.x*x.y-x.x*m.y);isFinite(w)&&(M.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(w),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(w),o[_].add(M),o[A].add(M),o[U].add(M),l[_].add(p),l[A].add(p),l[U].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let _=0,A=S.length;_<A;++_){const U=S[_],w=U.start,D=U.count;for(let H=w,X=w+D;H<X;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const T=new F,E=new F,R=new F,b=new F;function C(_){R.fromBufferAttribute(r,_),b.copy(R);const A=o[_];T.copy(A),T.sub(R.multiplyScalar(R.dot(A))).normalize(),E.crossVectors(b,A);const w=E.dot(l[_])<0?-1:1;a.setXYZW(_,T.x,T.y,T.z,w)}for(let _=0,A=S.length;_<A;++_){const U=S[_],w=U.start,D=U.count;for(let H=w,X=w+D;H<X;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),M=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let m=0,x=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*u;for(let d=0;d<u;d++)h[x++]=c[m++]}return new gn(h,u,f)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $t=new F;class sa{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new sa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let sd=0;class Wi extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=_r,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=_o,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==go&&(n.blendSrc=this.blendSrc),this.blendDst!==_o&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Cl extends Wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let sr;const Ur=new F,ar=new F,or=new F,lr=new Ie,Nr=new Ie,qu=new dt,_s=new F,Fr=new F,xs=new F,Sc=new Ie,Ya=new Ie,yc=new Ie;class Yu extends Tt{constructor(e=new Cl){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rd(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new sa(n,3,0,!1)),sr.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new Ie(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-or.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;vs(_s.set(-.5,-.5,0),or,a,ar,r,s),vs(Fr.set(.5,-.5,0),or,a,ar,r,s),vs(xs.set(.5,.5,0),or,a,ar,r,s),Sc.set(0,0),Ya.set(1,0),yc.set(1,1);let o=e.ray.intersectTriangle(_s,Fr,xs,!1,Ur);if(o===null&&(vs(Fr.set(-.5,.5,0),or,a,ar,r,s),Ya.set(0,1),o=e.ray.intersectTriangle(_s,xs,Fr,!1,Ur),o===null))return;const l=e.ray.origin.distanceTo(Ur);l<e.near||l>e.far||t.push({distance:l,point:Ur.clone(),uv:mn.getInterpolation(Ur,_s,Fr,xs,Sc,Ya,yc,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vs(i,e,t,n,r,s){lr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Nr.x=s*lr.x-r*lr.y,Nr.y=r*lr.x+s*lr.y):Nr.copy(lr),i.copy(e),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(qu)}const kn=new F,$a=new F,Ms=new F,si=new F,ja=new F,Ss=new F,Za=new F;class $u{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$a.copy(e).add(t).multiplyScalar(.5),Ms.copy(t).sub(e).normalize(),si.copy(this.origin).sub($a);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ms),o=si.dot(this.direction),l=-si.dot(Ms),c=si.lengthSq(),u=Math.abs(1-a*a);let f,h,m,x;if(u>0)if(f=a*l-o,h=a*o-l,x=s*u,f>=0)if(h>=-x)if(h<=x){const M=1/u;f*=M,h*=M,m=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=s,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h<=-x?(f=Math.max(0,-(-a*s+o)),h=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c):h<=x?(f=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(f=Math.max(0,-(a*s+o)),h=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+h*(h+2*l)+c);else h=a>0?-s:s,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy($a).addScaledVector(Ms,h),m}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),r=kn.dot(kn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,r,s){ja.subVectors(t,e),Ss.subVectors(n,e),Za.crossVectors(ja,Ss);let a=this.direction.dot(Za),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,e);const l=o*this.direction.dot(Ss.crossVectors(si,Ss));if(l<0)return null;const c=o*this.direction.dot(ja.cross(si));if(c<0||l+c>a)return null;const u=-o*si.dot(Za);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ju extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ec=new dt,Mi=new $u,ys=new rs,bc=new F,Es=new F,bs=new F,Ts=new F,Ka=new F,As=new F,Tc=new F,ws=new F;class Yt extends Tt{constructor(e=new sn,t=new ju){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){As.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(Ka.fromBufferAttribute(f,e),a?As.addScaledVector(Ka,u):As.addScaledVector(Ka.sub(t),u))}t.add(As)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(s),Mi.copy(e.ray).recast(e.near),!(ys.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(ys,bc)===null||Mi.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Ec.copy(s).invert(),Mi.copy(e.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){const p=h[x],d=a[p.materialIndex],S=Math.max(p.start,m.start),T=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=S,R=T;E<R;E+=3){const b=o.getX(E),C=o.getX(E+1),_=o.getX(E+2);r=Rs(this,d,e,n,c,u,f,b,C,_),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=x,d=M;p<d;p+=3){const S=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);r=Rs(this,a,e,n,c,u,f,S,T,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=h.length;x<M;x++){const p=h[x],d=a[p.materialIndex],S=Math.max(p.start,m.start),T=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let E=S,R=T;E<R;E+=3){const b=E,C=E+1,_=E+2;r=Rs(this,d,e,n,c,u,f,b,C,_),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let p=x,d=M;p<d;p+=3){const S=p,T=p+1,E=p+2;r=Rs(this,a,e,n,c,u,f,S,T,E),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function ad(i,e,t,n,r,s,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===mi,o),l===null)return null;ws.copy(o),ws.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ws);return c<t.near||c>t.far?null:{distance:c,point:ws.clone(),object:i}}function Rs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Es),i.getVertexPosition(l,bs),i.getVertexPosition(c,Ts);const u=ad(i,e,t,n,Es,bs,Ts,Tc);if(u){const f=new F;mn.getBarycoord(Tc,Es,bs,Ts,f),r&&(u.uv=mn.getInterpolatedAttribute(r,o,l,c,f,new Ie)),s&&(u.uv1=mn.getInterpolatedAttribute(s,o,l,c,f,new Ie)),a&&(u.normal=mn.getInterpolatedAttribute(a,o,l,c,f,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new F,materialIndex:0};mn.getNormal(Es,bs,Ts,h.normal),u.face=h,u.barycoord=f}return u}class Zu extends Bt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Ot,u=Ot,f,h){super(null,a,o,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rl extends gn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cr=new dt,Ac=new dt,Cs=[],wc=new ki,od=new dt,Or=new Yt,Br=new rs;class Ku extends Yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,od)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),wc.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(wc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Br.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),e.ray.intersectsSphere(Br)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cr),Ac.multiplyMatrices(n,cr),Or.matrixWorld=Ac,Or.raycast(e,Cs);for(let a=0,o=Cs.length;a<o;a++){const l=Cs[a];l.instanceId=s,l.object=this,t.push(l)}Cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zu(new Float32Array(r*this.count),r,this.count,vl,En));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ja=new F,ld=new F,cd=new Fe;class Ti{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ja.subVectors(n,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Ja),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cd.getNormalMatrix(e),r=this.coplanarPoint(Ja).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new rs,ud=new Ie(.5,.5),Ps=new F;class Pl{constructor(e=new Ti,t=new Ti,n=new Ti,r=new Ti,s=new Ti,a=new Ti){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],m=s[7],x=s[8],M=s[9],p=s[10],d=s[11],S=s[12],T=s[13],E=s[14],R=s[15];if(r[0].setComponents(c-a,m-u,d-x,R-S).normalize(),r[1].setComponents(c+a,m+u,d+x,R+S).normalize(),r[2].setComponents(c+o,m+f,d+M,R+T).normalize(),r[3].setComponents(c-o,m-f,d-M,R-T).normalize(),n)r[4].setComponents(l,h,p,E).normalize(),r[5].setComponents(c-l,m-h,d-p,R-E).normalize();else if(r[4].setComponents(c-l,m-h,d-p,R-E).normalize(),t===In)r[5].setComponents(c+l,m+h,d+p,R+E).normalize();else if(t===Jr)r[5].setComponents(l,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){Si.center.set(0,0,0);const t=ud.distanceTo(e.center);return Si.radius=.7071067811865476+t,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ps.x=r.normal.x>0?e.max.x:e.min.x,Ps.y=r.normal.y>0?e.max.y:e.min.y,Ps.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ju extends Bt{constructor(e=[],t=zi,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hd extends Bt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends Bt{constructor(e,t,n=Nn,r,s,a,o=Ot,l=Ot,c,u=$n,f=1){if(u!==$n&&u!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class fd extends Vi{constructor(e,t=Nn,n=zi,r,s,a=Ot,o=Ot,l,c=$n){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qu extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rr extends sn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(f,2));function x(M,p,d,S,T,E,R,b,C,_,A){const U=E/C,w=R/_,D=E/2,H=R/2,X=b/2,L=C+1,G=_+1;let B=0,K=0;const J=new F;for(let te=0;te<G;te++){const ve=te*w-H;for(let Me=0;Me<L;Me++){const ke=Me*U-D;J[M]=ke*S,J[p]=ve*T,J[d]=X,c.push(J.x,J.y,J.z),J[M]=0,J[p]=0,J[d]=b>0?1:-1,u.push(J.x,J.y,J.z),f.push(Me/C),f.push(1-te/_),B+=1}}for(let te=0;te<_;te++)for(let ve=0;ve<C;ve++){const Me=h+ve+L*te,ke=h+ve+L*(te+1),Je=h+(ve+1)+L*(te+1),we=h+(ve+1)+L*te;l.push(Me,ke,we),l.push(ke,Je,we),K+=6}o.addGroup(m,K,A),m+=K,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ll extends sn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new F,u=new Ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const m=n+f/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ll(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ss extends sn{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],m=[];let x=0;const M=[],p=n/2;let d=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(m,2));function S(){const E=new F,R=new F;let b=0;const C=(t-e)/n;for(let _=0;_<=s;_++){const A=[],U=_/s,w=U*(t-e)+e;for(let D=0;D<=r;D++){const H=D/r,X=H*l+o,L=Math.sin(X),G=Math.cos(X);R.x=w*L,R.y=-U*n+p,R.z=w*G,f.push(R.x,R.y,R.z),E.set(L,C,G).normalize(),h.push(E.x,E.y,E.z),m.push(H,1-U),A.push(x++)}M.push(A)}for(let _=0;_<r;_++)for(let A=0;A<s;A++){const U=M[A][_],w=M[A+1][_],D=M[A+1][_+1],H=M[A][_+1];(e>0||A!==0)&&(u.push(U,w,H),b+=3),(t>0||A!==s-1)&&(u.push(w,D,H),b+=3)}c.addGroup(d,b,0),d+=b}function T(E){const R=x,b=new Ie,C=new F;let _=0;const A=E===!0?e:t,U=E===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,p*U,0),h.push(0,U,0),m.push(.5,.5),x++;const w=x;for(let D=0;D<=r;D++){const X=D/r*l+o,L=Math.cos(X),G=Math.sin(X);C.x=A*G,C.y=p*U,C.z=A*L,f.push(C.x,C.y,C.z),h.push(0,U,0),b.x=L*.5+.5,b.y=G*.5*U+.5,m.push(b.x,b.y),x++}for(let D=0;D<r;D++){const H=R+D,X=w+D;E===!0?u.push(X,X+1,H):u.push(X+1,X,H),_+=3}c.addGroup(d,_,E===!0?1:2),d+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dl extends ss{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Dl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xi extends sn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,h=t/l,m=[],x=[],M=[],p=[];for(let d=0;d<u;d++){const S=d*h-a;for(let T=0;T<c;T++){const E=T*f-s;x.push(E,-S,0),M.push(0,0,1),p.push(T/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){const T=S+c*d,E=S+c*(d+1),R=S+1+c*(d+1),b=S+1+c*d;m.push(T,E,b),m.push(E,R,b)}this.setIndex(m),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.width,e.height,e.widthSegments,e.heightSegments)}}class pa extends sn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new F,h=new F,m=[],x=[],M=[],p=[];for(let d=0;d<=n;d++){const S=[],T=d/n;let E=0;d===0&&a===0?E=.5/t:d===n&&l===Math.PI&&(E=-.5/t);for(let R=0;R<=t;R++){const b=R/t;f.x=-e*Math.cos(r+b*s)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(r+b*s)*Math.sin(a+T*o),x.push(f.x,f.y,f.z),h.copy(f).normalize(),M.push(h.x,h.y,h.z),p.push(b+E,1-T),S.push(c++)}u.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){const T=u[d][S+1],E=u[d][S],R=u[d+1][S],b=u[d+1][S+1];(d!==0||a>0)&&m.push(T,E,b),(d!==n-1||l<Math.PI)&&m.push(E,R,b)}this.setIndex(m),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(M,3)),this.setAttribute("uv",new Lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function br(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Rc(r))r.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Rc(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Zt(i){const e={};for(let t=0;t<i.length;t++){const n=br(i[t]);for(const r in n)e[r]=n[r]}return e}function Rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function eh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const pd={clone:br,merge:Zt};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _d extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class th extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nh extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ta,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Il extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xd extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Cc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class vd{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Md=new vd;class Ul{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";const ur=new WeakMap;class Sd extends Ul{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Qa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=ur.get(a);f===void 0&&(f=[],ur.set(a,f)),f.push({onLoad:t,onError:r})}return a}const o=Qr("img");function l(){u(),t&&t(this);const f=ur.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onLoad&&m.onLoad(this)}ur.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Qa.remove(`image:${e}`);const h=ur.get(this)||[];for(let m=0;m<h.length;m++){const x=h[m];x.onError&&x.onError(f)}ur.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qa.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}}class yd extends Ul{constructor(e){super(e)}load(e,t,n,r){const s=new Bt,a=new Sd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class ih extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ed extends ih{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const eo=new dt,Pc=new F,Lc=new F;class bd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pl,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),eo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Jr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ls=new F,Ds=new wr,Cn=new F;let rh=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ls,Ds,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Ds,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ls,Ds,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Ds,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const ai=new F,Dc=new Ie,Ic=new Ie;class pn extends rh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,Ic),t.subVectors(Ic,Dc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ma extends rh{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Td extends bd{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends ih{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const hr=-90,fr=1;class Ad extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pn(hr,fr,e,t);r.layers=this.layers,this.add(r);const s=new pn(hr,fr,e,t);s.layers=this.layers,this.add(s);const a=new pn(hr,fr,e,t);a.layers=this.layers,this.add(a);const o=new pn(hr,fr,e,t);o.layers=this.layers,this.add(o);const l=new pn(hr,fr,e,t);l.layers=this.layers,this.add(l);const c=new pn(hr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class wd extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Uc=new dt;class Rd{constructor(e,t,n=0,r=1/0){this.ray=new $u(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uc),this}intersectObject(e,t=!0,n=[]){return sl(e,this,n,t),n.sort(Nc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)sl(e[r],this,n,t);return n.sort(Nc),n}}function Nc(i,e){return i.distance-e.distance}function sl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)sl(s[a],e,t,!0)}}const Yl=class Yl{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Yl.prototype.isMatrix2=!0;let Fc=Yl;function Oc(i,e,t,n){const r=Cd(n);switch(t){case Ou:return i*e;case vl:return i*e/r.components*r.byteLength;case Ml:return i*e/r.components*r.byteLength;case Gi:return i*e*2/r.components*r.byteLength;case Sl:return i*e*2/r.components*r.byteLength;case Bu:return i*e*3/r.components*r.byteLength;case bn:return i*e*4/r.components*r.byteLength;case yl:return i*e*4/r.components*r.byteLength;case Gs:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hs:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case Co:return Math.max(i,16)*Math.max(e,8)/4;case Ao:case Ro:return Math.max(i,8)*Math.max(e,8)/2;case Po:case Lo:case Io:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Qs:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Ko:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ea:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cd(i){switch(i){case rn:case Iu:return{byteLength:1,components:1};case Zr:case Uu:case Fn:return{byteLength:2,components:1};case _l:case xl:return{byteLength:2,components:4};case Nn:case gl:case En:return{byteLength:4,components:1};case Nu:case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);function ah(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pd(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],M=f[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++h,f[h]=M)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const M=f[m];i.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,Bd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,Pp=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Bm=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
void main () {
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,r0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,c0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Ld,alphahash_pars_fragment:Dd,alphamap_fragment:Id,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:Bd,batching_pars_vertex:zd,batching_vertex:Gd,begin_vertex:Vd,beginnormal_vertex:Hd,bsdfs:kd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:jd,color_fragment:Zd,color_pars_fragment:Kd,color_pars_vertex:Jd,color_vertex:Qd,common:ep,cube_uv_reflection_fragment:tp,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:rp,emissivemap_fragment:sp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:up,envmap_pars_fragment:hp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Ep,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:_p,gradientmap_pars_fragment:xp,lightmap_pars_fragment:vp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:yp,lights_toon_fragment:bp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ap,lights_phong_pars_fragment:wp,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Lp,lights_fragment_end:Dp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Up,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Fp,logdepthbuf_vertex:Op,map_fragment:Bp,map_pars_fragment:zp,map_particle_fragment:Gp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:$p,normal_fragment_begin:jp,normal_fragment_maps:Zp,normal_pars_fragment:Kp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:rm,opaque_fragment:sm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:um,roughnessmap_fragment:hm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:_m,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:ym,tonemapping_fragment:Em,tonemapping_pars_fragment:bm,transmission_fragment:Tm,transmission_pars_fragment:Am,uv_pars_fragment:wm,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Lm,background_frag:Dm,backgroundCube_vert:Im,backgroundCube_frag:Um,cube_vert:Nm,cube_frag:Fm,depth_vert:Om,depth_frag:Bm,distance_vert:zm,distance_frag:Gm,equirect_vert:Vm,equirect_frag:Hm,linedashed_vert:km,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:qm,meshlambert_vert:Ym,meshlambert_frag:$m,meshmatcap_vert:jm,meshmatcap_frag:Zm,meshnormal_vert:Km,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:e0,meshphysical_vert:t0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:r0,points_vert:s0,points_frag:a0,shadow_vert:o0,shadow_frag:l0,sprite_vert:c0,sprite_frag:u0},he={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Dn={basic:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Zt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Zt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Zt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Zt([he.points,he.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Zt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Zt([he.common,he.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Zt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Zt([he.sprite,he.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Zt([he.common,he.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Zt([he.lights,he.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Dn.physical={uniforms:Zt([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const Is={r:0,b:0,g:0},h0=new dt,oh=new Fe;oh.set(-1,0,0,0,1,0,0,0,1);function f0(i,e,t,n,r,s){const a=new Pe(0);let o=r===!0?0:1,l,c,u=null,f=0,h=null;function m(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){const E=S.backgroundBlurriness>0;T=e.get(T,E)}return T}function x(S){let T=!1;const E=m(S);E===null?p(a,o):E&&E.isColor&&(p(E,1),T=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,T){const E=m(T);E&&(E.isCubeTexture||E.mapping===da)?(c===void 0&&(c=new Yt(new Rr(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:br(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(oh),c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==tt,(u!==E||f!==E.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Yt(new Xi(2,2),new _n({name:"BackgroundMaterial",uniforms:br(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(E.colorSpace)!==tt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,T){S.getRGB(Is,eh(i)),t.buffers.color.setClear(Is.r,Is.g,Is.b,T,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:x,addToRenderList:M,dispose:d}}function d0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(w,D,H,X,L){let G=!1;const B=f(w,X,H,D);s!==B&&(s=B,c(s.object)),G=m(w,X,H,L),G&&x(w,X,H,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,E(w,D,H,X),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,D,H,X){const L=X.wireframe===!0;let G=n[D.id];G===void 0&&(G={},n[D.id]=G);const B=w.isInstancedMesh===!0?w.id:0;let K=G[B];K===void 0&&(K={},G[B]=K);let J=K[H.id];J===void 0&&(J={},K[H.id]=J);let te=J[L];return te===void 0&&(te=h(l()),J[L]=te),te}function h(w){const D=[],H=[],X=[];for(let L=0;L<t;L++)D[L]=0,H[L]=0,X[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:X,object:w,attributes:{},index:null}}function m(w,D,H,X){const L=s.attributes,G=D.attributes;let B=0;const K=H.getAttributes();for(const J in K)if(K[J].location>=0){const ve=L[J];let Me=G[J];if(Me===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor)),ve===void 0||ve.attribute!==Me||Me&&ve.data!==Me.data)return!0;B++}return s.attributesNum!==B||s.index!==X}function x(w,D,H,X){const L={},G=D.attributes;let B=0;const K=H.getAttributes();for(const J in K)if(K[J].location>=0){let ve=G[J];ve===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor));const Me={};Me.attribute=ve,ve&&ve.data&&(Me.data=ve.data),L[J]=Me,B++}s.attributes=L,s.attributesNum=B,s.index=X}function M(){const w=s.newAttributes;for(let D=0,H=w.length;D<H;D++)w[D]=0}function p(w){d(w,0)}function d(w,D){const H=s.newAttributes,X=s.enabledAttributes,L=s.attributeDivisors;H[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),L[w]!==D&&(i.vertexAttribDivisor(w,D),L[w]=D)}function S(){const w=s.newAttributes,D=s.enabledAttributes;for(let H=0,X=D.length;H<X;H++)D[H]!==w[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function T(w,D,H,X,L,G,B){B===!0?i.vertexAttribIPointer(w,D,H,L,G):i.vertexAttribPointer(w,D,H,X,L,G)}function E(w,D,H,X){M();const L=X.attributes,G=H.getAttributes(),B=D.defaultAttributeValues;for(const K in G){const J=G[K];if(J.location>=0){let te=L[K];if(te===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),te!==void 0){const ve=te.normalized,Me=te.itemSize,ke=e.get(te);if(ke===void 0)continue;const Je=ke.buffer,we=ke.type,$=ke.bytesPerElement,ce=we===i.INT||we===i.UNSIGNED_INT||te.gpuType===gl;if(te.isInterleavedBufferAttribute){const se=te.data,Ae=se.stride,Ue=te.offset;if(se.isInstancedInterleavedBuffer){for(let Re=0;Re<J.locationSize;Re++)d(J.location+Re,se.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Re=0;Re<J.locationSize;Re++)p(J.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let Re=0;Re<J.locationSize;Re++)T(J.location+Re,Me/J.locationSize,we,ve,Ae*$,(Ue+Me/J.locationSize*Re)*$,ce)}else{if(te.isInstancedBufferAttribute){for(let se=0;se<J.locationSize;se++)d(J.location+se,te.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let se=0;se<J.locationSize;se++)p(J.location+se);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let se=0;se<J.locationSize;se++)T(J.location+se,Me/J.locationSize,we,ve,Me*$,Me/J.locationSize*se*$,ce)}}else if(B!==void 0){const ve=B[K];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(J.location,ve);break;case 3:i.vertexAttrib3fv(J.location,ve);break;case 4:i.vertexAttrib4fv(J.location,ve);break;default:i.vertexAttrib1fv(J.location,ve)}}}}S()}function R(){A();for(const w in n){const D=n[w];for(const H in D){const X=D[H];for(const L in X){const G=X[L];for(const B in G)u(G[B].object),delete G[B];delete X[L]}}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const H in D){const X=D[H];for(const L in X){const G=X[L];for(const B in G)u(G[B].object),delete G[B];delete X[L]}}delete n[w.id]}function C(w){for(const D in n){const H=n[D];for(const X in H){const L=H[X];if(L[w.id]===void 0)continue;const G=L[w.id];for(const B in G)u(G[B].object),delete G[B];delete L[w.id]}}}function _(w){for(const D in n){const H=n[D],X=w.isInstancedMesh===!0?w.id:0,L=H[X];if(L!==void 0){for(const G in L){const B=L[G];for(const K in B)u(B[K].object),delete B[K];delete L[G]}delete H[X],Object.keys(H).length===0&&delete n[D]}}}function A(){U(),a=!0,s!==r&&(s=r,c(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function p0(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function m0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const _=C===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==rn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==En&&!_)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:R,samples:b}}function g0(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Ti,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||r;return r=h,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!p)s?u(null):c();else{const S=s?0:n,T=S*4;let E=d.clippingState||null;l.value=E,E=u(x,h,T,m);for(let R=0;R!==T;++R)E[R]=t[R];d.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){const M=f!==null?f.length:0;let p=null;if(M!==0){if(p=l.value,x!==!0||p===null){const d=m+M*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,E=m;T!==M;++T,E+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}const ci=4,Bc=[.125,.215,.35,.446,.526,.582],Ri=20,_0=256,zr=new ma,zc=new Pe;let to=null,no=0,io=0,ro=!1;const x0=new F;class Gc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=x0}=s;to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(to,no,io),this._renderer.xr.enabled=ro,e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:Fn,format:bn,colorSpace:na,depthBuffer:!1},r=Vc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=v0(s)),this._blurMaterial=S0(s,e,t),this._ggxMaterial=M0(s,e,t)}return r}_compileMaterial(e){const t=new Yt(new sn,e);this._renderer.compile(t,zr)}_sceneToCubeUV(e,t,n,r,s){const l=new pn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,m=f.toneMapping;f.getClearColor(zc),f.toneMapping=Un,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Yt(new Rr,new ju({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,p=M.material;let d=!1;const S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,d=!0):(p.color.copy(zc),d=!0);for(let T=0;T<6;T++){const E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));const R=this._cubeSize;dr(r,E*R,T>2?R:0,R,R),f.setRenderTarget(r),d&&f.render(M,l),f.render(e,l)}f.toneMapping=m,f.autoClear=h,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===zi||e.mapping===Er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;dr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,zr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(c*c-u*u),h=0+c*1.25,m=f*h,{_lodMax:x}=this,M=this._sizeLods[n],p=3*M*(n>x-ci?n-x+ci:0),d=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=x-t,dr(s,p,d,3*M,2*M),r.setRenderTarget(s),r.render(o,zr),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=x-n,dr(e,p,d,3*M,2*M),r.setRenderTarget(e),r.render(o,zr)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ze("blur direction must be either latitudinal or longitudinal!");const u=3,f=this._lodMeshes[r];f.material=c;const h=c.uniforms,m=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ri-1),M=s/x,p=isFinite(s)?1+Math.floor(u*M):Ri;p>Ri&&Ce(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);const d=[];let S=0;for(let C=0;C<Ri;++C){const _=C/M,A=Math.exp(-_*_/2);d.push(A),C===0?S+=A:C<p&&(S+=2*A)}for(let C=0;C<d.length;C++)d[C]=d[C]/S;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:T}=this;h.dTheta.value=x,h.mipInt.value=T-n;const E=this._sizeLods[r],R=3*E*(r>T-ci?r-T+ci:0),b=4*(this._cubeSize-E);dr(t,R,b,3*E,2*E),l.setRenderTarget(t),l.render(f,zr)}}function v0(i){const e=[],t=[],n=[];let r=i;const s=i-ci+1+Bc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-ci?l=Bc[a-i+ci-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,M=3,p=2,d=1,S=new Float32Array(M*x*m),T=new Float32Array(p*x*m),E=new Float32Array(d*x*m);for(let b=0;b<m;b++){const C=b%3*2/3-1,_=b>2?0:-1,A=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];S.set(A,M*x*b),T.set(h,p*x*b);const U=[b,b,b,b,b,b];E.set(U,d*x*b)}const R=new sn;R.setAttribute("position",new gn(S,M)),R.setAttribute("uv",new gn(T,p)),R.setAttribute("faceIndex",new gn(E,d)),n.push(new Yt(R,null)),r>ci&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Vc(i,e,t){const n=new Tn(i,e,t);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function M0(i,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ga(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function S0(i,e,t){const n=new Float32Array(Ri),r=new F(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Hc(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function kc(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ga(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class lh extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ju(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rr(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Xn});s.uniforms.tEquirect.value=t;const a=new Yt(r,s),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=Xt),new Ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function y0(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,m=!1){return h==null?null:m?a(h):s(h)}function s(h){if(h&&h.isTexture){const m=h.mapping;if(m===wa||m===Ra)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const M=new lh(x.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const m=h.mapping,x=m===wa||m===Ra,M=m===zi||m===Er;if(x||M){let p=t.get(h);const d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Gc(i)),p=x?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return x&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Gc(i)),p=x?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===wa?h.mapping=zi:m===Ra&&(h.mapping=Er),h}function l(h){let m=0;const x=6;for(let M=0;M<x;M++)h[M]!==void 0&&m++;return m===x}function c(h){const m=h.target;m.removeEventListener("dispose",c);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function E0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&il("WebGLRenderer: "+n+" extension not supported."),r}}}function b0(i,e,t,n){const r={},s=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];const m=s.get(h);m&&(e.remove(m),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(f){const h=f.attributes;for(const m in h)e.update(h[m],i.ARRAY_BUFFER)}function c(f){const h=[],m=f.index,x=f.attributes.position;let M=0;if(x===void 0)return;if(m!==null){const S=m.array;M=m.version;for(let T=0,E=S.length;T<E;T+=3){const R=S[T+0],b=S[T+1],C=S[T+2];h.push(R,b,b,C,C,R)}}else{const S=x.array;M=x.version;for(let T=0,E=S.length/3-1;T<E;T+=3){const R=T+0,b=T+1,C=T+2;h.push(R,b,b,C,C,R)}}const p=new(x.count>=65535?Xu:Wu)(h,1);p.version=M;const d=s.get(f);d&&e.remove(d),s.set(f,p)}function u(f){const h=s.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function T0(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,s,f*a),t.update(h,n,1)}function c(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,s,f*a,m),t.update(h,n,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,m);let M=0;for(let p=0;p<m;p++)M+=h[p];t.update(M,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function A0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function w0(i,e,t){const n=new WeakMap,r=new St;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};var m=U;h!==void 0&&h.texture.dispose();const x=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let E=0;x===!0&&(E=1),M===!0&&(E=2),p===!0&&(E=3);let R=o.attributes.position.count*E,b=1;R>e.maxTextureSize&&(b=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const C=new Float32Array(R*b*4*f),_=new Vu(C,R,b,f);_.type=En,_.needsUpdate=!0;const A=E*4;for(let w=0;w<f;w++){const D=d[w],H=S[w],X=T[w],L=R*b*4*w;for(let G=0;G<D.count;G++){const B=G*A;x===!0&&(r.fromBufferAttribute(D,G),C[L+B+0]=r.x,C[L+B+1]=r.y,C[L+B+2]=r.z,C[L+B+3]=0),M===!0&&(r.fromBufferAttribute(H,G),C[L+B+4]=r.x,C[L+B+5]=r.y,C[L+B+6]=r.z,C[L+B+7]=0),p===!0&&(r.fromBufferAttribute(X,G),C[L+B+8]=r.x,C[L+B+9]=r.y,C[L+B+10]=r.z,C[L+B+11]=X.itemSize===4?r.w:1)}}h={count:f,texture:_,size:new Ie(R,b)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const M=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function R0(i,e,t,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const C0={[Tu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[wu]:"CINEON_TONE_MAPPING",[Ru]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function P0(i,e,t,n,r){const s=new Tn(e,t,{type:i,depthBuffer:n,stencilBuffer:r,depthTexture:n?new Vi(e,t):void 0}),a=new Tn(e,t,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),o=new sn;o.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Lt([0,2,0,0,2,0],2));const l=new _d({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Yt(o,l),u=new ma(-1,1,1,-1,0,1);let f=null,h=null,m=!1,x,M=null,p=[],d=!1;this.setSize=function(S,T){s.setSize(S,T),a.setSize(S,T);for(let E=0;E<p.length;E++){const R=p[E];R.setSize&&R.setSize(S,T)}},this.setEffects=function(S){p=S,d=p.length>0&&p[0].isRenderPass===!0;const T=s.width,E=s.height;for(let R=0;R<p.length;R++){const b=p[R];b.setSize&&b.setSize(T,E)}},this.begin=function(S,T){if(m||S.toneMapping===Un&&p.length===0)return!1;if(M=T,T!==null){const E=T.width,R=T.height;(s.width!==E||s.height!==R)&&this.setSize(E,R)}return d===!1&&S.setRenderTarget(s),x=S.toneMapping,S.toneMapping=Un,!0},this.hasRenderPass=function(){return d},this.end=function(S,T){S.toneMapping=x,m=!0;let E=s,R=a;for(let b=0;b<p.length;b++){const C=p[b];if(C.enabled!==!1&&(C.render(S,R,E,T),C.needsSwap!==!1)){const _=E;E=R,R=_}}if(f!==S.outputColorSpace||h!==S.toneMapping){f=S.outputColorSpace,h=S.toneMapping,l.defines={},Ke.getTransfer(f)===tt&&(l.defines.SRGB_TRANSFER="");const b=C0[h];b&&(l.defines[b]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(M),S.render(c,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),a.dispose(),o.dispose(),l.dispose()}}const ch=new Bt,al=new Vi(1,1),uh=new Vu,hh=new Yf,fh=new Ju,Wc=[],Xc=[],qc=new Float32Array(16),Yc=new Float32Array(9),$c=new Float32Array(4);function Cr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Wc[r];if(s===void 0&&(s=new Float32Array(r),Wc[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=Xc[e];t===void 0&&(t=new Int32Array(e),Xc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function I0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function U0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function N0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;$c.set(n),i.uniformMatrix2fv(this.addr,!1,$c),It(t,n)}}function F0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),It(t,n)}}function O0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Dt(t,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),It(t,n)}}function B0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function G0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function V0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function H0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function W0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function X0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function q0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(al.compareFunction=t.isReversedDepthBuffer()?bl:El,s=al):s=ch,t.setTexture2D(e||s,r)}function Y0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||hh,r)}function $0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||fh,r)}function j0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||uh,r)}function Z0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return I0;case 35666:return U0;case 35674:return N0;case 35675:return F0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return G0;case 35669:case 35673:return V0;case 5125:return H0;case 36294:return k0;case 36295:return W0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return j0}}function K0(i,e){i.uniform1fv(this.addr,e)}function J0(i,e){const t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Q0(i,e){const t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function e1(i,e){const t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function t1(i,e){const t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n1(i,e){const t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i1(i,e){const t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r1(i,e){i.uniform1iv(this.addr,e)}function s1(i,e){i.uniform2iv(this.addr,e)}function a1(i,e){i.uniform3iv(this.addr,e)}function o1(i,e){i.uniform4iv(this.addr,e)}function l1(i,e){i.uniform1uiv(this.addr,e)}function c1(i,e){i.uniform2uiv(this.addr,e)}function u1(i,e){i.uniform3uiv(this.addr,e)}function h1(i,e){i.uniform4uiv(this.addr,e)}function f1(i,e,t){const n=this.cache,r=e.length,s=_a(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=al:a=ch;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function d1(i,e,t){const n=this.cache,r=e.length,s=_a(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||hh,s[a])}function p1(i,e,t){const n=this.cache,r=e.length,s=_a(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||fh,s[a])}function m1(i,e,t){const n=this.cache,r=e.length,s=_a(t,r);Dt(n,s)||(i.uniform1iv(this.addr,s),It(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||uh,s[a])}function g1(i){switch(i){case 5126:return K0;case 35664:return J0;case 35665:return Q0;case 35666:return e1;case 35674:return t1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return r1;case 35667:case 35671:return s1;case 35668:case 35672:return a1;case 35669:case 35673:return o1;case 5125:return l1;case 36294:return c1;case 36295:return u1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}class _1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}}class x1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g1(t.type)}}class v1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function jc(i,e){i.seq.push(e),i.map[e.id]=e}function M1(i,e,t){const n=i.name,r=n.length;for(so.lastIndex=0;;){const s=so.exec(n),a=so.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){jc(t,c===void 0?new _1(o,i,e):new x1(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new v1(o),jc(t,f)),t=f}}}class Ws{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);M1(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Zc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const S1=37297;let y1=0;function E1(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Kc=new Fe;function b1(i){Ke._getMatrix(Kc,Ke.workingColorSpace,i);const e=`mat3( ${Kc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+E1(i.getShaderSource(e),o)}else return s}function T1(i,e){const t=b1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const A1={[Tu]:"Linear",[Au]:"Reinhard",[wu]:"Cineon",[Ru]:"ACESFilmic",[Pu]:"AgX",[Lu]:"Neutral",[Cu]:"Custom"};function w1(i,e){const t=A1[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Us=new F;function R1(){Ke.getLuminanceCoefficients(Us);const i=Us.x.toFixed(4),e=Us.y.toFixed(4),t=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function P1(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L1(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wr(i){return i!==""}function Qc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const D1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(D1,U1)}const I1=new Map;function U1(i,e){let t=Ge[e];if(t===void 0){const n=I1.get(e);if(n!==void 0)t=Ge[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ol(t)}const N1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(N1,F1)}function F1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const O1={[qr]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function B1(i){return O1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const z1={[zi]:"ENVMAP_TYPE_CUBE",[Er]:"ENVMAP_TYPE_CUBE",[da]:"ENVMAP_TYPE_CUBE_UV"};function G1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":z1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const V1={[Er]:"ENVMAP_MODE_REFRACTION"};function H1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const k1={[ml]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function W1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k1[i.combine]||"ENVMAP_BLENDING_NONE"}function X1(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function q1(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=B1(t),c=G1(t),u=H1(t),f=W1(t),h=X1(t),m=C1(t),x=P1(s),M=r.createProgram();let p,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Wr).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Wr).join(`
`),d.length>0&&(d+=`
`)):(p=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),d=[nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ge.tonemapping_pars_fragment:"",t.toneMapping!==Un?w1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),R1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=ol(a),a=Qc(a,t),a=eu(a,t),o=ol(o),o=Qc(o,t),o=eu(o,t),a=tu(a),o=tu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const T=S+p+a,E=S+d+o,R=Zc(r,r.VERTEX_SHADER,T),b=Zc(r,r.FRAGMENT_SHADER,E);r.attachShader(M,R),r.attachShader(M,b),t.index0AttributeName!==void 0?r.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function C(w){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(M)||"",H=r.getShaderInfoLog(R)||"",X=r.getShaderInfoLog(b)||"",L=D.trim(),G=H.trim(),B=X.trim();let K=!0,J=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,R,b);else{const te=Jc(r,R,"vertex"),ve=Jc(r,b,"fragment");Ze("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+te+`
`+ve)}else L!==""?Ce("WebGLProgram: Program Info Log:",L):(G===""||B==="")&&(J=!1);J&&(w.diagnostics={runnable:K,programLog:L,vertexShader:{log:G,prefix:p},fragmentShader:{log:B,prefix:d}})}r.deleteShader(R),r.deleteShader(b),_=new Ws(r,M),A=L1(r,M)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(M,S1)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=b,this}let Y1=0;class $1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new j1(e),t.set(e,n)),n}}class j1{constructor(e){this.id=Y1++,this.code=e,this.usedTimes=0}}function Z1(i){return i===Gi||i===Qs||i===ea}function K1(i,e,t,n,r,s){const a=new wl,o=new $1,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function M(_,A,U,w,D,H){const X=w.fog,L=D.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,K=e.get(_.envMap||G,B),J=K&&K.mapping===da?K.image.height:null,te=m[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Ce("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const ve=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Me=ve!==void 0?ve.length:0;let ke=0;L.morphAttributes.position!==void 0&&(ke=1),L.morphAttributes.normal!==void 0&&(ke=2),L.morphAttributes.color!==void 0&&(ke=3);let Je,we,$,ce;if(te){const Oe=Dn[te];Je=Oe.vertexShader,we=Oe.fragmentShader}else Je=_.vertexShader,we=_.fragmentShader,o.update(_),$=o.getVertexShaderID(_),ce=o.getFragmentShaderID(_);const se=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,Re=D.isBatchedMesh===!0,mt=!!_.map,Xe=!!_.matcap,it=!!K,pt=!!_.aoMap,We=!!_.lightMap,wt=!!_.bumpMap,gt=!!_.normalMap,an=!!_.displacementMap,I=!!_.emissiveMap,Rt=!!_.metalnessMap,qe=!!_.roughnessMap,ut=_.anisotropy>0,ue=_.clearcoat>0,xt=_.dispersion>0,y=_.iridescence>0,g=_.sheen>0,O=_.transmission>0,j=ut&&!!_.anisotropyMap,ee=ue&&!!_.clearcoatMap,ne=ue&&!!_.clearcoatNormalMap,le=ue&&!!_.clearcoatRoughnessMap,q=y&&!!_.iridescenceMap,Z=y&&!!_.iridescenceThicknessMap,pe=g&&!!_.sheenColorMap,_e=g&&!!_.sheenRoughnessMap,ae=!!_.specularMap,ie=!!_.specularColorMap,De=!!_.specularIntensityMap,ze=O&&!!_.transmissionMap,et=O&&!!_.thicknessMap,P=!!_.gradientMap,re=!!_.alphaMap,Y=_.alphaTest>0,me=!!_.alphaHash,oe=!!_.extensions;let Q=Un;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Q=i.toneMapping);const ye={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:Je,fragmentShader:we,defines:_.defines,customVertexShaderID:$,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:Re,batchingColor:Re&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:mt,matcap:Xe,envMap:it,envMapMode:it&&K.mapping,envMapCubeUVHeight:J,aoMap:pt,lightMap:We,bumpMap:wt,normalMap:gt,displacementMap:an,emissiveMap:I,normalMapObjectSpace:gt&&_.normalMapType===pf,normalMapTangentSpace:gt&&_.normalMapType===ta,packedNormalMap:gt&&_.normalMapType===ta&&Z1(_.normalMap.format),metalnessMap:Rt,roughnessMap:qe,anisotropy:ut,anisotropyMap:j,clearcoat:ue,clearcoatMap:ee,clearcoatNormalMap:ne,clearcoatRoughnessMap:le,dispersion:xt,iridescence:y,iridescenceMap:q,iridescenceThicknessMap:Z,sheen:g,sheenColorMap:pe,sheenRoughnessMap:_e,specularMap:ae,specularColorMap:ie,specularIntensityMap:De,transmission:O,transmissionMap:ze,thicknessMap:et,gradientMap:P,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:re,alphaTest:Y,alphaHash:me,combine:_.combine,mapUv:mt&&x(_.map.channel),aoMapUv:pt&&x(_.aoMap.channel),lightMapUv:We&&x(_.lightMap.channel),bumpMapUv:wt&&x(_.bumpMap.channel),normalMapUv:gt&&x(_.normalMap.channel),displacementMapUv:an&&x(_.displacementMap.channel),emissiveMapUv:I&&x(_.emissiveMap.channel),metalnessMapUv:Rt&&x(_.metalnessMap.channel),roughnessMapUv:qe&&x(_.roughnessMap.channel),anisotropyMapUv:j&&x(_.anisotropyMap.channel),clearcoatMapUv:ee&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(_.sheenRoughnessMap.channel),specularMapUv:ae&&x(_.specularMap.channel),specularColorMapUv:ie&&x(_.specularColorMap.channel),specularIntensityMapUv:De&&x(_.specularIntensityMap.channel),transmissionMapUv:ze&&x(_.transmissionMap.channel),thicknessMapUv:et&&x(_.thicknessMap.channel),alphaMapUv:re&&x(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(gt||ut),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(mt||re),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ke,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:mt&&_.map.isVideoTexture===!0&&Ke.getTransfer(_.map.colorSpace)===tt,decodeVideoTextureEmissive:I&&_.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(_.emissiveMap.colorSpace)===tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function p(_){const A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)A.push(U),A.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(d(A,_),S(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function d(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function S(_,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),_.push(a.mask)}function T(_){const A=m[_.type];let U;if(A){const w=Dn[A];U=pd.clone(w.uniforms)}else U=_.uniforms;return U}function E(_,A){let U=u.get(A);return U!==void 0?++U.usedTimes:(U=new q1(i,A,_,r),c.push(U),u.set(A,U)),U}function R(_){if(--_.usedTimes===0){const A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:T,acquireProgram:E,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:C}}function J1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Q1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function iu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ru(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,M,p,d){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:d},i[e]=S):(S.id=h.id,S.object=h,S.geometry=m,S.material=x,S.materialVariant=a(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=p,S.group=d),e++,S}function l(h,m,x,M,p,d){const S=o(h,m,x,M,p,d);x.transmission>0?n.push(S):x.transparent===!0?r.push(S):t.push(S)}function c(h,m,x,M,p,d){const S=o(h,m,x,M,p,d);x.transmission>0?n.unshift(S):x.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,m){t.length>1&&t.sort(h||Q1),n.length>1&&n.sort(m||iu),r.length>1&&r.sort(m||iu)}function f(){for(let h=e,m=i.length;h<m;h++){const x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function e3(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new ru,i.set(n,[a])):r>=s.length?(a=new ru,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Pe};break;case"SpotLight":t={position:new F,direction:new F,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function n3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let i3=0;function r3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s3(i){const e=new t3,t=n3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const r=new F,s=new dt,a=new dt;function o(c){let u=0,f=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,x=0,M=0,p=0,d=0,S=0,T=0,E=0,R=0,b=0,C=0;c.sort(r3);for(let A=0,U=c.length;A<U;A++){const w=c[A],D=w.color,H=w.intensity,X=w.distance;let L=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Gi?L=w.shadow.map.texture:L=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=D.r*H,f+=D.g*H,h+=D.b*H;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],H);C++}else if(w.isDirectionalLight){const G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const B=w.shadow,K=t.get(w);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=w.shadow.matrix,S++}n.directional[m]=G,m++}else if(w.isSpotLight){const G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(D).multiplyScalar(H),G.distance=X,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[M]=G;const B=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,B.updateMatrices(w),w.castShadow&&b++),n.spotLightMatrix[M]=B.matrix,w.castShadow){const K=t.get(w);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=L,E++}M++}else if(w.isRectAreaLight){const G=e.get(w);G.color.copy(D).multiplyScalar(H),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=G,p++}else if(w.isPointLight){const G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){const B=w.shadow,K=t.get(w);K.shadowIntensity=B.intensity,K.shadowBias=B.bias,K.shadowNormalBias=B.normalBias,K.shadowRadius=B.radius,K.shadowMapSize=B.mapSize,K.shadowCameraNear=B.camera.near,K.shadowCameraFar=B.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=w.shadow.matrix,T++}n.point[x]=G,x++}else if(w.isHemisphereLight){const G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(H),G.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[d]=G,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const _=n.hash;(_.directionalLength!==m||_.pointLength!==x||_.spotLength!==M||_.rectAreaLength!==p||_.hemiLength!==d||_.numDirectionalShadows!==S||_.numPointShadows!==T||_.numSpotShadows!==E||_.numSpotMaps!==R||_.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=p,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=E+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,_.directionalLength=m,_.pointLength=x,_.spotLength=M,_.rectAreaLength=p,_.hemiLength=d,_.numDirectionalShadows=S,_.numPointShadows=T,_.numSpotShadows=E,_.numSpotMaps=R,_.numLightProbes=C,n.version=i3++)}function l(c,u){let f=0,h=0,m=0,x=0,M=0;const p=u.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){const T=c[d];if(T.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(T.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),m++}else if(T.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(T.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(p),h++}else if(T.isHemisphereLight){const E=n.hemi[M];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(p),M++}}}return{setup:o,setupView:l,state:n}}function su(i){const e=new s3(i),t=[],n=[],r=[];function s(h){f.camera=h,t.length=0,n.length=0,r.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){r.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function a3(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new su(i),e.set(r,[o])):s>=a.length?(o=new su(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const o3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l3=`uniform sampler2D shadow_pass;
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
}`,c3=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],u3=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],au=new dt,Gr=new F,ao=new F;function h3(i,e,t){let n=new Pl;const r=new Ie,s=new Ie,a=new St,o=new Il,l=new xd,c={},u=t.maxTextureSize,f={[mi]:Qt,[Qt]:mi,[Sn]:Sn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:o3,fragmentShader:l3}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new sn;x.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Yt(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let d=this.type;this.render=function(b,C,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Wh&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=qr);const A=i.getRenderTarget(),U=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const H=d!==this.type;H&&C.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(L=>L.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,L=b.length;X<L;X++){const G=b[X],B=G.shadow;if(B===void 0){Ce("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const K=B.getFrameExtents();r.multiply(K),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/K.x),r.x=s.x*K.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/K.y),r.y=s.y*K.y,B.mapSize.y=s.y));const J=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=J,B.map===null||H===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Hr){if(G.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Tn(r.x,r.y,{format:Gi,type:Fn,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new Vi(r.x,r.y,En),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=$n,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot}else G.isPointLight?(B.map=new lh(r.x),B.map.depthTexture=new fd(r.x,Nn)):(B.map=new Tn(r.x,r.y),B.map.depthTexture=new Vi(r.x,r.y,Nn)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=$n,this.type===qr?(B.map.depthTexture.compareFunction=J?bl:El,B.map.depthTexture.minFilter=Xt,B.map.depthTexture.magFilter=Xt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ot,B.map.depthTexture.magFilter=Ot);B.camera.updateProjectionMatrix()}const te=B.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<te;ve++){if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(B.map),i.clear());const Me=B.getViewport(ve);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),D.viewport(a)}if(G.isPointLight){const Me=B.camera,ke=B.matrix,Je=G.distance||Me.far;Je!==Me.far&&(Me.far=Je,Me.updateProjectionMatrix()),Gr.setFromMatrixPosition(G.matrixWorld),Me.position.copy(Gr),ao.copy(Me.position),ao.add(c3[ve]),Me.up.copy(u3[ve]),Me.lookAt(ao),Me.updateMatrixWorld(),ke.makeTranslation(-Gr.x,-Gr.y,-Gr.z),au.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),B._frustum.setFromProjectionMatrix(au,Me.coordinateSystem,Me.reversedDepth)}else B.updateMatrices(G);n=B.getFrustum(),E(C,_,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===Hr&&S(B,_),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(A,U,w)};function S(b,C){const _=e.update(M);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Tn(r.x,r.y,{format:Gi,type:Fn})),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,_,h,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,_,m,M,null)}function T(b,C,_,A){let U=null;const w=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)U=w;else if(U=_.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const D=U.uuid,H=C.uuid;let X=c[D];X===void 0&&(X={},c[D]=X);let L=X[H];L===void 0&&(L=U.clone(),X[H]=L,C.addEventListener("dispose",R)),U=L}if(U.visible=C.visible,U.wireframe=C.wireframe,A===Hr?U.side=C.shadowSide!==null?C.shadowSide:C.side:U.side=C.shadowSide!==null?C.shadowSide:f[C.side],U.alphaMap=C.alphaMap,U.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,U.map=C.map,U.clipShadows=C.clipShadows,U.clippingPlanes=C.clippingPlanes,U.clipIntersection=C.clipIntersection,U.displacementMap=C.displacementMap,U.displacementScale=C.displacementScale,U.displacementBias=C.displacementBias,U.wireframeLinewidth=C.wireframeLinewidth,U.linewidth=C.linewidth,_.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const D=i.properties.get(U);D.light=_}return U}function E(b,C,_,A,U){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Hr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);const H=e.update(b),X=b.material;if(Array.isArray(X)){const L=H.groups;for(let G=0,B=L.length;G<B;G++){const K=L[G],J=X[K.materialIndex];if(J&&J.visible){const te=T(b,J,A,U);b.onBeforeShadow(i,b,C,_,H,te,K),i.renderBufferDirect(_,null,H,te,b,K),b.onAfterShadow(i,b,C,_,H,te,K)}}}else if(X.visible){const L=T(b,X,A,U);b.onBeforeShadow(i,b,C,_,H,L,null),i.renderBufferDirect(_,null,H,L,b,null),b.onAfterShadow(i,b,C,_,H,L,null)}}const D=b.children;for(let H=0,X=D.length;H<X;H++)E(D[H],C,_,A,U)}function R(b){b.target.removeEventListener("dispose",R);for(const _ in c){const A=c[_],U=b.target.uuid;U in A&&(A[U].dispose(),delete A[U])}}}function f3(i,e){function t(){let P=!1;const re=new St;let Y=null;const me=new St(0,0,0,0);return{setMask:function(oe){Y!==oe&&!P&&(i.colorMask(oe,oe,oe,oe),Y=oe)},setLocked:function(oe){P=oe},setClear:function(oe,Q,ye,Oe,yt){yt===!0&&(oe*=Oe,Q*=Oe,ye*=Oe),re.set(oe,Q,ye,Oe),me.equals(re)===!1&&(i.clearColor(oe,Q,ye,Oe),me.copy(re))},reset:function(){P=!1,Y=null,me.set(-1,0,0,0)}}}function n(){let P=!1,re=!1,Y=null,me=null,oe=null;return{setReversed:function(Q){if(re!==Q){const ye=e.get("EXT_clip_control");Q?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),re=Q;const Oe=oe;oe=null,this.setClear(Oe)}},getReversed:function(){return re},setTest:function(Q){Q?se(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Q){Y!==Q&&!P&&(i.depthMask(Q),Y=Q)},setFunc:function(Q){if(re&&(Q=bf[Q]),me!==Q){switch(Q){case xo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Q}},setLocked:function(Q){P=Q},setClear:function(Q){oe!==Q&&(oe=Q,re&&(Q=1-Q),i.clearDepth(Q))},reset:function(){P=!1,Y=null,me=null,oe=null,re=!1}}}function r(){let P=!1,re=null,Y=null,me=null,oe=null,Q=null,ye=null,Oe=null,yt=null;return{setTest:function(rt){P||(rt?se(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(rt){re!==rt&&!P&&(i.stencilMask(rt),re=rt)},setFunc:function(rt,Bn,wn){(Y!==rt||me!==Bn||oe!==wn)&&(i.stencilFunc(rt,Bn,wn),Y=rt,me=Bn,oe=wn)},setOp:function(rt,Bn,wn){(Q!==rt||ye!==Bn||Oe!==wn)&&(i.stencilOp(rt,Bn,wn),Q=rt,ye=Bn,Oe=wn)},setLocked:function(rt){P=rt},setClear:function(rt){yt!==rt&&(i.clearStencil(rt),yt=rt)},reset:function(){P=!1,re=null,Y=null,me=null,oe=null,Q=null,ye=null,Oe=null,yt=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},h={},m=new WeakMap,x=[],M=null,p=!1,d=null,S=null,T=null,E=null,R=null,b=null,C=null,_=new Pe(0,0,0),A=0,U=!1,w=null,D=null,H=null,X=null,L=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,K=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(J)[1]),B=K>=1):J.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),B=K>=2);let te=null,ve={};const Me=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),Je=new St().fromArray(Me),we=new St().fromArray(ke);function $(P,re,Y,me){const oe=new Uint8Array(4),Q=i.createTexture();i.bindTexture(P,Q),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<Y;ye++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(re+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return Q}const ce={};ce[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(yr),wt(!1),gt(nc),se(i.CULL_FACE),pt(Xn);function se(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Ae(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Ue(P,re){return h[P]!==re?(i.bindFramebuffer(P,re),h[P]=re,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Re(P,re){let Y=x,me=!1;if(P){Y=m.get(re),Y===void 0&&(Y=[],m.set(re,Y));const oe=P.textures;if(Y.length!==oe.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ye=oe.length;Q<ye;Q++)Y[Q]=i.COLOR_ATTACHMENT0+Q;Y.length=oe.length,me=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,me=!0);me&&i.drawBuffers(Y)}function mt(P){return M!==P?(i.useProgram(P),M=P,!0):!1}const Xe={[wi]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};Xe[$h]=i.MIN,Xe[jh]=i.MAX;const it={[Zh]:i.ZERO,[Kh]:i.ONE,[Jh]:i.SRC_COLOR,[go]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(P,re,Y,me,oe,Q,ye,Oe,yt,rt){if(P===Xn){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),P!==Xh){if(P!==d||rt!==U){if((S!==wi||R!==wi)&&(i.blendEquation(i.FUNC_ADD),S=wi,R=wi),rt)switch(P){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",P);break}else switch(P){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",P);break}T=null,E=null,b=null,C=null,_.set(0,0,0),A=0,d=P,U=rt}return}oe=oe||re,Q=Q||Y,ye=ye||me,(re!==S||oe!==R)&&(i.blendEquationSeparate(Xe[re],Xe[oe]),S=re,R=oe),(Y!==T||me!==E||Q!==b||ye!==C)&&(i.blendFuncSeparate(it[Y],it[me],it[Q],it[ye]),T=Y,E=me,b=Q,C=ye),(Oe.equals(_)===!1||yt!==A)&&(i.blendColor(Oe.r,Oe.g,Oe.b,yt),_.copy(Oe),A=yt),d=P,U=!1}function We(P,re){P.side===Sn?Ae(i.CULL_FACE):se(i.CULL_FACE);let Y=P.side===Qt;re&&(Y=!Y),wt(Y),P.blending===_r&&P.transparent===!1?pt(Xn):pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),s.setMask(P.colorWrite);const me=P.stencilWrite;o.setTest(me),me&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),I(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(P){w!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),w=P)}function gt(P){P!==Hh?(se(i.CULL_FACE),P!==D&&(P===nc?i.cullFace(i.BACK):P===kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),D=P}function an(P){P!==H&&(B&&i.lineWidth(P),H=P)}function I(P,re,Y){P?(se(i.POLYGON_OFFSET_FILL),(X!==re||L!==Y)&&(X=re,L=Y,a.getReversed()&&(re=-re),i.polygonOffset(re,Y))):Ae(i.POLYGON_OFFSET_FILL)}function Rt(P){P?se(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function qe(P){P===void 0&&(P=i.TEXTURE0+G-1),te!==P&&(i.activeTexture(P),te=P)}function ut(P,re,Y){Y===void 0&&(te===null?Y=i.TEXTURE0+G-1:Y=te);let me=ve[Y];me===void 0&&(me={type:void 0,texture:void 0},ve[Y]=me),(me.type!==P||me.texture!==re)&&(te!==Y&&(i.activeTexture(Y),te=Y),i.bindTexture(P,re||ce[P]),me.type=P,me.texture=re)}function ue(){const P=ve[te];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function g(){try{i.texSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function O(){try{i.texSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function ne(){try{i.texStorage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function le(){try{i.texStorage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){Ze("WebGLState:",P)}}function Z(){try{i.texImage3D(...arguments)}catch(P){Ze("WebGLState:",P)}}function pe(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function _e(P,re){f[P]!==re&&(i.pixelStorei(P,re),f[P]=re)}function ae(P){Je.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Je.copy(P))}function ie(P){we.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),we.copy(P))}function De(P,re){let Y=c.get(re);Y===void 0&&(Y=new WeakMap,c.set(re,Y));let me=Y.get(P);me===void 0&&(me=i.getUniformBlockIndex(re,P.name),Y.set(P,me))}function ze(P,re){const me=c.get(re).get(P);l.get(re)!==me&&(i.uniformBlockBinding(re,me,P.__bindingPointIndex),l.set(re,me))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},te=null,ve={},h={},m=new WeakMap,x=[],M=null,p=!1,d=null,S=null,T=null,E=null,R=null,b=null,C=null,_=new Pe(0,0,0),A=0,U=!1,w=null,D=null,H=null,X=null,L=null,Je.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:Ae,bindFramebuffer:Ue,drawBuffers:Re,useProgram:mt,setBlending:pt,setMaterial:We,setFlipSided:wt,setCullFace:gt,setLineWidth:an,setPolygonOffset:I,setScissorTest:Rt,activeTexture:qe,bindTexture:ut,unbindTexture:ue,compressedTexImage2D:xt,compressedTexImage3D:y,texImage2D:q,texImage3D:Z,pixelStorei:_e,getParameter:pe,updateUBOMapping:De,uniformBlockBinding:ze,texStorage2D:ne,texStorage3D:le,texSubImage2D:g,texSubImage3D:O,compressedTexSubImage2D:j,compressedTexSubImage3D:ee,scissor:ae,viewport:ie,reset:et}}function d3(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,f=new Set;let h;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(y,g){return x?new OffscreenCanvas(y,g):Qr("canvas")}function p(y,g,O){let j=1;const ee=xt(y);if((ee.width>O||ee.height>O)&&(j=O/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const ne=Math.floor(j*ee.width),le=Math.floor(j*ee.height);h===void 0&&(h=M(ne,le));const q=g?M(ne,le):h;return q.width=ne,q.height=le,q.getContext("2d").drawImage(y,0,0,ne,le),Ce("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ne+"x"+le+")."),q}else return"data"in y&&Ce("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),y;return y}function d(y){return y.generateMipmaps}function S(y){i.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,g,O,j,ee,ne=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let le;j&&(le=e.get("EXT_texture_norm16"),le||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=g;if(g===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8),O===i.UNSIGNED_SHORT&&le&&(q=le.R16_EXT),O===i.SHORT&&le&&(q=le.R16_SNORM_EXT)),g===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),g===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8),O===i.UNSIGNED_SHORT&&le&&(q=le.RG16_EXT),O===i.SHORT&&le&&(q=le.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),g===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),g===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),g===i.RGB&&(O===i.UNSIGNED_SHORT&&le&&(q=le.RGB16_EXT),O===i.SHORT&&le&&(q=le.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),g===i.RGBA){const Z=ne?ia:Ke.getTransfer(ee);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Z===tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&le&&(q=le.RGBA16_EXT),O===i.SHORT&&le&&(q=le.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function R(y,g){let O;return y?g===null||g===Nn||g===Kr?O=i.DEPTH24_STENCIL8:g===En?O=i.DEPTH32F_STENCIL8:g===Zr&&(O=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Nn||g===Kr?O=i.DEPTH_COMPONENT24:g===En?O=i.DEPTH_COMPONENT32F:g===Zr&&(O=i.DEPTH_COMPONENT16),O}function b(y,g){return d(y)===!0||y.isFramebufferTexture&&y.minFilter!==Ot&&y.minFilter!==Xt?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function C(y){const g=y.target;g.removeEventListener("dispose",C),A(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function _(y){const g=y.target;g.removeEventListener("dispose",_),w(g)}function A(y){const g=n.get(y);if(g.__webglInit===void 0)return;const O=y.source,j=m.get(O);if(j){const ee=j[g.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(y),Object.keys(j).length===0&&m.delete(O)}n.remove(y)}function U(y){const g=n.get(y);i.deleteTexture(g.__webglTexture);const O=y.source,j=m.get(O);delete j[g.__cacheKey],a.memory.textures--}function w(y){const g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(g.__webglFramebuffer[j]))for(let ee=0;ee<g.__webglFramebuffer[j].length;ee++)i.deleteFramebuffer(g.__webglFramebuffer[j][ee]);else i.deleteFramebuffer(g.__webglFramebuffer[j]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[j])}else{if(Array.isArray(g.__webglFramebuffer))for(let j=0;j<g.__webglFramebuffer.length;j++)i.deleteFramebuffer(g.__webglFramebuffer[j]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let j=0;j<g.__webglColorRenderbuffer.length;j++)g.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[j]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const O=y.textures;for(let j=0,ee=O.length;j<ee;j++){const ne=n.get(O[j]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(y)}let D=0;function H(){D=0}function X(){return D}function L(y){D=y}function G(){const y=D;return y>=r.maxTextures&&Ce("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),D+=1,y}function B(y){const g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function K(y,g){const O=n.get(y);if(y.isVideoTexture&&ut(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&O.__version!==y.version){const j=y.image;if(j===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(O,y,g);return}}else y.isExternalTexture&&(O.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+g)}function J(y,g){const O=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&O.__version!==y.version){Ae(O,y,g);return}else y.isExternalTexture&&(O.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+g)}function te(y,g){const O=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&O.__version!==y.version){Ae(O,y,g);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+g)}function ve(y,g){const O=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&O.__version!==y.version){Ue(O,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+g)}const Me={[Js]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[To]:i.MIRRORED_REPEAT},ke={[Ot]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[cs]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},Je={[mf]:i.NEVER,[Mf]:i.ALWAYS,[gf]:i.LESS,[El]:i.LEQUAL,[_f]:i.EQUAL,[bl]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function we(y,g){if(g.type===En&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Xt||g.magFilter===Ca||g.magFilter===cs||g.magFilter===Li||g.minFilter===Xt||g.minFilter===Ca||g.minFilter===cs||g.minFilter===Li)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Me[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Me[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Me[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ke[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ke[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Je[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ot||g.minFilter!==cs&&g.minFilter!==Li||g.type===En&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function $(y,g){let O=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",C));const j=g.source;let ee=m.get(j);ee===void 0&&(ee={},m.set(j,ee));const ne=B(g);if(ne!==y.__cacheKey){ee[ne]===void 0&&(ee[ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[ne].usedTimes++;const le=ee[y.__cacheKey];le!==void 0&&(ee[y.__cacheKey].usedTimes--,le.usedTimes===0&&U(g)),y.__cacheKey=ne,y.__webglTexture=ee[ne].texture}return O}function ce(y,g,O){return Math.floor(Math.floor(y/O)/g)}function se(y,g,O,j){const ne=y.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,O,j,g.data);else{ne.sort((_e,ae)=>_e.start-ae.start);let le=0;for(let _e=1;_e<ne.length;_e++){const ae=ne[le],ie=ne[_e],De=ae.start+ae.count,ze=ce(ie.start,g.width,4),et=ce(ae.start,g.width,4);ie.start<=De+1&&ze===et&&ce(ie.start+ie.count-1,g.width,4)===ze?ae.count=Math.max(ae.count,ie.start+ie.count-ae.start):(++le,ne[le]=ie)}ne.length=le+1;const q=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let _e=0,ae=ne.length;_e<ae;_e++){const ie=ne[_e],De=Math.floor(ie.start/4),ze=Math.ceil(ie.count/4),et=De%g.width,P=Math.floor(De/g.width),re=ze,Y=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,et),t.pixelStorei(i.UNPACK_SKIP_ROWS,P),t.texSubImage2D(i.TEXTURE_2D,0,et,P,re,Y,O,j,g.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Ae(y,g,O){let j=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(j=i.TEXTURE_3D);const ee=$(y,g),ne=g.source;t.bindTexture(j,y.__webglTexture,i.TEXTURE0+O);const le=n.get(ne);if(ne.version!==le.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const Y=Ke.getPrimaries(Ke.workingColorSpace),me=g.colorSpace===li?null:Ke.getPrimaries(g.colorSpace),oe=g.colorSpace===li||Y===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let Z=p(g.image,!1,r.maxTextureSize);Z=ue(g,Z);const pe=s.convert(g.format,g.colorSpace),_e=s.convert(g.type);let ae=E(g.internalFormat,pe,_e,g.normalized,g.colorSpace,g.isVideoTexture);we(j,g);let ie;const De=g.mipmaps,ze=g.isVideoTexture!==!0,et=le.__version===void 0||ee===!0,P=ne.dataReady,re=b(g,Z);if(g.isDepthTexture)ae=R(g.format===Di,g.type),et&&(ze?t.texStorage2D(i.TEXTURE_2D,1,ae,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,ae,Z.width,Z.height,0,pe,_e,null));else if(g.isDataTexture)if(De.length>0){ze&&et&&t.texStorage2D(i.TEXTURE_2D,re,ae,De[0].width,De[0].height);for(let Y=0,me=De.length;Y<me;Y++)ie=De[Y],ze?P&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ie.width,ie.height,pe,_e,ie.data):t.texImage2D(i.TEXTURE_2D,Y,ae,ie.width,ie.height,0,pe,_e,ie.data);g.generateMipmaps=!1}else ze?(et&&t.texStorage2D(i.TEXTURE_2D,re,ae,Z.width,Z.height),P&&se(g,Z,pe,_e)):t.texImage2D(i.TEXTURE_2D,0,ae,Z.width,Z.height,0,pe,_e,Z.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ze&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,ae,De[0].width,De[0].height,Z.depth);for(let Y=0,me=De.length;Y<me;Y++)if(ie=De[Y],g.format!==bn)if(pe!==null)if(ze){if(P)if(g.layerUpdates.size>0){const oe=Oc(ie.width,ie.height,g.format,g.type);for(const Q of g.layerUpdates){const ye=ie.data.subarray(Q*oe/ie.data.BYTES_PER_ELEMENT,(Q+1)*oe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Q,ie.width,ie.height,1,pe,ye)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ie.width,ie.height,Z.depth,pe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ae,ie.width,ie.height,Z.depth,0,ie.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ie.width,ie.height,Z.depth,pe,_e,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,ae,ie.width,ie.height,Z.depth,0,pe,_e,ie.data)}else{ze&&et&&t.texStorage2D(i.TEXTURE_2D,re,ae,De[0].width,De[0].height);for(let Y=0,me=De.length;Y<me;Y++)ie=De[Y],g.format!==bn?pe!==null?ze?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ie.width,ie.height,pe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,ae,ie.width,ie.height,0,ie.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?P&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ie.width,ie.height,pe,_e,ie.data):t.texImage2D(i.TEXTURE_2D,Y,ae,ie.width,ie.height,0,pe,_e,ie.data)}else if(g.isDataArrayTexture)if(ze){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,ae,Z.width,Z.height,Z.depth),P)if(g.layerUpdates.size>0){const Y=Oc(Z.width,Z.height,g.format,g.type);for(const me of g.layerUpdates){const oe=Z.data.subarray(me*Y/Z.data.BYTES_PER_ELEMENT,(me+1)*Y/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,Z.width,Z.height,1,pe,_e,oe)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,pe,_e,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,Z.width,Z.height,Z.depth,0,pe,_e,Z.data);else if(g.isData3DTexture)ze?(et&&t.texStorage3D(i.TEXTURE_3D,re,ae,Z.width,Z.height,Z.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,pe,_e,Z.data)):t.texImage3D(i.TEXTURE_3D,0,ae,Z.width,Z.height,Z.depth,0,pe,_e,Z.data);else if(g.isFramebufferTexture){if(et)if(ze)t.texStorage2D(i.TEXTURE_2D,re,ae,Z.width,Z.height);else{let Y=Z.width,me=Z.height;for(let oe=0;oe<re;oe++)t.texImage2D(i.TEXTURE_2D,oe,ae,Y,me,0,pe,_e,null),Y>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){const Y=i.canvas;if(Y.hasAttribute("layoutsubtree")||Y.setAttribute("layoutsubtree","true"),Z.parentNode!==Y){Y.appendChild(Z),f.add(g),Y.onpaint=Oe=>{const yt=Oe.changedElements;for(const rt of f)yt.includes(rt.image)&&(rt.needsUpdate=!0)},Y.requestPaint();return}const me=0,oe=i.RGBA,Q=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,oe,Q,ye,Z),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(ze&&et){const Y=xt(De[0]);t.texStorage2D(i.TEXTURE_2D,re,ae,Y.width,Y.height)}for(let Y=0,me=De.length;Y<me;Y++)ie=De[Y],ze?P&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,pe,_e,ie):t.texImage2D(i.TEXTURE_2D,Y,ae,pe,_e,ie);g.generateMipmaps=!1}else if(ze){if(et){const Y=xt(Z);t.texStorage2D(i.TEXTURE_2D,re,ae,Y.width,Y.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,_e,Z)}else t.texImage2D(i.TEXTURE_2D,0,ae,pe,_e,Z);d(g)&&S(j),le.__version=ne.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Ue(y,g,O){if(g.image.length!==6)return;const j=$(y,g),ee=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+O);const ne=n.get(ee);if(ee.version!==ne.__version||j===!0){t.activeTexture(i.TEXTURE0+O);const le=Ke.getPrimaries(Ke.workingColorSpace),q=g.colorSpace===li?null:Ke.getPrimaries(g.colorSpace),Z=g.colorSpace===li||le===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const pe=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,ae=[];for(let Q=0;Q<6;Q++)!pe&&!_e?ae[Q]=p(g.image[Q],!0,r.maxCubemapSize):ae[Q]=_e?g.image[Q].image:g.image[Q],ae[Q]=ue(g,ae[Q]);const ie=ae[0],De=s.convert(g.format,g.colorSpace),ze=s.convert(g.type),et=E(g.internalFormat,De,ze,g.normalized,g.colorSpace),P=g.isVideoTexture!==!0,re=ne.__version===void 0||j===!0,Y=ee.dataReady;let me=b(g,ie);we(i.TEXTURE_CUBE_MAP,g);let oe;if(pe){P&&re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,et,ie.width,ie.height);for(let Q=0;Q<6;Q++){oe=ae[Q].mipmaps;for(let ye=0;ye<oe.length;ye++){const Oe=oe[ye];g.format!==bn?De!==null?P?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,Oe.width,Oe.height,De,Oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,et,Oe.width,Oe.height,0,Oe.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,Oe.width,Oe.height,De,ze,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,et,Oe.width,Oe.height,0,De,ze,Oe.data)}}}else{if(oe=g.mipmaps,P&&re){oe.length>0&&me++;const Q=xt(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,et,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(_e){P?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ae[Q].width,ae[Q].height,De,ze,ae[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,ae[Q].width,ae[Q].height,0,De,ze,ae[Q].data);for(let ye=0;ye<oe.length;ye++){const yt=oe[ye].image[Q].image;P?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,yt.width,yt.height,De,ze,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,et,yt.width,yt.height,0,De,ze,yt.data)}}else{P?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,ze,ae[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,De,ze,ae[Q]);for(let ye=0;ye<oe.length;ye++){const Oe=oe[ye];P?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,De,ze,Oe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,et,De,ze,Oe.image[Q])}}}d(g)&&S(i.TEXTURE_CUBE_MAP),ne.__version=ee.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Re(y,g,O,j,ee,ne){const le=s.convert(O.format,O.colorSpace),q=s.convert(O.type),Z=E(O.internalFormat,le,q,O.normalized,O.colorSpace),pe=n.get(g),_e=n.get(O);if(_e.__renderTarget=g,!pe.__hasExternalTextures){const ae=Math.max(1,g.width>>ne),ie=Math.max(1,g.height>>ne);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ne,Z,ae,ie,g.depth,0,le,q,null):t.texImage2D(ee,ne,Z,ae,ie,0,le,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),qe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ee,_e.__webglTexture,0,Rt(g)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ee,_e.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(y,g,O){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){const j=g.depthTexture,ee=j&&j.isDepthTexture?j.type:null,ne=R(g.stencilBuffer,ee),le=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;qe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(g),ne,g.width,g.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(g),ne,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ne,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,y)}else{const j=g.textures;for(let ee=0;ee<j.length;ee++){const ne=j[ee],le=s.convert(ne.format,ne.colorSpace),q=s.convert(ne.type),Z=E(ne.internalFormat,le,q,ne.normalized,ne.colorSpace);qe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(g),Z,g.width,g.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(g),Z,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Z,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(y,g,O){const j=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(g.depthTexture);if(ee.__renderTarget=g,(!ee.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),j){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,g.depthTexture.addEventListener("dispose",C)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),we(i.TEXTURE_CUBE_MAP,g.depthTexture);const pe=s.convert(g.depthTexture.format),_e=s.convert(g.depthTexture.type);let ae;g.depthTexture.format===$n?ae=i.DEPTH_COMPONENT24:g.depthTexture.format===Di&&(ae=i.DEPTH24_STENCIL8);for(let ie=0;ie<6;ie++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ae,g.width,g.height,0,pe,_e,null)}}else K(g.depthTexture,0);const ne=ee.__webglTexture,le=Rt(g),q=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,Z=g.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===$n)qe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,q,ne,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Z,q,ne,0);else if(g.depthTexture.format===Di)qe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,q,ne,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Z,q,ne,0);else throw new Error("Unknown depthTexture format")}function it(y){const g=n.get(y),O=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){const j=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),j){const ee=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),g.__depthDisposeCallback=ee}g.__boundDepthTexture=j}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)Xe(g.__webglFramebuffer[j],y,j);else{const j=y.texture.mipmaps;j&&j.length>0?Xe(g.__webglFramebuffer[0],y,0):Xe(g.__webglFramebuffer,y,0)}else if(O){g.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[j]),g.__webglDepthbuffer[j]===void 0)g.__webglDepthbuffer[j]=i.createRenderbuffer(),mt(g.__webglDepthbuffer[j],y,!1);else{const ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ne)}}else{const j=y.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),mt(g.__webglDepthbuffer,y,!1);else{const ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(y,g,O){const j=n.get(y);g!==void 0&&Re(j.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&it(y)}function We(y){const g=y.texture,O=n.get(y),j=n.get(g);y.addEventListener("dispose",_);const ee=y.textures,ne=y.isWebGLCubeRenderTarget===!0,le=ee.length>1;if(le||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=g.version,a.memory.textures++),ne){O.__webglFramebuffer=[];for(let q=0;q<6;q++)if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer[q]=[];for(let Z=0;Z<g.mipmaps.length;Z++)O.__webglFramebuffer[q][Z]=i.createFramebuffer()}else O.__webglFramebuffer[q]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer=[];for(let q=0;q<g.mipmaps.length;q++)O.__webglFramebuffer[q]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(le)for(let q=0,Z=ee.length;q<Z;q++){const pe=n.get(ee[q]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&qe(y)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let q=0;q<ee.length;q++){const Z=ee[q];O.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const pe=s.convert(Z.format,Z.colorSpace),_e=s.convert(Z.type),ae=E(Z.internalFormat,pe,_e,Z.normalized,Z.colorSpace,y.isXRRenderTarget===!0),ie=Rt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,O.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(O.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),we(i.TEXTURE_CUBE_MAP,g);for(let q=0;q<6;q++)if(g.mipmaps&&g.mipmaps.length>0)for(let Z=0;Z<g.mipmaps.length;Z++)Re(O.__webglFramebuffer[q][Z],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Z);else Re(O.__webglFramebuffer[q],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);d(g)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){for(let q=0,Z=ee.length;q<Z;q++){const pe=ee[q],_e=n.get(pe);let ae=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ae=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,_e.__webglTexture),we(ae,pe),Re(O.__webglFramebuffer,y,pe,i.COLOR_ATTACHMENT0+q,ae,0),d(pe)&&S(ae)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,j.__webglTexture),we(q,g),g.mipmaps&&g.mipmaps.length>0)for(let Z=0;Z<g.mipmaps.length;Z++)Re(O.__webglFramebuffer[Z],y,g,i.COLOR_ATTACHMENT0,q,Z);else Re(O.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,q,0);d(g)&&S(q),t.unbindTexture()}y.depthBuffer&&it(y)}function wt(y){const g=y.textures;for(let O=0,j=g.length;O<j;O++){const ee=g[O];if(d(ee)){const ne=T(y),le=n.get(ee).__webglTexture;t.bindTexture(ne,le),S(ne),t.unbindTexture()}}}const gt=[],an=[];function I(y){if(y.samples>0){if(qe(y)===!1){const g=y.textures,O=y.width,j=y.height;let ee=i.COLOR_BUFFER_BIT;const ne=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(y),q=g.length>1;if(q)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer);const Z=y.texture.mipmaps;Z&&Z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);const _e=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,ee,i.NEAREST),l===!0&&(gt.length=0,an.length=0,gt.push(i.COLOR_ATTACHMENT0+pe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(gt.push(ne),an.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,an)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,le.__webglColorRenderbuffer[pe]);const _e=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Rt(y){return Math.min(r.maxSamples,y.samples)}function qe(y){const g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ut(y){const g=a.render.frame;u.get(y)!==g&&(u.set(y,g),y.update())}function ue(y,g){const O=y.colorSpace,j=y.format,ee=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||O!==na&&O!==li&&(Ke.getTransfer(O)===tt?(j!==bn||ee!==rn)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",O)),g}function xt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.getTextureUnits=X,this.setTextureUnits=L,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=te,this.setTextureCube=ve,this.rebindTextures=pt,this.setupRenderTarget=We,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function p3(i,e){function t(n,r=li){let s;const a=Ke.getTransfer(r);if(n===rn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Uu)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===bn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Gs||n===Vs||n===Hs||n===ks)if(a===tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===wo||n===Ro||n===Co)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ao)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===Do||n===Io||n===Uo||n===Qs||n===No)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Po||n===Lo)return a===tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Do)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Io)return s.COMPRESSED_R11_EAC;if(n===Uo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Qs)return s.COMPRESSED_RG11_EAC;if(n===No)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fo||n===Oo||n===Bo||n===zo||n===Go||n===Vo||n===Ho||n===ko||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===jo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Fo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Ko||n===Jo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Zo)return a===tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===el||n===ea||n===tl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===el)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const m3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g3=`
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

}`;class _3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:m3,fragmentShader:g3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x3 extends Hi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,x=null;const M=typeof XRWebGLBinding<"u",p=new _3,d={},S=t.getContextAttributes();let T=null,E=null;const R=[],b=[],C=new Ie;let _=null;const A=new pn;A.viewport=new St;const U=new pn;U.viewport=new St;const w=[A,U],D=new wd;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=R[$];return ce===void 0&&(ce=new Na,R[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=R[$];return ce===void 0&&(ce=new Na,R[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=R[$];return ce===void 0&&(ce=new Na,R[$]=ce),ce.getHandSpace()};function L($){const ce=b.indexOf($.inputSource);if(ce===-1)return;const se=R[ce];se!==void 0&&(se.update($.inputSource,$.frame,c||a),se.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",B);for(let $=0;$<R.length;$++){const ce=b[$];ce!==null&&(b[$]=null,R[$].disconnect(ce))}H=null,X=null,p.reset();for(const $ in d)delete d[$];e.setRenderTarget(T),m=null,h=null,f=null,r=null,E=null,we.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",G),r.addEventListener("inputsourceschange",B),S.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ae=null,Ue=null;S.depth&&(Ue=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?Di:$n,Ae=S.stencil?Kr:Nn);const Re={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Re),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new Tn(h.textureWidth,h.textureHeight,{format:bn,type:rn,depthTexture:new Vi(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Tn(m.framebufferWidth,m.framebufferHeight,{format:bn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),we.setContext(r),we.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B($){for(let ce=0;ce<$.removed.length;ce++){const se=$.removed[ce],Ae=b.indexOf(se);Ae>=0&&(b[Ae]=null,R[Ae].disconnect(se))}for(let ce=0;ce<$.added.length;ce++){const se=$.added[ce];let Ae=b.indexOf(se);if(Ae===-1){for(let Re=0;Re<R.length;Re++)if(Re>=b.length){b.push(se),Ae=Re;break}else if(b[Re]===null){b[Re]=se,Ae=Re;break}if(Ae===-1)break}const Ue=R[Ae];Ue&&Ue.connect(se)}}const K=new F,J=new F;function te($,ce,se){K.setFromMatrixPosition(ce.matrixWorld),J.setFromMatrixPosition(se.matrixWorld);const Ae=K.distanceTo(J),Ue=ce.projectionMatrix.elements,Re=se.projectionMatrix.elements,mt=Ue[14]/(Ue[10]-1),Xe=Ue[14]/(Ue[10]+1),it=(Ue[9]+1)/Ue[5],pt=(Ue[9]-1)/Ue[5],We=(Ue[8]-1)/Ue[0],wt=(Re[8]+1)/Re[0],gt=mt*We,an=mt*wt,I=Ae/(-We+wt),Rt=I*-We;if(ce.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Rt),$.translateZ(I),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ue[10]===-1)$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const qe=mt+I,ut=Xe+I,ue=gt-Rt,xt=an+(Ae-Rt),y=it*Xe/ut*qe,g=pt*Xe/ut*qe;$.projectionMatrix.makePerspective(ue,xt,y,g,qe,ut),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ve($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ce=$.near,se=$.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(se=p.depthFar)),D.near=U.near=A.near=ce,D.far=U.far=A.far=se,(H!==D.near||X!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,X=D.far),D.layers.mask=$.layers.mask|6,A.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Ae=$.parent,Ue=D.cameras;ve(D,Ae);for(let Re=0;Re<Ue.length;Re++)ve(Ue[Re],Ae);Ue.length===2?te(D,A,U):D.projectionMatrix.copy(A.projectionMatrix),Me($,D,Ae)};function Me($,ce,se){se===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=es*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function($){return d[$]};let ke=null;function Je($,ce){if(u=ce.getViewerPose(c||a),x=ce,u!==null){const se=u.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let Ae=!1;se.length!==D.cameras.length&&(D.cameras.length=0,Ae=!0);for(let Xe=0;Xe<se.length;Xe++){const it=se[Xe];let pt=null;if(m!==null)pt=m.getViewport(it);else{const wt=f.getViewSubImage(h,it);pt=wt.viewport,Xe===0&&(e.setRenderTargetTextures(E,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(E))}let We=w[Xe];We===void 0&&(We=new pn,We.layers.enable(Xe),We.viewport=new St,w[Xe]=We),We.matrix.fromArray(it.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(it.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(pt.x,pt.y,pt.width,pt.height),Xe===0&&(D.matrix.copy(We.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ae===!0&&D.cameras.push(We)}const Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){f=n.getBinding();const Xe=f.getDepthInformation(se[0]);Xe&&Xe.isValid&&Xe.texture&&p.init(Xe,r.renderState)}if(Ue&&Ue.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Xe=0;Xe<se.length;Xe++){const it=se[Xe].camera;if(it){let pt=d[it];pt||(pt=new Qu,d[it]=pt);const We=f.getCameraImage(it);pt.sourceTexture=We}}}}for(let se=0;se<R.length;se++){const Ae=b[se],Ue=R[se];Ae!==null&&Ue!==void 0&&Ue.update(Ae,ce,c||a)}ke&&ke($,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),x=null}const we=new ah;we.setAnimationLoop(Je),this.setAnimationLoop=function($){ke=$},this.dispose=function(){}}}const v3=new dt,dh=new Fe;dh.set(-1,0,0,0,1,0,0,0,1);function M3(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,eh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,S,T,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(p,d):d.isMeshLambertMaterial?(s(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(p,d),f(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,E)):d.isMeshMatcapMaterial?(s(p,d),x(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),M(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,S,T):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Qt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Qt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const S=e.get(d),T=S.envMap,E=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(v3.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dh),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,S,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=T*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function M(p,d){const S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function S3(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){const E=T.program;n.uniformBlockBinding(S,E)}function c(S,T){let E=r[S.id];E===void 0&&(x(S),E=u(S),r[S.id]=E,S.addEventListener("dispose",p));const R=T.program;n.updateUBOMapping(S,R);const b=e.render.frame;s[S.id]!==b&&(h(S),s[S.id]=b)}function u(S){const T=f();S.__bindingPointIndex=T;const E=i.createBuffer(),R=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,E),E}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const T=r[S.id],E=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,C=E.length;b<C;b++){const _=Array.isArray(E[b])?E[b]:[E[b]];for(let A=0,U=_.length;A<U;A++){const w=_[A];if(m(w,b,A,R)===!0){const D=w.__offset,H=Array.isArray(w.value)?w.value:[w.value];let X=0;for(let L=0;L<H.length;L++){const G=H[L],B=M(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,D+X,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):ArrayBuffer.isView(G)?w.__data.set(new G.constructor(G.buffer,G.byteOffset,w.__data.length)):(G.toArray(w.__data,X),X+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,T,E,R){const b=S.value,C=T+"_"+E;if(R[C]===void 0)return typeof b=="number"||typeof b=="boolean"?R[C]=b:ArrayBuffer.isView(b)?R[C]=b.slice():R[C]=b.clone(),!0;{const _=R[C];if(typeof b=="number"||typeof b=="boolean"){if(_!==b)return R[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(_.equals(b)===!1)return _.copy(b),!0}}return!1}function x(S){const T=S.uniforms;let E=0;const R=16;for(let C=0,_=T.length;C<_;C++){const A=Array.isArray(T[C])?T[C]:[T[C]];for(let U=0,w=A.length;U<w;U++){const D=A[U],H=Array.isArray(D.value)?D.value:[D.value];for(let X=0,L=H.length;X<L;X++){const G=H[X],B=M(G),K=E%R,J=K%B.boundary,te=K+J;E+=J,te!==0&&R-te<B.storage&&(E+=R-te),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=B.storage}}}const b=E%R;return b>0&&(E+=R-b),S.__size=E,S.__cache={},this}function M(S){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",S),T}function p(S){const T=S.target;T.removeEventListener("dispose",p);const E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function d(){for(const S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}const y3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pn=null;function E3(){return Pn===null&&(Pn=new Zu(y3,16,16,Gi,Fn),Pn.name="DFG_LUT",Pn.minFilter=Xt,Pn.magFilter=Xt,Pn.wrapS=Wn,Pn.wrapT=Wn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}class b3{constructor(e={}){const{canvas:t=yf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=rn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;const M=m,p=new Set([yl,Sl,Ml]),d=new Set([rn,Nn,Zr,Kr,_l,xl]),S=new Uint32Array(4),T=new Int32Array(4),E=new F;let R=null,b=null;const C=[],_=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let w=!1,D=null;this._outputColorSpace=un;let H=0,X=0,L=null,G=-1,B=null;const K=new St,J=new St;let te=null;const ve=new Pe(0);let Me=0,ke=t.width,Je=t.height,we=1,$=null,ce=null;const se=new St(0,0,ke,Je),Ae=new St(0,0,ke,Je);let Ue=!1;const Re=new Pl;let mt=!1,Xe=!1;const it=new dt,pt=new F,We=new St,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function an(){return L===null?we:1}let I=n;function Rt(v,N){return t.getContext(v,N)}try{const v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pl}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),I===null){const N="webgl2";if(I=Rt(N,v),I===null)throw Rt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Ze("WebGLRenderer: "+v.message),v}let qe,ut,ue,xt,y,g,O,j,ee,ne,le,q,Z,pe,_e,ae,ie,De,ze,et,P,re,Y;function me(){qe=new E0(I),qe.init(),P=new p3(I,qe),ut=new m0(I,qe,e,P),ue=new f3(I,qe),ut.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),xt=new A0(I),y=new J1,g=new d3(I,qe,ue,y,ut,P,xt),O=new y0(U),j=new Pd(I),re=new d0(I,j),ee=new b0(I,j,xt,re),ne=new R0(I,ee,j,re,xt),De=new w0(I,ut,g),_e=new g0(y),le=new K1(U,O,qe,ut,re,_e),q=new M3(U,y),Z=new e3,pe=new a3(qe),ie=new f0(U,O,ue,ne,x,l),ae=new h3(U,ne,ut),Y=new S3(I,xt,ut,ue),ze=new p0(I,qe,xt),et=new T0(I,qe,xt),xt.programs=le.programs,U.capabilities=ut,U.extensions=qe,U.properties=y,U.renderLists=Z,U.shadowMap=ae,U.state=ue,U.info=xt}me(),M!==rn&&(A=new P0(M,t.width,t.height,r,s));const oe=new x3(U,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const v=qe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=qe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(v){v!==void 0&&(we=v,this.setSize(ke,Je,!1))},this.getSize=function(v){return v.set(ke,Je)},this.setSize=function(v,N,W=!0){if(oe.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=v,Je=N,t.width=Math.floor(v*we),t.height=Math.floor(N*we),W===!0&&(t.style.width=v+"px",t.style.height=N+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(ke*we,Je*we).floor()},this.setDrawingBufferSize=function(v,N,W){ke=v,Je=N,we=W,t.width=Math.floor(v*W),t.height=Math.floor(N*W),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(M===rn){Ze("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Ce("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(K)},this.getViewport=function(v){return v.copy(se)},this.setViewport=function(v,N,W,z){v.isVector4?se.set(v.x,v.y,v.z,v.w):se.set(v,N,W,z),ue.viewport(K.copy(se).multiplyScalar(we).round())},this.getScissor=function(v){return v.copy(Ae)},this.setScissor=function(v,N,W,z){v.isVector4?Ae.set(v.x,v.y,v.z,v.w):Ae.set(v,N,W,z),ue.scissor(J.copy(Ae).multiplyScalar(we).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(v){ue.setScissorTest(Ue=v)},this.setOpaqueSort=function(v){$=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,W=!0){let z=0;if(v){let V=!1;if(L!==null){const de=L.texture.format;V=p.has(de)}if(V){const de=L.texture.type,xe=d.has(de),fe=ie.getClearColor(),Se=ie.getClearAlpha(),Ee=fe.r,Be=fe.g,Ve=fe.b;xe?(S[0]=Ee,S[1]=Be,S[2]=Ve,S[3]=Se,I.clearBufferuiv(I.COLOR,0,S)):(T[0]=Ee,T[1]=Be,T[2]=Ve,T[3]=Se,I.clearBufferiv(I.COLOR,0,T))}else z|=I.COLOR_BUFFER_BIT}N&&(z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),D=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ie.dispose(),Z.dispose(),pe.dispose(),y.dispose(),O.dispose(),ne.dispose(),re.dispose(),Y.dispose(),le.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",$l),oe.removeEventListener("sessionend",jl),_i.stop()};function Q(v){v.preventDefault(),ra("WebGLRenderer: Context Lost."),w=!0}function ye(){ra("WebGLRenderer: Context Restored."),w=!1;const v=xt.autoReset,N=ae.enabled,W=ae.autoUpdate,z=ae.needsUpdate,V=ae.type;me(),xt.autoReset=v,ae.enabled=N,ae.autoUpdate=W,ae.needsUpdate=z,ae.type=V}function Oe(v){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function yt(v){const N=v.target;N.removeEventListener("dispose",yt),rt(N)}function rt(v){Bn(v),y.remove(v)}function Bn(v){const N=y.get(v).programs;N!==void 0&&(N.forEach(function(W){le.releaseProgram(W)}),v.isShaderMaterial&&le.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,W,z,V,de){N===null&&(N=wt);const xe=V.isMesh&&V.matrixWorld.determinant()<0,fe=Fh(v,N,W,z,V);ue.setMaterial(z,xe);let Se=W.index,Ee=1;if(z.wireframe===!0){if(Se=ee.getWireframeAttribute(W),Se===void 0)return;Ee=2}const Be=W.drawRange,Ve=W.attributes.position;let be=Be.start*Ee,st=(Be.start+Be.count)*Ee;de!==null&&(be=Math.max(be,de.start*Ee),st=Math.min(st,(de.start+de.count)*Ee)),Se!==null?(be=Math.max(be,0),st=Math.min(st,Se.count)):Ve!=null&&(be=Math.max(be,0),st=Math.min(st,Ve.count));const Et=st-be;if(Et<0||Et===1/0)return;re.setup(V,z,fe,W,Se);let vt,ot=ze;if(Se!==null&&(vt=j.get(Se),ot=et,ot.setIndex(vt)),V.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*an()),ot.setMode(I.LINES)):ot.setMode(I.TRIANGLES);else if(V.isLine){let zt=z.linewidth;zt===void 0&&(zt=1),ue.setLineWidth(zt*an()),V.isLineSegments?ot.setMode(I.LINES):V.isLineLoop?ot.setMode(I.LINE_LOOP):ot.setMode(I.LINE_STRIP)}else V.isPoints?ot.setMode(I.POINTS):V.isSprite&&ot.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const zt=V._multiDrawStarts,ge=V._multiDrawCounts,on=V._multiDrawCount,Qe=Se?j.get(Se).bytesPerElement:1,fn=y.get(z).currentProgram.getUniforms();for(let Rn=0;Rn<on;Rn++)fn.setValue(I,"_gl_DrawID",Rn),ot.render(zt[Rn]/Qe,ge[Rn])}else if(V.isInstancedMesh)ot.renderInstances(be,Et,V.count);else if(W.isInstancedBufferGeometry){const zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ge=Math.min(W.instanceCount,zt);ot.renderInstances(be,Et,ge)}else ot.render(be,Et)};function wn(v,N,W){v.transparent===!0&&v.side===Sn&&v.forceSinglePass===!1?(v.side=Qt,v.needsUpdate=!0,ls(v,N,W),v.side=mi,v.needsUpdate=!0,ls(v,N,W),v.side=Sn):ls(v,N,W)}this.compile=function(v,N,W=null){W===null&&(W=v),b=pe.get(W),b.init(N),_.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),v!==W&&v.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights();const z=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const de=V.material;if(de)if(Array.isArray(de))for(let xe=0;xe<de.length;xe++){const fe=de[xe];wn(fe,W,V),z.add(fe)}else wn(de,W,V),z.add(de)}),b=_.pop(),z},this.compileAsync=function(v,N,W=null){const z=this.compile(v,N,W);return new Promise(V=>{function de(){if(z.forEach(function(xe){y.get(xe).currentProgram.isReady()&&z.delete(xe)}),z.size===0){V(v);return}setTimeout(de,10)}qe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Ta=null;function Uh(v){Ta&&Ta(v)}function $l(){_i.stop()}function jl(){_i.start()}const _i=new ah;_i.setAnimationLoop(Uh),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(v){Ta=v,oe.setAnimationLoop(v),v===null?_i.stop():_i.start()},oe.addEventListener("sessionstart",$l),oe.addEventListener("sessionend",jl),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;D!==null&&D.renderStart(v,N);const W=oe.enabled===!0&&oe.isPresenting===!0,z=A!==null&&(L===null||W)&&A.begin(U,L);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(N),N=oe.getCamera()),v.isScene===!0&&v.onBeforeRender(U,v,N,L),b=pe.get(v,_.length),b.init(N),b.state.textureUnits=g.getTextureUnits(),_.push(b),it.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Re.setFromProjectionMatrix(it,In,N.reversedDepth),Xe=this.localClippingEnabled,mt=_e.init(this.clippingPlanes,Xe),R=Z.get(v,C.length),R.init(),C.push(R),oe.enabled===!0&&oe.isPresenting===!0){const xe=U.xr.getDepthSensingMesh();xe!==null&&Aa(xe,N,-1/0,U.sortObjects)}Aa(v,N,0,U.sortObjects),R.finish(),U.sortObjects===!0&&R.sort($,ce),gt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,gt&&ie.addToRenderList(R,v),this.info.render.frame++,mt===!0&&_e.beginShadows();const V=b.state.shadowsArray;if(ae.render(V,v,N),mt===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(z&&A.hasRenderPass())===!1){const xe=R.opaque,fe=R.transmissive;if(b.setupLights(),N.isArrayCamera){const Se=N.cameras;if(fe.length>0)for(let Ee=0,Be=Se.length;Ee<Be;Ee++){const Ve=Se[Ee];Kl(xe,fe,v,Ve)}gt&&ie.render(v);for(let Ee=0,Be=Se.length;Ee<Be;Ee++){const Ve=Se[Ee];Zl(R,v,Ve,Ve.viewport)}}else fe.length>0&&Kl(xe,fe,v,N),gt&&ie.render(v),Zl(R,v,N)}L!==null&&X===0&&(g.updateMultisampleRenderTarget(L),g.updateRenderTargetMipmap(L)),z&&A.end(U),v.isScene===!0&&v.onAfterRender(U,v,N),re.resetDefaultState(),G=-1,B=null,_.pop(),_.length>0?(b=_[_.length-1],g.setTextureUnits(b.state.textureUnits),mt===!0&&_e.setGlobalState(U.clippingPlanes,b.state.camera)):b=null,C.pop(),C.length>0?R=C[C.length-1]:R=null,D!==null&&D.renderEnd()};function Aa(v,N,W,z){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)W=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLightProbeGrid)b.pushLightProbeGrid(v);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Re.intersectsSprite(v)){z&&We.setFromMatrixPosition(v.matrixWorld).applyMatrix4(it);const xe=ne.update(v),fe=v.material;fe.visible&&R.push(v,xe,fe,W,We.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Re.intersectsObject(v))){const xe=ne.update(v),fe=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),We.copy(v.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),We.copy(xe.boundingSphere.center)),We.applyMatrix4(v.matrixWorld).applyMatrix4(it)),Array.isArray(fe)){const Se=xe.groups;for(let Ee=0,Be=Se.length;Ee<Be;Ee++){const Ve=Se[Ee],be=fe[Ve.materialIndex];be&&be.visible&&R.push(v,xe,be,W,We.z,Ve)}}else fe.visible&&R.push(v,xe,fe,W,We.z,null)}}const de=v.children;for(let xe=0,fe=de.length;xe<fe;xe++)Aa(de[xe],N,W,z)}function Zl(v,N,W,z){const{opaque:V,transmissive:de,transparent:xe}=v;b.setupLightsView(W),mt===!0&&_e.setGlobalState(U.clippingPlanes,W),z&&ue.viewport(K.copy(z)),V.length>0&&os(V,N,W),de.length>0&&os(de,N,W),xe.length>0&&os(xe,N,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Kl(v,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){const be=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new Tn(1,1,{generateMipmaps:!0,type:be?Fn:rn,minFilter:Li,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const de=b.state.transmissionRenderTarget[z.id],xe=z.viewport||K;de.setSize(xe.z*U.transmissionResolutionScale,xe.w*U.transmissionResolutionScale);const fe=U.getRenderTarget(),Se=U.getActiveCubeFace(),Ee=U.getActiveMipmapLevel();U.setRenderTarget(de),U.getClearColor(ve),Me=U.getClearAlpha(),Me<1&&U.setClearColor(16777215,.5),U.clear(),gt&&ie.render(W);const Be=U.toneMapping;U.toneMapping=Un;const Ve=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),mt===!0&&_e.setGlobalState(U.clippingPlanes,z),os(v,W,z),g.updateMultisampleRenderTarget(de),g.updateRenderTargetMipmap(de),qe.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let st=0,Et=N.length;st<Et;st++){const vt=N[st],{object:ot,geometry:zt,material:ge,group:on}=vt;if(ge.side===Sn&&ot.layers.test(z.layers)){const Qe=ge.side;ge.side=Qt,ge.needsUpdate=!0,Jl(ot,W,z,zt,ge,on),ge.side=Qe,ge.needsUpdate=!0,be=!0}}be===!0&&(g.updateMultisampleRenderTarget(de),g.updateRenderTargetMipmap(de))}U.setRenderTarget(fe,Se,Ee),U.setClearColor(ve,Me),Ve!==void 0&&(z.viewport=Ve),U.toneMapping=Be}function os(v,N,W){const z=N.isScene===!0?N.overrideMaterial:null;for(let V=0,de=v.length;V<de;V++){const xe=v[V],{object:fe,geometry:Se,group:Ee}=xe;let Be=xe.material;Be.allowOverride===!0&&z!==null&&(Be=z),fe.layers.test(W.layers)&&Jl(fe,N,W,Se,Be,Ee)}}function Jl(v,N,W,z,V,de){v.onBeforeRender(U,N,W,z,V,de),v.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(U,N,W,z,v,de),V.transparent===!0&&V.side===Sn&&V.forceSinglePass===!1?(V.side=Qt,V.needsUpdate=!0,U.renderBufferDirect(W,N,z,V,v,de),V.side=mi,V.needsUpdate=!0,U.renderBufferDirect(W,N,z,V,v,de),V.side=Sn):U.renderBufferDirect(W,N,z,V,v,de),v.onAfterRender(U,N,W,z,V,de)}function ls(v,N,W){N.isScene!==!0&&(N=wt);const z=y.get(v),V=b.state.lights,de=b.state.shadowsArray,xe=V.state.version,fe=le.getParameters(v,V.state,de,N,W,b.state.lightProbeGridArray),Se=le.getProgramCacheKey(fe);let Ee=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;const Be=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=O.get(v.envMap||z.environment,Be),z.envMapRotation=z.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,Ee===void 0&&(v.addEventListener("dispose",yt),Ee=new Map,z.programs=Ee);let Ve=Ee.get(Se);if(Ve!==void 0){if(z.currentProgram===Ve&&z.lightsStateVersion===xe)return ec(v,fe),Ve}else fe.uniforms=le.getUniforms(v),D!==null&&v.isNodeMaterial&&D.build(v,W,fe),v.onBeforeCompile(fe,U),Ve=le.acquireProgram(fe,Se),Ee.set(Se,Ve),z.uniforms=fe.uniforms;const be=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(be.clippingPlanes=_e.uniform),ec(v,fe),z.needsLights=Bh(v),z.lightsStateVersion=xe,z.needsLights&&(be.ambientLightColor.value=V.state.ambient,be.lightProbe.value=V.state.probe,be.directionalLights.value=V.state.directional,be.directionalLightShadows.value=V.state.directionalShadow,be.spotLights.value=V.state.spot,be.spotLightShadows.value=V.state.spotShadow,be.rectAreaLights.value=V.state.rectArea,be.ltc_1.value=V.state.rectAreaLTC1,be.ltc_2.value=V.state.rectAreaLTC2,be.pointLights.value=V.state.point,be.pointLightShadows.value=V.state.pointShadow,be.hemisphereLights.value=V.state.hemi,be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,be.spotLightMatrix.value=V.state.spotLightMatrix,be.spotLightMap.value=V.state.spotLightMap,be.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=b.state.lightProbeGridArray.length>0,z.currentProgram=Ve,z.uniformsList=null,Ve}function Ql(v){if(v.uniformsList===null){const N=v.currentProgram.getUniforms();v.uniformsList=Ws.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function ec(v,N){const W=y.get(v);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Nh(v,N){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;E.setFromMatrixPosition(N.matrixWorld);for(let W=0,z=v.length;W<z;W++){const V=v[W];if(V.texture!==null&&V.boundingBox.containsPoint(E))return V}return null}function Fh(v,N,W,z,V){N.isScene!==!0&&(N=wt),g.resetTextureUnits();const de=N.fog,xe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,fe=L===null?U.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ke.workingColorSpace,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ee=O.get(z.envMap||xe,Se),Be=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!W.morphAttributes.position,st=!!W.morphAttributes.normal,Et=!!W.morphAttributes.color;let vt=Un;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(vt=U.toneMapping);const ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,zt=ot!==void 0?ot.length:0,ge=y.get(z),on=b.state.lights;if(mt===!0&&(Xe===!0||v!==B)){const ht=v===B&&z.id===G;_e.setState(z,v,ht)}let Qe=!1;z.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==on.state.version||ge.outputColorSpace!==fe||V.isBatchedMesh&&ge.batching===!1||!V.isBatchedMesh&&ge.batching===!0||V.isBatchedMesh&&ge.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ge.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ge.instancing===!1||!V.isInstancedMesh&&ge.instancing===!0||V.isSkinnedMesh&&ge.skinning===!1||!V.isSkinnedMesh&&ge.skinning===!0||V.isInstancedMesh&&ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ge.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ge.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ge.instancingMorph===!1&&V.morphTexture!==null||ge.envMap!==Ee||z.fog===!0&&ge.fog!==de||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==_e.numPlanes||ge.numIntersection!==_e.numIntersection)||ge.vertexAlphas!==Be||ge.vertexTangents!==Ve||ge.morphTargets!==be||ge.morphNormals!==st||ge.morphColors!==Et||ge.toneMapping!==vt||ge.morphTargetsCount!==zt||!!ge.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Qe=!0):(Qe=!0,ge.__version=z.version);let fn=ge.currentProgram;Qe===!0&&(fn=ls(z,N,V),D&&z.isNodeMaterial&&D.onUpdateProgram(z,fn,ge));let Rn=!1,Jn=!1,qi=!1;const lt=fn.getUniforms(),bt=ge.uniforms;if(ue.useProgram(fn.program)&&(Rn=!0,Jn=!0,qi=!0),z.id!==G&&(G=z.id,Jn=!0),ge.needsLights){const ht=Nh(b.state.lightProbeGridArray,V);ge.lightProbeGrid!==ht&&(ge.lightProbeGrid=ht,Jn=!0)}if(Rn||B!==v){ue.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),lt.setValue(I,"projectionMatrix",v.projectionMatrix),lt.setValue(I,"viewMatrix",v.matrixWorldInverse);const ei=lt.map.cameraPosition;ei!==void 0&&ei.setValue(I,pt.setFromMatrixPosition(v.matrixWorld)),ut.logarithmicDepthBuffer&&lt.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&lt.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),B!==v&&(B=v,Jn=!0,qi=!0)}if(ge.needsLights&&(on.state.directionalShadowMap.length>0&&lt.setValue(I,"directionalShadowMap",on.state.directionalShadowMap,g),on.state.spotShadowMap.length>0&&lt.setValue(I,"spotShadowMap",on.state.spotShadowMap,g),on.state.pointShadowMap.length>0&&lt.setValue(I,"pointShadowMap",on.state.pointShadowMap,g)),V.isSkinnedMesh){lt.setOptional(I,V,"bindMatrix"),lt.setOptional(I,V,"bindMatrixInverse");const ht=V.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),lt.setValue(I,"boneTexture",ht.boneTexture,g))}V.isBatchedMesh&&(lt.setOptional(I,V,"batchingTexture"),lt.setValue(I,"batchingTexture",V._matricesTexture,g),lt.setOptional(I,V,"batchingIdTexture"),lt.setValue(I,"batchingIdTexture",V._indirectTexture,g),lt.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&lt.setValue(I,"batchingColorTexture",V._colorsTexture,g));const Qn=W.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&De.update(V,W,fn),(Jn||ge.receiveShadow!==V.receiveShadow)&&(ge.receiveShadow=V.receiveShadow,lt.setValue(I,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(bt.envMapIntensity.value=N.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=E3()),Jn){if(lt.setValue(I,"toneMappingExposure",U.toneMappingExposure),ge.needsLights&&Oh(bt,qi),de&&z.fog===!0&&q.refreshFogUniforms(bt,de),q.refreshMaterialUniforms(bt,z,we,Je,b.state.transmissionRenderTarget[v.id]),ge.needsLights&&ge.lightProbeGrid){const ht=ge.lightProbeGrid;bt.probesSH.value=ht.texture,bt.probesMin.value.copy(ht.boundingBox.min),bt.probesMax.value.copy(ht.boundingBox.max),bt.probesResolution.value.copy(ht.resolution)}Ws.upload(I,Ql(ge),bt,g)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ws.upload(I,Ql(ge),bt,g),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&lt.setValue(I,"center",V.center),lt.setValue(I,"modelViewMatrix",V.modelViewMatrix),lt.setValue(I,"normalMatrix",V.normalMatrix),lt.setValue(I,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){const ht=z.uniformsGroups;for(let ei=0,Yi=ht.length;ei<Yi;ei++){const tc=ht[ei];Y.update(tc,fn),Y.bind(tc,fn)}}return fn}function Oh(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function Bh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(v,N,W){const z=y.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),y.get(v.texture).__webglTexture=N,y.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){const W=y.get(v);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};const zh=I.createFramebuffer();this.setRenderTarget=function(v,N=0,W=0){L=v,H=N,X=W;let z=null,V=!1,de=!1;if(v){const fe=y.get(v);if(fe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(I.FRAMEBUFFER,fe.__webglFramebuffer),K.copy(v.viewport),J.copy(v.scissor),te=v.scissorTest,ue.viewport(K),ue.scissor(J),ue.setScissorTest(te),G=-1;return}else if(fe.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(fe.__hasExternalTextures)g.rebindTextures(v,y.get(v.texture).__webglTexture,y.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Be=v.depthTexture;if(fe.__boundDepthTexture!==Be){if(Be!==null&&y.has(Be)&&(v.width!==Be.image.width||v.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}const Se=v.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);const Ee=y.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ee[N])?z=Ee[N][W]:z=Ee[N],V=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?z=y.get(v).__webglMultisampledFramebuffer:Array.isArray(Ee)?z=Ee[W]:z=Ee,K.copy(v.viewport),J.copy(v.scissor),te=v.scissorTest}else K.copy(se).multiplyScalar(we).floor(),J.copy(Ae).multiplyScalar(we).floor(),te=Ue;if(W!==0&&(z=zh),ue.bindFramebuffer(I.FRAMEBUFFER,z)&&ue.drawBuffers(v,z),ue.viewport(K),ue.scissor(J),ue.setScissorTest(te),V){const fe=y.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,fe.__webglTexture,W)}else if(de){const fe=N;for(let Se=0;Se<v.textures.length;Se++){const Ee=y.get(v.textures[Se]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Se,Ee.__webglTexture,W,fe)}}else if(v!==null&&W!==0){const fe=y.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fe.__webglTexture,W)}G=-1},this.readRenderTargetPixels=function(v,N,W,z,V,de,xe,fe=0){if(!(v&&v.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){ue.bindFramebuffer(I.FRAMEBUFFER,Se);try{const Ee=v.textures[fe],Be=Ee.format,Ve=Ee.type;if(v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+fe),!ut.textureFormatReadable(Be)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Ve)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-z&&W>=0&&W<=v.height-V&&I.readPixels(N,W,z,V,P.convert(Be),P.convert(Ve),de)}finally{const Ee=L!==null?y.get(L).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(v,N,W,z,V,de,xe,fe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(N>=0&&N<=v.width-z&&W>=0&&W<=v.height-V){ue.bindFramebuffer(I.FRAMEBUFFER,Se);const Ee=v.textures[fe],Be=Ee.format,Ve=Ee.type;if(v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+fe),!ut.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,be),I.bufferData(I.PIXEL_PACK_BUFFER,de.byteLength,I.STREAM_READ),I.readPixels(N,W,z,V,P.convert(Be),P.convert(Ve),0);const st=L!==null?y.get(L).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,st);const Et=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ef(I,Et,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,be),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,de),I.deleteBuffer(be),I.deleteSync(Et),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,W=0){const z=Math.pow(2,-W),V=Math.floor(v.image.width*z),de=Math.floor(v.image.height*z),xe=N!==null?N.x:0,fe=N!==null?N.y:0;g.setTexture2D(v,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,xe,fe,V,de),ue.unbindTexture()};const Gh=I.createFramebuffer(),Vh=I.createFramebuffer();this.copyTextureToTexture=function(v,N,W=null,z=null,V=0,de=0){let xe,fe,Se,Ee,Be,Ve,be,st,Et;const vt=v.isCompressedTexture?v.mipmaps[de]:v.image;if(W!==null)xe=W.max.x-W.min.x,fe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ee=W.min.x,Be=W.min.y,Ve=W.isBox3?W.min.z:0;else{const bt=Math.pow(2,-V);xe=Math.floor(vt.width*bt),fe=Math.floor(vt.height*bt),v.isDataArrayTexture?Se=vt.depth:v.isData3DTexture?Se=Math.floor(vt.depth*bt):Se=1,Ee=0,Be=0,Ve=0}z!==null?(be=z.x,st=z.y,Et=z.z):(be=0,st=0,Et=0);const ot=P.convert(N.format),zt=P.convert(N.type);let ge;N.isData3DTexture?(g.setTexture3D(N,0),ge=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(g.setTexture2DArray(N,0),ge=I.TEXTURE_2D_ARRAY):(g.setTexture2D(N,0),ge=I.TEXTURE_2D),ue.activeTexture(I.TEXTURE0),ue.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),ue.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ue.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const on=ue.getParameter(I.UNPACK_ROW_LENGTH),Qe=ue.getParameter(I.UNPACK_IMAGE_HEIGHT),fn=ue.getParameter(I.UNPACK_SKIP_PIXELS),Rn=ue.getParameter(I.UNPACK_SKIP_ROWS),Jn=ue.getParameter(I.UNPACK_SKIP_IMAGES);ue.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),ue.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),ue.pixelStorei(I.UNPACK_SKIP_PIXELS,Ee),ue.pixelStorei(I.UNPACK_SKIP_ROWS,Be),ue.pixelStorei(I.UNPACK_SKIP_IMAGES,Ve);const qi=v.isDataArrayTexture||v.isData3DTexture,lt=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){const bt=y.get(v),Qn=y.get(N),ht=y.get(bt.__renderTarget),ei=y.get(Qn.__renderTarget);ue.bindFramebuffer(I.READ_FRAMEBUFFER,ht.__webglFramebuffer),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Yi=0;Yi<Se;Yi++)qi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,y.get(v).__webglTexture,V,Ve+Yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,y.get(N).__webglTexture,de,Et+Yi)),I.blitFramebuffer(Ee,Be,xe,fe,be,st,xe,fe,I.DEPTH_BUFFER_BIT,I.NEAREST);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||y.has(v)){const bt=y.get(v),Qn=y.get(N);ue.bindFramebuffer(I.READ_FRAMEBUFFER,Gh),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vh);for(let ht=0;ht<Se;ht++)qi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.__webglTexture,V,Ve+ht):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,V),lt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qn.__webglTexture,de,Et+ht):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Qn.__webglTexture,de),V!==0?I.blitFramebuffer(Ee,Be,xe,fe,be,st,xe,fe,I.COLOR_BUFFER_BIT,I.NEAREST):lt?I.copyTexSubImage3D(ge,de,be,st,Et+ht,Ee,Be,xe,fe):I.copyTexSubImage2D(ge,de,be,st,Ee,Be,xe,fe);ue.bindFramebuffer(I.READ_FRAMEBUFFER,null),ue.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else lt?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(ge,de,be,st,Et,xe,fe,Se,ot,zt,vt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(ge,de,be,st,Et,xe,fe,Se,ot,vt.data):I.texSubImage3D(ge,de,be,st,Et,xe,fe,Se,ot,zt,vt):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,de,be,st,xe,fe,ot,zt,vt.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,de,be,st,vt.width,vt.height,ot,vt.data):I.texSubImage2D(I.TEXTURE_2D,de,be,st,xe,fe,ot,zt,vt);ue.pixelStorei(I.UNPACK_ROW_LENGTH,on),ue.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),ue.pixelStorei(I.UNPACK_SKIP_PIXELS,fn),ue.pixelStorei(I.UNPACK_SKIP_ROWS,Rn),ue.pixelStorei(I.UNPACK_SKIP_IMAGES,Jn),de===0&&N.generateMipmaps&&I.generateMipmap(ge),ue.unbindTexture()},this.initRenderTarget=function(v){y.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),ue.unbindTexture()},this.resetState=function(){H=0,X=0,L=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const ph={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const mh=([i,e,t])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{const s=mh(r);n.appendChild(s)}),n},T3=(i,e={})=>{const n={...ph,...e};return mh(["svg",n,i])};const A3=i=>{for(const e in i)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};const w3=(...i)=>i.filter((e,t,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===t).join(" ").trim();const R3=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase());const C3=i=>{const e=R3(i);return e.charAt(0).toUpperCase()+e.slice(1)};const P3=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),ou=i=>typeof i=="string"?i:!i||!i.class?"":i.class&&typeof i.class=="string"?i.class.split(" "):i.class&&Array.isArray(i.class)?i.class:"",lu=(i,{nameAttr:e,icons:t,attrs:n})=>{const r=i.getAttribute(e);if(r==null)return;const s=C3(r),a=t[s];if(!a)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);const o=P3(i),l=A3(o)?{}:{"aria-hidden":"true"},c={...ph,"data-lucide":r,...l,...n,...o},u=ou(o),f=ou(n),h=w3("lucide",`lucide-${r}`,...u,...f);h&&Object.assign(c,{class:h});const m=T3(a,c);return i.parentNode?.replaceChild(m,i)};const L3=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];const D3=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const I3=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const U3=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const N3=[["path",{d:"M16 7h.01"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"}],["path",{d:"m20 7 2 .5-2 .5"}],["path",{d:"M10 18v3"}],["path",{d:"M14 17.75V21"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61"}]];const F3=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const O3=[["path",{d:"m6 9 6 6 6-6"}]];const B3=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];const z3=[["path",{d:"m12.296 3.464 3.02 3.956"}],["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}],["path",{d:"m6.18 5.276 3.1 3.899"}]];const G3=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];const V3=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];const H3=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const k3=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const W3=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const X3=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];const q3=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const Y3=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const $3=[["path",{d:"m5 8 6 6"}],["path",{d:"m4 14 6-6 2-3"}],["path",{d:"M2 5h12"}],["path",{d:"M7 2h1"}],["path",{d:"m22 22-5-10-5 10"}],["path",{d:"M14 18h6"}]];const j3=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Z3=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const K3=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const J3=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const Q3=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const e2=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const t2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const n2=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];const i2=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];const r2=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];const s2=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]];const a2=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];const o2=[["path",{d:"M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"}],["path",{d:"M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20"}]];const l2=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const c2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const u2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]];const h2=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const gh=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(a=>lu(a,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>gh({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){const a=n.querySelectorAll("[icon-name]");a.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(a).forEach(o=>lu(o,{nameAttr:"icon-name",icons:i,attrs:t})))}},Zn={year:{value:2026},clock:{value:0},cut:{value:1e4},soil:{value:0},urban:{value:0},forest:{value:0},park:{value:1}};function gi(i,e=!1){let t=new yd().load("./"+i+".webp");return t.wrapS=t.wrapT=Js,t.anisotropy=4,e&&(t.colorSpace=un),t}const f2=gi("stone"),d2=gi("stone-n"),p2=gi("plaster"),m2=gi("grass"),g2=gi("grass-n"),cu=`
uniform float year,clock,cut,soil,urban,forest,park;
varying vec3 wp;
varying vec4 detail;
varying vec3 tone;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float field(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
`,_2=`
float lag=life.w;
float built=smoothstep(life.x-.32,life.x+.12,year);
float ruin=smoothstep(870.+lag*200.,1270.+lag*290.,year);
float repair=smoothstep(1956.+lag*9.,1974.+lag*4.,year);
float breakage=ruin*(1.-repair*life.z);
float vanish=smoothstep(life.y,life.y+1.5,year);
float intact=(1.-vanish)*built*(1.-smoothstep(.25,.79,breakage*props.y));
vec3 transformed=mix(pivot,position,intact);
transformed.y-= (1.-built)*.4+props.y*breakage*.6;
transformed.x+=breakage*props.y*lag*.52;
if(intact<.002)transformed=vec3(pivot.x,-100.,pivot.z);
wp=transformed;
detail=vec4(props.x,breakage,props.z,lag);
tone=color;
`,x2=`
vec3 transformed=position;
transformed.y+=soil*(.42+1.15*field(position.xz*.065))*(1.-smoothstep(80.,145.,length(position.xz)));
wp=transformed;
`,v2=`
vec2 tex=vMapUv;
vec2 axis=vec2(wp.x+wp.z,wp.y);
float grit=texture2D(map,tex).r;
float cracks=texture2D(map,tex*.39).r;
float stain=field(axis*vec2(2.,.2))*.35+field(axis*.33)*.45+cracks*.4;
float plaster=texture2D(lime,tex*.6).r;
float aging=smoothstep(798.+detail.w*86.,1025.+detail.w*162.,year);
float finish=smoothstep(detail.z,detail.z+2.,year)*(1.-smoothstep(.07,.46,aging*1.39+.355-stain));
vec3 rock=vec3(.72,.73,.71)*pow(grit*2.38,4.1)*(.15+stain*.93);
float growth=smoothstep(.59,1.04,stain+.15*detail.y+.07*max(0.,vNormal.y));
rock=mix(rock,vec3(.063,.094,.025)*grit*2.,growth*min(.96,.32+detail.y));
vec3 pigment=tone*pow(plaster*1.94,1.65)*(.83+.29*grit);
diffuseColor.rgb=mix(rock,pigment,finish);
if(detail.x>1.5)diffuseColor.rgb=tone*(.43+1.35*grit);
float shade=detail.x>1.5?detail.x-2.:detail.x;
diffuseColor.rgb*=pow(shade,1.45)*(.81+detail.w*.22);
diffuseColor.rgb*=mix(.67,1.,smoothstep(.0,1.2,wp.y));
diffuseColor.rgb*=mix(.75,1.,smoothstep(0.,.18,abs(fract(wp.y*.53)-.5))+.0)*.98+.02;
`,M2=`
vec2 x=wp.xz;
float n=field(x*.09)*.6+field(x*.45)*.25+field(x*.024)*.4;
float p=max(abs(x.x)/86.,abs(x.y)/48.);
float yard=1.-smoothstep(.95,1.12,p+n*.08);
float g=texture2D(map,x*.34).g;
vec3 earth=mix(vec3(.041,.054,.017),vec3(.26,.293,.072),smoothstep(.23,1.,n))*pow(2.52*g,2.);
float path=1.-smoothstep(1.,2.7,abs(x.y+sin(x.x*.09)*1.3)+n);
earth=mix(earth,vec3(.31,.224,.127)*(.5+g),yard*path*park*.75);
earth*=mix(.43,1.25,yard*(1.-forest));
float dust=texture2D(lime,x*.15).r;
vec3 pavement=vec3(.59,.5,.38)*(.7+dust*.68)*(.79+n*.27+g*.17);
diffuseColor.rgb=mix(earth,pavement,urban*yard);
float ao=min(max(abs(abs(x.x)-60.)-19.,abs(x.y)-20.),max(abs(x.y)-3.,abs(abs(x.x)-60.)-28.));
diffuseColor.rgb*=mix(1.,.54+.46*smoothstep(0.,3.5,ao),smoothstep(680.,740.,year));
`;function _h(i=!1){const e=new th({map:i?m2:f2,normalMap:i?g2:d2,roughness:1,side:Sn}),t=new Il({depthPacking:zu});for(const n of[e,t])n.customProgramCacheKey=()=>String(i)+(n===e?"rock":"depth"),n.onBeforeCompile=r=>{Object.assign(r.uniforms,Zn,{lime:{value:p2}}),r.vertexShader=cu+(i?"":`attribute vec4 life;attribute vec3 props,pivot,color;
`)+r.vertexShader.replace("#include <begin_vertex>",i?x2:_2),r.fragmentShader=cu+`uniform sampler2D lime;
`+r.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 ${i?"":"if(wp.z>cut)discard;"}`),n===e&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",i?M2:v2).replace("#include <normal_fragment_maps>",`vec3 rawNormal=normal;
 #include <normal_fragment_maps>
 normal=normalize(mix(rawNormal,normal,${i?"0.43-urban*.4":"mix(.66,.075,finish)"}));`))};return{m:e,d:t}}const uu=JSON.parse("[[-28.3,-27.5,-27.2,-27.9,-29.1,-29.6,-28.3,-26,-24.3,-23.8,-24.3,-24.4,-24.3,-25,-26.3,-27.3,-27.7,-27.5,-27.7,-28.4,-29.1,-29.9,-31.9,-35,-38.2,-40.8,-42.5,-43.8,-44.5,-44.6,-44.2,-43.5,-42.8,-42.2,-42.6,-44.1,-45.5,-45.7,-44.9,-44.3,-44.2,-43.8,-43,-42.3,-42,-41.4,-40.1,-38.6,-37.6,-36.8,-35.6,-33.8,-32.5,-31.8,-30.7,-28.9,-26.7,-25.1,-24.5,-24.9,-26.4,-28.5,-30.2,-32.3,-35.6,-39.1,-41.5,-43.1,-44.3,-45.7,-47.2,-48.1,-48,-47.2,-46.2,-46.1,-47,-48,-49,-51,-53.4,-55.8,-57.9,-58.2,-56.1,-52.9,-50,-48.7,-49.5],[-29,-27.1,-25.4,-25,-25.6,-26.1,-25.1,-23.1,-21.7,-21.5,-22.7,-24.1,-25.1,-25.8,-26.6,-27.5,-27.8,-27.5,-27.7,-28.7,-29.7,-30.9,-33.3,-36.5,-39.3,-41.5,-42.7,-43.3,-43.6,-43.3,-42.7,-42.2,-41.7,-41.1,-41.1,-42.7,-44.6,-45.2,-44.9,-44.6,-44.4,-43.8,-42.2,-41.1,-41.4,-42,-41.3,-39.6,-38.5,-37.7,-36.2,-34.1,-32.7,-31.9,-30.7,-28.7,-26.5,-25.3,-25.3,-26.2,-28,-30.2,-32.1,-34.2,-37.3,-40.4,-42.6,-44.1,-45.4,-46.9,-48.8,-50.2,-50.3,-49.5,-48.8,-48.9,-49.7,-50.6,-51.9,-53.8,-56.1,-58.6,-60.8,-61.1,-59.1,-55.6,-51.9,-49.6,-49.3],[-29,-26.6,-24.4,-23.3,-23.5,-23.9,-23.1,-21.6,-20.7,-21.1,-22.7,-24.8,-26.4,-27.2,-27.8,-28.3,-28,-27.3,-27.6,-29.1,-30.6,-32.1,-34.5,-37.2,-39.6,-41.4,-42.3,-42.4,-42.2,-41.8,-41.5,-41.4,-41,-40.2,-40,-41.4,-43.3,-44,-44,-44.3,-44.6,-43.9,-41.8,-40.6,-41.5,-42.7,-42.2,-40.5,-39.2,-38.3,-36.7,-34.5,-32.6,-31.1,-29.6,-27.9,-26.2,-25.5,-26.1,-27.6,-29.4,-31.5,-33.6,-35.8,-38.5,-40.9,-42.7,-44.5,-46.2,-48.1,-50.1,-51.5,-51.9,-51.5,-51.2,-51.4,-52.1,-53.2,-54.7,-56.5,-58.5,-60.8,-62.6,-62.5,-60.2,-56.8,-53.3,-50.8,-50],[-27.9,-25.9,-24.1,-23.2,-23.3,-23.4,-22.9,-22.1,-22.1,-22.8,-24,-25.4,-26.8,-27.7,-28,-28.3,-27.8,-27.1,-27.6,-29.5,-31.4,-33.2,-35.2,-37.2,-38.8,-39.8,-40.3,-40.1,-39.7,-39.5,-39.9,-40.5,-40.5,-39.7,-39.2,-40.1,-41.6,-42.2,-42.5,-43.2,-44.2,-44,-42.2,-41.1,-41.9,-42.8,-42.1,-40.5,-39.2,-38.3,-36.9,-34.6,-32.1,-29.6,-27.8,-26.7,-25.9,-26,-27.3,-29,-30.8,-32.7,-34.6,-36.9,-39.3,-41.3,-42.9,-44.9,-47.2,-49.2,-50.9,-52.1,-52.8,-53.1,-53.2,-53.4,-54.1,-55.5,-57.1,-58.7,-60.3,-62,-63.2,-62.4,-59.8,-56.6,-53.8,-52,-51.2],[-25.5,-24.7,-23.8,-23.3,-23.3,-23.3,-23.3,-23.8,-24.6,-25,-24.9,-24.9,-25.5,-26.2,-26.4,-26.7,-26.9,-26.9,-27.8,-29.8,-32.3,-34.3,-35.8,-36.7,-37.1,-37.1,-37,-36.6,-36.3,-36.6,-37.7,-38.8,-39.2,-38.6,-37.8,-38,-39,-39.7,-40.2,-41.2,-42.1,-42.5,-41.9,-41.3,-41.6,-41.8,-40.9,-39.5,-38.3,-37.3,-35.9,-33.5,-30.4,-27.6,-25.7,-24.9,-25.2,-26.5,-28.3,-30.2,-31.9,-33.6,-35.6,-38,-40.6,-42.7,-44.4,-46.4,-48.4,-50.1,-51.2,-52.2,-53.2,-53.6,-53.6,-53.7,-54.6,-56.1,-57.9,-59.4,-61,-62.4,-62.8,-61.5,-58.8,-55.8,-53.4,-52.1,-51.5],[-22.7,-22.8,-22.7,-22.7,-22.5,-22.5,-23,-24.3,-25.6,-25.7,-24.4,-23,-23,-23.7,-24.3,-25.1,-26,-26.9,-28.2,-30.3,-33,-35.2,-35.9,-35.6,-34.8,-34.1,-33.4,-32.9,-32.9,-33.9,-35.3,-36.5,-36.9,-36.5,-35.7,-35.4,-35.9,-36.8,-37.9,-38.7,-39.1,-39.6,-40.1,-40.4,-40.7,-40.5,-39.6,-38.1,-36.9,-35.7,-34,-31.2,-27.9,-25,-23.1,-22.7,-24,-26.2,-28.6,-30.7,-32.6,-34.6,-36.8,-39.8,-42.7,-44.9,-46.4,-47.8,-49.2,-50,-50.9,-52,-52.8,-52.8,-52.1,-51.7,-52.4,-54.2,-56.2,-58.4,-61,-62.7,-62.8,-61.2,-58,-54.7,-52.3,-51.2,-50.6],[-20.9,-21,-21.1,-21.2,-20.9,-20.7,-21.2,-22.6,-23.9,-23.9,-22.4,-20.8,-20.7,-21.8,-23,-24.4,-25.9,-27.3,-28.9,-30.9,-33.4,-35.4,-35.7,-34.6,-33.2,-31.9,-30.8,-30.1,-30.3,-31.4,-33.1,-34.5,-34.9,-34.4,-33.8,-33.4,-33.7,-34.8,-36.3,-37,-37.1,-37.3,-38.2,-39.3,-40,-40,-39,-37.3,-35.5,-33.9,-31.9,-29,-25.6,-22.7,-21,-21.1,-23.1,-25.7,-28.1,-30.5,-32.8,-35.3,-38.1,-41.7,-45,-47,-48,-48.6,-49.1,-49.5,-50.4,-51.4,-51.8,-51.2,-49.9,-48.9,-49.4,-51,-53.2,-56.3,-60.2,-62.9,-63.3,-61.7,-58.2,-54.4,-51.9,-50.6,-49.8],[-20.4,-19.8,-19.5,-19.3,-18.7,-17.9,-18.1,-19,-20,-20.4,-19.7,-19.1,-19.8,-21.4,-22.8,-24.4,-25.9,-27.6,-29.3,-31.2,-33.3,-34.9,-35.1,-34,-32.3,-30.5,-29.1,-28.3,-28.2,-29.2,-31.3,-33.3,-34.1,-33.7,-33,-32.8,-33.2,-34.3,-35.6,-36.5,-36.6,-36.8,-37.5,-38.8,-39.8,-39.9,-39,-37.5,-35.5,-33.4,-31.2,-28.5,-25.2,-22.4,-20.8,-21.2,-23.4,-25.8,-28,-30.2,-32.7,-35.5,-38.7,-42.7,-46.3,-48.6,-49.4,-49.4,-49.3,-49.5,-50.1,-50.6,-50.4,-49.4,-48,-47,-47.3,-48.5,-50.4,-53.5,-57.7,-61,-62.5,-61.7,-58.5,-54.7,-52.1,-50.8,-49.9],[-20.6,-19.5,-18.6,-17.7,-16.2,-14.9,-14.5,-14.8,-15.5,-16.3,-16.7,-17.5,-19.5,-21.6,-22.9,-24.2,-25.8,-27.6,-29.5,-31.4,-33.2,-34.2,-34.2,-33,-31.1,-29,-27.7,-27.3,-27.1,-28.2,-31,-34,-35.2,-34.7,-33.9,-33.9,-34.8,-35.9,-36.7,-37,-36.9,-37,-37.5,-38.6,-39.5,-39.8,-39.5,-38.6,-36.8,-34.6,-32.4,-30,-27,-24.2,-22.5,-22.9,-24.8,-26.8,-28.7,-30.6,-32.9,-35.5,-38.8,-42.6,-46.4,-49,-50.1,-50.1,-49.9,-49.8,-49.6,-49,-48.3,-47.4,-46.5,-46,-46.1,-46.8,-47.9,-50,-53.2,-56.8,-59.7,-60.6,-58.7,-55.4,-52.6,-51.3,-50.9],[-21.5,-20.4,-18.8,-16.9,-14.5,-12.6,-11.8,-11.5,-11.7,-12.6,-13.7,-15.5,-18.2,-20.5,-21.9,-23.3,-25.3,-27.6,-29.7,-31.8,-33.7,-34.4,-33.6,-31.8,-29.5,-27.5,-26.7,-27.3,-28.1,-29.9,-33.1,-36.3,-37.6,-36.8,-35.9,-36.4,-37.8,-38.8,-38.9,-38.3,-37.6,-37.1,-37.5,-38.3,-39.1,-39.5,-39.8,-39.3,-37.7,-35.7,-34,-32.1,-29.7,-27.2,-25.7,-25.6,-26.7,-28.1,-29.7,-31.5,-33.6,-35.9,-38.7,-42.1,-45.5,-48.1,-49.5,-50,-49.9,-49.5,-48.5,-47.3,-46.2,-45.2,-44.7,-44.6,-44.8,-44.8,-45.1,-46.2,-48.7,-52.6,-56.9,-59.5,-59.3,-57.1,-54.4,-52.7,-52.4],[-22.7,-21.7,-20,-17.5,-14.5,-12.2,-10.9,-10,-9.6,-10.1,-11.1,-13,-15.6,-17.9,-19.8,-21.9,-24.7,-27.3,-29.3,-31.5,-33.8,-34.8,-33.7,-31.3,-28.8,-26.9,-26.7,-28.2,-30.4,-32.9,-35.9,-38.3,-39.1,-38.4,-37.9,-38.6,-39.9,-40.5,-40,-39,-37.9,-37,-37.1,-37.7,-38.2,-39,-39.5,-39,-37.5,-36.1,-35,-34,-32.4,-30.7,-29.5,-29,-28.8,-29.2,-30.2,-31.5,-33.3,-35.5,-38.2,-41.4,-44.5,-46.9,-48.2,-48.9,-48.9,-48.2,-47.2,-45.7,-44,-42.6,-42.3,-43,-43.4,-43.3,-43.2,-44,-46.2,-50.3,-55.2,-59.1,-60.7,-60,-57.9,-55.7,-54.6],[-22.8,-22.2,-21,-18.8,-16.1,-13.8,-12,-10.3,-9,-8.8,-9.4,-10.9,-13.1,-15.5,-18,-20.8,-23.7,-26.1,-27.9,-29.9,-32.5,-34.2,-33.8,-31.8,-29.5,-28,-28,-30,-32.8,-35.3,-37.3,-38.5,-38.7,-38.6,-38.7,-39.3,-39.9,-39.7,-39,-38.4,-37.5,-36.6,-36.4,-36.8,-37.2,-37.8,-38.3,-37.7,-36.6,-36,-35.7,-35.3,-34.6,-33.7,-32.8,-31.6,-30.3,-29.9,-30.1,-31,-32.4,-34.7,-37.6,-40.9,-44,-46.2,-47.5,-47.8,-47.1,-46.1,-45.2,-43.7,-41.6,-39.9,-40,-41.6,-43.1,-43.5,-43.6,-44.3,-46.3,-49.9,-54.5,-58.8,-61.8,-62.5,-61.3,-59.3,-57.6],[-22.3,-22.1,-21.6,-20.1,-17.9,-15.9,-13.8,-11.2,-9.1,-8.3,-8.5,-9.8,-11.8,-14.2,-17.1,-19.8,-22.2,-24.2,-26,-28.2,-31,-33.4,-33.9,-32.7,-31.3,-30.4,-30.7,-32.8,-35.5,-37.4,-38,-38,-37.9,-38.2,-38.7,-39,-38.8,-38.2,-37.6,-37.2,-36.5,-35.6,-35.3,-35.5,-35.7,-36,-36.1,-35.4,-34.7,-34.8,-35.3,-35.7,-36,-35.8,-34.9,-33.2,-31.4,-30.4,-30.4,-31,-32.6,-35.1,-38.1,-41.2,-44,-46.3,-47.7,-47.5,-45.6,-43.8,-42.6,-41.2,-39.3,-38,-38.6,-41,-43.5,-44.8,-45.2,-45.8,-47.5,-50.2,-53.8,-57.9,-61.6,-63.3,-62.9,-61.8,-60.5],[-22.6,-22.4,-21.8,-20.5,-18.7,-16.9,-14.3,-11.1,-8.6,-7.5,-7.8,-9.3,-11.4,-13.8,-16.5,-18.8,-20.7,-22.6,-24.9,-27.7,-30.8,-33.2,-33.9,-33.5,-32.9,-32.8,-33.7,-35.7,-37.9,-38.9,-38.7,-38.1,-37.7,-38.1,-38.8,-38.9,-38.4,-37.8,-37.2,-36.3,-35.1,-33.9,-33.1,-33.1,-33.2,-33.1,-32.6,-31.6,-31.2,-32.1,-33.2,-34.5,-35.9,-36.6,-36.1,-34.6,-32.9,-31.9,-31.8,-32.4,-33.9,-36.6,-39.4,-41.9,-44.2,-46.5,-48.1,-47.6,-45.1,-42.5,-40.5,-38.8,-37.5,-37.3,-38.7,-41.4,-44.3,-45.8,-46.2,-46.8,-48.2,-50.1,-52.8,-56.4,-60.2,-62.7,-63.5,-63.4,-63],[-23.4,-22.5,-21.4,-19.9,-18.2,-16.1,-12.9,-9.4,-6.9,-6,-6.7,-8.8,-11.5,-14,-16.1,-17.9,-19.7,-21.7,-24.4,-27.7,-30.8,-32.9,-33.6,-33.4,-33.3,-33.7,-35.1,-37.2,-38.7,-39,-38.6,-37.9,-37.6,-38.1,-38.9,-39,-38.8,-38.4,-37.6,-35.9,-33.7,-31.8,-30.6,-30,-29.8,-29.3,-28,-26.4,-26.2,-27.6,-29.4,-31.6,-33.9,-35.3,-35.7,-35.3,-34.5,-34.1,-34.3,-35.1,-36.3,-38.1,-40.3,-42.4,-44.5,-46.4,-48,-47.6,-45.2,-42.4,-39.7,-37.4,-36.3,-37.1,-39.4,-42.5,-45.1,-46.3,-46.5,-47.1,-48.4,-50,-52.1,-55.3,-59.4,-62.5,-64.1,-64.8,-64.8],[-23.4,-21.8,-20.1,-18.3,-16.3,-13.7,-10.2,-6.7,-4.6,-4.3,-5.6,-8.4,-11.7,-14.3,-15.8,-16.9,-18.4,-20.6,-23.5,-26.9,-29.9,-31.8,-32.5,-32.4,-32.3,-32.6,-34,-35.9,-37.1,-37.1,-36.9,-36.7,-37,-37.9,-38.6,-38.9,-39,-39,-38.2,-36.2,-33.4,-30.9,-29.1,-27.6,-26.5,-25.1,-23.1,-20.9,-20.1,-21.3,-23.7,-26.8,-29.9,-31.9,-33.3,-34.3,-35,-35.9,-37.3,-38.5,-39.4,-40.2,-41.7,-43.9,-45.9,-47.5,-48.8,-48.5,-46,-43,-39.8,-36.7,-35,-35.7,-38.5,-42.1,-45.1,-46.4,-46.8,-47.5,-48.9,-50.4,-52.4,-55.7,-59.8,-63,-64.9,-65.7,-65.9],[-22.1,-20.1,-18.1,-15.8,-13.1,-10.1,-6.9,-4,-2.7,-3.3,-5.6,-8.6,-11.8,-14.2,-15.3,-15.9,-17,-19.1,-22,-25.3,-28.1,-30,-30.7,-30.6,-30.3,-30.4,-31.1,-32.5,-33.8,-34.5,-35,-35.7,-36.6,-37.7,-38.4,-38.7,-38.9,-39.1,-38.6,-36.9,-34.1,-31.1,-28.3,-25.5,-23,-20.9,-18.6,-15.8,-14,-14.7,-17.5,-21.3,-25,-27.8,-30,-32.1,-34.3,-36.7,-39.1,-41.2,-42.5,-43.3,-45,-47.7,-49.7,-51.2,-52,-50.6,-47.3,-43.5,-39.6,-35.7,-32.9,-32.6,-34.9,-39,-43,-45.6,-47,-48.3,-49.8,-51.3,-53.5,-56.9,-60.8,-63.7,-65.4,-66.3,-66.6],[-20.4,-18.2,-16.1,-13.4,-10.1,-7,-4.4,-2.3,-1.8,-3.6,-6.5,-9.5,-12.3,-14.4,-15.5,-16,-16.6,-18.2,-21,-23.8,-26.2,-27.9,-28.8,-28.8,-28.7,-28.4,-28.4,-29.3,-30.9,-32.8,-34.7,-36.2,-37.4,-38.2,-38.5,-38.2,-38,-38.1,-37.9,-36.7,-34.1,-30.5,-26.4,-22.3,-18.9,-16.5,-14.1,-11,-9,-9.7,-12.8,-16.9,-21,-24.4,-27.5,-30.5,-33.6,-36.6,-39.6,-42.4,-44.7,-46.5,-49.2,-52.7,-55.2,-56.6,-56.2,-52.8,-48.1,-43.3,-38.5,-33.8,-30.2,-29.1,-31.1,-35.4,-40.2,-44.2,-47.1,-49.2,-51,-52.7,-54.8,-57.8,-61.3,-64.1,-65.7,-66.6,-67.2],[-19.1,-16.8,-14.8,-12,-8.8,-5.9,-3.8,-2.4,-2.5,-4.7,-7.7,-10.5,-13.1,-15.4,-16.8,-17.4,-17.9,-19.1,-21.3,-23.2,-24.6,-25.9,-26.9,-27.5,-27.8,-27.6,-27,-27.3,-29.1,-32,-35.1,-37,-37.9,-38.1,-37.5,-36.5,-35.8,-36,-36.1,-35,-32,-27.5,-22.5,-17.8,-14.4,-12.1,-9.6,-6.5,-4.8,-6.2,-10.1,-14.6,-18.8,-22.8,-26.6,-30.4,-33.8,-36.8,-40,-43.3,-46.3,-49,-52.5,-56.3,-59.1,-60.1,-58.2,-53.4,-47.8,-42.1,-36.4,-31.3,-27.9,-27.2,-29.6,-33.8,-38.7,-43.2,-46.9,-49.7,-51.8,-53.8,-55.8,-58.3,-61.4,-64.2,-65.8,-66.8,-67.7],[-18.1,-16.1,-14,-11.5,-8.7,-6.3,-4.8,-4.2,-4.6,-6.4,-8.8,-11.3,-14.3,-17.1,-18.6,-19.3,-20,-21,-22.3,-23.1,-23.5,-24.2,-25.2,-26.4,-27.5,-27.4,-26.6,-26.5,-28,-30.8,-33.9,-35.4,-35.4,-34.9,-34,-32.9,-32.9,-33.7,-33.9,-32.1,-27.7,-22,-16.6,-12.5,-9.8,-7.9,-5.5,-2.7,-1.8,-4.3,-9.1,-14.3,-19.1,-23.6,-27.6,-31.1,-34.1,-36.9,-40.1,-43.6,-46.9,-50,-53.3,-56.7,-59,-59.2,-56.6,-51.8,-46.2,-40.1,-33.9,-29,-26.7,-27.6,-31,-35.3,-39.7,-43.9,-47.4,-50,-52,-53.9,-55.8,-58.3,-61.6,-64.5,-66,-67,-68],[-17.3,-15.3,-13.3,-11.3,-9.1,-7.2,-6.2,-6.1,-6.7,-8.1,-9.9,-12,-15.2,-18.5,-20.1,-20.6,-21,-21.6,-21.9,-22.3,-22.7,-23.3,-24.2,-25.4,-26.6,-26.7,-26.1,-26.2,-27.2,-29.1,-30.8,-31,-29.9,-29,-28.6,-28.8,-30.2,-31.5,-31.2,-28.1,-22.4,-15.8,-10.4,-7,-5.2,-4,-2.4,-0.9,-1.4,-4.8,-10.1,-15.9,-21.3,-26.1,-29.5,-32,-34.3,-36.9,-40,-43.4,-46.8,-49.8,-52.4,-54.8,-56.3,-55.8,-53,-48.5,-43.3,-37.6,-32,-27.7,-26.6,-29.2,-33.8,-38.1,-41.9,-45.4,-48.3,-50.4,-51.8,-53.3,-55.6,-58.8,-62.6,-65.5,-66.9,-67.5,-68],[-16.6,-14.7,-12.9,-11.4,-10,-8.5,-7.5,-7.2,-7.9,-9.2,-10.8,-12.7,-15.7,-18.8,-20.2,-19.9,-19.3,-19,-19.2,-20.1,-21.4,-22.6,-23.4,-23.9,-24.2,-24.1,-24.1,-24.7,-25.8,-26.4,-26.5,-25.6,-24.2,-23.6,-24.2,-25.9,-28.1,-28.9,-27.3,-23.4,-17.7,-11.3,-6,-2.8,-1.5,-1.3,-1.2,-1.7,-3.5,-7.4,-12.9,-18.9,-24.5,-29,-31.6,-33.4,-35.3,-37.7,-40.4,-43.5,-46.8,-49.6,-51.6,-53.1,-53.9,-52.9,-49.7,-45.2,-40.4,-35.5,-31,-27.9,-27.7,-31.1,-36.3,-40.6,-43.8,-46.6,-48.8,-50.4,-51.6,-53.4,-56.4,-60.2,-64.1,-66.8,-67.7,-67.8,-67.7],[-15.9,-14.2,-12.6,-11.4,-10.4,-9.1,-7.9,-7.3,-7.8,-9.3,-11.3,-13.3,-15.7,-18,-18.5,-17,-15.1,-14.4,-15.2,-16.9,-19.1,-21.3,-22.3,-21.9,-21,-20.3,-20.5,-21.5,-22.3,-22,-21,-20.1,-19.8,-20.3,-21.8,-23.9,-25.3,-24.6,-21.9,-18.2,-13.9,-8.9,-4.4,-1.3,-0.3,-0.9,-2.4,-4.1,-6.4,-10.7,-16.7,-22.7,-27.8,-31.4,-33.6,-35.3,-37.3,-39.7,-42,-44.4,-47.3,-49.7,-51.2,-52.1,-52.2,-50.9,-47.8,-43.6,-39.1,-35,-31.7,-29.9,-30.5,-34.1,-38.8,-42.5,-45.6,-48.2,-49.8,-50.8,-52.1,-54.5,-57.9,-61.6,-65,-67.3,-68.1,-68,-67.7],[-15.4,-13.6,-11.9,-10.6,-9.5,-8.3,-7.1,-6.4,-6.7,-8.3,-10.8,-13.3,-15.2,-16.5,-15.9,-13.4,-10.9,-10.2,-11.4,-13.6,-16.6,-19.6,-20.9,-20,-18.2,-16.9,-16.7,-17,-17.1,-16.3,-15.1,-14.7,-15.5,-17.2,-19.2,-20.9,-20.9,-18.6,-15.4,-12.7,-10.4,-7.7,-5.1,-3.4,-3.1,-4.1,-5.9,-7.8,-10,-14.4,-20.9,-26.8,-31,-33.7,-35.8,-37.8,-39.9,-42.1,-44.1,-45.9,-47.9,-49.6,-50.4,-50.7,-50.4,-49.2,-46.9,-43.6,-39.7,-36.2,-34.1,-33.7,-35,-38,-41.6,-44.8,-48.1,-50.9,-52.2,-52.5,-53.7,-56.2,-59.3,-62.3,-65.3,-67.8,-68.8,-68.7,-68.1],[-15.5,-13.2,-11,-9.3,-8,-6.7,-5.7,-5.3,-5.6,-7.1,-9.7,-12.5,-14.5,-15,-13.2,-10.3,-8.2,-7.9,-9.1,-11.2,-14.4,-17.6,-18.9,-17.8,-15.6,-13.6,-12.4,-11.6,-11.1,-10.3,-9.4,-9.4,-10.7,-12.9,-15.2,-16.2,-15.2,-12.3,-9.4,-8,-7.9,-7.8,-7.7,-8,-8.8,-9.9,-11.4,-13.1,-15,-19,-25.1,-30.6,-34.3,-36.6,-38.5,-40.5,-42.3,-44.2,-45.6,-46.7,-47.8,-48.8,-49.2,-49.1,-48.9,-48.4,-47.1,-44.6,-41.1,-38.4,-37.3,-37.7,-39,-41.2,-44,-47.2,-51,-54.3,-55.4,-55.5,-56.5,-58.3,-60.3,-62.4,-65.3,-68.4,-70,-69.7,-68.6],[-15.8,-12.7,-9.8,-7.6,-6.2,-5.1,-4.5,-4.6,-5.3,-6.7,-8.9,-11.5,-13.3,-13,-10.5,-7.6,-6.4,-7,-8.3,-9.9,-12.2,-14.9,-16.1,-15.1,-12.5,-9.8,-7.4,-5.9,-5.3,-4.8,-4.1,-4.3,-5.9,-8.2,-10.1,-10.4,-9,-6.6,-4.8,-5,-7,-9.2,-11,-12.8,-14.4,-15.5,-16.8,-18.5,-20.5,-24,-28.9,-33.6,-37.2,-39.8,-41.5,-42.8,-44,-45.2,-46.1,-46.5,-47.2,-47.9,-48,-47.9,-48,-48.1,-47.8,-46.3,-43.4,-41,-40.2,-40.6,-41.3,-42.9,-45.7,-49.7,-54.4,-57.9,-58.8,-58.9,-59.8,-60.7,-61.2,-62.2,-64.8,-68.1,-69.8,-69.6,-68.7],[-15.5,-11.9,-8.1,-5.3,-4,-3.4,-3.4,-4,-5.1,-6.6,-8.5,-10.2,-11.1,-10.3,-7.8,-5.3,-5,-6.6,-8.2,-8.8,-9.8,-11.8,-12.9,-11.8,-9,-5.7,-2.7,-1.2,-0.8,-0.4,0.1,-0.2,-1.6,-3.3,-4.3,-4,-2.7,-1.3,-1.4,-3.5,-7.3,-11.2,-14.3,-16.9,-18.8,-19.9,-20.8,-22.3,-24.7,-28,-31.9,-35.6,-39.2,-42.1,-43.7,-44.3,-44.8,-45.8,-46.4,-46.4,-46.6,-47.1,-47.2,-47,-46.9,-47.2,-47.9,-47.7,-45.9,-43.8,-42.9,-42.9,-43.5,-44.9,-47.9,-52.6,-58.1,-61.7,-62.4,-62.4,-62.7,-62.7,-62.3,-62.5,-64.2,-66.5,-68,-68.6,-69],[-13.8,-10.6,-6.6,-3.5,-2.1,-1.9,-2.3,-3.3,-4.4,-5.9,-7.6,-8.7,-8.7,-7.6,-5.5,-3.9,-4.3,-6.4,-7.9,-7.5,-7.4,-8.7,-9.5,-8.4,-5.5,-2.1,0.8,2.1,2.1,2.4,3.1,3.2,2.4,2.1,2.2,2.6,3.3,3.2,0.9,-3.1,-8.2,-13.2,-17.2,-20.2,-22.1,-23.2,-24,-25.4,-28,-31.1,-34,-36.6,-39.7,-42.9,-44.7,-45,-45.1,-45.9,-46.6,-46.4,-46.1,-46.4,-46.8,-46.4,-45.7,-45.5,-46.3,-47,-46.6,-45.6,-45.1,-45.4,-46.3,-47.9,-50.8,-55.4,-60.9,-64.5,-65.2,-64.6,-64.2,-63.8,-63.4,-63.6,-64.4,-65.3,-66.5,-68,-69.4],[-10.8,-8.9,-5.6,-2.7,-1.1,-0.9,-1.5,-2.3,-3.2,-4.6,-6.1,-6.8,-6.4,-5.1,-3.8,-3.1,-4,-5.9,-6.8,-6,-5.4,-5.9,-6.4,-5.8,-3.5,0,2.8,3.9,3.9,4.3,5.4,6,6.1,6.8,7.8,8.2,7.8,6.1,2.3,-3,-8.8,-14.2,-18.3,-21.3,-23.7,-25.5,-27.1,-29.1,-31.7,-33.8,-35.2,-36.8,-39.4,-42.6,-44.8,-45,-44.7,-45.2,-45.8,-45.8,-45.8,-46.3,-46.6,-46,-45,-44.2,-44,-44.4,-45,-45.6,-46.3,-47.3,-48.6,-50.6,-53.3,-57.2,-61.7,-64.8,-65.4,-64.5,-63.7,-63.5,-64,-65.1,-65.7,-65.8,-66.6,-68.2,-69.6],[-7.3,-6.5,-4.2,-1.8,-0.3,-0.1,-0.7,-1.4,-2.3,-3.7,-4.8,-4.8,-3.7,-2.5,-1.7,-1.7,-2.8,-4.1,-4.7,-4.1,-3.6,-3.9,-4.7,-5.1,-3.5,-0.1,2.9,4.5,5.2,6.1,7.7,8.7,9,9.9,11,11.1,10,7.4,3.1,-2.3,-8.3,-13.5,-17.2,-20.3,-23.5,-27,-30.1,-33,-35.3,-36.3,-36.5,-37.4,-39.5,-42.4,-44.4,-44.6,-43.8,-43.6,-44,-44.7,-45.5,-46.2,-46.1,-45.1,-44.3,-43.5,-42.8,-42.6,-43.4,-44.9,-46.5,-48.1,-49.8,-52,-54.8,-57.8,-61,-63.2,-63.7,-63,-62.5,-63,-64.7,-66.7,-67.6,-67.5,-67.9,-68.6,-69.1],[-3.5,-3,-1.6,-0.1,0.8,0.9,0,-1.2,-2.5,-3.6,-4,-3.1,-1.3,0.2,0.8,0.6,-0.2,-1.1,-1.7,-1.8,-2.2,-3,-4.2,-5,-3.8,-0.7,2.6,5.1,6.9,8.7,10.6,11.6,11.7,12.1,12.4,11.8,10.1,7.5,3.9,-1,-6.7,-11.7,-15.3,-18.3,-22,-26.8,-31.6,-35.4,-37.6,-38.3,-38.4,-38.9,-40,-41.4,-42.7,-43,-42.4,-42,-42.2,-43.2,-44.4,-45,-44.5,-43.5,-43.4,-43.6,-43.1,-42.7,-43.3,-45,-47.2,-49.2,-50.9,-53,-55.6,-58.1,-60.2,-61.9,-62.6,-62.6,-62.5,-63.5,-65.6,-67.7,-68.6,-68.5,-68.5,-68.4,-68],[0.4,1,1.6,1.8,1.7,1.2,0,-1.7,-3.1,-3.9,-3.6,-1.9,0.5,2.6,3.5,3.5,3,2.1,1.1,-0.1,-1.3,-2.3,-3,-3.1,-1.7,0.9,4,6.9,9.2,11.3,13,13.7,13.6,13.3,12.6,11.1,8.9,6.8,4.4,0.6,-4.4,-9.3,-12.9,-15.9,-19.5,-24.7,-30.2,-34.1,-36.4,-37.5,-38.4,-38.9,-38.7,-38.4,-38.7,-39.4,-39.9,-40.1,-40.3,-41.3,-42.8,-43.3,-42.6,-42.2,-43.1,-44,-43.9,-43.6,-44.2,-46,-48.8,-51.1,-52.4,-54,-56.4,-58.7,-60.7,-62.5,-63.7,-64,-63.9,-64.4,-65.8,-67.1,-67.8,-68.1,-68.1,-67.8,-67.2],[3.4,3.9,3.9,3.1,1.9,0.6,-0.9,-2.5,-3.7,-4,-3.3,-1.1,1.8,4.4,5.8,5.8,5.2,4.2,2.8,1.1,-0.3,-0.6,0.3,1.8,3.6,5.5,7.4,9.2,10.9,12.4,13.5,13.9,13.5,12.4,10.7,8.5,6.4,5.2,4,1,-3.3,-7.3,-10.4,-13.2,-16.8,-21.4,-25.8,-29,-31.2,-33,-34.7,-35.6,-35.1,-33.9,-33.6,-34.7,-36,-36.8,-37.5,-39.4,-41.9,-42.9,-42.7,-42.9,-44.1,-44.9,-44.7,-44.4,-45.1,-47.2,-50.2,-52.6,-53.9,-55.4,-57.7,-60.3,-62.7,-64.6,-65.8,-65.9,-65.2,-64.8,-65,-65.5,-66.2,-66.9,-67.5,-67.4,-66.9],[5,5,4.8,3.6,1.7,0,-1.5,-3,-3.9,-3.8,-2.7,-0.3,2.7,5.4,6.8,6.7,5.9,4.8,3.5,2.1,1.2,2,4.6,7.5,9.6,10.8,10.9,10.4,10.5,11.2,11.7,11.8,11.2,9.5,7,4.4,2.7,2.1,1.2,-1.6,-5.1,-7.5,-8.9,-11,-14.1,-17.8,-21,-23.2,-25.3,-27.7,-30.1,-31.6,-31.6,-30.6,-30.2,-31,-32.5,-33.6,-35.2,-38.5,-42.2,-44.3,-44.9,-45.4,-46,-46,-45.5,-45.4,-46.2,-48.1,-50.9,-53.7,-55.7,-57.6,-59.8,-62.3,-64.7,-66.3,-67.1,-67,-66,-64.9,-64.3,-64.3,-64.9,-66,-66.9,-67.1,-66.7],[5.2,5.1,5,3.8,1.8,0.1,-1.4,-3.2,-4.3,-4,-2.3,0.3,3.2,5.7,7,6.7,5.7,4.8,4.1,3.4,3.1,4.7,8.1,11.5,13.7,14.2,13,10.7,9.2,8.8,8.5,8,7.1,5.4,2.7,0.2,-1.3,-2,-3.4,-6.3,-9,-9.8,-9.7,-10.5,-13,-16.1,-18.4,-19.8,-21.7,-24.6,-27.7,-29.8,-30.4,-29.9,-29.5,-29.9,-30.8,-32,-34.3,-38.6,-42.9,-45.6,-47,-47.8,-47.9,-47.2,-46.6,-46.8,-47.5,-48.9,-51.5,-54.9,-57.9,-59.9,-61.8,-64,-65.6,-66.3,-66.7,-67.1,-66.5,-65.3,-64.4,-64.2,-64.6,-65.5,-66.2,-66.4,-66.3],[5.1,4.9,4.9,3.9,2.2,0.6,-1.2,-3.3,-4.8,-4.6,-2.6,0.2,3.3,5.9,7.2,6.8,5.8,5.2,5.2,5,5.3,7.2,10.7,14,15.7,15.4,13.4,10.6,8.4,6.9,5.4,4.1,2.9,1.1,-1.4,-3.5,-4.8,-5.7,-7.4,-9.9,-11.6,-12.1,-12.1,-12.7,-14.8,-17.3,-18.9,-19.8,-21.3,-24.1,-27.4,-29.9,-30.6,-30.5,-30.4,-30.6,-30.9,-31.7,-34.2,-38.2,-42.2,-45,-47.2,-48.5,-48.5,-47.8,-47.6,-48.2,-48.8,-49.7,-52.3,-56,-59.2,-61.2,-62.8,-64.5,-65.2,-65,-65.2,-66.2,-66.4,-65.4,-64.7,-64.6,-64.8,-65.2,-65.4,-65.5,-65.7],[4.5,4.2,4.1,3.6,2.5,0.9,-1,-2.9,-4.2,-4.4,-3.2,-0.7,2.6,5.5,7.2,7.3,6.6,6.2,6.5,7,7.6,9.4,12.7,15.9,16.8,15.3,12.7,10,7.9,5.7,3.1,0.8,-0.7,-2.5,-4.8,-6.4,-7.2,-7.9,-9.2,-10.5,-11.3,-12,-13.4,-15.3,-17.8,-20,-21.1,-21.7,-23,-25.3,-28.3,-30.7,-31.2,-31,-31.2,-31.6,-31.7,-32.2,-34.2,-37.5,-40.7,-43.3,-45.7,-47.3,-47.8,-47.7,-48.2,-49.1,-49.6,-50,-52.2,-56.2,-59.8,-61.7,-62.8,-63.9,-64,-63.3,-63.2,-64.2,-64.9,-64.7,-64.5,-64.6,-64.8,-65,-65,-65.1,-65.5],[2.9,2.3,2.4,2.8,2.5,1.1,-0.5,-1.6,-2.3,-3,-3.2,-2,0.7,3.9,6.5,7.7,7.6,7.4,8,9.1,9.9,11.5,14.6,17.8,18,15.3,11.8,9.1,7.2,4.9,1.5,-1.5,-3.3,-4.8,-6.7,-7.9,-8.2,-8.2,-8.3,-8.3,-8.3,-9.3,-12.2,-15.7,-19,-21.4,-22.7,-23.7,-24.7,-26.3,-28.8,-31.1,-31.4,-30.6,-30.4,-30.8,-31.3,-32.2,-34.2,-37.1,-39.8,-41.8,-43.8,-45.4,-46.4,-47.2,-48.3,-49.2,-49.4,-49.2,-51.3,-56,-60.3,-62.1,-62.5,-62.6,-62.5,-61.9,-61.3,-61.6,-62.3,-63,-63.8,-64.5,-64.8,-64.9,-65,-65.1,-65.7],[0.2,-0.6,0.2,1.7,2.3,1.5,0.6,0.4,0.1,-1.1,-2.5,-2.8,-1.2,1.7,5,7.3,8,8.3,9.4,10.9,12.1,13.5,16.4,19.5,19.3,15.4,11,8.3,6.6,4.3,1,-2.1,-3.9,-5,-6.2,-7.1,-7,-6.2,-5.1,-4,-3.6,-5.2,-8.9,-13.3,-17.1,-20.1,-22.3,-23.9,-24.7,-25.6,-27.3,-29.1,-29.2,-27.6,-26.1,-26.2,-27.8,-29.9,-32.6,-35.8,-38.5,-40.5,-42.3,-43.9,-45.4,-46.9,-48.2,-48.8,-48.5,-48.2,-50.3,-55.2,-59.7,-61.5,-61.4,-61.2,-61.3,-60.9,-60,-59.7,-60.1,-61.4,-63.4,-64.9,-65.3,-65.3,-65.3,-65.5,-66.1],[-2.5,-3.5,-2.4,0,1.7,2.2,2.2,2.1,1.6,0.2,-1.8,-3.1,-2.6,-0.2,3,5.6,7.2,8.3,9.7,11.5,13.1,14.6,17.1,19.7,19.3,14.8,10,7.2,5.7,3.8,1.1,-1.4,-2.8,-3.3,-3.5,-3.6,-3.2,-1.9,-0.2,1,1.1,-0.7,-4.4,-8.8,-12.9,-16.3,-19.2,-21.4,-22.5,-23.1,-23.9,-24.4,-23.3,-20.9,-18.7,-19.1,-22.1,-26,-29.7,-33.3,-36.6,-39.4,-41.8,-43.7,-45.2,-46.8,-48,-48.3,-48,-48.1,-49.8,-53,-56.3,-58.3,-59,-59.5,-60.2,-60.1,-59.4,-59.2,-59.7,-61.3,-63.8,-65.8,-66.3,-66.1,-66,-66.2,-66.4],[-4.7,-6,-4.7,-2,0.5,2.1,2.8,2.7,1.7,0,-2,-3.6,-3.7,-2,0.7,3.3,5.4,7.2,9.1,11,12.7,14.1,15.9,17.6,17,13.2,9.1,6.6,5,3.3,1.5,0,-0.9,-0.8,-0.2,0.3,1,2.6,4.3,4.9,4.1,2.3,-0.4,-3.6,-7.1,-10.5,-13.8,-16.6,-18,-18.9,-19.2,-18.1,-15.8,-13.2,-11.7,-13.3,-17.7,-22.8,-27.3,-31.3,-35.1,-38.7,-41.7,-43.9,-45.4,-46.7,-47.8,-48.2,-48.3,-48.7,-49.4,-50.2,-51.6,-53.7,-55.7,-57.5,-59.1,-59.5,-59.4,-59.8,-60.8,-62.5,-64.8,-66.4,-67,-66.9,-66.8,-66.5,-65.5],[-6.9,-7.9,-6.3,-3.5,-0.9,1,2.1,2.1,0.8,-1.2,-3.1,-4.6,-4.9,-3.7,-1.3,1.5,3.9,6.2,8.6,10.5,11.9,13,14.2,14.9,14.1,11.9,9.3,7.2,5.4,3.9,3,2.3,1.8,1.8,2.5,3.2,3.8,5.3,6.6,6.3,4.6,2.8,1.6,0.5,-1.4,-4.4,-8.1,-11.3,-12.8,-13.6,-13.7,-12.4,-10.3,-8.7,-8.5,-11.3,-16.3,-21.6,-26.5,-30.7,-34.6,-38.2,-41.3,-43.7,-45.5,-46.8,-48,-48.7,-48.8,-48.8,-48.5,-48.2,-48.6,-50.4,-52.9,-55.4,-57.4,-58.5,-59.1,-60.2,-61.9,-63.7,-65.3,-66.3,-67,-67.2,-66.6,-65.2,-62.8],[-9.7,-9.7,-7.8,-5.3,-2.7,-0.3,1.4,1.7,0,-2.6,-4.9,-6.3,-6.6,-5.4,-2.8,0.4,3.3,5.9,8.5,10.4,11.4,12.4,13.5,13.8,13.1,11.9,10.5,8.8,7,5.8,5.5,5.5,5.2,4.8,5.1,5.5,5.7,6.4,6.9,6.1,4,2,1.5,1.9,1.5,-0.7,-4.1,-7,-8.2,-8.3,-8.4,-8,-7.7,-7.9,-8.8,-11.9,-16.7,-21.8,-26.9,-31.4,-34.9,-38.1,-41,-43.5,-45.7,-47.2,-48.5,-49.3,-49.1,-48.2,-47.4,-46.9,-47.1,-48.4,-50.6,-53.2,-55.5,-57,-58.3,-60,-62.1,-64.1,-65.2,-65.7,-66.1,-66,-64.5,-61.8,-58.6],[-13.1,-12.2,-10.2,-8,-5.2,-1.9,0.6,1,-0.9,-4.3,-7.3,-8.9,-8.9,-7.2,-4.1,-0.4,2.8,5.8,8.7,10.3,10.8,11.8,13.4,13.9,13.4,12.8,12,10.7,9.3,8.2,8.1,8.4,8.1,7.3,7.2,7.3,7,6.7,6.5,5.5,3.6,1.4,0.5,1.1,1.3,0,-2,-3.6,-4.3,-4,-3.9,-4.5,-6.2,-8.3,-10.1,-12.8,-17,-21.9,-27,-31.5,-34.9,-38,-41.1,-43.9,-46.2,-47.6,-48.6,-49.3,-49,-47.8,-46.7,-46.1,-46,-46.8,-48.8,-51.7,-54.4,-56.1,-57.4,-59.2,-61.4,-63.4,-64.5,-64.7,-64.4,-63.7,-61.4,-58.1,-55.1],[-16.8,-15.4,-13.7,-12,-9.1,-5.2,-2.3,-1.6,-3.5,-7,-10.1,-11.5,-11.2,-9.2,-5.8,-1.7,2.1,5.7,8.8,10.2,10.1,11,12.7,13.4,13.3,13.3,13.2,12.7,11.5,10.3,9.9,10.2,9.8,8.9,8.3,8,7.2,6.1,5.3,4.5,3.1,1.3,0.2,0.2,0,-0.7,-1.3,-1.5,-1.4,-0.9,-0.7,-2,-4.9,-8.4,-11.1,-13.6,-17.3,-21.9,-26.5,-30.5,-33.8,-37.3,-41,-44.2,-46.3,-47.3,-47.9,-48.6,-48.7,-47.6,-46.1,-45.2,-44.9,-45.7,-48.3,-52,-54.8,-56,-56.8,-58.1,-60,-61.7,-62.7,-62.6,-61.8,-60.7,-58.6,-56,-53.5],[-20.1,-18.8,-17.7,-16.5,-13.8,-9.9,-7.1,-6.6,-8,-10.5,-12.4,-12.9,-12.2,-10.3,-7,-2.7,1.7,5.8,8.9,10,9.8,10.3,11.3,11.6,11.7,12.7,13.9,14.2,13.3,11.9,11.1,11,10.6,9.8,8.8,7.9,6.6,4.9,3.6,2.8,2.1,1.2,0.6,0.1,-0.6,-1.4,-1.3,-0.8,0,0.7,0.5,-1.1,-4.6,-8.9,-12.5,-15.7,-19.3,-23.3,-26.8,-29.9,-32.9,-36.5,-40.3,-43.4,-45.2,-45.7,-46.2,-47.3,-48.2,-47.2,-45.5,-44.3,-43.9,-45.3,-49,-53.8,-56.5,-56.7,-56.5,-57.2,-58.5,-59.4,-59.6,-59.2,-58.4,-57.3,-56,-54.6,-52.7],[-23,-21.9,-21.3,-20.3,-17.8,-14.1,-11.9,-12,-13.1,-13.9,-13.8,-12.9,-11.5,-9.6,-6.7,-2.3,2.4,6.1,8.8,9.8,9.5,9.3,9.1,8.7,9.1,11.2,13.6,14.7,14.5,13.2,12.1,11.5,11.2,10.8,9.9,8.7,7,4.8,2.8,1.7,1.3,1,0.4,-0.2,-1.1,-1.8,-1.7,-1,-0.3,-0.2,-1.1,-3,-6.4,-11,-15.4,-19.5,-23.2,-26.3,-28.8,-31.2,-33.7,-36.6,-39.4,-41.8,-43,-43.2,-43.9,-45.7,-47.3,-46.8,-45.2,-43.8,-43.6,-45.6,-50.3,-55.5,-58.1,-57.9,-56.8,-56.6,-56.9,-56.9,-56.5,-55.9,-55.1,-54.1,-53.5,-53.3,-52.1],[-26.5,-25.4,-24.6,-23.4,-20.8,-17.2,-15.4,-16.2,-17.1,-16.6,-14.9,-12.6,-10.2,-7.9,-5.2,-1.1,3.3,6.4,8.3,9.1,8.6,7.5,6.4,5.9,6.8,9.2,11.9,13.8,14.5,14.1,13.2,12.2,11.7,12,11.8,10.8,9.3,7.3,5.1,3.5,2.6,1.3,-0.4,-1.9,-3,-3.5,-3.3,-2.7,-2.7,-3.8,-5.8,-8.1,-11.1,-15,-19.1,-23,-26.4,-29.1,-31.3,-33.4,-35.2,-36.8,-38.5,-40.2,-41.2,-41.5,-42.2,-44,-45.9,-46.4,-45.5,-44.4,-44.4,-46.7,-51.3,-55.9,-58.3,-58.2,-57.1,-56.1,-55.4,-54.7,-54,-53.5,-52.7,-52,-52.2,-52.8,-52.7],[-30.5,-29,-27.7,-26.1,-23.7,-20.5,-18.7,-19,-18.9,-17.3,-15,-12.1,-9.1,-6.5,-4.1,-0.7,3.1,5.7,7.2,7.6,6.5,4.6,3.6,3.6,4.8,7.1,9.6,11.8,13.3,13.9,13.5,12.5,12.4,13.3,14,13.8,12.9,11.8,10.6,9.3,7.4,3.9,-0.5,-3.9,-5.8,-6.3,-6,-5.6,-6.5,-8.8,-11.5,-14,-16.3,-18.7,-21.1,-23.8,-26.9,-30,-32.7,-34.6,-35.6,-36.4,-37.9,-39.6,-40.9,-41.5,-42.1,-43.1,-44.7,-46.1,-46.2,-45.5,-45.4,-47.2,-50.9,-54.5,-56.5,-57,-56.2,-55,-53.7,-52.6,-51.9,-51.7,-51.4,-51.3,-52.1,-53.5,-54.6],[-32.4,-30.9,-29.2,-27.7,-26,-23.6,-21.6,-20.5,-18.9,-16.6,-14.1,-11.3,-8.4,-5.9,-3.8,-1.1,2.1,4.4,5.6,5.2,3.2,1.1,0.3,0.7,2.3,4.7,7.5,10.1,12,13,13.1,12.7,13.2,14.8,16.3,16.6,16.5,16.8,17.3,16.8,14,8.5,2.1,-3,-6,-7.2,-7.4,-7.7,-9.3,-12.2,-15.2,-17.5,-19.2,-20.3,-21.3,-23.1,-26.3,-30.2,-33.4,-34.8,-35.3,-36.2,-38.1,-40,-41.1,-41.8,-42.7,-43.5,-44.6,-46.1,-46.8,-46.4,-45.7,-46.5,-49.1,-52.1,-54.3,-55,-54.3,-52.7,-51.1,-49.9,-49.6,-50.2,-50.8,-51.5,-52.9,-55,-57],[-31.2,-30.1,-28.6,-27.4,-26.4,-25,-23.3,-21.3,-18.5,-15.8,-13.4,-10.7,-7.9,-5.6,-3.5,-1.1,1.6,3.5,3.9,2.6,-0.1,-2.6,-3.6,-3.1,-1.3,1.8,5.4,8.7,11.2,12.6,13.2,13.5,14.5,16.2,17.7,18.2,18.7,20.2,22.2,22.3,19,13,6.5,1.4,-2.1,-4.4,-6.1,-7.5,-9.4,-12.3,-15.2,-17.5,-19.4,-20.9,-22.1,-23.8,-26.8,-30.7,-33.7,-34.9,-35.5,-36.9,-39.1,-40.8,-41.2,-41.7,-43.1,-44.5,-45.5,-46.6,-47.5,-47.5,-46.7,-46.5,-48.2,-51,-53.2,-53.8,-52.6,-50.5,-48.5,-47.4,-48,-49.7,-51.3,-52.5,-54.1,-56.5,-58.7],[-27.9,-27.4,-26.6,-25.7,-25.2,-24.8,-23.9,-21.7,-18.4,-15.6,-13.4,-10.8,-7.9,-5.2,-2.7,-0.4,1.7,2.8,2.3,0.4,-2.5,-5.4,-6.9,-6.3,-4.2,-0.8,3.5,7.8,11.1,13.3,14.6,15.7,16.7,17.5,18,18,18.6,20.4,22.7,23.1,20.1,14.7,9.5,5.3,2,-0.8,-3.7,-6,-8,-10.5,-13.3,-16.1,-19,-21.6,-23.5,-25.4,-27.9,-31.2,-33.8,-35.2,-36.2,-37.9,-40,-41.3,-41.4,-41.9,-43.9,-45.9,-47,-47.9,-49.1,-50,-49.9,-49.5,-50.1,-51.8,-53.4,-53.6,-52.2,-49.9,-48,-47.4,-48.7,-51,-53,-54.3,-55.7,-57.7,-59.7],[-23.5,-23.8,-23.8,-23.5,-23.5,-24.1,-24.2,-22.1,-18.6,-16.1,-14.2,-11.5,-8.3,-5.1,-2.1,-0.2,0.9,1,0,-1.8,-4.3,-6.9,-8.3,-7.6,-5.3,-1.9,2.5,7.3,11.3,14,16.1,18,19.1,19,18.3,17.6,17.5,18.1,18.9,18.8,16.3,12.3,8.5,5.1,2.4,0.2,-2.3,-4.8,-7,-9.4,-12,-15.2,-18.7,-22,-24.3,-26.2,-28.4,-31.3,-34,-35.7,-37.1,-38.5,-40,-41.2,-41.6,-42.4,-44.6,-47,-48.7,-50.4,-52.3,-54,-54.9,-54.5,-53.7,-53.6,-54,-53.8,-52.5,-50.8,-49.7,-50,-51.6,-53.5,-55,-56.1,-57.2,-58.5,-59.5],[-18.3,-19.3,-20.6,-21.4,-22.2,-23.9,-24.8,-22.8,-19.4,-17.1,-15.4,-12.6,-9.2,-5.5,-2.4,-0.8,-0.8,-1.8,-3.2,-4.6,-6.1,-7.9,-8.6,-7.6,-5.3,-2,2.1,6.5,10.3,13,15.7,18.6,20.3,20,18.7,17.6,16.5,14.8,13,11.5,9.6,6.9,4.1,1.3,-0.7,-1.7,-2.8,-4.7,-7.2,-9.7,-12.1,-15,-18.6,-22,-24.2,-26,-28.4,-31.6,-34.7,-36.8,-38.2,-39.1,-39.9,-40.8,-41.6,-42.7,-44.8,-47.6,-50.4,-53.5,-56.4,-58.6,-59.6,-58.5,-56,-54.1,-53.5,-53.1,-52.2,-51.4,-51.6,-52.8,-54.1,-54.9,-55.7,-56.8,-57.5,-57.8,-57.8],[-12.7,-14.3,-17.2,-19.5,-21.5,-24,-25.4,-23.6,-20.1,-17.8,-15.9,-13.1,-9.9,-6.5,-3.6,-2.4,-3.1,-5,-6.8,-7.7,-8.4,-9.1,-9,-7.5,-5,-1.8,1.5,4.7,7.4,10.2,13.4,16.9,19.3,19.2,17.7,16.1,14.1,10.8,6.9,4.3,2.5,0.6,-1.5,-3.6,-5,-5.4,-5.8,-7.1,-9.3,-11.8,-13.8,-15.9,-19.1,-22.5,-24.5,-26.1,-28.6,-31.9,-35.2,-37.7,-39.3,-40,-40.3,-40.8,-41.7,-42.9,-44.9,-47.9,-51.8,-55.8,-59.1,-60.9,-60.8,-58.3,-54.8,-52.4,-51.4,-50.9,-50.2,-50,-51.4,-53.3,-54,-53.7,-54.3,-55.6,-56.2,-55.9,-55.2],[-7.4,-9.8,-14,-17.8,-20.7,-23.3,-24.9,-23.4,-20.3,-17.8,-15.6,-13,-10.3,-7.7,-5.7,-4.9,-6.1,-8.4,-10.2,-10.8,-10.8,-10.5,-9.5,-7.6,-4.9,-2.1,0.3,2.1,4.1,6.8,10.2,13.6,15.9,15.9,14.4,12.5,9.9,5.9,1.3,-2,-3.8,-5.3,-6.8,-8.2,-9.1,-10,-11,-11.9,-13.5,-15.4,-16.8,-18.5,-21.4,-24.4,-25.9,-27.1,-29.1,-31.9,-34.9,-37.6,-39.6,-40.7,-41,-41.3,-42,-43,-44.7,-47.7,-52,-55.7,-57.9,-58.2,-57,-54.2,-51.1,-49.2,-48.3,-47.7,-46.9,-47,-48.8,-51,-51.6,-51,-51.6,-53.1,-53.8,-53.7,-53.3],[-3.2,-6.2,-11.2,-15.8,-19.1,-21.5,-22.7,-22,-19.9,-17.8,-15.4,-12.7,-10.5,-9,-8.1,-8.1,-9.2,-11.3,-12.8,-13.1,-12.5,-11.5,-9.9,-7.8,-5.5,-3.1,-1.4,-0.1,1.7,4.4,7.4,10,11.3,10.9,9.5,8,5.5,1.6,-3,-6.7,-8.7,-10,-11,-11.9,-13,-14.6,-16.3,-17.3,-18.2,-19.4,-20.5,-22.2,-24.8,-27.2,-28.2,-28.7,-30,-32.1,-34.5,-37.2,-39.4,-40.8,-41.6,-42,-42.4,-43,-44.3,-46.7,-50,-52.3,-52.8,-52,-50.8,-49.1,-47.2,-46,-45.5,-45.1,-44.5,-44.6,-46.1,-48.1,-48.7,-48.4,-49,-50.4,-51.4,-52.2,-52.5],[-0.5,-3.9,-8.8,-13.6,-17.1,-19,-19.7,-19.5,-18.6,-17.1,-14.6,-11.7,-9.9,-9.7,-10.4,-11.3,-12.3,-13.4,-14.1,-14,-13.2,-12,-10.2,-8.2,-6.3,-4.3,-2.6,-1.1,0.9,3.6,6.2,7.9,8.2,7.2,5.8,4.2,1.6,-1.9,-5.6,-9,-11.5,-12.9,-14.1,-15.2,-16.7,-18.7,-20.4,-21.3,-22,-22.7,-23.8,-25.5,-28,-30,-30.5,-30.5,-31.1,-32.6,-34.9,-37.5,-39.4,-40.9,-42.1,-42.9,-43.4,-43.7,-44.2,-45.2,-46.3,-47.1,-47.2,-46.8,-46.3,-45.3,-44.2,-43.6,-43.9,-44.2,-44.1,-44.2,-45.1,-46.5,-47.1,-47,-47.7,-49.3,-50.7,-51.9,-52.7],[-0.1,-3.5,-7.8,-11.8,-14.7,-16.1,-16.5,-16.6,-16.2,-14.9,-12.4,-9.4,-8.1,-9.2,-11.8,-14.2,-15.4,-15.5,-15.2,-14.6,-13.8,-12.6,-10.7,-8.7,-6.9,-4.9,-2.8,-0.9,1.4,3.9,6.3,8,8.4,7.4,5.5,2.6,-0.9,-4.1,-7.1,-10.1,-12.6,-14.2,-15.8,-17.5,-19.6,-21.7,-23,-23.9,-24.8,-25.5,-26.4,-28.2,-30.7,-32.4,-32.3,-31.7,-31.7,-32.9,-35.2,-37.8,-39.7,-41.1,-42.4,-43.7,-44.6,-44.6,-44.2,-43.6,-42.9,-42.6,-43.4,-44.2,-44.2,-43.1,-42.2,-42.4,-43.4,-44.2,-44.4,-44.6,-45.1,-46.1,-46.9,-47.4,-48.7,-50.7,-52.2,-53.3,-54.3],[-1.4,-4.7,-8.2,-10.9,-12.5,-13.1,-13.2,-13.2,-12.9,-11.9,-9.8,-7.2,-6.4,-8.3,-12.2,-16.1,-17.7,-17.3,-16.4,-15.8,-14.9,-13.5,-11.3,-8.9,-7,-4.7,-2.2,0.3,2.8,5.2,7.4,9.4,10.5,9.9,7.4,3.3,-1.3,-4.9,-7.8,-10.7,-12.9,-14.6,-16.4,-18.6,-21.2,-23.1,-24.1,-25.1,-26.5,-27.5,-28.4,-30.2,-32.6,-34,-33.7,-32.6,-31.9,-32.4,-34.4,-37.2,-39.4,-40.8,-42.1,-43.4,-44.3,-44.3,-43.3,-41.9,-40.3,-39.6,-40.6,-42.3,-42.8,-41.8,-41,-41.4,-42.8,-43.7,-43.7,-43.7,-44.2,-45.5,-47.1,-48.8,-50.8,-52.9,-54.4,-55.6,-56.5],[-3,-6.4,-9.3,-11,-11.5,-11.2,-10.5,-9.8,-9.7,-9.9,-9.3,-7.7,-7,-8.5,-12.3,-16.4,-18.2,-17.7,-16.8,-16.5,-15.8,-14,-11.4,-8.9,-6.7,-4.4,-1.4,1.9,4.9,7.1,8.9,10.6,11.8,11.3,8.6,4.2,-0.4,-3.9,-7.1,-10.3,-12.6,-14.3,-16.3,-18.9,-21.6,-23.5,-24.4,-25.5,-27,-28.1,-29.1,-30.8,-33,-34.3,-34,-32.9,-31.9,-31.8,-33.2,-35.8,-38.3,-39.7,-40.6,-41.5,-41.9,-41.8,-40.9,-39.6,-38.2,-37.4,-37.9,-39.9,-41.4,-41.1,-40.1,-40.3,-41.3,-42,-41.7,-41.5,-42.4,-44.4,-47,-49.7,-52.3,-54.5,-56.2,-57.6,-58.6],[-3.3,-7.2,-10,-11.2,-11.1,-10.1,-8.5,-7.3,-7.7,-9.8,-11.5,-11.2,-10.1,-10.4,-12.8,-15.7,-17,-16.5,-15.9,-16,-15.7,-14,-11.4,-9.1,-7,-4.5,-1.1,3,6.6,8.8,10,11.1,11.7,10.8,8.1,4.1,0.3,-2.5,-5.4,-9.1,-12.1,-14.1,-16.2,-18.9,-21.7,-23.6,-24.6,-25.5,-26.5,-27.2,-28,-29.5,-31.5,-33,-33.1,-32.3,-31.6,-31.5,-32.5,-34.5,-36.6,-37.9,-38.6,-38.8,-38.5,-38.2,-38,-37.3,-36.4,-35.7,-35.9,-38,-40.3,-40.7,-39.6,-39.1,-39.5,-39.8,-39.4,-39.3,-40.9,-43.6,-46.5,-49.4,-52.5,-55.3,-57.6,-59.5,-60.7],[-1.9,-6.7,-9.8,-10.9,-10.6,-9.5,-7.9,-7,-8.1,-11.4,-14.8,-15.7,-14.6,-13.9,-14.3,-15.2,-15.5,-14.9,-14.4,-14.6,-14.8,-13.8,-11.9,-9.8,-7.6,-5,-1.2,3.5,7.5,9.7,10.8,11.3,11.3,9.9,7.1,3.5,0.2,-2,-4.8,-8.8,-12.3,-14.6,-16.7,-19.2,-21.9,-24,-25,-25.3,-25.4,-25.6,-25.9,-27,-28.9,-30.6,-31.2,-30.9,-30.7,-31,-31.9,-33.3,-34.8,-36,-36.8,-36.6,-35.9,-35.6,-35.8,-35.6,-35,-34.4,-34.8,-36.8,-39.2,-40.1,-39.1,-37.9,-37.6,-37.7,-37.4,-37.8,-39.7,-42.5,-45.1,-48.1,-52,-55.8,-58.9,-61.3,-62.8],[0.2,-5.4,-8.9,-10.4,-10.6,-10.1,-9.4,-9.5,-11.3,-15,-18.7,-20,-19.3,-18.2,-17,-16,-15.1,-14,-13.1,-13.2,-13.7,-13.7,-12.8,-10.9,-8.2,-5,-1,4,8.3,10.8,11.7,12,11.5,9.8,6.9,3.3,-0.2,-3.1,-6.4,-10.3,-13.6,-16,-18,-20.2,-22.8,-24.7,-25.3,-24.7,-24.2,-24.2,-24.2,-24.7,-26.4,-28.3,-29.3,-29.3,-29.3,-29.9,-30.9,-31.8,-33.1,-34.6,-35.7,-35.7,-35.2,-35,-34.9,-34.5,-33.8,-33.4,-33.8,-35.4,-37.7,-39,-38.3,-36.7,-35.7,-35.6,-35.8,-36.5,-38.3,-40.9,-43.6,-47.1,-51.8,-56.3,-59.9,-62.6,-64.1],[1.7,-4.3,-8.5,-10.8,-12.2,-12.7,-12.8,-13.8,-16.1,-19.2,-21.9,-22.9,-22.7,-21.9,-20.1,-17.9,-15.8,-13.9,-12.5,-12,-12.5,-13.2,-13.4,-11.9,-8.8,-4.8,-0.6,4.4,8.9,11.4,12.2,12.4,11.9,10,7,3.2,-1,-5.2,-9.2,-12.8,-15.5,-17.9,-20.1,-22.3,-24.3,-25.5,-25.1,-23.9,-23.4,-23.8,-23.8,-23.8,-25.1,-26.9,-28,-28,-27.9,-28.4,-29.4,-30.5,-32.1,-34.1,-35.7,-36.3,-36.3,-35.9,-35.2,-34.2,-33.2,-32.7,-33,-34.4,-36.6,-38,-37.6,-36,-34.9,-34.8,-35.2,-36,-37.7,-40.3,-43.6,-47.5,-52.1,-56.6,-60.2,-63,-64.3],[1.8,-4.5,-9.2,-12.7,-15.2,-16.4,-17,-18.4,-20.3,-22.1,-23.4,-24,-24.4,-24.2,-22.5,-19.7,-16.9,-14.4,-12.4,-11,-10.9,-11.7,-12.6,-11.9,-8.9,-4.6,-0.4,3.9,7.7,9.8,10.9,11.8,11.8,10.2,7.1,3,-1.9,-7,-11.7,-14.9,-17.3,-19.6,-22,-24.1,-25.6,-25.9,-24.7,-23.2,-23.2,-24.3,-24.6,-24.2,-24.7,-25.8,-26.5,-26.4,-26.4,-27,-28.2,-29.9,-32.2,-34.7,-36.6,-37.7,-37.9,-37.1,-35.7,-34.2,-33,-32.4,-32.8,-34.3,-36.4,-37.9,-37.9,-37.1,-36.4,-36.1,-36.1,-36.7,-38.4,-41.5,-45.5,-49.3,-52.9,-56.6,-60,-62.6,-63.7],[0.4,-5.9,-11,-15.3,-18.5,-20.2,-20.8,-21.8,-22.9,-23.4,-23.7,-24.1,-24.9,-25.1,-23.5,-20.5,-17.7,-15.5,-13.4,-11.3,-10.1,-10.1,-10.7,-10.6,-8.4,-4.7,-0.7,2.6,5.1,6.7,8.1,9.8,10.7,9.6,6.5,2.3,-2.7,-8.1,-12.9,-16,-18.3,-20.6,-22.7,-24.4,-25.6,-25.8,-24.6,-23,-23.4,-25.4,-26.3,-25.3,-24.5,-24.5,-24.6,-24.5,-24.8,-25.9,-27.7,-30.2,-33.2,-35.8,-37.5,-38.5,-38.4,-37.2,-35.4,-33.7,-32.3,-31.8,-32.7,-34.4,-36.4,-38,-38.8,-39.1,-39.1,-38.7,-38.5,-38.8,-40.3,-43.6,-47.8,-51.1,-53.5,-56.4,-59.6,-61.9,-62.7],[-2.1,-8.1,-13.1,-17.7,-21.3,-23,-23.3,-23.8,-24,-23.8,-23.6,-24,-24.6,-24.5,-22.8,-20.1,-18,-16.9,-15.5,-13.3,-11,-9.6,-8.9,-8.5,-7.3,-4.7,-1.4,1.1,2.7,3.9,5.3,7,8,7.1,4.4,0.9,-3.5,-8.6,-13.2,-16.3,-18.6,-20.8,-22.5,-23.8,-25.1,-25.7,-25,-23.7,-24,-26.3,-27.5,-26.3,-24.6,-23.9,-24,-24.2,-24.6,-25.8,-28.2,-31.5,-34.7,-36.8,-37.7,-38,-37.5,-36.1,-34.5,-32.8,-31.6,-31.4,-32.4,-34.1,-36,-37.7,-39.2,-40.7,-41.4,-41.4,-41.4,-41.9,-43.2,-45.8,-49.2,-51.7,-53.6,-56.3,-59.3,-61.1,-61.4],[-5.6,-10.8,-15.2,-19.7,-23.1,-24.4,-24.3,-24.3,-24.3,-23.8,-23.3,-23.3,-23.5,-23,-21.5,-19.4,-18.1,-17.8,-17.3,-15.4,-12.6,-9.8,-7.6,-6.3,-5.6,-4.3,-2,0.1,1.4,2.2,3,3.8,4.1,3.1,1.1,-1.3,-4.6,-9.2,-13.6,-16.7,-18.9,-20.8,-22.2,-23.5,-25.1,-26.3,-26.3,-25.3,-25.3,-26.8,-27.9,-27.2,-25.7,-25.2,-25.9,-26.5,-26.5,-27.4,-29.8,-33.2,-36.1,-37.2,-36.9,-36.3,-35.6,-34.6,-33.3,-31.8,-30.9,-30.9,-32,-33.8,-35.8,-37.6,-39.4,-41.4,-42.6,-43.2,-43.8,-44.7,-45.9,-47.9,-50.3,-52.3,-54,-56.4,-58.7,-59.8,-59.7],[-10,-13.8,-17.4,-21.2,-24,-24.8,-24.4,-24.1,-23.8,-23.4,-23,-22.8,-22.5,-21.9,-20.8,-19.3,-18.3,-18.2,-18.1,-16.4,-13.5,-10.2,-7.1,-5.2,-4.6,-4,-2.5,-0.8,0.5,0.9,0.8,0.9,0.8,-0.3,-2.1,-3.9,-6.3,-10.4,-15.1,-18.2,-19.7,-20.9,-22.2,-23.7,-25.7,-27.5,-28,-27.4,-27.1,-27.7,-28.3,-28.2,-27.7,-27.9,-28.9,-29.5,-29.2,-29.6,-31.6,-34.5,-36.4,-36.4,-35.3,-34.2,-33.4,-32.7,-31.7,-30.5,-29.7,-29.8,-31.1,-33.5,-36.2,-38.1,-39.5,-40.8,-42,-43.1,-44.3,-45.7,-47,-49,-51.4,-53.4,-55,-56.7,-57.9,-57.9,-57.4],[-14.1,-16.6,-19.1,-21.9,-23.9,-24.4,-23.9,-23.4,-23.3,-23.4,-23.4,-23.1,-22.4,-21.5,-20.7,-19.7,-18.7,-18.1,-17.6,-16,-13.4,-10.3,-7.4,-5.3,-4.6,-4.1,-3.3,-2.2,-1.4,-1.4,-1.7,-1.5,-1.2,-2.2,-4.3,-6.2,-8.3,-12.1,-16.8,-19.8,-20.8,-21.5,-22.7,-24.6,-27,-29,-29.7,-29.3,-28.8,-28.6,-28.6,-28.8,-29.2,-30.1,-31.2,-31.8,-31.5,-31.5,-32.6,-34.4,-35.3,-34.6,-33.3,-32.1,-31.3,-30.8,-30,-29,-28.3,-28.7,-30.6,-33.6,-36.6,-38.1,-38.5,-38.7,-39.5,-41.2,-43.4,-45.3,-46.9,-49.1,-51.7,-53.8,-55.4,-56.8,-57.1,-56.3,-55.2],[-17.1,-18.7,-20.1,-21.8,-23.1,-23.4,-22.9,-22.6,-23,-24,-24.4,-24.1,-23.1,-21.8,-20.9,-20,-18.8,-17.5,-16.3,-14.7,-12.3,-9.5,-7.2,-5.6,-4.8,-4.5,-4.4,-4.2,-4.1,-4.3,-4.5,-4,-3.2,-3.9,-5.9,-8,-10.3,-13.9,-18,-20.7,-21.6,-22.4,-24.1,-26.5,-28.9,-30.6,-31.3,-30.9,-30.2,-29.6,-29.3,-29.5,-30.3,-31.3,-32.6,-33.4,-33.4,-33.2,-33.2,-33.6,-33.6,-32.9,-31.6,-30.2,-29.4,-29.1,-28.6,-28.1,-27.9,-29,-31.5,-34.6,-36.9,-37.5,-37,-36.6,-37.2,-39.3,-42.1,-44.5,-46.2,-48.1,-50.4,-52.6,-54.5,-56,-56.2,-55.1,-53.6],[-18.7,-19.9,-20.6,-21.4,-22.2,-22.6,-22.3,-22.3,-23.1,-24.3,-25,-24.8,-23.9,-22.7,-21.7,-20.8,-19,-16.9,-15,-13.1,-10.8,-8.2,-6.3,-5.3,-4.7,-4.5,-5.1,-6,-6.7,-7,-7.1,-6.6,-6.2,-6.6,-7.9,-9.7,-12.2,-15.6,-19.1,-21.2,-22.2,-23.4,-25.6,-28.2,-30.3,-31.9,-32.6,-32.3,-31.6,-31.1,-30.8,-31,-31.6,-32.6,-34,-35.1,-35.4,-34.9,-33.9,-33.1,-32.7,-32.2,-31.1,-29.5,-28.4,-28,-28,-28,-28.8,-30.9,-34.1,-36.6,-37.7,-37.5,-36.8,-36.2,-36.7,-38.6,-41.1,-43.2,-44.5,-45.8,-47.6,-49.8,-52,-54,-54.9,-54.1,-52.5],[-19.1,-20.2,-20.5,-20.6,-21.2,-22,-22.4,-22.7,-23.3,-23.9,-24,-24,-23.6,-23.1,-22.6,-21.7,-19.7,-17,-14.5,-12.2,-9.9,-7.4,-5.5,-4.3,-3.5,-3.6,-4.9,-6.7,-8.3,-9.1,-9.3,-9.3,-9.5,-10,-10.7,-11.9,-14.2,-17.4,-20.2,-21.7,-22.5,-24,-26.5,-29,-30.8,-32.3,-33.2,-33.1,-32.8,-32.8,-32.6,-32.5,-33.1,-34.2,-35.4,-36.4,-36.8,-36.2,-34.5,-32.9,-32.3,-32.1,-31.4,-29.9,-28.6,-28.2,-28.2,-28.8,-30.5,-33.5,-36.9,-38.6,-38.7,-38.2,-37.7,-37.2,-37.7,-39.2,-40.6,-41.5,-42.1,-43,-44.4,-46.3,-48.9,-51.6,-53.3,-53.4,-52],[-19,-19.7,-19.4,-19.1,-19.6,-21.1,-22.4,-23.3,-23.5,-22.9,-21.9,-21.5,-21.8,-22.1,-22.4,-22,-20.1,-17.5,-14.8,-12.2,-9.8,-7.4,-5,-2.9,-1.6,-2,-4,-6.4,-8.7,-10.3,-11.1,-11.5,-12,-12.6,-13.1,-14.1,-16.3,-19.3,-21.6,-22.2,-22.5,-24,-26.6,-28.9,-30.4,-31.6,-32.5,-32.7,-33,-33.6,-33.7,-33.8,-34.6,-35.7,-36.5,-37,-37.2,-36.6,-34.7,-32.7,-31.8,-31.7,-31.2,-30.2,-29.5,-29.3,-29.3,-30.1,-32.4,-35.6,-38.5,-39.5,-39.3,-39,-38.6,-38.5,-39.3,-40.6,-41.2,-41.1,-40.9,-41.3,-42.2,-43.9,-46.6,-49.8,-52.1,-52.8,-51.8],[-19,-19,-18.3,-17.6,-18,-19.8,-22.1,-23.6,-23.4,-21.5,-19.2,-18.5,-19.4,-20.7,-21.7,-21.6,-20,-17.7,-15,-12.1,-9.5,-7,-4.2,-1.4,0.2,-0.6,-3,-5.6,-8,-10.4,-11.9,-12.5,-12.8,-13.4,-14.2,-15.5,-18,-21.2,-22.8,-22.5,-22.5,-23.8,-26,-28,-29.4,-30.2,-30.8,-31.1,-32,-33.3,-34.2,-35,-35.9,-36.7,-36.9,-36.9,-36.9,-36.5,-34.8,-32.7,-31.4,-31,-30.3,-29.7,-29.9,-30.4,-30.9,-32,-34.3,-37.1,-39,-39.6,-39.7,-39.9,-39.7,-39.9,-41.1,-42.4,-42.8,-42.6,-42.2,-42.1,-42.4,-43.8,-46.2,-49.1,-51.2,-52.1,-51.7],[-19.6,-19.3,-18.3,-17.3,-17.4,-19.3,-21.9,-23.6,-22.7,-19.6,-16.6,-16.2,-17.8,-19.7,-21,-20.9,-19.4,-17.3,-14.5,-11.2,-8,-5.2,-2.5,0.3,1.6,0.2,-2.6,-5.1,-7,-9,-10.8,-11.7,-12,-12.6,-13.7,-15.4,-18.6,-22,-23.2,-22.6,-22.9,-24.6,-26.4,-27.8,-28.8,-29.3,-29.3,-29.5,-30.7,-32.5,-34.3,-35.7,-36.7,-37.1,-37,-36.7,-36.5,-36.4,-35.3,-33.3,-31.5,-30.5,-29.7,-29.3,-30.1,-31.5,-32.6,-34,-36,-38,-39.1,-39.5,-40,-40.5,-40.7,-41.4,-43,-44.4,-44.9,-45,-44.9,-44.5,-44.4,-45.3,-47.1,-48.9,-50.1,-50.9,-51],[-20.5,-20.1,-19.2,-18.2,-18.1,-19.4,-21.5,-22.9,-21.5,-18,-15.3,-15.4,-17.2,-19.2,-20.6,-20.6,-18.9,-16.2,-12.9,-9.1,-5.6,-2.7,-0.1,2.1,2.7,0.7,-2.6,-4.9,-6,-7.1,-8.6,-9.5,-9.7,-10.2,-11.5,-13.7,-17.6,-21.4,-22.8,-23,-24.4,-27.1,-28.7,-29.2,-29.5,-29.2,-28.7,-28.7,-29.9,-32,-34.1,-35.8,-37,-37.4,-37.4,-37.1,-36.9,-36.9,-36.4,-34.5,-32.3,-30.9,-30.1,-29.9,-30.8,-32.3,-33.7,-35,-36.5,-38,-38.9,-39.4,-39.9,-40.4,-41,-42.6,-44.9,-46.3,-47,-47.3,-47.3,-46.7,-46.6,-47.2,-48.2,-48.9,-49.2,-49.5,-50.1],[-20.2,-20,-19.5,-19.2,-19.2,-19.3,-20.3,-21.4,-20.7,-18.3,-16.4,-16.3,-17.5,-18.9,-20.4,-20.6,-18.6,-14.9,-10.7,-6.8,-3.4,-0.6,1.8,3.2,2.8,0.5,-2.3,-4.1,-4.6,-5.4,-6.8,-7.5,-7.4,-7.7,-9.2,-11.9,-16.3,-20.4,-22.9,-24.5,-27.1,-30.2,-31.4,-31.1,-30.4,-29.6,-28.8,-28.8,-30,-32,-34.2,-36,-37.3,-38,-38.5,-38.6,-38.3,-38.2,-37.8,-36.1,-33.9,-32.2,-31.4,-31.4,-32.1,-33.1,-33.8,-34.5,-35.6,-36.9,-38.3,-39.3,-40.2,-40.7,-41.6,-43.7,-46.2,-47.9,-48.7,-49.3,-49.2,-48.4,-48.2,-49,-49.7,-49.7,-49,-48.8,-49.5],[-18.7,-18.7,-18.9,-19.5,-19.5,-18.8,-19,-20.4,-21,-20.1,-18.9,-18.5,-18.5,-19.3,-20.5,-20.7,-18.5,-14.2,-9.5,-5.7,-2.4,0.3,2.3,2.7,1.3,-0.9,-2.4,-3,-3.2,-4.2,-5.9,-6.6,-6.5,-7.1,-8.9,-12,-16.4,-20.6,-23.9,-26.7,-29.6,-31.9,-32.3,-31.6,-30.8,-30.1,-29.6,-29.8,-30.8,-32.6,-34.7,-36.4,-37.8,-38.9,-39.7,-40.3,-40.4,-40.2,-39.8,-38.6,-36.6,-34.7,-33.7,-33.7,-34,-34.1,-33.8,-33.8,-34.7,-36.3,-38.1,-39.8,-41.2,-42.3,-43.6,-45.6,-47.7,-49.1,-49.8,-50.4,-50.4,-49.6,-49.4,-50.3,-51,-50.3,-49,-48.3,-49],[-17.2,-17.7,-18,-18.4,-18.1,-17.4,-18.3,-20.6,-21.9,-21.9,-21.4,-20.9,-20.4,-20.5,-21,-20.6,-18.3,-14.5,-10.3,-6.6,-3.2,-0.4,0.8,0.3,-1.6,-3.3,-3.7,-3.4,-3.5,-4.7,-6.3,-6.8,-7.1,-8.4,-10.5,-13.8,-17.9,-21.6,-25.1,-28.4,-30.9,-31.9,-31.7,-31.2,-30.9,-30.7,-30.7,-31.1,-32.1,-33.6,-35.4,-37,-38.2,-39.1,-40.1,-41.4,-42.6,-42.8,-42.5,-41.6,-39.8,-37.7,-36.4,-35.9,-35.8,-35.4,-34.5,-34.2,-35.1,-37,-38.9,-40.4,-42.1,-44.2,-46.2,-48.1,-49.7,-50.3,-50.3,-50.3,-50.1,-49.5,-49.6,-50.4,-50.7,-49.5,-48,-47.2,-47.8],[-16.5,-17,-16.6,-16.1,-15.4,-15.5,-17.6,-20.4,-21.7,-22,-22.5,-22.8,-22.7,-22.5,-22,-20.7,-18.5,-15.6,-12.6,-9.4,-6.1,-3.8,-3.2,-4.1,-5.7,-6.9,-7.2,-6.9,-6.6,-7,-7.2,-7.1,-7.7,-9.6,-12.2,-15.7,-19.7,-23.1,-26.3,-29.3,-31.2,-31.6,-31.3,-31.1,-31.2,-31.3,-31.5,-32,-33.1,-34.7,-36.3,-37.7,-38.4,-38.7,-39.5,-41.5,-43.5,-44.2,-44,-43.4,-41.9,-39.9,-38,-36.9,-36.8,-36.7,-36.1,-35.8,-36.8,-38.7,-40.3,-41.2,-42.7,-45.4,-48.1,-50.2,-51.4,-51.3,-50.4,-49.4,-48.5,-48.1,-48.3,-48.9,-48.4,-46.9,-45.5,-45.1,-45.5],[-15.9,-15.6,-14.1,-13,-12.9,-14.1,-16.4,-18.6,-19.6,-20.7,-22.6,-24,-24.6,-24.4,-23.4,-21.7,-19.8,-17.8,-15.5,-13,-10.5,-9,-8.8,-9.2,-10,-11.3,-12.3,-12.2,-11.2,-9.6,-7.8,-6.7,-7.5,-9.8,-13,-17.1,-21.4,-25,-28,-30.2,-31.4,-31.7,-31.7,-31.6,-31.5,-31.5,-31.6,-32.1,-33.2,-34.9,-36.6,-37.9,-38.1,-38,-38.5,-39.9,-41.4,-42.1,-42.5,-42.7,-42.1,-40.5,-38.2,-36.8,-37.2,-38.3,-38.6,-38.6,-39.3,-40.8,-41.9,-42.5,-43.9,-46.5,-49.3,-51.2,-51.9,-51.4,-50,-48.1,-46.7,-46.2,-46.2,-46.2,-45.1,-43.2,-41.8,-41.5,-41.8],[-15,-13.5,-11.2,-10.2,-11.1,-13,-14.8,-15.9,-17.1,-19.4,-22.4,-24.6,-25.9,-26.2,-25.4,-23.9,-22.5,-20.7,-18.6,-16.5,-14.5,-13.3,-13,-12.9,-13.5,-15.4,-17.1,-16.9,-14.7,-11.5,-8.4,-6.8,-7.5,-9.9,-13.3,-17.6,-22.1,-26.2,-29.2,-30.9,-31.5,-31.8,-32.1,-32.3,-32.1,-31.8,-31.7,-31.9,-32.7,-34.2,-35.8,-36.8,-37.2,-37.3,-37.4,-37.5,-37.4,-37.7,-39,-40.5,-41,-40.2,-38.1,-36.9,-38.1,-40.3,-41.7,-41.9,-42.1,-42.8,-43.5,-44.4,-45.8,-47.8,-50,-51.4,-51.6,-50.6,-48.5,-46.1,-44.7,-44.4,-44.2,-43.7,-42.2,-39.8,-37.7,-36.8,-36.6],[-13.9,-11.7,-9.2,-8.7,-10.3,-12.4,-13.3,-13.6,-15.1,-18.4,-22.1,-24.9,-26.9,-28.2,-28.1,-27,-25.4,-23.3,-20.9,-18.6,-16.8,-15.7,-15.4,-15.6,-16.9,-19.3,-21,-20,-16.8,-13.1,-10,-8.5,-9,-11.1,-14.2,-17.9,-22.2,-26.5,-29.8,-31.2,-31.4,-31.6,-32.4,-33.2,-33.3,-32.9,-32.2,-31.7,-32.3,-33.4,-34.4,-35,-35.8,-36.8,-37,-35.6,-33.7,-33.4,-35.6,-38.3,-40,-40.3,-39.1,-38.3,-39.8,-42.5,-44.2,-44.6,-44.5,-44.7,-45.5,-46.4,-47.3,-48.5,-50,-51.1,-50.8,-48.9,-46,-43.6,-42.6,-42.7,-42.4,-41.6,-39.8,-37.1,-34.2,-32.5,-32.2],[-13.2,-11.1,-9,-9,-11.1,-12.9,-12.9,-12.2,-13.7,-17.6,-22,-25.4,-28.3,-30.5,-31.1,-29.8,-27.4,-24.6,-21.8,-19.4,-18,-17.8,-18.2,-18.9,-20.5,-22.7,-23.7,-22.1,-19,-15.6,-12.8,-11.5,-11.7,-13.3,-15.9,-19.1,-23,-27.1,-30.3,-31.4,-31.3,-31.4,-32.5,-33.9,-34.5,-34,-32.6,-31.7,-32.3,-33.2,-33.5,-33.5,-34.5,-36.2,-36.5,-34.5,-31.6,-31.1,-33.8,-37.5,-40.3,-41.7,-41.3,-40.9,-42.1,-44.4,-45.9,-46.3,-46.4,-46.9,-47.8,-48.4,-48.5,-48.6,-49.4,-50.1,-49.3,-46.8,-43.6,-41.3,-40.6,-40.6,-40.1,-39,-37.2,-34.7,-32,-30.3,-30.2],[-13.1,-11.7,-10.3,-10.7,-13,-14.7,-13.9,-12.6,-13.8,-17.8,-22.6,-26.5,-29.9,-32.3,-32.8,-30.8,-27.5,-24.4,-21.7,-19.7,-19.3,-20.2,-21.2,-21.9,-23,-24.4,-24.9,-23.7,-21.7,-19.3,-16.8,-15.2,-15,-16.1,-18.4,-21.4,-24.7,-28.3,-31,-31.7,-31.4,-31.6,-32.8,-34.2,-34.9,-34.1,-32.3,-31.2,-32,-33,-32.9,-32.4,-33.1,-34.7,-35.4,-34.2,-32.3,-32.2,-34.9,-38.7,-42.1,-43.9,-44,-43.8,-44.7,-46.4,-47.5,-47.9,-48.3,-49.1,-50.1,-50.7,-50.4,-49.6,-49.3,-49,-47.7,-44.9,-41.7,-39.6,-38.6,-38.1,-37.3,-36.3,-35.2,-33.8,-31.9,-30.5,-30.7],[-13.8,-13.2,-12.6,-13.5,-15.8,-17.3,-16.7,-15.9,-17.4,-21.1,-25,-28.2,-30.9,-32.9,-32.7,-30.1,-26.4,-23.3,-20.9,-19.8,-20.6,-22.1,-23,-23.2,-23.6,-24.2,-24.6,-24.7,-24.4,-23.3,-21.4,-19.6,-18.7,-19.5,-21.6,-24.1,-26.6,-29.5,-31.6,-32.1,-31.9,-32.2,-33,-34,-34.4,-33.4,-31.5,-30.5,-31.4,-32.3,-32.2,-31.6,-31.9,-33.2,-34.5,-35.1,-35.3,-36.1,-38.3,-41.5,-44.6,-46.4,-46.6,-46.5,-47.2,-48.4,-49.2,-49.6,-49.9,-50.8,-52,-52.9,-52.9,-51.8,-50.1,-48.3,-46.2,-43.4,-40.4,-38.2,-36.8,-35.8,-35.1,-34.7,-34.8,-34.7,-33.8,-32.6,-32.7],[-15,-15.2,-15.5,-17,-19.5,-21.3,-21.7,-22.2,-24.1,-26.6,-28.5,-29.8,-31,-31.9,-31.2,-28.6,-24.8,-21.4,-19.5,-19.7,-21.6,-23.2,-23.3,-22.9,-23,-23.3,-24,-25.5,-26.6,-26.6,-25.4,-23.7,-22.5,-22.7,-24.2,-25.9,-27.8,-30.1,-32,-32.7,-32.6,-32.6,-33,-33.6,-33.7,-33.2,-32,-31.4,-31.9,-32.2,-31.7,-31.3,-31.7,-33.2,-35.1,-37.1,-38.8,-40.4,-42.1,-44.6,-47.2,-48.8,-49,-49,-49.3,-50.1,-50.7,-50.9,-51.1,-51.8,-53.2,-54.4,-54.8,-53.5,-50.7,-47.4,-44.7,-42.1,-39.5,-37.2,-35.4,-34.4,-34.2,-34.6,-35.4,-36.3,-36.2,-35.2,-35.4]]"),at=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Nt=(i,e,t)=>i+(e-i)*t;function ct(i,e,t){let n=at((t-i)/(e-i));return n*n*(3-2*n)}const xa=i=>()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,Tr=[-800,-300,250,600,720,750,800,1e3,1500,1848,1956,1970,2026],xh=[0,.09,.18,.26,.345,.43,.49,.57,.65,.74,.835,.91,1];function vh(i,e,t){let n=1;for(;n<e.length-1&&e[n]<i;)n++;return Nt(t[n-1],t[n],at((i-e[n-1])/(e[n]-e[n-1])))}const Xs=i=>vh(i,xh,Tr),Ii=i=>vh(i,Tr,xh);function Nl(i){const e=ct(-650,740,i),t=ct(810,1010,i),n=ct(1956,1972,i),r=ct(-400,150,i)*(1-t),s=at(1-ct(-760,-70,i)+ct(900,1430,i)-.18*ct(1848,1956,i)-.82*n);return{y:i,urban:r,forest:s,dig:n,soil:at(ct(890,1480,i)-n),ruin:ct(835,1350,i),park:ct(1970,1995,i),people:(.024+.976*e)*(1-t),workers:ct(1955,1959,i)*(1-ct(1968,1975,i)),survey:ct(1847,1850,i)*(1-ct(1955,1958,i)),building:ct(680,713,i)*(1-ct(741,754,i))}}const S2=[[-800,"First settlements","Primeros asentamientos"],[-300,"The rising city","La ciudad en expansión"],[250,"Early Classic","Clásico temprano"],[600,"The great builders","Los grandes constructores"],[750,"The height of Tikal","El apogeo de Tikal"],[800,"A changing city","Una ciudad en transición"],[1e3,"Return of the rainforest","El regreso de la selva"],[1848,"Early documentation","Primeros registros"],[1956,"Excavation & restoration","Excavación y restauración"],[1975,"Tikal National Park","Parque Nacional Tikal"]];function Mh(i,e=!1){return S2.filter(t=>t[0]<=Math.round(i)).at(-1)[e?2:1]}function Ci(i,e=!1){const t=Math.round(i)||1;return Math.abs(t)+" "+(e?t<0?"a. C.":"d. C.":t<0?"BC":"AD")}function qt(i,e){const t=at(44+i/36.5,0,87.999),n=at(44+e/36.5,0,87.999),r=Math.floor(t),s=Math.floor(n),a=o=>Nt(uu[o][r],uu[o][r+1],t-r);return ct(125,270,Math.hypot(i,e))*(Nt(a(s),a(s+1),n-s)*.48-4)}const An=[[0,0,0,"Great Plaza","Gran Plaza","The ceremonial heart of Tikal. Stelae line its northern edge. Maya communities maintain living connections with this sacred landscape.","Centro ceremonial de Tikal. Las estelas bordean el norte de la plaza. Las comunidades mayas mantienen vínculos vivos con este paisaje sagrado."],[60,0,47,"Temple I","Templo I","Great Jaguar · Late Classic · ≈47 m. Nine terraces lead to three chambers. The tomb of Jasaw Chan K’awiil I lay beneath the pyramid.","Gran Jaguar · Clásico tardío · ≈47 m. Nueve cuerpos llevan a tres cámaras. Bajo la pirámide estaba la tumba de Jasaw Chan K’awiil I."],[-59,0,38,"Temple II","Templo II","Temple of the Masks · c. 700 · ≈38 m. The broad west pyramid faces the Great Jaguar. Two large masks frame the upper stair.","Templo de las Máscaras · ca. 700 · ≈38 m. Dos mascarones enmarcan la escalinata superior de esta pirámide frente al Gran Jaguar."],[0,-65,27,"North Acropolis","Acrópolis del Norte","A royal burial complex rebuilt over centuries. Successive temples enclosed older structures. The section is a schematic interpretation.","Conjunto funerario real reconstruido durante siglos. Los templos envolvían edificios anteriores. El corte es esquemático."],[0,63,17,"Central Acropolis","Acrópolis Central","Palace courts along the southern edge of the plaza. Their many rooms point to residential and administrative uses.","Patios palaciegos al sur de la plaza. Las numerosas habitaciones sugieren usos residenciales y administrativos."],[-246,24,60,"Temple III","Templo III","High Priest · c. 810 · ≈60 m. A late addition west of the Great Plaza with a carved wooden lintel.","Gran Sacerdote · ca. 810 · ≈60 m. Al oeste de la Gran Plaza, conserva un dintel de madera tallada."],[-735,-115,65,"Temple IV","Templo IV","Two-Headed Serpent · eighth century · ≈65 m. Look east over the canopy toward the Great Plaza.","Serpiente Bicéfala · siglo VIII · ≈65 m. Mira hacia el este sobre la selva hasta la Gran Plaza."],[9,243,57,"Temple V","Templo V","South of the Central Acropolis · ≈57 m. A steep north stair rises to a small sanctuary. Its dating remains debated.","Al sur de la Acrópolis Central · ≈57 m. Una escalera empinada lleva a un pequeño santuario. Su fecha aún se debate."],[-320,227,31,"Mundo Perdido","Mundo Perdido","A ceremonial complex with Preclassic beginnings. The Great Pyramid has stairways on four sides.","Conjunto ceremonial con orígenes preclásicos. La Gran Pirámide tiene escalinatas en sus cuatro lados."],[-222,230,16,"Seven Temples","Siete Templos","Seven adjoining sanctuaries define the east side of this plaza beside Mundo Perdido.","Siete santuarios contiguos definen el lado oriental de esta plaza junto al Mundo Perdido."],[180,-302,12,"Twin pyramids","Pirámides gemelas","A schematic pair of flat-topped pyramids. Complexes of this type marked twenty-year k’atun endings.","Par esquemático de pirámides sin templo superior. Estos conjuntos conmemoraban finales de k’atun, ciclos de veinte años."]],Sh=[[0,141,71,21],[-160,104,47,20]],yh=[[0,0,-740,-115],[96,0,180,-302],[-305,200,-736,-115],[92,0,670,480],[-115,0,-310,220]];function aa(i,e){return Sh.some(([t,n,r,s])=>((i-t)/r)**2+((e-n)/s)**2<1)}function ll(i,e){return yh.some(([t,n,r,s])=>{const a=at(((i-t)*(r-t)+(e-n)*(s-n))/((r-t)**2+(s-n)**2));return Math.hypot(t+(r-t)*a-i,n+(s-n)*a-e)<7})}const _t=15785405,Ct=11812903,ui=13403194,Eh=2512713,Fl=5582368,cl=7685674,qs=new Map;function y2(i){const e=Math.hypot(i.w,i.d);for(let t=Math.floor((i.x-e)/8);t<=Math.floor((i.x+e)/8);t++)for(let n=Math.floor((i.z-e)/8);n<=Math.floor((i.z+e)/8);n++){let r=t+","+n;qs.has(r)||qs.set(r,[]),qs.get(r).push(i)}}function ul(i,e,t,n){let r=qt(i,e);for(const s of qs.get(Math.floor(i/8)+","+Math.floor(e/8))||[]){if(t<s.start||t>s.end||s.bottom>n+1.84)continue;const a=i-s.x,o=e-s.z;if(Math.abs(a*s.c-o*s.s)>s.w||Math.abs(a*s.s+o*s.c)>s.d)continue;const l=s.damage*ct(870+s.seed*200,1270+s.seed*290,t)*(1-s.repair*ct(1956+s.seed*9,1974+s.seed*4,t));l<.97&&(r=Math.max(r,s.top-(s.top-s.bottom)*l*.5))}return r}const hu=_h(),je=xa(71);class Ui{p=[];uv=[];life=[];pivot=[];props=[];color=[];indices=[];x=0;z=0;base=0;c=1;s=0;start=0;end=4e3;paint=0;repair=.92;damage=0;solid=!0;place(e,t,n=0,r=qt(e,t)){this.x=e,this.z=t,this.base=r,this.c=Math.cos(n),this.s=Math.sin(n)}box(e,t,n,r,s,a,o=_t,l=0,c=this.solid,u=0){const f=this.x+this.c*e+this.s*n,h=this.z-this.s*e+this.c*n,m=this.base+t,x=je(),M=this.start+x*.19;c&&y2({x:f,z:h,c:this.c,s:this.s,w:r/2,d:a/2,bottom:m,top:m+s,start:M,end:this.end,damage:this.damage,repair:this.repair,seed:x});const p=[];for(const S of[0,1])for(const[T,E]of[[-1,1],[1,1],[1,-1],[-1,-1]]){let R=T*(r/2-l*S),b=E*(a/2-l*S);p.push([f+R*this.c+b*this.s,m+s*S,h-R*this.s+b*this.c])}const d=new Pe(o);for(let S=0;S<6;S++){const T=this.p.length/3;for(const E of S<4?[S,(S+1)%4,4+(S+1)%4,4+S]:S===4?[4,5,6,7]:[3,2,1,0]){let[R,b,C]=p[E];this.p.push(R,b,C),this.uv.push((S>=4?R:S%2?R*this.s+C*this.c:R*this.c-C*this.s)/5.2+x*.18,(S>=4?C:b)/4.3),this.life.push(M,this.end,this.repair,x),this.props.push(E<4&&S<4?u>1?2.38:s<.41?.49:.91:u>1?3:1,this.damage,this.paint),this.pivot.push(f,m+s/2,h),this.color.push(d.r,d.g,d.b)}this.indices.push(T,T+1,T+2,T,T+2,T+3)}}beam(e,t,n,r,s,a,o=cl){this.box(e,t,n,r,s,a,o,0,!1,2)}finish(e,t){let n=new sn;for(const s of["p","uv","life","pivot","props","color"])n.setAttribute(s==="p"?"position":s,new Lt(this[s],s==="uv"?2:s==="life"?4:3));n.setIndex(this.indices),n.computeVertexNormals();let r=new Yt(n,hu.m);return r.customDepthMaterial=hu.d,r.castShadow=r.receiveShadow=!0,r.userData.site=t,e.add(r),r}}function hi(i,e,t,n,r,s,a,o,l=Math.ceil(t/.32)){for(let c=0;c<l;c++){const u=c/l,f=(n-r)/l;i.start=a+o*u,i.damage=je()<.12?.62:.07,i.box(0,e+t*u-.05,n-f*(c+.5)-.35,s,t/l+.055,f+.7,_t),c>0&&i.box(0,e-.065,n-f*(c+.5)-.25,s-.16,t*u,f+.45,Ct,0,!1);for(let h of[-1,1])i.box(h*(s*.5+.24),e+t*u-.14,n-f*(c+.5)-.34,.49,t/l+.41,f+.72,Ct)}i.damage=0}function oo(i,e,t,n,r){const s=(a,o,l,c,u,f)=>i.box(e+a*r,t+o*r,n+l*r,c*r,u*r,.25*r,f,0,!1);s(0,0,0,2.5,2.25,Ct);for(const a of[-1,1])s(a*1.27,.34,.08,.42,1.35,ui),s(a*.64,1.18,.1,1,.75,_t),s(a*.55,1.26,.23,.55,.31,Fl),s(a*.58,1.68,.24,1.25,.26,Eh),s(a*1.04,1.87,.17,.45,.38,ui),s(a*.82,.57,.26,.58,.34,_t);s(0,.83,.4,.42,.91,ui),s(0,.39,.21,1.16,.32,Ct);for(let a of[-1,1])s(a*.48,.27,.32,.24,.45,ui)}function oi(i,e,t,n,r,s,a,o,l,c,u,f=0){const[h,m,x]=An[e],M=new Ui,p=l-o,d=e<3;M.place(h+f,m,a,qt(h,m)),M.paint=l-2,M.start=o,M.box(0,-.25,0,t+.9,.59,n+.9,_t,.18);const S=(n-c)/2+1.4,T=c/2-.6;for(let w=0;w<s;w++){const D=w/s,H=r/s,X=Nt(t,c,D),L=Nt(n,c,D),G=Math.min(.85,(t-c)/s*.28),B=w*H,K=p*.61/s;M.start=o+K*w,M.damage=0;for(let te=0;te<3;te++)M.start=o+K*(w+te/3),M.box(0,B+te*H/3,0,X-1-G*te*.67,H/3,L-1-G*te*.67,Ct,G/3);const J=d?Math.ceil(H/.48):2;for(let te=0;te<J;te++){M.start=o+K*(w+(te+.18)/J);const ve=te/J,Me=X-2*ve*G,ke=L-2*ve*G,Je=B+H*ve;if(M.damage=0,M.box(0,Je,0,Me,H/J+.007,ke,w%2?13389877:12929067,G/J),d){const we=Math.round(Me/1.28);for(let $=0;$<we;$++){let ce=($+.5)*Me/we-Me/2;Math.abs(ce)<u*.5+3||Math.abs(ce)>Me/2-2.2||(M.damage=je()<.09?1:.08,M.box(ce,Je+.007,ke*.5-.11,Me/we-.013,H/J-.011,.24+je()*.13,w%2?12534830:12929067,.04,!1))}}for(const we of[-1,1])if(M.damage=je()<.16?1:.12,M.box(we*(u*.5+2.12),Je,ke/2+.32,3.25,H/J+.015,1.36,Ct,G/J*.62),d)for(const $ of[-1,1])M.box(we*(Me/2-1.25),Je,$*(ke/2-1.8),2.92,H/J+.01,3.95,Ct,G/J*.45)}M.damage=.13,M.box(0,B+H-.27,0,X-2*G+1.04,.29,L-2*G+1.04,_t,.05),M.box(0,B+.08,0,X+.24,.23,L+.24,Ct,.06)}if(hi(M,0,r,T+S+4,T,u,o+p*.2,p*.48),e===8||e===10){for(let w=1;w<4;w++)M.place(h+f,m,w*Math.PI/2),hi(M,0,r,T+S+3,T,u,o+p*.2,p*.48);return M.finish(i,e)}const E=c-.68,R=c*.71,b=r+1.1,C=(x-b)*.464,_=x-b-C;M.start=o+.66*p,M.box(0,r,0,c,1.1,c,_t,.18),hi(M,r,1.1,T+1,T-1,u*.74,M.start,.4,5);const A=d?2.35:2.65,U=C*.58;M.start=o+.7*p,M.beam(0,b,-R/2,E,U,.91,1576715);for(const w of[-1,1])M.box(w*(E/2-.65),b,0,1.3,U,R,_t);for(let w=0;w<3;w++){const D=R/2-w*R/3;M.start=o+(.69+w*.02)*p;for(let H of[-1,1])M.box(H*(E+A)*.25,b,D,(E-A)/2,U,.82,w?Ct:_t);M.beam(0,b+U-.43,D,A+.25,.47,.89,Fl);for(let H=0;H<5;H++)for(let X of[-1,1])M.box(0,b+U+H*.34,D-R/6+X*R/6,E,.35,.9+H*.33,_t)}M.start=o+.77*p;for(let w=0;w<5;w++)M.damage=.25,M.box(0,b+U+C*.42*w/5,0,E+(w===0||w===4?.8:.15),C*.42/5+.01,R+(w===0||w===4?1.6:1),w===0?_t:Ct,.06);M.damage=.99,M.repair=.08;for(let w of[-1,1])oo(M,w*E*.3,b+U+.25,R/2+.58,C*.11);M.repair=.74;for(let w=0;w<13;w++){const D=w/13,H=E*(.95-.28*D),X=R*(.65-.33*D);M.start=o+(.8+D*.17)*p,M.damage=.11,M.box(0,b+C+_*D,-.84,H,_/13+.012,X,Ct,.08);for(let L=-3;L<=3;L++)M.damage=je()>.39?.94:.18,M.box(L*H/7,b+C+_*D,X/2-.75,H/7-.01,_/13,.74+je()*.42,L%3?Ct:ui,.04)}M.damage=1,M.repair=0,M.start=l-1.8,oo(M,0,b+C+.55,R*.25-.02,Math.min(E*.19,_*.3));for(const w of[-1,1])for(let D=0;D<5;D++)M.box(w*(E*.32-.11*D),b+C+D*_*.16,R*.24-.18*D,1.12,_*.11,.63,D%2?Eh:ui);if(e===2)for(const w of[-1,1])oo(M,w*5.72,r-2.2,c/2+1.95,1.45);return M.finish(i,e)}function mr(i,e,t,n,r,s,a,o=0){i.place(e,t,o,n),i.start=a,i.paint=a+7,i.damage=0,i.box(0,0,0,r+1,.62,8,_t,.15),i.box(0,.6,-3,r,3.2,.84,Ct);for(let l=0;l<=s;l++)i.start=a+1+l/s,i.damage=je()>.68?1:.05,i.box((l/s-.5)*(r-1.6),.6,3,1.67,3.2,1.32,_t),l%2===0&&i.box((l/s-.5)*(r-1.6),.6,0,.76,3.2,6,_t);for(let l=0;l<s;l++){let c=(l+.5)*r/s-r/2;i.damage=je()>.39?1:.16,i.repair=.13,i.start=a+4,i.box(c,3.8,0,r/s,1.9,7.8,Ct,.28),i.box(c,3.78,0,r/s,.35,8.24,_t),i.box(c,5.5,0,r/s,.3,7.72,ui)}i.damage=0}function E2(i){const e=new Ui;e.place(0,-72),e.start=-185,e.paint=100,e.box(0,-.3,0,108,3.4,82,_t,.93),hi(e,0,3.1,46,40,24,-164,10),e.start=90,e.box(0,3.1,-9,87,6.6,55,Ct,1.65),hi(e,3.1,6.6,26,17,9,120,12);for(let n=0;n<3;n++)for(let r=-1;r<=1;r++){const s=n?9.7:3.1,a=r*27,o=-44-n*25,l=(n===0?14:n===1?6:10)+je()*3;e.place(a,o,0,0);const c=(n===0?425:190)+r*30;e.start=c,e.paint=c+25,e.damage=0;for(let u=0;u<4;u++)e.start=c+3*u,e.box(0,s+u*1.15,0,12-u,1.15,12-u,_t,.23);e.end=r===0&&!n?1965:4e3,e.repair=.04;for(let u=0;u<6;u++)e.start=c+150+u,e.damage=u>2?.85:.18,e.box(0,s+u*l/6,0,22-u*2,l/6,19-u*1.77,Ct,.53),e.box(0,s+(u+1)*l/6-.23,0,21.6-u*2,.23,18.57-u*1.77,_t);hi(e,s,l,16,4,4,c+155,4),mr(e,a,o,s+l,9,2,c+159),e.damage=1,e.repair=0,e.box(0,5.8,0,8,4,2,Ct,.62),e.end=4e3}e.place(0,0),e.repair=.83;for(let n=-10;n<=10;n++){let r=n*3.65,s=-23+je()*.42,a=1.8+je()*1.8;e.start=344+je()*445,e.paint=e.start+1,e.damage=je()>.76?.84:0,e.box(r,0,s,1.24,a,.54,11621170,.07);for(let o=0;o<7;o++)e.box(r+Math.sin(o)*.16,a*(o+.75)/8,s+.26,.42+je()*.46,.2,.087,ui);e.box(r,0,s+1.85,1.41,.54,1.25,_t,.09)}e.finish(i,3);let t=new Ui;t.place(0,69,Math.PI),t.start=210,t.paint=507;for(let n=0;n<4;n++)t.box(0,n*1.6,0,143-n*3,1.6,74-n*2,_t,.47);for(let n=-1;n<=1;n++)t.place(n*41,69,Math.PI),hi(t,0,6.4,44,32,11,330,25),mr(t,n*41,45,6.4,36,7,445+n*45,Math.PI),mr(t,n*41,45,12.2,26,5,690+n*15,Math.PI),mr(t,n*41+18,67,6.4,32,6,512,-Math.PI/2),mr(t,n*41,88,6.4,35,7,615);t.finish(i,4)}const hl=[];function b2(i){const e=new Ui;for(let r=-3;r<=3;r++){e.place(-201,230+r*13,-Math.PI/2),e.start=620+r*12,e.paint=710;for(let s=0;s<4;s++)e.box(0,s*1.65,0,13-s,1.65,17-s,Ct,.43);hi(e,0,6.6,12,6,4,654+r*12,12),mr(e,-201,230+r*13,e.base+6.6,9,2,690+r*12,-Math.PI/2)}e.finish(i,9);const t=new Ui;for(const[r,s,a,o]of yh){const l=Math.ceil(Math.hypot(a-r,o-s)/9);for(let c=0;c<l;c++){const u=Nt(r,a,(c+.5)/l),f=Nt(s,o,(c+.5)/l);Math.abs(u)<105&&Math.abs(f)<110||aa(u,f)||(t.place(u,f,Math.atan2(a-r,o-s)),t.start=410+120*c/l,t.paint=610,t.damage=.98,t.repair=0,t.box(0,-.6,0,9,.98,9.1,_t),t.box(4.23,.36,0,.39,.2,9.1,Ct))}}for(let[r,s,a,o]of Sh){t.start=-185,t.end=1060,t.paint=100,t.damage=.2;for(let c=0;c<56;c++){const u=c*Math.PI/28;t.place(r+Math.cos(u)*a,s+Math.sin(u)*o,Math.atan2(-Math.cos(u)*o,-Math.sin(u)*a)),t.box(0,-1,0,Math.PI*a/26,1.56,1.4,_t)}let l=new Yt(new Ll(1,64),new th({color:3697505,roughness:.25,metalness:.14}));l.scale.set(a,o,1),l.rotation.x=-Math.PI/2,l.position.set(r,qt(r,s)+.19,s),l.receiveShadow=!0,l.userData.water=!0,i.add(l)}t.finish(i,-1);const n=new Ui;for(let r=0;r<115;r++){const s=je()*1190-760,a=je()*800-400;for(let o=0;o<4;o++){const l=s+o%2*16,c=a+Math.floor(o/2)*19;if(!(Math.abs(l)<114&&Math.abs(c)<115||An.some(([u,f])=>Math.hypot(l-u,c-f)<56)||ll(l,c)||aa(l,c))&&(hl.push([l,c]),n.place(l,c,je()*.35),n.start=-450+je()*1150,n.end=833+je()*210,n.box(0,-.34,0,7,.67,5),n.beam(0,.3,0,6,2,4,12421200),n.beam(0,.3,2,1.24,1.88,.1,2627602),n.box(0,2.2,0,7.35,2.4,5.34,9990459,2.53,!1,2),o===0))for(let u=0;u<7;u++)n.beam(-4+u,-.08,7,.78,.3,4,7832628)}}n.finish(i,-1)}function T2(i){let e=new Ui;for(let[t,n]of[[-13,17],[12,-17],[29,12],[-31,-21],[4,26],[1,-34]]){e.place(t,n,je()),e.start=t===12||t===29?-814:-790+je()*204,e.end=-430+je()*350;for(let r of[-1,1])for(let s of[-1,1])e.beam(r*2,0,s*1.6,.2,2.7,.2);e.beam(0,.1,0,4,2.1,3,11831633),e.beam(0,0,1.56,1.3,2,.16,Fl),e.box(0,2.18,0,5.4,2,4.6,10053937,2.1,!1,2)}for(const[t,n]of[[712,746],[1956,1970]]){e.place(60,0,-Math.PI/2),e.end=n;for(let r=0;r<8;r++)for(let s=0;s<5;s++)e.start=t+r*(n-t)*.051,e.beam(5+s*2.4,r*3,21-r*1.18,.145,3.6,.145),e.beam(5+s*2.4,r*3,19.73-r*1.18,.145,3.6,.145),e.beam(5+s*2.4,r*3+2.76,20.45-r*1.18,2.51,.18,2);for(let r=0;r<40;r++)e.box(8+je()*7,0,22+je()*6,.74,.43+je(),.63)}e.place(0,0),e.start=1848,e.end=1968;for(let t of[12,-17]){for(let n=0;n<11;n++)for(let r of[-1,1])e.beam(t+r*(.44-.039*n),.7+n*.12,-4,.067,.16,.079);e.beam(t,2,-4,.39,.3,.43,2367003),e.beam(t+.24,2.1,-4,.21,.14,.14,3879982)}e.start=1956,e.end=1969;for(let t of[-13,-9,10,14]){for(let n=0;n<=8;n++)e.beam(t,0,-19+n*1.42,.082,1.49,.08);e.beam(t,1.32,-13,.028,.028,12),e.box(t,0,-13,1.1,.72,11.8,6900019,.21,!1,2)}e.end=4e3,e.start=1979,e.place(-59,0,Math.PI/2);for(let t=0;t<68;t++)if(e.box(-7,.29*t,-27+t*.314,2.5,.3,.36,cl,0,!0,2),t%3===0)for(let n of[-1,1])e.beam(-7+n*1.13,.29*t,-27+t*.314,.12,1.37,.12);e.box(-7,19.36,-6.2,2.5,.37,3.22,cl,0,!0,2),e.place(0,0);for(let t of[-1,1]){for(let n=-4;n<5;n++)e.beam(t*30,0,n*2,.09,.93,.09),e.beam(t*30,.8,n*2,.042,.042,2);e.beam(t*28,0,9,.17,1.33,.17),e.beam(t*28,1,9,.14,.68,1.25,3295548);for(let n=0;n<4;n++)e.beam(t*27.92,1.13+n*.12,9,.02,.04,.8,16777215)}for(let t=0;t<480;t++)e.start=900+je()*535,e.end=1956+je()*13,e.place((je()>.5?-1:1)*(32+je()*8),(je()-.5)*43,je()*6),e.box(0,0,0,.32+je(),.24+je()*1.45,.49+je(),_t,.13,!1);e.finish(i,-1)}function A2(i){const e=-Math.PI/2;oi(i,1,39,40,28,9,e,710,750,14,7.4),oi(i,2,43,45,18,3,-e,675,712,20,10),E2(i),T2(i),oi(i,5,49,53,36,7,-e,797,813,16,8),oi(i,6,82,69,46,7,-e,730,751,23,11),oi(i,7,50,56,36,7,Math.PI,565,655,16,9),oi(i,8,70,70,31,10,0,-420,295,18,9),oi(i,10,36,36,12,4,0,748,771,11,6),oi(i,10,36,36,12,4,0,748,771,11,6,-96),b2(i)}const Te=xa(225),fu=Math.PI*2;function w2(i){const e=[[],[],[],[],[],[]],t=(r,s,a,o,l,c,u,f,h,m,x,M)=>e[r].push([s,a,o,l,c,u,f,h,m,x,M]);function n(r,s,a,o,l=qt(r,s)){const c=Math.hypot(r,s)<180,u=Te(),f=c&&Te()<.14,h=Te(),m=new Pe().setHSL(.17+h*.118,.29+Te()*.28,.14+Te()*.105);if((c||a>23)&&t(4,r,l+a*.375-.5,s,a*.019,a*.76+1,Te()*6,0,o,u,10720378,l),f){for(let M=0;M<14;M++){const p=M*2.4,d=a*.13;t(2,r+Math.cos(p)*d,l+a*(.74+Te()*.08),s-Math.sin(p)*d,a*.36,a*.25,p,-.25+Te(),o,u,m.getHex(),l)}return}const x=c?9:2;for(let M=0;M<x;M++){const p=M*2.4+u*6,d=c?a*(M===0?0:.07+Te()*.18):0,S=l+a*(c?.67+Te()*.26:.72),T=r+Math.cos(p)*d,E=s-Math.sin(p)*d;c&&M%2===0&&t(5,(r+T)/2,(l+a*.46+S)/2,(s+E)/2,a*.012,Math.hypot(d,S-l-a*.46),p,Math.atan2(-d,S-l-a*.46),o,u,9601387,l);let R=a*(c?.42+Te()*.3:1.48);t(M%2,T,S,E,R,R*(.55+Te()*.36),p,Te()*.88,o,u,m.clone().multiplyScalar(.65+Te()*.65).getHex(),l),c&&t(M%2,T,S,E,R,R*.75,p+1.57,1.15,o,u,m.getHex(),l)}}for(let r=0;r<8100;r++){let s=Te()*fu,a=r<1600?70+Te()*285:Math.sqrt(Te())*1260,o=Math.cos(s)*a-(r<1600?0:210),l=Math.sin(s)*a;if(Math.abs(o)<87&&Math.abs(l)<109||aa(o,l))continue;let c=An.slice(5).some(([u,f])=>Math.hypot(o-u,l-f)<(u<-680?47:34));c&&Te()>.17||n(o,l,14+Te()*19+Math.sin(o*.08)*4,c?2:ll(o,l)?3:Te()<.28?0:4)}for(let r=0;r<2350;r++){const s=-727+Te()*565,a=-275+Te()*422;if(An.some(([f,h])=>Math.hypot(f-s,h-a)<38)||aa(s,a))continue;let o=qt(s,a),l=Te(),c=18+Te()*18;const u=new Pe().setHSL(.18+Te()*.09,.32+Te()*.24,.14+Te()*.11).getHex();for(let f=0;f<2;f++)t(r%2,s,o+c*.61,a,c*1.36,c,l*6+f*1.6,f*.92,ll(s,a)?3:4,l,u,o)}for(let r=0;r<255;r++){const s=Te()*183-91,a=Te()*222-111;if(Math.abs(s)<73&&Math.abs(a)<28){if(Math.abs(s)>36&&Math.abs(a)<21||s>-26&&s<36&&Math.abs(a-(14-.36*s))<8)continue;n(s,a,10+Te()*18,1)}else Math.abs(s)>72||Math.abs(a)>102?n(s,a,17+Te()*17,0):Math.abs(a)>37&&n(s,a,12+Te()*15,2,Math.abs(a)>60?7:3)}for(let r=0;r<75;r++){const s=r%2?1:-1,a=Math.floor(Te()*(s===1?9:3)),o=a/(s===1?9:3),l=s===1?a*28/9:a*6;n(s*(60+(Te()-.5)*(29-19*o)),(Te()>.5?-1:1)*((s===1?19:21)-12*o),5+Te()*13,2,l)}for(const[r,s,a]of[[34,-25,29],[41,25,26],[65,26,34],[-37,26,23],[-43,-27,28],[-76,-21,20],[26,29,22],[52,-26,21],[73,-24,32]])n(r,s,a,5);for(let r=0;r<380;r++){let s=Te()*138-20,a=(Te()>.5?1:-1)*(24+Te()*7);s<40&&(s+=87),s>80&&(a=Te()*133-65),n(s,a,2+Te()*9,0)}for(let r=0;r<125;r++){const s=Te()*70-33,a=(Te()>.5?1:-1)*(19+Te()*8),o=Te();for(let l=0;l<6;l++){const c=l*1.05+o*4;t(2,s+.65*Math.cos(c),.77,a-.65*Math.sin(c),2.11,1.4,c,o,1,o,5670956,0)}}for(let r=0;r<3800;r++){let s=Te()*fu,a=Te()*155,o=Math.cos(s)*a,l=Math.sin(s)*a,c=Math.abs(o)<79&&Math.abs(l)<100?1:0;const u=.24+Te()**2*1.7,f=Te(),h=qt(o,l);for(let m=0;m<2;m++)t(3,o,h+u*.41,l,u*1.47,u,s+1.57*m,0,c,f,Te()>.5?7504694:4215850,h)}e.forEach((r,s)=>{const a=s>=4,o=a?new ss(.48,1,1,6):new Xi(1,1,1,2),l=new nh({map:gi(a?"stone":"leaf"+s),alphaTest:.32,side:Sn}),c=new Il({map:l.map,alphaTest:.32,depthPacking:zu});for(const m of[l,c])m.onBeforeCompile=x=>{Object.assign(x.uniforms,Zn),x.vertexShader=`uniform float year,forest,urban,park,clock,soil; attribute vec3 ecology;
`+x.vertexShader.replace("#include <project_vertex>",`
 vec4 pos=instanceMatrix*vec4(transformed,1.);
 float zone=ecology.x,seed=ecology.y;
 float grown=1.;
 if(zone>.5&&zone<2.5){
 float earlier=zone<1.5?1.-smoothstep(-820.+seed*280.,-590.+seed*350.,year):0.;
 float regrow=smoothstep(904.+seed*389.,1120.+seed*425.,year);
 grown=max(earlier,regrow)*(1.-smoothstep(1847.+min(seed*180.,111.),1959.+seed*12.,year));
 }else if(zone>2.5&&zone<3.5)grown=forest;
 else if(zone>3.5&&zone<4.5)grown=1.-urban;
 else if(zone>4.5)grown=1.-urban;
 vec3 pivot=vec3(instanceMatrix[3].x,ecology.z,instanceMatrix[3].z);
 pos.xyz=mix(pivot,pos.xyz,grown); if(zone>0.5&&zone<1.5)pos.y+=soil*.76;
 if(zone==1.&&seed<.35)pos.y-=.1;
 pos.x+=.012*(pos.y-pivot.y)*sin(clock*1.2+pos.z*.21+seed*6.);
 vec4 mvPosition=modelViewMatrix*pos;
 gl_Position=projectionMatrix*mvPosition;
 `).replace("#include <worldpos_vertex>","vec4 worldPosition=modelMatrix*pos;"),a||(x.vertexShader=x.vertexShader.replace("#include <defaultnormal_vertex>","vec3 transformedNormal=normalMatrix*normalize(vec3(sin(instanceMatrix[3].x)*.6,.84+position.y,cos(instanceMatrix[3].z)*.55));")),m===l&&!a&&(x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`))};const u=new Ku(o,l,r.length),f=new Tt,h=[];r.forEach(([m,x,M,p,d,S,T,E,R,b,C],_)=>{f.position.set(m,x,M),f.scale.set(p,d,p),f.rotation.set(a?0:T,S,a?T:0,"YXZ"),f.updateMatrix(),u.setMatrixAt(_,f.matrix),u.setColorAt(_,new Pe(b)),h.push(E,R,C)}),o.setAttribute("ecology",new rl(new Float32Array(h),3)),u.customDepthMaterial=c,u.receiveShadow=!0,u.castShadow=s!==3,i.add(u)})}const hn=new ku,He=new pn(56,1,.09,2900),lo=hn.fog=new Rl(16772550,.0038),tn=new sh,Ys=new Ed,Ol=new sh(16771013,1.25);Ol.position.set(-35,69,-54);hn.add(tn,Ys,Ol,tn.target);tn.castShadow=!0;tn.shadow.mapSize.set(2048,2048);Object.assign(tn.shadow.camera,{left:-104,right:104,top:104,bottom:-104,near:1,far:450});tn.shadow.normalBias=.055;tn.shadow.bias=-22e-5;tn.shadow.radius=2;const gr=new Yt(new pa(2e3,36,24),new _n({side:Qt,depthWrite:!1,uniforms:{clouds:{value:gi("clouds")},sunDir:{value:new F},day:{value:1},high:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;uniform sampler2D clouds;uniform vec3 sunDir;uniform float day,high;
 void main(){
 vec3 d=normalize(ray);
 float h=max(0.,d.y);
 vec2 uv=vec2(atan(d.z,d.x)*.15915+.5,asin(d.y)*.31831+.5);
 vec3 t=texture2D(clouds,uv).rgb;
 float c=smoothstep(.66,1.08,t.r);
 float dist=length(d-sunDir);
 vec3 zenith=mix(vec3(.086,.248,.41),vec3(.065,.275,.6),high);
 vec3 horizon=mix(vec3(1.,.67,.365),vec3(.7,.88,.97),high);
 vec3 col=mix(horizon,zenith,1.-exp(-h*5.5));
 col=mix(col,mix(vec3(1.14,.86,.69),vec3(1.1),high)*t.r*1.48,c*.89);
 col+=vec3(1.,.56,.24)*(pow(max(0.,1.-dist*.82),6.)*2.+.035/(.026+dist*dist*6.));
 col+=vec3(4.,3.6,2.9)*(1.-smoothstep(.019,.023,dist));
 float star=step(.9984,fract(sin(dot(floor(uv*1700.),vec2(23.13,78.3)))*4827.829));
 col=mix(vec3(.006,.015,.044)+star*.62+vec3(.026,.02,.025)*c,col,day);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}));hn.add(gr);const va=new Xi(3200,3200,400,400);va.rotateX(-Math.PI/2);let Ns=va.attributes.position;for(let i=0;i<Ns.count;i++)Ns.setY(i,qt(Ns.getX(i),Ns.getZ(i)));va.computeVertexNormals();let R2=_h(!0),bh=new Yt(va,R2.m);bh.receiveShadow=!0;hn.add(bh);A2(hn);w2(hn);const Vr=xa(87),Bl=new kr,oa=document.createElement("canvas");oa.width=oa.height=128;const zl=oa.getContext("2d"),Ma=zl.createRadialGradient(64,64,0,64,64,64);Ma.addColorStop(0,"white");Ma.addColorStop(.48,"#ffffff70");Ma.addColorStop(1,"#ffffff00");zl.fillStyle=Ma;zl.fillRect(0,0,128,128);const Th=new hd(oa);let fl=new Cl({map:Th,transparent:!0,opacity:.16,depthWrite:!1});for(let i=0;i<85;i++){const e=new Yu(fl),t=Vr()*6.28,n=83+Vr()*470;e.position.set(Math.sin(t)*n,Vr()*28+4,Math.cos(t)*n),e.scale.set(100+Vr()*240,12+Vr()*30,1),Bl.add(e)}hn.add(Bl);function C2(i,e){const t=ct(4.6,6.1,i)*(1-ct(18.3,19.75,i)),n=(i-6)/12*Math.PI,r=Math.max(0,Math.sin(n));gr.material.uniforms.sunDir.value.set(Math.cos(n),Math.max(.09,r),Nt(-.61,-.13,ct(200,680,-He.position.x))).normalize(),gr.material.uniforms.day.value=t,gr.material.uniforms.high.value=r,gr.position.copy(He.position),gr.rotation.y=0,Ys.color.set(16773599).lerp(new Pe(13494015),r).lerp(new Pe(10010367),1-t),Ys.groundColor.set(13145968),Ys.intensity=Nt(.61,1.12,t),Ol.intensity=.19+t*.46,tn.intensity=t*(3.85+r*.46),tn.color.set(16760963).lerp(new Pe(16775402),r);let a=Math.round(He.position.x/36)*36,o=Math.round(He.position.z/36)*36;tn.target.position.set(a,3,o),tn.position.set(-.53,r+.21,-.82).normalize().multiplyScalar(210).add(tn.target.position),tn.position.y+=44,lo.color.set(16768422).lerp(new Pe(14349311),r).lerp(new Pe(1516352),1-t),lo.density=(.00375-r*.00265)*(1-.72*ct(50,550,Math.abs(He.position.x))),fl.color.copy(lo.color),fl.opacity=.08+t*(1-r)*.18,Bl.position.x=Math.sin(e*.08)*18,Zn.clock.value=e}function P2(i){const e=Nl(i);Zn.year.value=i;for(const t of hn.children)t.userData.water&&(t.scale.y=(t.position.x===0?21:20)*(.15+.85*ct(-345,30,i))*(1-.5*e.ruin));for(let t of["urban","park","forest","soil"])Zn[t].value=e[t];return e}const L2=document.querySelector("canvas"),nn=new b3({canvas:L2,antialias:!1,powerPreference:"high-performance"});nn.shadowMap.enabled=!0;nn.shadowMap.type=qr;const Ah=()=>new Tn(1,1,{type:nn.extensions.has("EXT_color_buffer_float")?Fn:rn,depthTexture:new Vi(1,1)}),vr=Ah(),Ar=Ah(),wh=new ku,D2=new ma(-1,1,1,-1,0,1),ts={base:{value:vr.texture},other:{value:Ar.texture},z1:{value:vr.depthTexture},z2:{value:Ar.depthTexture},size:{value:new Ie},pointer:{value:new Ie(.5,.5)},comparison:{value:0},quality:{value:1}};wh.add(new Yt(new Xi(2,2),new _n({uniforms:ts,vertexShader:`
varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
varying vec2 v;
uniform sampler2D base,other,z1,z2;
uniform vec2 size,pointer;
uniform float comparison,quality;
float depth(vec2 p,bool second){
 float z=second?texture2D(z2,p).x:texture2D(z1,p).x;
 return .09/(1.-z*(1.-.09/2900.));
}
void main(){
 float lens=distance(v*size,pointer*size)-min(size.x,size.y)*.224;
 bool second=comparison==1.?v.x>pointer.x:comparison==2.&&lens<0.;
 vec3 color=second?texture2D(other,v).rgb:texture2D(base,v).rgb;
 float z=depth(v,second),occ=0.;
 if(z<160.&&quality>0.){
 float radius=clamp(size.y*.89/z,3.,38.);
 float spin=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.28;
 vec2 dir=vec2(cos(spin),sin(spin));
 for(int i=0;i<10;i++){
 dir=mat2(-.737,.676,-.676,-.737)*dir;
 vec2 dv=dir*radius*(float(i)+.6)*.1/size;
 float l=z-depth(v+dv,second),r=z-depth(v-dv,second);
 float dist=length(dv)*z;
 occ+=smoothstep(.012+dist*.2,.054+dist*.64,max(l,r))*(1.-smoothstep(.32,2.7,max(l,r)))*(1.-smoothstep(.05,.9,-min(l,r)));
 }
 }
 color*=1.-.058*occ;
 color=max(vec3(0.),color-.013);
 color=pow(color,vec3(1.085,1.067,1.046));
 color*=vec3(1.045,1.035,1.);
 color+=vec3(.003,.008,.011);
 color=color*(1.+color*.17)/(1.+color*.52);
 color*=1.-.38*dot(v-.5,v-.5);
 if(comparison==2.&&abs(lens)<1.8)color=vec3(1.,.75,.33);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`})));function $s(i,e){const t=Math.floor(innerWidth*i),n=Math.floor(innerHeight*i);nn.setSize(t,n,!1),vr.setSize(t,n),Ar.width>1&&Ar.setSize(t,n),ts.size.value.set(t,n),ts.quality.value=e?0:1,He.aspect=t/n,He.fov=t/n<.8?69:54,He.updateProjectionMatrix(),nn.shadowMap.enabled=!e}function I2(i,e,t,n,r){n(),nn.setRenderTarget(vr),nn.render(hn,He),i&&(Ar.setSize(vr.width,vr.height),r(),nn.setRenderTarget(Ar),nn.render(hn,He)),ts.comparison.value=i,ts.pointer.value.set(e,1-t),nn.setRenderTarget(null),nn.render(wh,D2)}const yi=xa(550),Wt=new Tt,pr=new Tt,U2=new Pe,N2=[new pa(.5,7,5),new ss(.44,.54,1,7),new Rr,new Dl(.5,1,6)],dl=N2.map(i=>{const e=new Ku(i,new nh,5e3);return e.castShadow=!0,e.frustumCulled=!1,hn.add(e),e}),F2=[10170656,15325101,2320226,13205552,15655357,3235188,7415606],du=Array.from({length:300},(i,e)=>({x:(e%22-10.5)*2.39+yi()*.58,z:(Math.floor(e/22)-6.25)*2.48+yi()*.77,speed:.8+yi()*.54,offset:yi()*6.28,rank:yi(),skin:[8733739,10048305,11955269,7683110][e%4],dress:F2[Math.floor(yi()*7)],height:e%12===0?.76:.91+yi()*.17}));function ft(i,e,t,n,r,s,a,o,l=0,c=0){pr.position.set(e,t,n),pr.scale.set(r,s,a),pr.rotation.set(l,0,c),pr.updateMatrix(),pr.matrix.premultiply(Wt.matrix);const u=dl[i];u.setMatrixAt(u.count,pr.matrix),u.setColorAt(u.count++,U2.set(o))}const pu=Array.from({length:28},()=>{let i=new Yu(new Cl({map:Th,transparent:!0,depthWrite:!1,color:16772044}));return hn.add(i),i});function O2(i,e){for(const o of dl)o.count=0;const t=new Set,n=i.y>1847,r=i.survey+i.workers>.05,s=n?i.park*.146+i.workers*.085+i.survey*.025:i.people*.91,a=i.y>690&&i.y<840;for(let o=0;o<du.length;o++){const l=du[o],c=at((s-l.rank)*46);if(!c)continue;const u=e*l.speed+l.offset,f=a&&o%22<16&&o>=132&&o<176;let h=l.x,m=l.z,x=l.offset,M=o%3===0,p=r||i.building>.44&&o%4===1,d=o%6===2;if(f?(h=(l.x+6+e*.86%40+60)%40-20,x=Math.PI*.5,M=!0):M?(h=25*Math.sin(u*.037+l.offset),x=Math.cos(u*.037+l.offset)>0?Math.PI/2:-Math.PI/2):Math.abs(h)<12&&(x=Math.PI/2),p&&!M&&(h=22+l.x*.28,m=-11+l.z*.34,x=Math.PI/2),o>259&&!n&&i.y>0){const A=hl[o%hl.length];h=A[0],m=A[1]+4,M=!1}if(Math.hypot(h-He.position.x,m-He.position.z)>190)continue;const S=Math.round(h*1.1)+","+Math.round(m*1.1);t.has(S)&&(m+=.78),t.add(S);const T=M?Math.sin(u*5)*.51:0,E=n&&d&&!M,R=p&&M,b=n&&o%2===0?13405028:l.skin,C=r?14074774:l.dress,_=2431256;if(Wt.position.set(h,qt(h,m)+i.soil*.86+Math.abs(T)*.07,m),Wt.rotation.set(0,x,0),Wt.scale.setScalar(l.height*c),Wt.updateMatrix(),ft(0,0,1.53,0,.24,.31,.26,b),ft(0,0,1.627,-.025,.26,.185,.27,_),ft(1,0,1.12,0,.42,.58,.26,n||o%3?C:b),ft(1,0,.732,0,.423,.35,.305,n?3556951:o%3?15590078:C),Math.hypot(h-He.position.x,m-He.position.z)<86){if(ft(1,0,.91,0,.442,.084,.311,n?_:9841433),n)(r||o%2)&&(ft(1,0,1.667,0,.45,.039,.45,14071938),ft(1,0,1.717,0,.29,.115,.28,13347705)),ft(2,0,1.17,-.165,.33,.426,.215,4536113),E&&ft(2,0,1.494,.226,.224,.135,.13,_);else if(ft(0,0,1.732,-.04,.145,.157,.155,_),ft(1,0,1.62,0,.28,.048,.29,C),ft(2,0,.715,.161,.163,.43,.029,C),ft(1,0,1.361,0,.31,.064,.255,o%3?13081159:2525825),f&&o%2===0)for(let A=-2;A<=2;A++)ft(0,A*.09,1.87,-.09,.081,.49,.043,2519655,-.32,-A*.28);R&&ft(2,0,1.18,.32,.58,.33,.34,13089173)}for(let A of[-1,1]){const U=T*A,w=E?-2:R?-1.37:p?-.8+.65*Math.sin(u*4):d?-.56+.26*Math.sin(u*2):-U;ft(1,A*.097,.414,-Math.sin(U)*.31,.147,.73,.148,r?6311998:b,U),ft(0,A*.097,.074,-Math.sin(U)*.61+.044,.142,.129,.26,5255457),ft(1,A*.234,1.33-.3*Math.cos(w),-.3*Math.sin(w),.105,.607,.115,b,w,A*.085)}}for(let o=0;o<pu.length;o++){const l=pu[o],c=(e*.16+o*.231)%1;l.visible=a,l.position.set(25+c*2,.44+c*4.8,(o%2?1:-1)*7+Math.sin(c*5)*.35),l.scale.setScalar(.39+c*3),l.material.opacity=(1-c)*.22,o<2&&a&&(Wt.position.set(25,0,o?7:-7),Wt.scale.setScalar(1),Wt.updateMatrix(),ft(1,0,.27,0,.89,.54,.88,8606012))}B2(e);for(const o of dl)o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}function B2(i){for(let e=0;e<36;e++){const t=e<24,n=i*(t?.14:.36)+e*2.4;Wt.position.set(31+Math.sin(n)*31,t?23+e%7*3+Math.cos(n*2)*3:1.06+Math.sin(n)*.6,Math.cos(n)*53),Wt.rotation.set(0,n+1.57,0),Wt.scale.setScalar(t?1:.21),Wt.updateMatrix();const r=t?1647911:4565231;ft(0,0,0,0,.148,.146,.54,r),e%4===2&&ft(0,0,.026,.27,.115,.142,.27,15504950);for(let s of[-1,1]){let a=Math.sin(i*(t?6:17)+e)*.76;ft(0,s*.297*Math.cos(a),.29*Math.sin(a),0,.69,.058,.25,r,0,a*s)}}for(let e=0;e<8;e++){const t=i*.17+e,n=e<4,r=e>5;Wt.position.set(36+Math.sin(t)*2,n?10+Math.sin(t)*2:.33,e%2?-25:25),Wt.rotation.set(0,t,0),Wt.scale.setScalar(1),Wt.updateMatrix();let s=n?3154713:r?2710869:8409652;ft(0,0,0,0,.29,.32,.61,s),ft(0,0,r?.35:.15,.29,.22,.22,.24,r?5279414:s);for(let a of[-1,1])ft(1,a*.117,-.18,0,.065,.32,.069,s,Math.sin(i*3)*a*.4);for(let a=0;a<7;a++)ft(0,0,.06*a,-.3-a*.067,r?.31:.088,.12,.143,a%2&&!n?12160595:s)}}const Mr=["forest","plaza"].map(i=>new Audio("./"+i+".mp3"));Mr.forEach(i=>{i.loop=!0,i.volume=0});let Ht,js;const Jt={on:!1,nature:.65,people:.7,effects:.55};function z2(){Ht||(Ht=new AudioContext,js=Ht.createStereoPanner(),js.connect(Ht.destination),Ht.createMediaElementSource(Mr[1]).connect(js)),Jt.on=!Jt.on,Jt.on?(Ht.resume(),Mr.forEach(i=>i.play().catch(()=>{}))):Mr.forEach(i=>i.pause())}let mu=0,gu=0;function Fs(i,e,t,n=0){if(!Ht)return;const r=Ht.currentTime,s=Ht.createBufferSource(),a=Ht.createGain(),o=Ht.createStereoPanner(),l=Ht.createBuffer(1,Math.ceil(Ht.sampleRate*e),Ht.sampleRate),c=l.getChannelData(0);for(let f=0;f<c.length;f++)c[f]=Math.random()*2-1;const u=Ht.createBiquadFilter();u.type="bandpass",u.frequency.value=i,s.buffer=l,o.pan.value=n,s.connect(u).connect(a).connect(o).connect(Ht.destination),a.gain.setValueAtTime(t*Jt.effects,r),a.gain.exponentialRampToValueAtTime(1e-4,r+e),s.start()}function G2(i,e,t){if(!Jt.on)return;const n=He.position.length(),r=at(1-n/95),s=He.getWorldDirection(new F);js.pan.value=at((s.z*He.position.x-s.x*He.position.z)/50,-1,1),Mr[0].volume=Jt.nature*(.77-.4*r*i.urban),Mr[1].volume=Jt.people*r*(i.people+i.park*.43+i.workers*.24),e>mu&&t&&(Fs(i.urban>.5?860:290,.24,.44),mu=e+.47),e>gu&&(i.building+i.workers>.25?Fs(2100,.22,.54*r,.45):i.park>.65?Fs(3660,.09,.24*r,-.64):i.people>.86&&Fs(107,.47,.89*r,.3),gu=e+(i.park>.5?6:.68+Math.random()*.7))}const k={mode:"fly",site:0,year:2026,hour:6.9,speed:1,play:0,scene:"intro",time:0,radius:84,azimuth:0,elevation:.12,moveX:0,moveY:0,alt:0,flySpeed:15,moving:!1},Sa=new Set,en=new F,co=new F,Xr=new F;He.rotation.order="YXZ";const Ne=He.position;function ns(i,e,t,n,r,s){Ne.set(i,e,t),He.lookAt(n,r,s)}function la(){k.mode="fly",k.site=0,ns(-17,6.8,19,60,16,0)}function Zs(i){k.site=i,k.scene="",k.mode="fly";let[e,t,n]=An[i],r=qt(e,t);if(!i)la();else if(i===6&&k.year>=750)ns(e+12,r+49,t,0,25,0);else{const s=i===1?-.5*Math.PI:i===2||i===5?.5*Math.PI:i===3?0:Math.PI;ns(e+Math.sin(s+.23)*(n+33),r+n*.32+3,t+Math.cos(s+.23)*(n+33),e,r+n*.4,t)}}function ca(i){if(k.scene="",k.mode=i,Xr.setScalar(0),i==="orbit"){k.site||(k.site=1);const[e,t,n]=An[k.site];en.set(Ne.x-e,Ne.y-qt(e,t)-n*.41,Ne.z-t),k.radius=at(en.length(),21,136),k.azimuth=Math.atan2(en.x,en.z),k.elevation=at(Math.asin(en.y/(en.length()||1)),-.15,1.42)}if(i==="walk"){const e=ul(Ne.x,Ne.z,k.year,Ne.y);e>qt(Ne.x,Ne.z)+3||k.site===6?(Ne.set(-13,1.68,15),He.lookAt(60,16,0),k.site=0):Ne.y=e+1.68}i==="film"&&(k.time=0,k.scene="film",k.play=0)}function Ft(){k.scene==="film"&&(k.mode="fly"),k.scene="",k.play=0}function V2(i,e){k.mode==="orbit"?(k.azimuth-=i*.006,k.elevation=at(k.elevation+e*.006,-.25,1.53)):(He.rotation.y-=i*.004,He.rotation.x=at(He.rotation.x-e*.004,-1.52,1.52))}function H2(i){k.mode==="orbit"?k.radius=at(k.radius*Math.exp(i*.001),4,270):k.mode==="fly"&&Ne.addScaledVector(He.getWorldDirection(en),-i*.048)}const Os=[[0,-800,-13,34,61,22,7,0],[5,-120,-25,37,34,4,10,-40],[10,500,-20,41,12,20,14,-28],[14,712,-15,22,19,56,9,0],[19,750,-13,8,17,60,16,0],[23,803,-4,2,10,60,19,0],[27,1260,-13,8,18,60,18,0],[31,1848,-17,39,20,60,21,0],[35,1964,-12,28,18,60,20,0],[40,2026,-23,9,17,60,16,0]];function k2(i){const e=k.time+=i;if(k.scene==="intro"){let t=ct(0,8.2,e),n=ct(8.4,14.2,e);ns(Nt(-34,-17,t),Nt(77,6.8,t),Nt(28,19,t),60,Nt(39,16,t),0),k.year=Xs(Nt(1,Ii(750),n)),e>=14.2&&(k.scene="",k.year=750)}else if(k.scene==="film"){let t=1;for(;t<Os.length-1&&Os[t][0]<e;)t++;let n=Os[t-1],r=Os[t],s=ct(n[0],r[0],e);const a=o=>Nt(n[o],r[o],s);k.year=Xs(Nt(Ii(n[1]),Ii(r[1]),s)),k.hour=6.8+Math.sin(Math.PI*e/40)*2.6,ns(a(2),a(3),a(4),a(5),a(6),a(7)),e>=40&&(Ft(),k.year=2026)}else if(k.scene==="build")k.year=Nt(709,751,at(e/24)),e>=24&&Ft();else if(k.play){let t=at(Ii(k.year)+k.play*i*k.speed/64);k.year=Xs(t),(!t||t===1)&&(k.play=0)}}function Ei(i){return Number(Sa.has(i))}function W2(i){if(k.moving=!1,k.scene)return;let e=Ei("d")-Ei("a")+k.moveX,t=Ei("w")-Ei("s")+k.moveY,n=Ei("e")-Ei("q")+k.alt;if(k.mode==="orbit"){k.azimuth+=i*e,k.radius=at(k.radius-t*i*22,4,270);let[a,o,l]=An[k.site];co.set(a,qt(a,o)+l*.41,o),Ne.setFromSphericalCoords(k.radius,Math.PI/2-k.elevation,k.azimuth).add(co),Ne.y=Math.max(qt(Ne.x,Ne.z)+1.7,Ne.y),He.lookAt(co);return}const r=k.mode==="walk",s=He.rotation.y;if(He.getWorldDirection(en),r&&en.set(-Math.sin(s),0,-Math.cos(s)),en.multiplyScalar(t),en.x+=Math.cos(s)*e,en.z-=Math.sin(s)*e,r||(en.y+=n),Xr.lerp(en.clampLength(0,1).multiplyScalar((r?2.85:k.flySpeed)*(Ei("shift")?2.55:1)),1-Math.exp(-i*11)),r){const a=k.year,o=Nl(a).soil;for(let c of["x","z"]){const u=Ne[c];Ne[c]+=Xr[c]*i,(ul(Ne.x,Ne.z,a,Ne.y-1.68)>Ne.y-1.04||a>1975&&Ne.x>30&&Ne.x<82&&Math.abs(Ne.z)<20&&(c==="x"&&u<=30||c==="z"&&Math.abs(u)>=20))&&(Ne[c]=u)}const l=Math.max(qt(Ne.x,Ne.z)+o*1.11,ul(Ne.x,Ne.z,a,Ne.y-1.68))+1.68;Ne.y=Nt(Ne.y,l,1-Math.exp(-i*21)),k.moving=Xr.length()>.55}else Ne.addScaledVector(Xr,i);Ne.x=at(Ne.x,-1100,830),Ne.z=at(Ne.z,-900,900),Ne.y=at(Ne.y,qt(Ne.x,Ne.z)+.9,440)}const X2={Footprints:X3,Bird:N3,Orbit:Q3,Clapperboard:z3,SplitSquareHorizontal:o2,Layers:j3,Camera:F3,Settings2:r2,Volume2:c2,VolumeX:u2,Sun:l2,Maximize:K3,MapPin:Z3,ChevronDown:O3,SkipBack:s2,SkipForward:a2,Pause:e2,Play:t2,MoveHorizontal:J3,ArrowLeft:D3,ArrowRight:I3,CircleHelp:B3,ArrowUp:U3,ArrowDown:L3,X:h2,ScanLine:i2,Hammer:q3,RefreshCw:n2,EyeOff:k3,Focus:W3,Info:Y3,Download:H3,Languages:$3,Compass:V3,Clock3:G3},fi=i=>'<i data-lucide="'+i+'"></i>',ya=()=>gh({icons:X2}),Ye=i=>document.getElementById(i),Rh=Ye("world"),On=document.body,Ni=new URLSearchParams(location.search);let Pt=localStorage.lang==="es",Fi=localStorage.quality||"auto",Pi=1,Mt=0,is=750,Ea=2026,as=.5,Gl=.5,di="",Oi=1,Sr=0,pi=0,Ch=0,jr=!1;const Le=(i,e)=>Pt?e:i,ua=i=>An[i][Pt?4:3],Kt=(i,e,t,n,r="",s="")=>`<button id="${i}" class="${s}" title="${Le(t,n)}" aria-label="${Le(t,n)}">${fi(e)}${r}</button>`,bi=(i,e,t,n)=>Kt(i,e,t,n,"","circle"),Kn=document.createElement("div");Kn.id="hud";On.insertAdjacentHTML("beforeend",'<div id="shade"></div>');On.append(Kn);const Ph=["walk","fly","orbit","film"],q2=[-800,-300,250,600,720,750,1e3,1500,1848,1956,2026];function Lh(){document.documentElement.lang=Pt?"es":"en";const i=Le("A Journey Through Time","Un viaje en el tiempo");Kn.innerHTML=`
 <div id="divider" hidden>${fi("move-horizontal")}</div>
 <header><button id="home" class="brand" aria-label="${Le("Return to the plaza","Volver a la plaza")}">
 <svg viewBox="0 0 56 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 43h52M5 39h46v-5h-6v-6h-6v-6h-6v-9H23v9h-6v6h-6v6H5zM20 39l6-17h4l6 17M19 22h18M25 29h6m-8 5h10M28 2v6M16 6l3 4M40 6l-3 4M9 15l6 2m32-2-6 2"/></svg>
 <span><span class="word">Tikal</span><span class="sub">${i}</span></span></button>
 <nav>${bi("audio",Jt.on?"volume-2":"volume-x","Sound","Sonido")}${bi("light","sun","Time of day","Hora del día")}${bi("photo","camera","Photo mode","Fotografía")}${bi("full","maximize","Fullscreen","Pantalla completa")}${bi("settings","settings-2","Settings","Ajustes")}</nav></header>
 <div id="compass"><b></b><div id="bearing"></div></div>
 <div class="rail">${Kt("walk","footprints","Walk","Caminar")}${Kt("fly","bird","Fly","Volar")}${Kt("orbit","orbit","Orbit","Orbitar")}${Kt("film","clapperboard","Cinematic tour · 40 s","Recorrido · 40 s")}<hr>${Kt("lens","focus","Window through time","Ventana en el tiempo")}${Kt("split","split-square-horizontal","Then and now","Antes y ahora")}${Kt("tools","layers","Archaeology tools","Arqueología")}</div>
 <div id="pad"><i></i></div><div id="alt">${bi("up","arrow-up","Ascend","Subir")}${bi("down","arrow-down","Descend","Bajar")}</div>
 <div id="time"><div id="date"></div><div id="period"></div></div>
 <div id="timeline" tabindex="0" role="slider" aria-label="${Le("Year","Año")}" aria-valuemin="-800" aria-valuemax="2026">
 <div id="ticks"></div><div id="progress"></div>
 ${q2.map(t=>`<button data-year="${t}" title="${Mh(t,Pt)}" style="left:${Ii(t)*100}%">${Ci(t,Pt).replace(/ (AD|d. C.)/,"")}</button>`).join("")}<div id="handle"></div></div>
 <footer><button id="place">${fi("map-pin")}<span></span>${fi("chevron-down")}</button>
 <div class="controls">${Kt("prev","skip-back","Previous event","Evento anterior")}${Kt("direction","arrow-right","Reverse direction","Invertir dirección")}${Kt("play","play","Play","Reproducir")}${Kt("next","skip-forward","Next event","Siguiente evento")}<button id="speed" title="${Le("Playback speed","Velocidad")}">1×</button></div>
 <div class="row">${Kt("info","info","About this place","Sobre este lugar")}${Kt("help","circle-help","Controls","Controles","<span>"+Le("Controls","Controles")+"</span>")}</div></footer>
 <div id="splash"><strong>TIKAL</strong><p>${i}</p></div><div id="hint">${Le("Drag to travel through time.","Arrastra para viajar en el tiempo.")}</div>
 <div id="compare" hidden></div><aside hidden></aside>`;for(const t of Kn.querySelectorAll(".rail button"))t.setAttribute("data-tip","");const e=["N","NE","E",Le("SE","SE"),"S",Le("SW","SO"),Le("W","O"),Le("NW","NO")];for(let t=-18;t<=90;t++)Ye("bearing").insertAdjacentHTML("beforeend",`<i style="left:${t*9}px;height:${t%3?4:8}px"></i>`+(t%9?"":`<span style="left:${t*9}px">${e[(8+t/9)%8]}</span>`));ya(),j2(),ba(!0)}const jt=(i,e,t)=>`<button class="row" id="${i}">${fi(e)}${t}</button>`,Ai=(i,e,t,n=0,r=1,s=.01)=>`<label class="row">${e}<input id="${i}" type="range" min="${n}" max="${r}" step="${s}" value="${t}"></label>`;function _u(i,e){return'<select aria-label="'+i+'" id="'+i+'">'+Tr.map(t=>`<option value="${t}" ${t===e?"selected":""}>${Ci(t,Pt)}</option>`).join("")+"</select>"}const xu=()=>Ai("hour",Le("Sun position","Posición solar"),k.hour,4,21,.05)+'<div class="row">'+[6.9,12,17.45,21].map((i,e)=>`<button data-time="${i}">${(Pt?["Alba","Día","Ocaso","Noche"]:["Dawn","Noon","Dusk","Night"])[e]}</button>`).join("")+"</div>";function kt(i=""){di=i;let e=Kn.querySelector("aside");if(e.hidden=!i,!i){e.innerHTML="";return}let t=Ye(i)?.title||"",n="";switch(i){case"place":t=Le("Locations","Lugares"),n=An.map((r,s)=>jt("site"+s,s===k.site?"map-pin":"compass",ua(s))).join("");break;case"info":t=ua(k.site),n="<p>"+An[k.site][Pt?6:5]+"</p><p>"+Le("An interpretive model. Dates, finishes and activities are approximate.","Modelo interpretativo. Las fechas, los acabados y las actividades son aproximados.")+"</p>"+jt("inspect","orbit",Le("Orbit monument","Orbitar monumento"))+jt("places","map-pin",Le("All locations","Todos los lugares"));break;case"settings":n='<label class="row">'+Le("Graphics","Gráficos")+'<select id="quality">'+["auto","low","high"].map((r,s)=>`<option value="${r}" ${r===Fi?"selected":""}>${(Pt?["Auto","Bajos","Altos"]:["Auto","Low","High"])[s]}</option>`).join("")+"</select></label>"+Ai("flight",Le("Flight speed","Velocidad de vuelo"),k.flySpeed,4,60,1)+jt("language","languages",Le("Español","English"))+jt("mix","volume-2",Le("Sound levels","Niveles de sonido"))+jt("replay","refresh-cw",Le("Replay opening","Repetir inicio"))+jt("hide","eye-off",Le("Hide interface · H","Ocultar interfaz · H"));break;case"mix":t=Le("Sound","Sonido"),n=jt("mute",Jt.on?"volume-2":"volume-x",Jt.on?Le("Mute","Silenciar"):Le("Enable sound","Activar sonido"))+Ai("nature",Le("Rainforest","Selva"),Jt.nature)+Ai("people",Le("Crowds","Multitudes"),Jt.people)+Ai("effects",Le("Effects","Efectos"),Jt.effects);break;case"tools":n=jt("build","hammer",Le("Build Temple I · 24 s","Construir Templo I · 24 s"))+jt("section","scan-line",Le("Section · North Acropolis","Corte · Acrópolis del Norte"))+jt("compareYears","split-square-horizontal",Le("Compare dates","Comparar fechas")),Sr&&(n+="<p>"+Le("A conceptual cut through successive platforms.","Corte conceptual de plataformas sucesivas.")+"</p>"+Ai("depth",Le("Section plane","Plano de corte"),Zn.cut.value,-105,-27,.1)+jt("resetCut","x",Le("Close section","Cerrar corte")));break;case"split":n='<label class="row">'+Le("Left","Izquierda")+_u("left",is)+'</label><label class="row">'+Le("Right","Derecha")+_u("right",Ea)+"</label>"+jt("end","x",Le("End comparison","Cerrar comparación"));break;case"light":n=xu();break;case"photo":n=xu()+Ai("fov",Le("Field of view","Campo de visión"),He.fov,28,90,1)+jt("capture","download",Le("Save clean PNG","Guardar PNG sin interfaz"));break;case"help":n=Le("<p>Drag the scene to look around. Select a monument for its story. Drag the timeline or choose a year.</p><p>W A S D move · Shift sprint<br>Q / E descend / ascend<br>Scroll to fly or zoom in orbit.</p><p>Space plays time · Hold L for the time window · H hides controls · Esc exits a tool or tour.</p><p>On touch, move with the left pad. Use the arrows to fly vertically.</p>","<p>Arrastra para mirar. Selecciona un monumento o una fecha.</p><p>W A S D para moverte · Shift para correr<br>Q / E bajar o subir<br>Rueda para volar o acercarte.</p><p>Espacio reproduce el tiempo · Mantén L para comparar · H oculta los controles · Esc para salir.</p><p>En pantalla táctil, usa el mando a la izquierda y las flechas para volar.</p>")+jt("language","languages",Le("Español","English"));break}e.innerHTML=Kt("close","x","Close","Cerrar")+"<h2>"+t+"</h2>"+n,ya()}function Ln(){Mt=Sr=0,Zn.cut.value=1e4,kt()}function Bi(i){Ft(),Mt=0,k.year=at(i,-800,2026),di==="split"&&kt()}function Dh(){if(k.play||k.scene==="film"||k.scene==="build"){Ft();return}Ft(),Ln(),k.year>=2026&&(Oi=-1),k.year<=-800&&(Oi=1),k.play=Oi,ba(!0)}function ha(i){Ft(),Ln(),Mt=i,as=Gl=.5,i===1&&kt("split")}function Y2(i){const e=di;if(i.startsWith("site")){Ft(),Ln(),Zs(+i.slice(4)),kt("info");return}if(Ph.includes(i)){Ft(),kt(),i==="film"&&Ln(),ca(i);return}if(["settings","photo","help","light","tools","place","info","mix"].includes(i)){kt(e===i?"":i);return}switch(i){case"home":Ft(),Ln(),la();break;case"close":kt();break;case"replay":Ln(),la(),k.scene="intro",k.time=0,k.hour=6.9;break;case"hide":kt(),On.classList.add("hidden");break;case"direction":Oi*=-1,k.play&&(k.play=Oi),ba(!0);break;case"play":Dh();break;case"speed":k.speed=k.speed===8?.25:k.speed*2;break;case"prev":Bi(Tr.filter(t=>t<k.year-.1).at(-1)??-800);break;case"next":Bi(Tr.find(t=>t>k.year+.1)??2026);break;case"language":Pt=!Pt,localStorage.lang=Pt?"es":"en",Lh(),kt(e);break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();break;case"audio":case"mute":z2(),Ye("audio").innerHTML=fi(Jt.on?"volume-2":"volume-x"),ya(),e==="mix"&&kt("mix");break;case"inspect":kt(),ca("orbit");break;case"places":kt("place");break;case"build":Ln(),Zs(1),k.scene="build",k.time=0;break;case"section":Ln(),Zs(3),k.year=750,Sr=1,Zn.cut.value=-44,kt("tools");break;case"end":case"resetCut":Ln();break;case"lens":ha(Mt===2?0:2);break;case"compareYears":case"split":ha(Mt===1&&i==="split"?0:1);break;case"capture":jr=!0;break}}Kn.addEventListener("click",i=>{const e=i.target.closest("button");e&&(e.dataset.year?Bi(+e.dataset.year):e.dataset.time?(k.hour=+e.dataset.time,kt(di)):Y2(e.id))});Kn.addEventListener("input",i=>{let e=i.target,t=+e.value;switch(e.id){case"hour":k.hour=t;break;case"depth":Zn.cut.value=t;break;case"fov":He.fov=t,He.updateProjectionMatrix();break;case"flight":k.flySpeed=t;break;case"left":is=t;break;case"right":Ea=t;break;case"quality":Fi=localStorage.quality=e.value,Hl();break;case"nature":case"people":case"effects":Jt[e.id]=t}});function $2(){const i=[711,718,735,739,742,748].filter(e=>k.year>=e).length;return ua(1)+" · "+(Pt?["Cimientos","Núcleo de relleno","Terrazas y escalinata","Plataforma","Santuario","Crestería","Estuco y pigmento"]:["Foundations","Core fill","Terraces & stairs","Upper platform","Sanctuary","Roof comb","Plaster & pigment"])[i]}let vu="",Mu="";function ba(i=!1){const e=k.scene==="intro",t=e&&k.time<3.65;On.classList.toggle("opening",t),Ye("splash").style.opacity=t?"1":"0",Ye("hint").style.opacity=e&&k.time>6.1&&k.time<12?"1":"0",Ye("time").hidden=!!Mt;const n=Ci(k.year,Pt);if(vu!==n||i){const[l,...c]=n.split(" ");Ye("date").innerHTML=l+"<small>"+c.join(" ")+"</small>",Ye("period").innerText=Mh(k.year,Pt),Ye("timeline").setAttribute("aria-valuenow",String(Math.round(k.year)||1)),Ye("timeline").setAttribute("aria-valuetext",n);for(const u of Kn.querySelectorAll("[data-year]"))u.classList.toggle("chosen",Number(u.dataset.year)===Math.round(k.year));vu=n}const r=Ii(k.year)*100+"%";Ye("handle").style.left=r,Ye("progress").style.width=r;const s=(360-Vf.radToDeg(He.rotation.y))%360;Ye("bearing").style.transform="translateX("+-s*1.8+"px)",Ye("place").querySelector("span").textContent=ua(k.site);for(const l of Ph)Ye(l).classList.toggle("active",l===k.mode);Ye("alt").hidden=k.mode!=="fly",Ye("speed").textContent=k.speed+"×";const a=[k.play,Oi,k.scene].join();if(Mu!==a||i){const l=k.play||k.scene==="film"||k.scene==="build";Ye("play").innerHTML=fi(l?"pause":"play"),Ye("play").title=l?Le("Pause","Pausar"):Le("Play","Reproducir"),Ye("play").setAttribute("aria-label",Ye("play").title),Ye("direction").innerHTML=fi(Oi<0?"arrow-left":"arrow-right"),ya(),Mu=a}Ye("lens").classList.toggle("active",Mt===2),Ye("split").classList.toggle("active",Mt===1),Ye("divider").hidden=Mt!==1,Ye("divider").style.left=as*100+"%",Ye("compare").hidden=!Mt&&!Sr&&k.scene!=="build",Ye("compare").textContent=Mt===1?Ci(is,Pt)+"  ↔  "+Ci(Ea,Pt):Mt===2?Ci(750,Pt)+"  ◯  "+Ci(2026,Pt):Sr?Le("North Acropolis · Section","Acrópolis del Norte · Corte"):$2();const o=!di&&!e&&!Mt&&!Sr&&!k.play&&k.scene!=="build"&&pi-Ch>(k.scene==="film"?1.9:26);On.classList.toggle("idle",o)}function Ks(i,e,t,n){let r=-1;i.onpointerdown=s=>{r=s.pointerId,i.setPointerCapture(r),e(s)},i.onpointermove=s=>{s.pointerId===r&&t(s)},i.onpointerup=i.onpointercancel=s=>{s.pointerId===r&&(r=-1,n(s))}}function j2(){const i=Ye("timeline"),e=r=>{const s=i.getBoundingClientRect(),a=at((r.clientX-s.left)/s.width);let o=Xs(a);for(const l of Tr)Math.abs(Ii(l)-a)*s.width<4&&(o=l);Bi(o)};i.onpointerdown=r=>{let s=r.target.closest("button");s?Bi(+s.dataset.year):e(r),i.setPointerCapture(r.pointerId)},i.onpointermove=r=>{i.hasPointerCapture(r.pointerId)&&e(r)},i.onkeydown=r=>{r.key.startsWith("Arrow")&&Bi(Math.round(k.year)+(r.key==="ArrowRight"?1:-1))};const t=r=>{as=at(r.clientX/innerWidth,.04,.96)};Ks(Ye("divider"),t,t,()=>{});const n=r=>{const s=Ye("pad").getBoundingClientRect();k.moveX=at((r.clientX-s.left-40)/30,-1,1),k.moveY=at((s.top+40-r.clientY)/30,-1,1),Ye("pad").firstElementChild.setAttribute("style","transform:translate("+k.moveX*24+"px,"+-k.moveY*24+"px)")};Ks(Ye("pad"),r=>{Ft(),n(r)},n,()=>{k.moveX=k.moveY=0,Ye("pad").firstElementChild.removeAttribute("style")});for(let r of["up","down"])Ks(Ye(r),()=>{Ft(),k.alt=r==="up"?1:-1},()=>{},()=>k.alt=0)}let uo=0,ho=0,fo=0,po=!1;Ks(Rh,i=>{po=!!di&&!["photo","light","tools","split"].includes(di),po&&kt(),k.scene&&Ft(),uo=i.clientX,ho=i.clientY,fo=0},i=>{const e=i.clientX-uo,t=i.clientY-ho;fo+=Math.hypot(e,t),(Mt!==2||i.pointerType==="mouse")&&V2(e,t),uo=i.clientX,ho=i.clientY},i=>{if(fo>5||Mt||po||di)return;const e=new Rd;e.setFromCamera(new Ie(2*i.clientX/innerWidth-1,1-2*i.clientY/innerHeight),He);const t=e.intersectObjects(hn.children.filter(n=>n.userData.site>0),!1)[0];if(t){const n=t.object.userData.site;k.year>=[-800,710,675,-185,210,797,730,565,-420,580,748][n]&&(k.site=n,kt("info"))}});Rh.onwheel=i=>{k.scene&&Ft(),H2(i.deltaY)};function Vl(){Ch=pi,On.classList.remove("idle")}window.addEventListener("pointermove",i=>{Vl(),Mt===2&&(as=i.clientX/innerWidth,Gl=i.clientY/innerHeight)});window.addEventListener("pointerdown",i=>{Vl(),On.classList.contains("hidden")&&i.pointerType==="touch"&&On.classList.remove("hidden"),k.scene==="intro"&&Ft(),(k.scene==="film"||k.scene==="build")&&Kn.contains(i.target)&&(i.target.closest("#play")||Ft())},!0);window.onkeydown=i=>{if(Vl(),i.target.matches("input,select")&&i.key!=="Escape")return;const e=i.key.toLowerCase();i.repeat||("wasdqe".includes(e)&&k.scene&&Ft(),Sa.add(e),e==="escape"&&(Ft(),Ln(),On.classList.remove("hidden")),e==="h"&&On.classList.toggle("hidden"),e==="l"&&ha(2),e===" "&&(i.preventDefault(),k.scene==="intro"?Ft():Dh()))};window.onkeyup=i=>{Sa.delete(i.key.toLowerCase()),i.key.toLowerCase()==="l"&&ha(0)};window.onblur=()=>{Sa.clear(),k.moveX=k.moveY=k.alt=0};function Hl(){Pi=Fi==="high"?Math.min(devicePixelRatio,1.65):Fi==="low"?.72:Math.min(devicePixelRatio,1.25),$s(Pi,Fi==="low")}window.onresize=Hl;Hl();la();(Ni.has("year")||matchMedia("(prefers-reduced-motion:reduce)").matches)&&(Bi(Number(Ni.get("year"))||2026),Zs(at(Math.round(Number(Ni.get("site"))||0),0,An.length-1)));Ni.get("hour")&&(k.hour=at(+Ni.get("hour"),4,21));Ni.get("mode")==="walk"&&ca("walk");Ni.get("mode")==="film"&&ca("film");Lh();let mo=0,Bs=0,zs=0,Su=-1,yu=0,Eu=0;nn.shadowMap.autoUpdate=!1;function bu(i){O2(P2(i),pi),(i!==yu||Eu!==k.hour||pi-Su>.095||jr)&&(nn.shadowMap.needsUpdate=!0,Su=pi,yu=i,Eu=k.hour)}function Ih(i){const e=mo?Math.min(1,(i-mo)/1e3):0;mo=i,pi+=e,k2(e),W2(Math.min(e,.08)),C2(k.hour,pi),ba();const t=He.fov;if(jr&&($s(Math.min(2.5,4096/Math.max(innerWidth,innerHeight)),!1),He.fov=t,He.updateProjectionMatrix()),I2(Mt,as,Gl,()=>bu(Mt===1?is:Mt===2?2026:k.year),()=>bu(Mt===1?Ea:750)),G2(Nl(Mt===1?is:Mt===2?2026:k.year),pi,k.moving),jr){const n=document.createElement("a");n.download="Tikal-"+Math.round(k.year)+".png",n.href=nn.domElement.toDataURL(),n.click(),$s(Pi,Fi==="low"),He.fov=t,He.updateProjectionMatrix(),jr=!1}Bs+=e,zs++,zs===30&&(Fi==="auto"&&Bs>2.35&&Pi>.75&&(Pi=Math.max(.74,Pi*.85),$s(Pi,!1)),document.body.dataset.fps=String(Math.round(zs/Bs)),Bs=zs=0),requestAnimationFrame(Ih)}requestAnimationFrame(Ih);
