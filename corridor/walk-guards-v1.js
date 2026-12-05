(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Tl="177";var vp=0,cf=1,yp=2;var lf=1,Al=2,Hi=3,os=0,Xn=1,cn=2,ls=0,sr=1,mo=2,hf=3,uf=4,Mp=5,zs=100,Sp=101,bp=102,wp=103,Ep=104,Tp=200,Ap=201,Cp=202,Rp=203,Jc=204,$c=205,Ip=206,Pp=207,Lp=208,zp=209,Dp=210,Up=211,Np=212,Fp=213,Op=214,Cl=0,Rl=1,Il=2,rr=3,Pl=4,Ll=5,zl=6,Dl=7,ff=0,Bp=1,kp=2,hs=0,Gp=1,Vp=2,Hp=3,Ul=4,Wp=5,Xp=6,qp=7;var df=300,pr=301,mr=302,go=303,Nl=304,Ua=306,xi=1e3,Ls=1001,Kc=1002,$n=1003,Yp=1004;var Na=1005;var Pi=1006,Fl=1007;var Wi=1008;var Di=1009,pf=1010,mf=1011,xo=1012,Ol=1013,Gs=1014,Ui=1015,_o=1016,Bl=1017,kl=1018,vo=1020,gf=35902,xf=1021,_f=1022,_i=1023,io=1026,yo=1027,Gl=1028,Vl=1029,vf=1030,Hl=1031;var Wl=1033,Fa=33776,Oa=33777,Ba=33778,ka=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,$l=37492,Kl=37496,jl=37808,Ql=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,ch=37818,lh=37819,hh=37820,uh=37821,Ga=36492,fh=36494,dh=36495,yf=36283,ph=36284,mh=36285,gh=36286;var oa=2300,jc=2301,Zc=2302,Ju=2400,$u=2401,Ku=2402;var Zp=3200,Jp=3201;var Mf=0,$p=1,us="",Ne="srgb",or="srgb-linear",aa="linear",ke="srgb";var ir=7680;var ju=519,Kp=512,jp=513,Qp=514,Sf=515,tm=516,em=517,nm=518,im=519,Qu=35044;var bf="300 es",Bi=2e3,ca=2001;var as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,na=Math.PI/180,so=180/Math.PI;function gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[e&63|128]+Ln[e>>8&255]+"-"+Ln[e>>16&255]+Ln[e>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function wf(n,t){return(n%t+t)%t}function kg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gg(n,t,e){return n!==t?(e-n)/(t-n):0}function ia(n,t,e){return(1-e)*n+e*t}function Vg(n,t,e,i){return ia(n,t,1-Math.exp(-e*i))}function Hg(n,t=1){return t-Math.abs(wf(n,t*2)-t)}function Wg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Xg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function qg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Yg(n,t){return n+Math.random()*(t-n)}function Zg(n){return n*(.5-Math.random())}function Jg(n){n!==void 0&&(Xd=n);let t=Xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $g(n){return n*na}function Kg(n){return n*so}function jg(n){return(n&n-1)===0&&n!==0}function Qg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function t1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function e1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),f=r((t-i)/2),g=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*f,c*g,a*l);break;case"YZY":n.set(c*g,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*g,a*u,a*l);break;case"XZX":n.set(a*u,c*x,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*x,a*l);break;case"ZYZ":n.set(c*x,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function to(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ef={DEG2RAD:na,RAD2DEG:so,generateUUID:gr,clamp:Te,euclideanModulo:wf,mapLinear:kg,inverseLerp:Gg,lerp:ia,damp:Vg,pingpong:Hg,smoothstep:Wg,smootherstep:Xg,randInt:qg,randFloat:Yg,randFloatSpread:Zg,seededRandom:Jg,degToRad:$g,radToDeg:Kg,isPowerOfTwo:jg,ceilPowerOfTwo:Qg,floorPowerOfTwo:t1,setQuaternionFromProperEuler:e1,normalize:Vn,denormalize:to},Xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],g=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=g,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==g||l!==p||u!==x){let m=1-a,d=c*g+l*p+u*x+f*v,E=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let G=Math.sqrt(M),R=Math.atan2(G,d*E);m=Math.sin(m*R)/G,a=Math.sin(a*R)/G}let S=a*E;if(c=c*m+g*S,l=l*m+p*S,u=u*m+x*S,f=f*m+v*S,m===1-a){let G=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=G,l*=G,u*=G,f*=G}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],g=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*p-l*g,t[e+1]=c*x+u*g+l*f-a*p,t[e+2]=l*x+u*p+a*g-c*f,t[e+3]=u*x-a*f-c*g-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),g=c(i/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*f+l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f-g*p*x;break;case"YXZ":this._x=g*u*f+l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f+g*p*x;break;case"ZXY":this._x=g*u*f-l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f-g*p*x;break;case"ZYX":this._x=g*u*f-l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f+g*p*x;break;case"YZX":this._x=g*u*f+l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f-g*p*x;break;case"XZY":this._x=g*u*f-l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f+g*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],g=i+a+f;if(g>0){let p=.5/Math.sqrt(g+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*f+this._w*g,this._x=i*f+this._x*g,this._y=s*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bu.copy(this).projectOnVector(t),this.sub(bu)}reflect(t){return this.sub(bu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new K,qd=new cs,Me=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],g=i[2],p=i[5],x=i[8],v=s[0],m=s[3],d=s[6],E=s[1],M=s[4],S=s[7],G=s[2],R=s[5],L=s[8];return r[0]=o*v+a*E+c*G,r[3]=o*m+a*M+c*R,r[6]=o*d+a*S+c*L,r[1]=l*v+u*E+f*G,r[4]=l*m+u*M+f*R,r[7]=l*d+u*S+f*L,r[2]=g*v+p*E+x*G,r[5]=g*m+p*M+x*R,r[8]=g*d+p*S+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,g=a*c-u*r,p=l*r-o*c,x=e*f+i*g+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=g*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wu.makeScale(t,e)),this}rotate(t){return this.premultiply(wu.makeRotation(-t)),this}translate(t,e){return this.premultiply(wu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wu=new Me;function Tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sm(){let n=ro("canvas");return n.style.display="block",n}var Yd={};function ar(n){n in Yd||(Yd[n]=!0,console.warn(n))}function rm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function om(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function am(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zd=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n1(){let n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:t,whitePoint:i,transfer:aa,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),n}var De=n1();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,Qc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=ro("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i1=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eu(s[o].image)):r.push(Eu(s[o]))}else r=Eu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s1=0,Tu=new K,Un=class n extends as{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ls,s=Ls,r=Pi,o=Wi,a=_i,c=Di,l=n.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=gr(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=df;Un.DEFAULT_ANISOTROPY=1;var Be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],g=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(p+1)/2,G=(d+1)/2,R=(u+g)/4,L=(f+v)/4,D=(x+m)/4;return M>S&&M>G?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=L/i):S>G?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=R/s,r=D/s):G<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),i=L/r,s=D/r),this.set(i,s,r,e),this}let E=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(E)<.001&&(E=1),this.x=(m-x)/E,this.y=(f-v)/E,this.z=(g-u)/E,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends as{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Un(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends tl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zo),Ac.subVectors(this.max,Zo),Vr.subVectors(t.a,Zo),Hr.subVectors(t.b,Zo),Wr.subVectors(t.c,Zo),Es.subVectors(Hr,Vr),Ts.subVectors(Wr,Hr),Qs.subVectors(Vr,Wr);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Qs.z,Qs.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Qs.z,0,-Qs.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Qs.y,Qs.x,0];return!Au(e,Vr,Hr,Wr,Ac)||(e=[1,0,0,0,1,0,0,0,1],!Au(e,Vr,Hr,Wr,Ac))?!1:(Cc.crossVectors(Es,Ts),e=[Cc.x,Cc.y,Cc.z],Au(e,Vr,Hr,Wr,Ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new K,new K,new K,new K,new K,new K,new K,new K],Ci=new K,Tc=new Gi,Vr=new K,Hr=new K,Wr=new K,Es=new K,Ts=new K,Qs=new K,Zo=new K,Ac=new K,Cc=new K,tr=new K;function Au(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=t.dot(tr),l=e.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var r1=new Gi,Jo=new K,Cu=new K,Ds=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):r1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jo.subVectors(t,this.center);let e=Jo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jo.copy(t.center).add(Cu)),this.expandByPoint(Jo.copy(t.center).sub(Cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},es=new K,Ru=new K,Rc=new K,As=new K,Iu=new K,Ic=new K,Pu=new K,nl=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ru.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),As.copy(this.origin).sub(Ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rc),a=As.dot(this.direction),c=-As.dot(Rc),l=As.lengthSq(),u=Math.abs(1-o*o),f,g,p,x;if(u>0)if(f=o*c-a,g=o*a-c,x=r*u,f>=0)if(g>=-x)if(g<=x){let v=1/u;f*=v,g*=v,p=f*(f+o*g+2*a)+g*(o*f+g+2*c)+l}else g=r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;else g=-r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;else g<=-x?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+g*(g+2*c)+l):g<=x?(f=0,g=Math.min(Math.max(-r,-c),r),p=g*(g+2*c)+l):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+g*(g+2*c)+l);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ru).addScaledVector(Rc,g),p}intersectSphere(t,e){es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return l>=0?(i=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(i=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-g.z)*f,c=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,c=(t.min.z-g.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){Iu.subVectors(e,t),Ic.subVectors(i,t),Pu.crossVectors(Iu,Ic);let o=this.direction.dot(Pu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let c=a*this.direction.dot(Ic.crossVectors(As,Ic));if(c<0)return null;let l=a*this.direction.dot(Iu.cross(As));if(l<0||c+l>o)return null;let u=-a*As.dot(Pu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m)}set(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=g,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*u,p=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=g-v*l,e[9]=-a*c,e[2]=v-g*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,p=c*f,x=l*u,v=l*f;e[0]=g+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,p=c*f,x=l*u,v=l*f;e[0]=g-v*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,p=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=x*l-p,e[8]=g*l+v,e[1]=c*f,e[5]=v*l+g,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-g*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+x,e[10]=g-v*f}else if(t.order==="XZY"){let g=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=g*f+v,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o1,t,a1)}lookAt(t,e,i){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Cs.crossVectors(i,ii),Cs.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Cs.crossVectors(i,ii)),Cs.normalize(),Pc.crossVectors(ii,Cs),s[0]=Cs.x,s[4]=Pc.x,s[8]=ii.x,s[1]=Cs.y,s[5]=Pc.y,s[9]=ii.y,s[2]=Cs.z,s[6]=Pc.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],g=i[9],p=i[13],x=i[2],v=i[6],m=i[10],d=i[14],E=i[3],M=i[7],S=i[11],G=i[15],R=s[0],L=s[4],D=s[8],T=s[12],w=s[1],N=s[5],q=s[9],X=s[13],Q=s[2],at=s[6],j=s[10],ft=s[14],nt=s[3],_t=s[7],At=s[11],It=s[15];return r[0]=o*R+a*w+c*Q+l*nt,r[4]=o*L+a*N+c*at+l*_t,r[8]=o*D+a*q+c*j+l*At,r[12]=o*T+a*X+c*ft+l*It,r[1]=u*R+f*w+g*Q+p*nt,r[5]=u*L+f*N+g*at+p*_t,r[9]=u*D+f*q+g*j+p*At,r[13]=u*T+f*X+g*ft+p*It,r[2]=x*R+v*w+m*Q+d*nt,r[6]=x*L+v*N+m*at+d*_t,r[10]=x*D+v*q+m*j+d*At,r[14]=x*T+v*X+m*ft+d*It,r[3]=E*R+M*w+S*Q+G*nt,r[7]=E*L+M*N+S*at+G*_t,r[11]=E*D+M*q+S*j+G*At,r[15]=E*T+M*X+S*ft+G*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],g=t[10],p=t[14],x=t[3],v=t[7],m=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*g+i*l*g+s*a*p-i*c*p)+v*(+e*c*p-e*l*g+r*o*g-s*o*p+s*l*u-r*c*u)+m*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*u-i*l*u)+d*(-s*a*u-e*c*f+e*a*g+s*o*f-i*o*g+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],g=t[10],p=t[11],x=t[12],v=t[13],m=t[14],d=t[15],E=f*m*l-v*g*l+v*c*p-a*m*p-f*c*d+a*g*d,M=x*g*l-u*m*l-x*c*p+o*m*p+u*c*d-o*g*d,S=u*v*l-x*f*l+x*a*p-o*v*p-u*a*d+o*f*d,G=x*f*c-u*v*c-x*a*g+o*v*g+u*a*m-o*f*m,R=e*E+i*M+s*S+r*G;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=E*L,t[1]=(v*g*r-f*m*r-v*s*p+i*m*p+f*s*d-i*g*d)*L,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*d+i*c*d)*L,t[3]=(f*c*r-a*g*r-f*s*l+i*g*l+a*s*p-i*c*p)*L,t[4]=M*L,t[5]=(u*m*r-x*g*r+x*s*p-e*m*p-u*s*d+e*g*d)*L,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*L,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*p+e*c*p)*L,t[8]=S*L,t[9]=(x*f*r-u*v*r-x*i*p+e*v*p+u*i*d-e*f*d)*L,t[10]=(o*v*r-x*a*r+x*i*l-e*v*l-o*i*d+e*a*d)*L,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*p-e*a*p)*L,t[12]=G*L,t[13]=(u*v*s-x*f*s+x*i*g-e*v*g-u*i*m+e*f*m)*L,t[14]=(x*a*s-o*v*s-x*i*c+e*v*c+o*i*m-e*a*m)*L,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*g+e*a*g)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,g=r*l,p=r*u,x=r*f,v=o*u,m=o*f,d=a*f,E=c*l,M=c*u,S=c*f,G=i.x,R=i.y,L=i.z;return s[0]=(1-(v+d))*G,s[1]=(p+S)*G,s[2]=(x-M)*G,s[3]=0,s[4]=(p-S)*R,s[5]=(1-(g+d))*R,s[6]=(m+E)*R,s[7]=0,s[8]=(x+M)*L,s[9]=(m-E)*L,s[10]=(1-(g+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Xr.set(s[0],s[1],s[2]).length(),o=Xr.set(s[4],s[5],s[6]).length(),a=Xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let l=1/r,u=1/o,f=1/a;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Bi){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),g=(i+s)/(i-s),p,x;if(a===Bi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ca)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bi){let c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(o-r),g=(e+t)*l,p=(i+s)*u,x,v;if(a===Bi)x=(o+r)*f,v=-2*f;else if(a===ca)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xr=new K,Ri=new Ve,o1=new K(0,0,0),a1=new K(1,1,1),Cs=new K,Pc=new K,ii=new K,$d=new Ve,Kd=new cs,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],g=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kd.setFromEuler(this),this.setFromQuaternion(Kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},c1=0,jd=new K,qr=new cs,ns=new Ve,Lc=new K,$o=new K,l1=new K,h1=new cs,Qd=new K(1,0,0),tp=new K(0,1,0),ep=new K(0,0,1),np={type:"added"},u1={type:"removed"},Yr={type:"childadded",child:null},Lu={type:"childremoved",child:null},gn=class n extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Li,i=new cs,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Me}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tp,t)}rotateZ(t){return this.rotateOnAxis(ep,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tp,t)}translateZ(t){return this.translateOnAxis(ep,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lc.copy(t):Lc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt($o,Lc,this.up):ns.lookAt(Lc,$o,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(ns),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(np),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u1),Lu.child=t,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(np),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,l1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,h1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),g=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),g.length>0&&(i.skeletons=g),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};gn.DEFAULT_UP=new K(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new K,is=new K,zu=new K,ss=new K,Zr=new K,Jr=new K,ip=new K,Du=new K,Uu=new K,Nu=new K,Fu=new Be,Ou=new Be,Bu=new Be,Ps=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),is.subVectors(i,e),zu.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(is),c=Ii.dot(zu),l=is.dot(is),u=is.dot(zu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,p=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Fu.setScalar(0),Ou.setScalar(0),Bu.setScalar(0),Fu.fromBufferAttribute(t,e),Ou.fromBufferAttribute(t,i),Bu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fu,r.x),o.addScaledVector(Ou,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),is.subVectors(t,e),Ii.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ii.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Zr.subVectors(s,i),Jr.subVectors(r,i),Du.subVectors(t,i);let c=Zr.dot(Du),l=Jr.dot(Du);if(c<=0&&l<=0)return e.copy(i);Uu.subVectors(t,s);let u=Zr.dot(Uu),f=Jr.dot(Uu);if(u>=0&&f<=u)return e.copy(s);let g=c*f-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Zr,o);Nu.subVectors(t,r);let p=Zr.dot(Nu),x=Jr.dot(Nu);if(x>=0&&p<=x)return e.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Jr,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return ip.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(ip,a);let d=1/(m+v+g);return o=v*d,a=g*d,e.copy(i).addScaledVector(Zr,o).addScaledVector(Jr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},zc={h:0,s:0,l:0};function ku(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ue=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=wf(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ku(o,r,t+1/3),this.g=ku(o,r,t),this.b=ku(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=cm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return De.workingToColorSpace(zn.copy(this),t),Math.round(Te(zn.r*255,0,255))*65536+Math.round(Te(zn.g*255,0,255))*256+Math.round(Te(zn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(zn.copy(this),e);let i=zn.r,s=zn.g,r=zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=Ne){De.workingToColorSpace(zn.copy(this),t);let e=zn.r,i=zn.g,s=zn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+e,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rs),t.getHSL(zc);let i=ia(Rs.h,zc.h,e),s=ia(Rs.s,zc.s,e),r=ia(Rs.l,zc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ue;ue.NAMES=cm;var f1=0,Us=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=sr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==$c&&(i.blendDst=this.blendDst),this.blendEquation!==zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ju&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hn=class extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new K,Dc=new Xt,d1=0,Jn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qu,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Dc.fromBufferAttribute(this,e),Dc.applyMatrix3(t),this.setXY(e,Dc.x,Dc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=to(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=to(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=to(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=to(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=to(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qu&&(t.usage=this.usage),t}};var ua=class extends Jn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends Jn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends Jn{constructor(t,e,i){super(new Float32Array(t),e,i)}},p1=0,gi=new Ve,Gu=new gn,$r=new K,si=new Gi,Ko=new Gi,Sn=new K,We=class n extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Me().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,i){return gi.makeTranslation(t,e,i),this.applyMatrix4(gi),this}scale(t,e,i){return gi.makeScale(t,e,i),this.applyMatrix4(gi),this}lookAt(t){return Gu.lookAt(t),Gu.updateMatrix(),this.applyMatrix4(Gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(si.min,Ko.min),si.expandByPoint(Sn),Sn.addVectors(si.max,Ko.max),si.expandByPoint(Sn)):(si.expandByPoint(Ko.min),si.expandByPoint(Ko.max))}si.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Sn.fromBufferAttribute(a,l),c&&($r.fromBufferAttribute(t,l),Sn.add($r)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new K,c[D]=new K;let l=new K,u=new K,f=new K,g=new Xt,p=new Xt,x=new Xt,v=new K,m=new K;function d(D,T,w){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),g.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,w),u.sub(l),f.sub(l),p.sub(g),x.sub(g);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[D].add(v),a[T].add(v),a[w].add(v),c[D].add(m),c[T].add(m),c[w].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,T=E.length;D<T;++D){let w=E[D],N=w.start,q=w.count;for(let X=N,Q=N+q;X<Q;X+=3)d(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new K,S=new K,G=new K,R=new K;function L(D){G.fromBufferAttribute(s,D),R.copy(G);let T=a[D];M.copy(T),M.sub(G.multiplyScalar(G.dot(T))).normalize(),S.crossVectors(R,T);let N=S.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,N)}for(let D=0,T=E.length;D<T;++D){let w=E[D],N=w.start,q=w.count;for(let X=N,Q=N+q;X<Q;X+=3)L(t.getX(X+0)),L(t.getX(X+1)),L(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,p=i.count;g<p;g++)i.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let g=0,p=t.count;g<p;g+=3){let x=t.getX(g+0),v=t.getX(g+1),m=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,p=e.count;g<p;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,g=new l.constructor(c.length*u),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)g[x++]=l[p++]}return new Jn(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let g=l[u],p=t(g,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,g=l.length;f<g;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let g=0,p=f.length;g<p;g++)u.push(f[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sp=new Ve,er=new nl,Uc=new Ds,rp=new K,Nc=new K,Fc=new K,Oc=new K,Vu=new K,Bc=new K,op=new K,kc=new K,be=class extends gn{constructor(t=new We,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Vu.fromBufferAttribute(f,t),o?Bc.addScaledVector(Vu,u):Bc.addScaledVector(Vu.sub(e),u))}e.add(Bc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Uc.containsPoint(er.origin)===!1&&(er.intersectSphere(Uc,rp)===null||er.origin.distanceToSquared(rp)>(t.far-t.near)**2))&&(sp.copy(r).invert(),er.copy(t.ray).applyMatrix4(sp),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,g=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],d=o[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,G=M;S<G;S+=3){let R=a.getX(S),L=a.getX(S+1),D=a.getX(S+2);s=Gc(this,d,t,i,l,u,f,R,L,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let E=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=Gc(this,o,t,i,l,u,f,E,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],d=o[m.materialIndex],E=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=E,G=M;S<G;S+=3){let R=S,L=S+1,D=S+2;s=Gc(this,d,t,i,l,u,f,R,L,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let E=m,M=m+1,S=m+2;s=Gc(this,o,t,i,l,u,f,E,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function m1(n,t,e,i,s,r,o,a){let c;if(t.side===Xn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===os,a),c===null)return null;kc.copy(a),kc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(kc);return l<e.near||l>e.far?null:{distance:l,point:kc.clone(),object:n}}function Gc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Nc),n.getVertexPosition(c,Fc),n.getVertexPosition(l,Oc);let u=m1(n,t,e,i,Nc,Fc,Oc,op);if(u){let f=new K;Ps.getBarycoord(op,Nc,Fc,Oc,f),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,c,l,f,new Xt)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,c,l,f,new Xt)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,c,l,f,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};Ps.getNormal(Nc,Fc,Oc,g.normal),u.face=g,u.barycoord=f}return u}var Ns=class n extends We{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],g=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function x(v,m,d,E,M,S,G,R,L,D,T){let w=S/L,N=G/D,q=S/2,X=G/2,Q=R/2,at=L+1,j=D+1,ft=0,nt=0,_t=new K;for(let At=0;At<j;At++){let It=At*N-X;for(let Ht=0;Ht<at;Ht++){let $t=Ht*w-q;_t[v]=$t*E,_t[m]=It*M,_t[d]=Q,l.push(_t.x,_t.y,_t.z),_t[v]=0,_t[m]=0,_t[d]=R>0?1:-1,u.push(_t.x,_t.y,_t.z),f.push(Ht/L),f.push(1-At/D),ft+=1}}for(let At=0;At<D;At++)for(let It=0;It<L;It++){let Ht=g+It+at*At,$t=g+It+at*(At+1),lt=g+(It+1)+at*(At+1),St=g+(It+1)+at*At;c.push(Ht,$t,St),c.push($t,lt,St),nt+=6}a.addGroup(p,nt,T),p+=nt,g+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=xr(n[e]);for(let s in i)t[s]=i[s]}return t}function g1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Af(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var lm={clone:xr,merge:Nn},x1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x1,this.fragmentShader=_1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=g1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},da=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new K,ap=new Xt,cp=new Xt,An=class extends da{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,ap,cp),e.subVectors(cp,ap)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Kr=-90,jr=1,il=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Kr,jr,t,e);s.layers=this.layers,this.add(s);let r=new An(Kr,jr,t,e);r.layers=this.layers,this.add(r);let o=new An(Kr,jr,t,e);o.layers=this.layers,this.add(o);let a=new An(Kr,jr,t,e);a.layers=this.layers,this.add(a);let c=new An(Kr,jr,t,e);c.layers=this.layers,this.add(c);let l=new An(Kr,jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,g,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},pa=class extends Un{constructor(t=[],e=pr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sl=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ns(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:ls});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Pi),new il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Dn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},v1={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],g=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&g>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ma=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ga=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rl=class extends Un{constructor(t=null,e=1,i=1,s,r,o,a,c,l=$n,u=$n,f,g){super(null,o,a,c,l,u,s,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xa=class extends Jn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new Ve,lp=new Ve,Vc=[],hp=new Gi,y1=new Ve,jo=new be,Qo=new Ds,co=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),hp.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(hp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qr),Qo.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),lp.multiplyMatrices(i,Qr),jo.matrixWorld=lp,jo.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let c=Vc[o];c.instanceId=r,c.object=this,e.push(c)}Vc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(s*this.count),s,this.count,Gl,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hu=new K,M1=new K,S1=new Me,Oi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Hu.subVectors(i,e).cross(M1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Hu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||S1.getNormalMatrix(t),s=this.coplanarPoint(Hu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new Ds,Hc=new K,lo=class{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],g=s[7],p=s[8],x=s[9],v=s[10],m=s[11],d=s[12],E=s[13],M=s[14],S=s[15];if(i[0].setComponents(c-r,g-l,m-p,S-d).normalize(),i[1].setComponents(c+r,g+l,m+p,S+d).normalize(),i[2].setComponents(c+o,g+u,m+x,S+E).normalize(),i[3].setComponents(c-o,g-u,m-x,S-E).normalize(),i[4].setComponents(c-a,g-f,m-v,S-M).normalize(),e===Bi)i[5].setComponents(c+a,g+f,m+v,S+M).normalize();else if(e===ca)i[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Cn=class extends Un{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_a=class extends Un{constructor(t,e,i=Gs,s,r,o,a=$n,c=$n,l,u=io,f=1){if(u!==io&&u!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var va=class n extends We{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){let p=i+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class n extends We{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],g=[],p=[],x=0,v=[],m=i/2,d=0;E(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(p,2));function E(){let S=new K,G=new K,R=0,L=(e-t)/i;for(let D=0;D<=r;D++){let T=[],w=D/r,N=w*(e-t)+t;for(let q=0;q<=s;q++){let X=q/s,Q=X*c+a,at=Math.sin(Q),j=Math.cos(Q);G.x=N*at,G.y=-w*i+m,G.z=N*j,f.push(G.x,G.y,G.z),S.set(at,L,j).normalize(),g.push(S.x,S.y,S.z),p.push(X,1-w),T.push(x++)}v.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let w=v[T][D],N=v[T+1][D],q=v[T+1][D+1],X=v[T][D+1];(t>0||T!==0)&&(u.push(w,N,X),R+=3),(e>0||T!==r-1)&&(u.push(N,q,X),R+=3)}l.addGroup(d,R,0),d+=R}function M(S){let G=x,R=new Xt,L=new K,D=0,T=S===!0?t:e,w=S===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*w,0),g.push(0,w,0),p.push(.5,.5),x++;let N=x;for(let q=0;q<=s;q++){let Q=q/s*c+a,at=Math.cos(Q),j=Math.sin(Q);L.x=T*j,L.y=m*w,L.z=T*at,f.push(L.x,L.y,L.z),g.push(0,w,0),R.x=at*.5+.5,R.y=j*.5*w+.5,p.push(R.x,R.y),x++}for(let q=0;q<s;q++){let X=G+q,Q=N+q;S===!0?u.push(Q,Q+1,X):u.push(Q+1,Q,X),D+=3}l.addGroup(d,D,S===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ol=class n extends We{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new K,S=new K,G=new K;for(let R=0;R<e.length;R+=3)p(e[R+0],M),p(e[R+1],S),p(e[R+2],G),c(M,S,G,E)}function c(E,M,S,G){let R=G+1,L=[];for(let D=0;D<=R;D++){L[D]=[];let T=E.clone().lerp(S,D/R),w=M.clone().lerp(S,D/R),N=R-D;for(let q=0;q<=N;q++)q===0&&D===R?L[D][q]=T:L[D][q]=T.clone().lerp(w,q/N)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){let w=Math.floor(T/2);T%2===0?(g(L[D][w+1]),g(L[D+1][w]),g(L[D][w])):(g(L[D][w+1]),g(L[D+1][w+1]),g(L[D+1][w]))}}function l(E){let M=new K;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(E),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let E=new K;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let S=m(E)/2/Math.PI+.5,G=d(E)/Math.PI+.5;o.push(S,1-G)}x(),f()}function f(){for(let E=0;E<o.length;E+=6){let M=o[E+0],S=o[E+2],G=o[E+4],R=Math.max(M,S,G),L=Math.min(M,S,G);R>.9&&L<.1&&(M<.2&&(o[E+0]+=1),S<.2&&(o[E+2]+=1),G<.2&&(o[E+4]+=1))}}function g(E){r.push(E.x,E.y,E.z)}function p(E,M){let S=E*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function x(){let E=new K,M=new K,S=new K,G=new K,R=new Xt,L=new Xt,D=new Xt;for(let T=0,w=0;T<r.length;T+=9,w+=6){E.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[w+0],o[w+1]),L.set(o[w+2],o[w+3]),D.set(o[w+4],o[w+5]),G.copy(E).add(M).add(S).divideScalar(3);let N=m(G);v(R,w+0,E,N),v(L,w+2,M,N),v(D,w+4,S,N)}}function v(E,M,S,G){G<0&&E.x===1&&(o[M]=E.x-1),S.x===0&&S.z===0&&(o[M]=G/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function d(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],g=i[s+1]-u,p=(o-u)/g;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Xt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new K,s=[],r=[],o=[],a=new K,c=new Ve;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),g<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ho=class extends oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=c-this.aX,p=l-this.aY;c=g*u-p*f+this.aX,l=g*f+p*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends ho{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;g*=u,p*=u,s(o,a,g,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Wc=new K,Wu=new Cf,Xu=new Cf,qu=new Cf,cl=class extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new K){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Wc.subVectors(s[0],s[1]).add(s[0]),l=Wc);let f=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(g),p),m=Math.pow(g.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Wu.initNonuniformCatmullRom(l.x,f.x,g.x,u.x,x,v,m),Xu.initNonuniformCatmullRom(l.y,f.y,g.y,u.y,x,v,m),qu.initNonuniformCatmullRom(l.z,f.z,g.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Wu.initCatmullRom(l.x,f.x,g.x,u.x,this.tension),Xu.initCatmullRom(l.y,f.y,g.y,u.y,this.tension),qu.initCatmullRom(l.z,f.z,g.z,u.z,this.tension));return i.set(Wu.calc(c),Xu.calc(c),qu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function up(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function b1(n,t){let e=1-n;return e*e*t}function w1(n,t){return 2*(1-n)*n*t}function E1(n,t){return n*n*t}function sa(n,t,e,i){return b1(n,t)+w1(n,e)+E1(n,i)}function T1(n,t){let e=1-n;return e*e*e*t}function A1(n,t){let e=1-n;return 3*e*e*n*t}function C1(n,t){return 3*(1-n)*n*n*t}function R1(n,t){return n*n*n*t}function ra(n,t,e,i,s){return T1(n,t)+A1(n,e)+C1(n,i)+R1(n,s)}var ya=class extends oi{constructor(t=new Xt,e=new Xt,i=new Xt,s=new Xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends oi{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ra(t,s.x,r.x,o.x,a.x),ra(t,s.y,r.y,o.y,a.y),ra(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends oi{constructor(t=new Xt,e=new Xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends oi{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends oi{constructor(t=new Xt,e=new Xt,i=new Xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends oi{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(sa(t,s.x,r.x,o.x),sa(t,s.y,r.y,o.y),sa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(up(a,c.x,l.x,u.x,f.x),up(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:cl,CubicBezierCurve:ya,CubicBezierCurve3:ll,EllipseCurve:ho,LineCurve:Ma,LineCurve3:hl,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:ul,SplineCurve:ba}),fl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fp[s.type]().fromJSON(s))}return this}},cr=class extends fl{constructor(t){super(),this.type="Path",this.currentPoint=new Xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ma(this.currentPoint.clone(),new Xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Sa(this.currentPoint.clone(),new Xt(t,e),new Xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ya(this.currentPoint.clone(),new Xt(t,e),new Xt(i,s),new Xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ba(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ho(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},uo=class extends cr{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function I1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=hm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=U1(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let g=e;g<s;g+=e){let p=n[g],x=n[g+1];p<a&&(a=p),x<c&&(c=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return wa(r,o,e,a,c,l,0),o}function hm(n,t,e,i,s){let r;if(s===q1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dp(o/i|0,n[o],n[o+1],r);return r&&fo(r,r.next)&&(Ta(r),r=r.next),r}function lr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fo(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&k1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?L1(n,i,s,r):P1(n)){t.push(c.i,n.i,l.i),Ta(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=z1(lr(n),t),wa(n,t,e,i,s,r,2)):o===2&&D1(n,t,e,i,s,r):wa(lr(n),t,e,i,s,r,1);break}}}function P1(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),g=Math.max(s,r,o),p=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=f&&x.y<=p&&ea(s,a,r,c,o,l,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function L1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,g=o.y,p=Math.min(a,c,l),x=Math.min(u,f,g),v=Math.max(a,c,l),m=Math.max(u,f,g),d=tf(p,x,t,e,i),E=tf(v,m,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=d&&S&&S.z<=E;){if(M.x>=p&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ea(a,u,c,f,l,g,M.x,M.y)&&Qe(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&ea(a,u,c,f,l,g,S.x,S.y)&&Qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=d;){if(M.x>=p&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&ea(a,u,c,f,l,g,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=E;){if(S.x>=p&&S.x<=v&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&ea(a,u,c,f,l,g,S.x,S.y)&&Qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function z1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!fo(i,s)&&fm(i,e,e.next,s)&&Ea(i,s)&&Ea(s,i)&&(t.push(i.i,e.i,s.i),Ta(e),Ta(e.next),e=n=s),e=e.next}while(e!==n);return lr(e)}function D1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&H1(o,a)){let c=dm(o,a);o=lr(o,o.next),c=lr(c,c.next),wa(o,t,e,i,s,r,0),wa(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function U1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=hm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(V1(l))}s.sort(N1);for(let r=0;r<s.length;r++)e=F1(s[r],e);return e}function N1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function F1(n,t){let e=O1(n,t);if(!e)return t;let i=dm(e,n);return lr(i,i.next),lr(e,e.next)}function O1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(fo(n,e))return e;do{if(fo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&um(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Ea(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&B1(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function B1(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function k1(n,t,e,i){let s=n;do s.z===0&&(s.z=tf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,G1(s)}function G1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function tf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function V1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function um(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ea(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&um(n,t,e,i,s,r,o,a)}function H1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!W1(n,t)&&(Ea(n,t)&&Ea(t,n)&&X1(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||fo(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fo(n,t){return n.x===t.x&&n.y===t.y}function fm(n,t,e,i){let s=qc(Qe(n,t,e)),r=qc(Qe(n,t,i)),o=qc(Qe(e,i,n)),a=qc(Qe(e,i,t));return!!(s!==r&&o!==a||s===0&&Xc(n,e,t)||r===0&&Xc(n,i,t)||o===0&&Xc(e,n,i)||a===0&&Xc(e,t,i))}function Xc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qc(n){return n>0?1:n<0?-1:0}function W1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ea(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function X1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dm(n,t){let e=ef(n.i,n.x,n.y),i=ef(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dp(n,t,e,i){let s=ef(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ef(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function q1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var nf=class{static triangulate(t,e,i=2){return I1(t,e,i)}},no=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pp(t),mp(i,t);let o=t.length;e.forEach(pp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,mp(i,e[c]);let a=nf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fs=class n extends ol{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Wn=class n extends We{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,g=e/c,p=[],x=[],v=[],m=[];for(let d=0;d<u;d++){let E=d*g-o;for(let M=0;M<l;M++){let S=M*f-r;x.push(S,-E,0),v.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<a;E++){let M=E+l*d,S=E+l*(d+1),G=E+1+l*(d+1),R=E+1+l*d;p.push(M,S,R),p.push(S,G,R)}this.setIndex(p),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Aa=class n extends We{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,g=(e-t)/s,p=new K,x=new Xt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=g}for(let v=0;v<s;v++){let m=v*(i+1);for(let d=0;d<i;d++){let E=d+m,M=E,S=E+i+1,G=E+i+2,R=E+1;a.push(M,S,R),a.push(S,G,R)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ca=class n extends We{constructor(t=new uo([new Xt(0,.5),new Xt(-.5,-.5),new Xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(r,3)),this.setAttribute("uv",new me(o,2));function l(u){let f=s.length/3,g=u.extractPoints(e),p=g.shape,x=g.holes;no.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=x.length;m<d;m++){let E=x[m];no.isClockWise(E)===!0&&(x[m]=E.reverse())}let v=no.triangulateShape(p,x);for(let m=0,d=x.length;m<d;m++){let E=x[m];p=p.concat(E)}for(let m=0,d=p.length;m<d;m++){let E=p[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,d=v.length;m<d;m++){let E=v[m],M=E[0]+f,S=E[1]+f,G=E[2]+f;i.push(M,S,G),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Y1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Y1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Vi=class n extends We{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new K,g=new K,p=[],x=[],v=[],m=[];for(let d=0;d<=i;d++){let E=[],M=d/i,S=0;d===0&&o===0?S=.5/e:d===i&&c===Math.PI&&(S=-.5/e);for(let G=0;G<=e;G++){let R=G/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),m.push(R+S,1-M),E.push(l++)}u.push(E)}for(let d=0;d<i;d++)for(let E=0;E<e;E++){let M=u[d][E+1],S=u[d][E],G=u[d+1][E],R=u[d+1][E+1];(d!==0||o>0)&&p.push(M,S,R),(d!==i-1||c<Math.PI)&&p.push(S,G,R)}this.setIndex(p),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ra=class n extends We{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,f=new K,g=new K;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,E=(s+1)*p+x;o.push(v,m,E),o.push(m,d,E)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var hr=class extends Us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dl=class extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Z1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=t,a=2*e-i;break;case Ku:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:o=t,c=2*i-e;break;case Ku:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,d=-g*m+2*g*v-g*x,E=(1+g)*m+(-1.5-2*g)*v+(-.5+g)*x+1,M=(-1-p)*m+(1.5+p)*v+.5*x,S=p*m-p*v;for(let G=0;G!==a;++G)r[G]=d*o[u+G]+E*o[l+G]+M*o[c+G]+S*o[f+G];return r}},gl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*f+o[c+g]*u;return r}},xl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yc(e,this.TimeBufferType),this.values=Yc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Yc(t.times,Array),values:Yc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case Zc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Z1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,g=f-i,p=f+i;for(let x=0;x!==i;++x){let v=e[f+x];if(v!==e[g+x]||v!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,g=o*i;for(let p=0;p!==i;++p)e[g+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=jc;var Os=class extends ai{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=oa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="color";var vl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};vl.prototype.ValueTypeName="number";var yl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)cs.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ia=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends ai{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=oa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Ml.prototype.ValueTypeName="vector";var sf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Sl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=l.length;f<g;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},pm=new Sl,po=class{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var bl=class extends po{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=sf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ro("img");function c(){u(),sf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var fr=class extends po{constructor(t){super(t)}load(t,e,i,s){let r=new Un,o=new bl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},dr=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pa=class extends dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yu=new Ve,gp=new K,xp=new K,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gp.setFromMatrixPosition(t.matrixWorld),e.position.copy(gp),xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xp),e.updateMatrixWorld(),Yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _p=new Ve,ta=new K,Zu=new K,rf=class extends wl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ta.setFromMatrixPosition(t.matrixWorld),i.position.copy(ta),Zu.copy(i.position),Zu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Zu),i.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),_p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p)}},La=class extends dr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},za=class extends da{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},of=class extends wl{constructor(){super(new za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new of}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Da=class extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var El=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rf="\\[\\]\\.:\\/",J1=new RegExp("["+Rf+"]","g"),If="[^"+Rf+"]",$1="[^"+Rf.replace("\\.","")+"]",K1=/((?:WC+[\/:])*)/.source.replace("WC",If),j1=/(WCOD+)?/.source.replace("WCOD",$1),Q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),ex=new RegExp("^"+K1+j1+Q1+tx+"$"),nx=["material","materials","bones","map"],af=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(J1,"")}static parseTrackName(t){let e=ex.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=af;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);function Pf(n,t,e,i){let s=ix(i);switch(e){case xf:return n*t;case Gl:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case vf:return n*t*2/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case _f:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case Wl:return n*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case Jl:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ga:case fh:case dh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yf:case ph:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ix(n){switch(n){case Di:case pf:return{byteLength:1,components:1};case xo:case mf:case _o:return{byteLength:2,components:1};case Bl:case kl:return{byteLength:2,components:4};case Gs:case Ol:case Ui:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Om(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sx(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let g=0;for(let p=1;p<f.length;p++){let x=f[g],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++g,f[g]=v)}f.length=g+1;for(let p=0,x=f.length;p<x;p++){let v=f[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ox=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,vx=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ex=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ax=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Cx=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Rx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ix=`vec3 transformedNormal = objectNormal;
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
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qx=`#ifdef USE_GRADIENTMAP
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
}`,Yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#endif`,Kx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,i_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s_=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p_=`#if defined( USE_POINTS_UV )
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
#endif`,m_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,M_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,H_=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,W_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Q_=`#ifdef USE_TRANSMISSION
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r2=`uniform sampler2D t2D;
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`#include <common>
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
}`,u2=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f2=`#define DISTANCE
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
}`,d2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`uniform float scale;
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
}`,x2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,v2=`uniform vec3 diffuse;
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
}`,y2=`#define LAMBERT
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
}`,M2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,S2=`#define MATCAP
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
}`,b2=`#define MATCAP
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
}`,w2=`#define NORMAL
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
}`,E2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T2=`#define PHONG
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
}`,A2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,C2=`#define STANDARD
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
}`,R2=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,I2=`#define TOON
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
}`,P2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,L2=`uniform float size;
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
}`,z2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,U2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,N2=`uniform float rotation;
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
}`,F2=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:rx,alphahash_pars_fragment:ox,alphamap_fragment:ax,alphamap_pars_fragment:cx,alphatest_fragment:lx,alphatest_pars_fragment:hx,aomap_fragment:ux,aomap_pars_fragment:fx,batching_pars_vertex:dx,batching_vertex:px,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:xx,iridescence_fragment:_x,bumpmap_pars_fragment:vx,clipping_planes_fragment:yx,clipping_planes_pars_fragment:Mx,clipping_planes_pars_vertex:Sx,clipping_planes_vertex:bx,color_fragment:wx,color_pars_fragment:Ex,color_pars_vertex:Tx,color_vertex:Ax,common:Cx,cube_uv_reflection_fragment:Rx,defaultnormal_vertex:Ix,displacementmap_pars_vertex:Px,displacementmap_vertex:Lx,emissivemap_fragment:zx,emissivemap_pars_fragment:Dx,colorspace_fragment:Ux,colorspace_pars_fragment:Nx,envmap_fragment:Fx,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Bx,envmap_pars_vertex:kx,envmap_physical_pars_fragment:Kx,envmap_vertex:Gx,fog_vertex:Vx,fog_pars_vertex:Hx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:qx,lightmap_pars_fragment:Yx,lights_lambert_fragment:Zx,lights_lambert_pars_fragment:Jx,lights_pars_begin:$x,lights_toon_fragment:jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:t_,lights_phong_pars_fragment:e_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:o_,logdepthbuf_fragment:a_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:h_,map_fragment:u_,map_pars_fragment:f_,map_particle_fragment:d_,map_particle_pars_fragment:p_,metalnessmap_fragment:m_,metalnessmap_pars_fragment:g_,morphinstance_vertex:x_,morphcolor_vertex:__,morphnormal_vertex:v_,morphtarget_pars_vertex:y_,morphtarget_vertex:M_,normal_fragment_begin:S_,normal_fragment_maps:b_,normal_pars_fragment:w_,normal_pars_vertex:E_,normal_vertex:T_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:P_,opaque_fragment:L_,packing:z_,premultiplied_alpha_fragment:D_,project_vertex:U_,dithering_fragment:N_,dithering_pars_fragment:F_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:G_,shadowmap_vertex:V_,shadowmask_pars_fragment:H_,skinbase_vertex:W_,skinning_pars_vertex:X_,skinning_vertex:q_,skinnormal_vertex:Y_,specularmap_fragment:Z_,specularmap_pars_fragment:J_,tonemapping_fragment:$_,tonemapping_pars_fragment:K_,transmission_fragment:j_,transmission_pars_fragment:Q_,uv_pars_fragment:t2,uv_pars_vertex:e2,uv_vertex:n2,worldpos_vertex:i2,background_vert:s2,background_frag:r2,backgroundCube_vert:o2,backgroundCube_frag:a2,cube_vert:c2,cube_frag:l2,depth_vert:h2,depth_frag:u2,distanceRGBA_vert:f2,distanceRGBA_frag:d2,equirect_vert:p2,equirect_frag:m2,linedashed_vert:g2,linedashed_frag:x2,meshbasic_vert:_2,meshbasic_frag:v2,meshlambert_vert:y2,meshlambert_frag:M2,meshmatcap_vert:S2,meshmatcap_frag:b2,meshnormal_vert:w2,meshnormal_frag:E2,meshphong_vert:T2,meshphong_frag:A2,meshphysical_vert:C2,meshphysical_frag:R2,meshtoon_vert:I2,meshtoon_frag:P2,points_vert:L2,points_frag:z2,shadow_vert:D2,shadow_frag:U2,sprite_vert:N2,sprite_frag:F2},Ot={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Xi={basic:{uniforms:Nn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Nn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Nn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Nn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Nn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ue(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Nn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Nn([Ot.points,Ot.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Nn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Nn([Ot.common,Ot.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Nn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Nn([Ot.sprite,Ot.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Nn([Ot.common,Ot.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Nn([Ot.lights,Ot.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Xi.physical={uniforms:Nn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var xh={r:0,b:0,g:0},_r=new Li,O2=new Ve;function B2(n,t,e,i,s,r,o){let a=new ue(0),c=r===!0?0:1,l,u,f=null,g=0,p=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1,G=x(M);G===null?d(a,c):G&&G.isColor&&(d(G,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,S){let G=x(S);G&&(G.isCubeTexture||G.mapping===Ua)?(u===void 0&&(u=new be(new Ns(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:xr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),_r.copy(S.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(O2.makeRotationFromEuler(_r)),u.material.toneMapped=De.getTransfer(G.colorSpace)!==ke,(f!==G||g!==G.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=G,g=G.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(l===void 0&&(l=new be(new Wn(2,2),new zi({name:"BackgroundMaterial",uniforms:xr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=G,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=De.getTransfer(G.colorSpace)!==ke,G.matrixAutoUpdate===!0&&G.updateMatrix(),l.material.uniforms.uvTransform.value.copy(G.matrix),(f!==G||g!==G.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=G,g=G.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,S){M.getRGB(xh,Af(n)),i.buffers.color.setClear(xh.r,xh.g,xh.b,S,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:m,dispose:E}}function k2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,o=!1;function a(w,N,q,X,Q){let at=!1,j=f(X,q,N);r!==j&&(r=j,l(r.object)),at=p(w,X,q,Q),at&&x(w,X,q,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,S(w,N,q,X),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function f(w,N,q){let X=q.wireframe===!0,Q=i[w.id];Q===void 0&&(Q={},i[w.id]=Q);let at=Q[N.id];at===void 0&&(at={},Q[N.id]=at);let j=at[X];return j===void 0&&(j=g(c()),at[X]=j),j}function g(w){let N=[],q=[],X=[];for(let Q=0;Q<e;Q++)N[Q]=0,q[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:X,object:w,attributes:{},index:null}}function p(w,N,q,X){let Q=r.attributes,at=N.attributes,j=0,ft=q.getAttributes();for(let nt in ft)if(ft[nt].location>=0){let At=Q[nt],It=at[nt];if(It===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(It=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(It=w.instanceColor)),At===void 0||At.attribute!==It||It&&At.data!==It.data)return!0;j++}return r.attributesNum!==j||r.index!==X}function x(w,N,q,X){let Q={},at=N.attributes,j=0,ft=q.getAttributes();for(let nt in ft)if(ft[nt].location>=0){let At=at[nt];At===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(At=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(At=w.instanceColor));let It={};It.attribute=At,At&&At.data&&(It.data=At.data),Q[nt]=It,j++}r.attributes=Q,r.attributesNum=j,r.index=X}function v(){let w=r.newAttributes;for(let N=0,q=w.length;N<q;N++)w[N]=0}function m(w){d(w,0)}function d(w,N){let q=r.newAttributes,X=r.enabledAttributes,Q=r.attributeDivisors;q[w]=1,X[w]===0&&(n.enableVertexAttribArray(w),X[w]=1),Q[w]!==N&&(n.vertexAttribDivisor(w,N),Q[w]=N)}function E(){let w=r.newAttributes,N=r.enabledAttributes;for(let q=0,X=N.length;q<X;q++)N[q]!==w[q]&&(n.disableVertexAttribArray(q),N[q]=0)}function M(w,N,q,X,Q,at,j){j===!0?n.vertexAttribIPointer(w,N,q,Q,at):n.vertexAttribPointer(w,N,q,X,Q,at)}function S(w,N,q,X){v();let Q=X.attributes,at=q.getAttributes(),j=N.defaultAttributeValues;for(let ft in at){let nt=at[ft];if(nt.location>=0){let _t=Q[ft];if(_t===void 0&&(ft==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),ft==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){let At=_t.normalized,It=_t.itemSize,Ht=t.get(_t);if(Ht===void 0)continue;let $t=Ht.buffer,lt=Ht.type,St=Ht.bytesPerElement,Wt=lt===n.INT||lt===n.UNSIGNED_INT||_t.gpuType===Ol;if(_t.isInterleavedBufferAttribute){let Rt=_t.data,qt=Rt.stride,ee=_t.offset;if(Rt.isInstancedInterleavedBuffer){for(let jt=0;jt<nt.locationSize;jt++)d(nt.location+jt,Rt.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let jt=0;jt<nt.locationSize;jt++)m(nt.location+jt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let jt=0;jt<nt.locationSize;jt++)M(nt.location+jt,It/nt.locationSize,lt,At,qt*St,(ee+It/nt.locationSize*jt)*St,Wt)}else{if(_t.isInstancedBufferAttribute){for(let Rt=0;Rt<nt.locationSize;Rt++)d(nt.location+Rt,_t.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Rt=0;Rt<nt.locationSize;Rt++)m(nt.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let Rt=0;Rt<nt.locationSize;Rt++)M(nt.location+Rt,It/nt.locationSize,lt,At,It*St,It/nt.locationSize*Rt*St,Wt)}}else if(j!==void 0){let At=j[ft];if(At!==void 0)switch(At.length){case 2:n.vertexAttrib2fv(nt.location,At);break;case 3:n.vertexAttrib3fv(nt.location,At);break;case 4:n.vertexAttrib4fv(nt.location,At);break;default:n.vertexAttrib1fv(nt.location,At)}}}}E()}function G(){D();for(let w in i){let N=i[w];for(let q in N){let X=N[q];for(let Q in X)u(X[Q].object),delete X[Q];delete N[q]}delete i[w]}}function R(w){if(i[w.id]===void 0)return;let N=i[w.id];for(let q in N){let X=N[q];for(let Q in X)u(X[Q].object),delete X[Q];delete N[q]}delete i[w.id]}function L(w){for(let N in i){let q=i[N];if(q[w.id]===void 0)continue;let X=q[w.id];for(let Q in X)u(X[Q].object),delete X[Q];delete q[w.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:G,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:E}}function G2(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,i,1)}function c(l,u,f,g){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,g,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v]*g[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function V2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==_i&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===_o&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Di&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ui&&!D)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:G,maxSamples:R}}function H2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Oi,a=new Me,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let p=f.length!==0||g||i!==0||s;return s=g,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,p){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let E=r?0:i,M=E*4,S=d.clippingState||null;c.value=S,S=u(x,g,M,p);for(let G=0;G!==M;++G)S[G]=e[G];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,g,p,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=p+v*4,E=g.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,S=p;M!==v;++M,S+=4)o.copy(f[M]).applyMatrix4(E,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function W2(n){let t=new WeakMap;function e(o,a){return a===go?o.mapping=pr:a===Nl&&(o.mapping=mr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===Nl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new sl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var So=4,mm=[.125,.215,.35,.446,.526,.582],Mr=20,Lf=new za,gm=new ue,zf=null,Df=0,Uf=0,Nf=!1,yr=(1+Math.sqrt(5))/2,Mo=1/yr,xm=[new K(-yr,Mo,0),new K(yr,Mo,0),new K(-Mo,0,yr),new K(Mo,0,yr),new K(0,yr,-Mo),new K(0,yr,Mo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],X2=new K,yh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=X2}=r;zf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zf,Df,Uf),this._renderer.xr.enabled=Nf,t.scissorTest=!1,_h(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:_o,format:_i,colorSpace:or,depthBuffer:!1},s=_m(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q2(r)),this._blurMaterial=Y2(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Lf)}_sceneToCubeUV(t,e,i,s,r){let c=new An(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,p=f.toneMapping;f.getClearColor(gm),f.toneMapping=hs,f.autoClear=!1;let x=new Hn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),v=new be(new Ns,x),m=!1,d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,m=!0):(x.color.copy(gm),m=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[E],r.y,r.z)):M===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[E]));let S=this._cubeSize;_h(s,M*S,E>2?S:0,S,S),f.setRenderTarget(s),m&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=g,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;_h(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Lf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xm[(s-r-1)%xm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new be(this._lodPlanes[s],l),g=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mr-1),v=r/x,m=isFinite(r)?1+Math.floor(u*v):Mr;m>Mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);let d=[],E=0;for(let L=0;L<Mr;++L){let D=L/v,T=Math.exp(-D*D/2);d.push(T),L===0?E+=T:L<m&&(E+=2*T)}for(let L=0;L<d.length;L++)d[L]=d[L]/E;g.envMap.value=t.texture,g.samples.value=m,g.weights.value=d,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:M}=this;g.dTheta.value=x,g.mipInt.value=M-i;let S=this._sizeLods[s],G=3*S*(s>M-So?s-M+So:0),R=4*(this._cubeSize-S);_h(e,G,R,3*S,2*S),c.setRenderTarget(e),c.render(f,Lf)}};function q2(n){let t=[],e=[],i=[],s=n,r=n-So+1+mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-So?c=mm[o-n+So-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,g=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,v=3,m=2,d=1,E=new Float32Array(v*x*p),M=new Float32Array(m*x*p),S=new Float32Array(d*x*p);for(let R=0;R<p;R++){let L=R%3*2/3-1,D=R>2?0:-1,T=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];E.set(T,v*x*R),M.set(g,m*x*R);let w=[R,R,R,R,R,R];S.set(w,d*x*R)}let G=new We;G.setAttribute("position",new Jn(E,v)),G.setAttribute("uv",new Jn(M,m)),G.setAttribute("faceIndex",new Jn(S,d)),t.push(G),s>So&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _m(n,t,e){let i=new ki(n,t,e);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _h(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Y2(n,t,e){let i=new Float32Array(Mr),s=new K(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function vm(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function ym(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function qf(){return`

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
	`}function Z2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===go||c===Nl,u=c===pr||c===mr;if(l||u){let f=t.get(a),g=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new yh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new yh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function J2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $2(n,t,e,i){let s={},r=new WeakMap;function o(f){let g=f.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let p=r.get(g);p&&(t.remove(p),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(f,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(f){let g=f.attributes;for(let p in g)t.update(g[p],n.ARRAY_BUFFER)}function l(f){let g=[],p=f.index,x=f.attributes.position,v=0;if(p!==null){let E=p.array;v=p.version;for(let M=0,S=E.length;M<S;M+=3){let G=E[M+0],R=E[M+1],L=E[M+2];g.push(G,R,R,L,L,G)}}else if(x!==void 0){let E=x.array;v=x.version;for(let M=0,S=E.length/3-1;M<S;M+=3){let G=M+0,R=M+1,L=M+2;g.push(G,R,R,L,L,G)}}else return;let m=new(Tf(g)?fa:ua)(g,1);m.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let g=r.get(f);if(g){let p=f.index;p!==null&&g.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function K2(n,t,e){let i;function s(g){i=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,p){n.drawElements(i,p,r,g*o),e.update(p,i,1)}function l(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,g*o,x),e.update(p,i,x))}function u(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,i,1)}function f(g,p,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g.length;d++)l(g[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,g,0,v,0,x);let d=0;for(let E=0;E<x;E++)d+=p[E]*v[E];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function j2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Q2(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,g=i.get(a);if(g===void 0||g.count!==f){let T=function(){L.dispose(),i.delete(a),a.removeEventListener("dispose",T)};g!==void 0&&g.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,G=1;S>t.maxTextureSize&&(G=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*G*4*f),L=new la(R,S,G,f);L.type=Ui,L.needsUpdate=!0;let D=M*4;for(let w=0;w<f;w++){let N=m[w],q=d[w],X=E[w],Q=S*G*4*w;for(let at=0;at<N.count;at++){let j=at*D;p===!0&&(s.fromBufferAttribute(N,at),R[Q+j+0]=s.x,R[Q+j+1]=s.y,R[Q+j+2]=s.z,R[Q+j+3]=0),x===!0&&(s.fromBufferAttribute(q,at),R[Q+j+4]=s.x,R[Q+j+5]=s.y,R[Q+j+6]=s.z,R[Q+j+7]=0),v===!0&&(s.fromBufferAttribute(X,at),R[Q+j+8]=s.x,R[Q+j+9]=s.y,R[Q+j+10]=s.z,R[Q+j+11]=X.itemSize===4?s.w:1)}}g={count:f,texture:L,size:new Xt(S,G)},i.set(a,g),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function tv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Bm=new Un,Mm=new _a(1,1),km=new la,Gm=new el,Vm=new pa,Sm=[],bm=[],wm=new Float32Array(16),Em=new Float32Array(9),Tm=new Float32Array(4);function wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sm[s];if(r===void 0&&(r=new Float32Array(s),Sm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sh(n,t){let e=bm[t];e===void 0&&(e=new Int32Array(t),bm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;Tm.set(i),n.uniformMatrix2fv(this.addr,!1,Tm),_n(e,i)}}function ov(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;Em.set(i),n.uniformMatrix3fv(this.addr,!1,Em),_n(e,i)}}function av(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;wm.set(i),n.uniformMatrix4fv(this.addr,!1,wm),_n(e,i)}}function cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function fv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mm.compareFunction=Sf,r=Mm):r=Bm,e.setTexture2D(t||r,s)}function xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Gm,s)}function _v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vm,s)}function vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||km,s)}function yv(n){switch(n){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return vv}}function Mv(n,t){n.uniform1fv(this.addr,t)}function Sv(n,t){let e=wo(t,this.size,2);n.uniform2fv(this.addr,e)}function bv(n,t){let e=wo(t,this.size,3);n.uniform3fv(this.addr,e)}function wv(n,t){let e=wo(t,this.size,4);n.uniform4fv(this.addr,e)}function Ev(n,t){let e=wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tv(n,t){let e=wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Av(n,t){let e=wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cv(n,t){n.uniform1iv(this.addr,t)}function Rv(n,t){n.uniform2iv(this.addr,t)}function Iv(n,t){n.uniform3iv(this.addr,t)}function Pv(n,t){n.uniform4iv(this.addr,t)}function Lv(n,t){n.uniform1uiv(this.addr,t)}function zv(n,t){n.uniform2uiv(this.addr,t)}function Dv(n,t){n.uniform3uiv(this.addr,t)}function Uv(n,t){n.uniform4uiv(this.addr,t)}function Nv(n,t,e){let i=this.cache,s=t.length,r=Sh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bm,r[o])}function Fv(n,t,e){let i=this.cache,s=t.length,r=Sh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gm,r[o])}function Ov(n,t,e){let i=this.cache,s=t.length,r=Sh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vm,r[o])}function Bv(n,t,e){let i=this.cache,s=t.length,r=Sh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||km,r[o])}function kv(n){switch(n){case 5126:return Mv;case 35664:return Sv;case 35665:return bv;case 35666:return wv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Iv;case 35669:case 35673:return Pv;case 5125:return Lv;case 36294:return zv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}var Of=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=yv(e.type)}},Bf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kv(e.type)}},kf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ff=/(\w+)(\])?(\[|\.)?/g;function Am(n,t){n.seq.push(t),n.map[t.id]=t}function Gv(n,t,e){let i=n.name,s=i.length;for(Ff.lastIndex=0;;){let r=Ff.exec(i),o=Ff.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Am(e,l===void 0?new Of(a,n,t):new Bf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new kf(a),Am(e,f)),e=f}}}var bo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vv=37297,Hv=0;function Wv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rm=new Me;function Xv(n){De._getMatrix(Rm,De.workingColorSpace,n);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case aa:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Im(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wv(n.getShaderSource(t),o)}else return s}function qv(n,t){let e=Xv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yv(n,t){let e;switch(t){case Gp:e="Linear";break;case Vp:e="Reinhard";break;case Hp:e="Cineon";break;case Ul:e="ACESFilmic";break;case Xp:e="AgX";break;case qp:e="Neutral";break;case Wp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vh=new K;function Zv(){De.getLuminanceCoefficients(vh);let n=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function $v(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Va(n){return n!==""}function Pm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(n){return n.replace(jv,ty)}var Qv=new Map;function ty(n,t){let e=we[t];if(e===void 0){let i=Qv.get(t);if(i!==void 0)e=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gf(e)}var ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(n){return n.replace(ey,ny)}function ny(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function iy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===lf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function sy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ry(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function oy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ff:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case kp:t="ENVMAP_BLENDING_ADD";break}return t}function ay(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function cy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=iy(e),l=sy(e),u=ry(e),f=oy(e),g=ay(e),p=Jv(e),x=$v(r),v=s.createProgram(),m,d,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Va).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Va).join(`
`),d.length>0&&(d+=`
`)):(m=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),d=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?we.tonemapping_pars_fragment:"",e.toneMapping!==hs?Yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,qv("linearToOutputTexel",e.outputColorSpace),Zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),o=Gf(o),o=Pm(o,e),o=Lm(o,e),a=Gf(a),a=Pm(a,e),a=Lm(a,e),o=zm(o),a=zm(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=E+m+o,S=E+d+a,G=Cm(s,s.VERTEX_SHADER,M),R=Cm(s,s.FRAGMENT_SHADER,S);s.attachShader(v,G),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(N){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(G).trim(),Q=s.getShaderInfoLog(R).trim(),at=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(at=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,G,R);else{let ft=Im(s,G,"vertex"),nt=Im(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+ft+`
`+nt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||Q==="")&&(j=!1);j&&(N.diagnostics={runnable:at,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(G),s.deleteShader(R),D=new bo(s,v),T=Kv(s,v)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Vv)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=G,this.fragmentShader=R,this}var ly=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hf(t),e.set(t,i)),i}},Hf=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function hy(n,t,e,i,s,r,o){let a=new ha,c=new Vf,l=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,w,N,q,X){let Q=q.fog,at=X.geometry,j=T.isMeshStandardMaterial?q.environment:null,ft=(T.isMeshStandardMaterial?e:t).get(T.envMap||j),nt=ft&&ft.mapping===Ua?ft.image.height:null,_t=x[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let At=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,It=At!==void 0?At.length:0,Ht=0;at.morphAttributes.position!==void 0&&(Ht=1),at.morphAttributes.normal!==void 0&&(Ht=2),at.morphAttributes.color!==void 0&&(Ht=3);let $t,lt,St,Wt;if(_t){let se=Xi[_t];$t=se.vertexShader,lt=se.fragmentShader}else $t=T.vertexShader,lt=T.fragmentShader,c.update(T),St=c.getVertexShaderID(T),Wt=c.getFragmentShaderID(T);let Rt=n.getRenderTarget(),qt=n.state.buffers.depth.getReversed(),ee=X.isInstancedMesh===!0,jt=X.isBatchedMesh===!0,Se=!!T.map,Ce=!!T.matcap,ve=!!ft,J=!!T.aoMap,ie=!!T.lightMap,Ie=!!T.bumpMap,Ee=!!T.normalMap,Zt=!!T.displacementMap,ge=!!T.emissiveMap,Qt=!!T.metalnessMap,xe=!!T.roughnessMap,Re=T.anisotropy>0,H=T.clearcoat>0,A=T.dispersion>0,it=T.iridescence>0,yt=T.sheen>0,bt=T.transmission>0,dt=Re&&!!T.anisotropyMap,Jt=H&&!!T.clearcoatMap,zt=H&&!!T.clearcoatNormalMap,Yt=H&&!!T.clearcoatRoughnessMap,Kt=it&&!!T.iridescenceMap,wt=it&&!!T.iridescenceThicknessMap,Vt=yt&&!!T.sheenColorMap,re=yt&&!!T.sheenRoughnessMap,te=!!T.specularMap,Mt=!!T.specularColorMap,Z=!!T.specularIntensityMap,$=bt&&!!T.transmissionMap,Ut=bt&&!!T.thicknessMap,pt=!!T.gradientMap,Nt=!!T.alphaMap,Tt=T.alphaTest>0,gt=!!T.alphaHash,Bt=!!T.extensions,fe=hs;T.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Ae={shaderID:_t,shaderType:T.type,shaderName:T.name,vertexShader:$t,fragmentShader:lt,defines:T.defines,customVertexShaderID:St,customFragmentShaderID:Wt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:jt,batchingColor:jt&&X._colorsTexture!==null,instancing:ee,instancingColor:ee&&X.instanceColor!==null,instancingMorph:ee&&X.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:or,alphaToCoverage:!!T.alphaToCoverage,map:Se,matcap:Ce,envMap:ve,envMapMode:ve&&ft.mapping,envMapCubeUVHeight:nt,aoMap:J,lightMap:ie,bumpMap:Ie,normalMap:Ee,displacementMap:g&&Zt,emissiveMap:ge,normalMapObjectSpace:Ee&&T.normalMapType===$p,normalMapTangentSpace:Ee&&T.normalMapType===Mf,metalnessMap:Qt,roughnessMap:xe,anisotropy:Re,anisotropyMap:dt,clearcoat:H,clearcoatMap:Jt,clearcoatNormalMap:zt,clearcoatRoughnessMap:Yt,dispersion:A,iridescence:it,iridescenceMap:Kt,iridescenceThicknessMap:wt,sheen:yt,sheenColorMap:Vt,sheenRoughnessMap:re,specularMap:te,specularColorMap:Mt,specularIntensityMap:Z,transmission:bt,transmissionMap:$,thicknessMap:Ut,gradientMap:pt,opaque:T.transparent===!1&&T.blending===sr&&T.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Tt,alphaHash:gt,combine:T.combine,mapUv:Se&&v(T.map.channel),aoMapUv:J&&v(T.aoMap.channel),lightMapUv:ie&&v(T.lightMap.channel),bumpMapUv:Ie&&v(T.bumpMap.channel),normalMapUv:Ee&&v(T.normalMap.channel),displacementMapUv:Zt&&v(T.displacementMap.channel),emissiveMapUv:ge&&v(T.emissiveMap.channel),metalnessMapUv:Qt&&v(T.metalnessMap.channel),roughnessMapUv:xe&&v(T.roughnessMap.channel),anisotropyMapUv:dt&&v(T.anisotropyMap.channel),clearcoatMapUv:Jt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(T.sheenRoughnessMap.channel),specularMapUv:te&&v(T.specularMap.channel),specularColorMapUv:Mt&&v(T.specularColorMap.channel),specularIntensityMapUv:Z&&v(T.specularIntensityMap.channel),transmissionMapUv:$&&v(T.transmissionMap.channel),thicknessMapUv:Ut&&v(T.thicknessMap.channel),alphaMapUv:Nt&&v(T.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Ee||Re),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!at.attributes.uv&&(Se||Nt),fog:!!Q,useFog:T.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:qt,skinning:X.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Se&&T.map.isVideoTexture===!0&&De.getTransfer(T.map.colorSpace)===ke,decodeVideoTextureEmissive:ge&&T.emissiveMap.isVideoTexture===!0&&De.getTransfer(T.emissiveMap.colorSpace)===ke,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===cn,flipSided:T.side===Xn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Bt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&T.extensions.multiDraw===!0||jt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function d(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let N in T.defines)w.push(N),w.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(E(w,T),M(w,T),w.push(n.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function E(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function M(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let w=x[T.type],N;if(w){let q=Xi[w];N=lm.clone(q.uniforms)}else N=T.uniforms;return N}function G(T,w){let N;for(let q=0,X=u.length;q<X;q++){let Q=u[q];if(Q.cacheKey===w){N=Q,++N.usedTimes;break}}return N===void 0&&(N=new cy(n,w,T,r),u.push(N)),N}function R(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function L(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:S,acquireProgram:G,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:D}}function uy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function fy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Um(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,g,p,x,v,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:g,material:p,groupOrder:x,renderOrder:f.renderOrder,z:v,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=g,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function a(f,g,p,x,v,m){let d=o(f,g,p,x,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,g,p,x,v,m){let d=o(f,g,p,x,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,g){e.length>1&&e.sort(f||fy),i.length>1&&i.sort(g||Um),s.length>1&&s.sort(g||Um)}function u(){for(let f=t,g=n.length;f<g;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function dy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Nm,n.set(i,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new ue};break;case"SpotLight":e={position:new K,direction:new K,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function my(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gy=0;function xy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _y(n){let t=new py,e=my(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let s=new K,r=new Ve,o=new Ve;function a(l){let u=0,f=0,g=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,E=0,M=0,S=0,G=0,R=0,L=0;l.sort(xy);for(let T=0,w=l.length;T<w;T++){let N=l[T],q=N.color,X=N.intensity,Q=N.distance,at=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=q.r*X,f+=q.g*X,g+=q.b*X;else if(N.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(N.sh.coefficients[j],X);L++}else if(N.isDirectionalLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ft=N.shadow,nt=e.get(N);nt.shadowIntensity=ft.intensity,nt.shadowBias=ft.bias,nt.shadowNormalBias=ft.normalBias,nt.shadowRadius=ft.radius,nt.shadowMapSize=ft.mapSize,i.directionalShadow[p]=nt,i.directionalShadowMap[p]=at,i.directionalShadowMatrix[p]=N.shadow.matrix,E++}i.directional[p]=j,p++}else if(N.isSpotLight){let j=t.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(q).multiplyScalar(X),j.distance=Q,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,i.spot[v]=j;let ft=N.shadow;if(N.map&&(i.spotLightMap[G]=N.map,G++,ft.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[v]=ft.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=ft.intensity,nt.shadowBias=ft.bias,nt.shadowNormalBias=ft.normalBias,nt.shadowRadius=ft.radius,nt.shadowMapSize=ft.mapSize,i.spotShadow[v]=nt,i.spotShadowMap[v]=at,S++}v++}else if(N.isRectAreaLight){let j=t.get(N);j.color.copy(q).multiplyScalar(X),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=j,m++}else if(N.isPointLight){let j=t.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let ft=N.shadow,nt=e.get(N);nt.shadowIntensity=ft.intensity,nt.shadowBias=ft.bias,nt.shadowNormalBias=ft.normalBias,nt.shadowRadius=ft.radius,nt.shadowMapSize=ft.mapSize,nt.shadowCameraNear=ft.camera.near,nt.shadowCameraFar=ft.camera.far,i.pointShadow[x]=nt,i.pointShadowMap[x]=at,i.pointShadowMatrix[x]=N.shadow.matrix,M++}i.point[x]=j,x++}else if(N.isHemisphereLight){let j=t.get(N);j.skyColor.copy(N.color).multiplyScalar(X),j.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[d]=j,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ot.LTC_FLOAT_1,i.rectAreaLTC2=Ot.LTC_FLOAT_2):(i.rectAreaLTC1=Ot.LTC_HALF_1,i.rectAreaLTC2=Ot.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let D=i.hash;(D.directionalLength!==p||D.pointLength!==x||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==E||D.numPointShadows!==M||D.numSpotShadows!==S||D.numSpotMaps!==G||D.numLightProbes!==L)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+G-R,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=L,D.directionalLength=p,D.pointLength=x,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=E,D.numPointShadows=M,D.numSpotShadows=S,D.numSpotMaps=G,D.numLightProbes=L,i.version=gy++)}function c(l,u){let f=0,g=0,p=0,x=0,v=0,m=u.matrixWorldInverse;for(let d=0,E=l.length;d<E;d++){let M=l[d];if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let S=i.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Fm(n){let t=new _y(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function vy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fm(n),t.set(s,[a])):r>=o.length?(a=new Fm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,My=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Sy(n,t,e){let i=new lo,s=new Xt,r=new Xt,o=new Be,a=new dl({depthPacking:Jp}),c=new pl,l={},u=e.maxTextureSize,f={[os]:Xn,[Xn]:os,[cn]:cn},g=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:yy,fragmentShader:My}),p=g.clone();p.defines.HORIZONTAL_PASS=1;let x=new We;x.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new be(x,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let d=this.type;this.render=function(R,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),w=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ls),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let X=d!==Hi&&this.type===Hi,Q=d===Hi&&this.type!==Hi;for(let at=0,j=R.length;at<j;at++){let ft=R[at],nt=ft.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let _t=nt.getFrameExtents();if(s.multiply(_t),r.copy(nt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/_t.x),s.x=r.x*_t.x,nt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/_t.y),s.y=r.y*_t.y,nt.mapSize.y=r.y)),nt.map===null||X===!0||Q===!0){let It=this.type!==Hi?{minFilter:$n,magFilter:$n}:{};nt.map!==null&&nt.map.dispose(),nt.map=new ki(s.x,s.y,It),nt.map.texture.name=ft.name+".shadowMap",nt.camera.updateProjectionMatrix()}n.setRenderTarget(nt.map),n.clear();let At=nt.getViewportCount();for(let It=0;It<At;It++){let Ht=nt.getViewport(It);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),q.viewport(o),nt.updateMatrices(ft,It),i=nt.getFrustum(),S(L,D,nt.camera,ft,this.type)}nt.isPointLightShadow!==!0&&this.type===Hi&&E(nt,D),nt.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(T,w,N)};function E(R,L){let D=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ki(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,D,g,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,D,p,v,null)}function M(R,L,D,T){let w=null,N=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)w=N;else if(w=D.isPointLight===!0?c:a,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let q=w.uuid,X=L.uuid,Q=l[q];Q===void 0&&(Q={},l[q]=Q);let at=Q[X];at===void 0&&(at=w.clone(),Q[X]=at,L.addEventListener("dispose",G)),w=at}if(w.visible=L.visible,w.wireframe=L.wireframe,T===Hi?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:f[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let q=n.properties.get(w);q.light=D}return w}function S(R,L,D,T,w){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Hi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let X=t.update(R),Q=R.material;if(Array.isArray(Q)){let at=X.groups;for(let j=0,ft=at.length;j<ft;j++){let nt=at[j],_t=Q[nt.materialIndex];if(_t&&_t.visible){let At=M(R,_t,T,w);R.onBeforeShadow(n,R,L,D,X,At,nt),n.renderBufferDirect(D,null,X,At,R,nt),R.onAfterShadow(n,R,L,D,X,At,nt)}}}else if(Q.visible){let at=M(R,Q,T,w);R.onBeforeShadow(n,R,L,D,X,at,null),n.renderBufferDirect(D,null,X,at,R,null),R.onAfterShadow(n,R,L,D,X,at,null)}}let q=R.children;for(let X=0,Q=q.length;X<Q;X++)S(q[X],L,D,T,w)}function G(R){R.target.removeEventListener("dispose",G);for(let D in l){let T=l[D],w=R.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var by={[Cl]:Rl,[Il]:zl,[Pl]:Dl,[rr]:Ll,[Rl]:Cl,[zl]:Il,[Dl]:Pl,[Ll]:rr};function wy(n,t){function e(){let $=!1,Ut=new Be,pt=null,Nt=new Be(0,0,0,0);return{setMask:function(Tt){pt!==Tt&&!$&&(n.colorMask(Tt,Tt,Tt,Tt),pt=Tt)},setLocked:function(Tt){$=Tt},setClear:function(Tt,gt,Bt,fe,Ae){Ae===!0&&(Tt*=fe,gt*=fe,Bt*=fe),Ut.set(Tt,gt,Bt,fe),Nt.equals(Ut)===!1&&(n.clearColor(Tt,gt,Bt,fe),Nt.copy(Ut))},reset:function(){$=!1,pt=null,Nt.set(-1,0,0,0)}}}function i(){let $=!1,Ut=!1,pt=null,Nt=null,Tt=null;return{setReversed:function(gt){if(Ut!==gt){let Bt=t.get("EXT_clip_control");gt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Ut=gt;let fe=Tt;Tt=null,this.setClear(fe)}},getReversed:function(){return Ut},setTest:function(gt){gt?Rt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(gt){pt!==gt&&!$&&(n.depthMask(gt),pt=gt)},setFunc:function(gt){if(Ut&&(gt=by[gt]),Nt!==gt){switch(gt){case Cl:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Il:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=gt}},setLocked:function(gt){$=gt},setClear:function(gt){Tt!==gt&&(Ut&&(gt=1-gt),n.clearDepth(gt),Tt=gt)},reset:function(){$=!1,pt=null,Nt=null,Tt=null,Ut=!1}}}function s(){let $=!1,Ut=null,pt=null,Nt=null,Tt=null,gt=null,Bt=null,fe=null,Ae=null;return{setTest:function(se){$||(se?Rt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(se){Ut!==se&&!$&&(n.stencilMask(se),Ut=se)},setFunc:function(se,In,pn){(pt!==se||Nt!==In||Tt!==pn)&&(n.stencilFunc(se,In,pn),pt=se,Nt=In,Tt=pn)},setOp:function(se,In,pn){(gt!==se||Bt!==In||fe!==pn)&&(n.stencilOp(se,In,pn),gt=se,Bt=In,fe=pn)},setLocked:function(se){$=se},setClear:function(se){Ae!==se&&(n.clearStencil(se),Ae=se)},reset:function(){$=!1,Ut=null,pt=null,Nt=null,Tt=null,gt=null,Bt=null,fe=null,Ae=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},g=new WeakMap,p=[],x=null,v=!1,m=null,d=null,E=null,M=null,S=null,G=null,R=null,L=new ue(0,0,0),D=0,T=!1,w=null,N=null,q=null,X=null,Q=null,at=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ft=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(nt)[1]),j=ft>=1):nt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),j=ft>=2);let _t=null,At={},It=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),$t=new Be().fromArray(It),lt=new Be().fromArray(Ht);function St($,Ut,pt,Nt){let Tt=new Uint8Array(4),gt=n.createTexture();n.bindTexture($,gt),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<pt;Bt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(Ut,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(Ut+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return gt}let Wt={};Wt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Wt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Wt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Rt(n.DEPTH_TEST),o.setFunc(rr),Ie(!1),Ee(cf),Rt(n.CULL_FACE),J(ls);function Rt($){u[$]!==!0&&(n.enable($),u[$]=!0)}function qt($){u[$]!==!1&&(n.disable($),u[$]=!1)}function ee($,Ut){return f[$]!==Ut?(n.bindFramebuffer($,Ut),f[$]=Ut,$===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ut),$===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ut),!0):!1}function jt($,Ut){let pt=p,Nt=!1;if($){pt=g.get(Ut),pt===void 0&&(pt=[],g.set(Ut,pt));let Tt=$.textures;if(pt.length!==Tt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Bt=Tt.length;gt<Bt;gt++)pt[gt]=n.COLOR_ATTACHMENT0+gt;pt.length=Tt.length,Nt=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(pt)}function Se($){return x!==$?(n.useProgram($),x=$,!0):!1}let Ce={[zs]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};Ce[wp]=n.MIN,Ce[Ep]=n.MAX;let ve={[Tp]:n.ZERO,[Ap]:n.ONE,[Cp]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Lp]:n.DST_COLOR,[Ip]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[$c]:n.ONE_MINUS_SRC_ALPHA,[zp]:n.ONE_MINUS_DST_COLOR,[Pp]:n.ONE_MINUS_DST_ALPHA,[Up]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[Fp]:n.CONSTANT_ALPHA,[Op]:n.ONE_MINUS_CONSTANT_ALPHA};function J($,Ut,pt,Nt,Tt,gt,Bt,fe,Ae,se){if($===ls){v===!0&&(qt(n.BLEND),v=!1);return}if(v===!1&&(Rt(n.BLEND),v=!0),$!==Mp){if($!==m||se!==T){if((d!==zs||S!==zs)&&(n.blendEquation(n.FUNC_ADD),d=zs,S=zs),se)switch($){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.ONE,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}E=null,M=null,G=null,R=null,L.set(0,0,0),D=0,m=$,T=se}return}Tt=Tt||Ut,gt=gt||pt,Bt=Bt||Nt,(Ut!==d||Tt!==S)&&(n.blendEquationSeparate(Ce[Ut],Ce[Tt]),d=Ut,S=Tt),(pt!==E||Nt!==M||gt!==G||Bt!==R)&&(n.blendFuncSeparate(ve[pt],ve[Nt],ve[gt],ve[Bt]),E=pt,M=Nt,G=gt,R=Bt),(fe.equals(L)===!1||Ae!==D)&&(n.blendColor(fe.r,fe.g,fe.b,Ae),L.copy(fe),D=Ae),m=$,T=!1}function ie($,Ut){$.side===cn?qt(n.CULL_FACE):Rt(n.CULL_FACE);let pt=$.side===Xn;Ut&&(pt=!pt),Ie(pt),$.blending===sr&&$.transparent===!1?J(ls):J($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Nt=$.stencilWrite;a.setTest(Nt),Nt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ge($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Rt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie($){w!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),w=$)}function Ee($){$!==vp?(Rt(n.CULL_FACE),$!==N&&($===cf?n.cullFace(n.BACK):$===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),N=$}function Zt($){$!==q&&(j&&n.lineWidth($),q=$)}function ge($,Ut,pt){$?(Rt(n.POLYGON_OFFSET_FILL),(X!==Ut||Q!==pt)&&(n.polygonOffset(Ut,pt),X=Ut,Q=pt)):qt(n.POLYGON_OFFSET_FILL)}function Qt($){$?Rt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function xe($){$===void 0&&($=n.TEXTURE0+at-1),_t!==$&&(n.activeTexture($),_t=$)}function Re($,Ut,pt){pt===void 0&&(_t===null?pt=n.TEXTURE0+at-1:pt=_t);let Nt=At[pt];Nt===void 0&&(Nt={type:void 0,texture:void 0},At[pt]=Nt),(Nt.type!==$||Nt.texture!==Ut)&&(_t!==pt&&(n.activeTexture(pt),_t=pt),n.bindTexture($,Ut||Wt[$]),Nt.type=$,Nt.texture=Ut)}function H(){let $=At[_t];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function it(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Yt(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Kt(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function wt(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Vt($){$t.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),$t.copy($))}function re($){lt.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),lt.copy($))}function te($,Ut){let pt=l.get(Ut);pt===void 0&&(pt=new WeakMap,l.set(Ut,pt));let Nt=pt.get($);Nt===void 0&&(Nt=n.getUniformBlockIndex(Ut,$.name),pt.set($,Nt))}function Mt($,Ut){let Nt=l.get(Ut).get($);c.get(Ut)!==Nt&&(n.uniformBlockBinding(Ut,Nt,$.__bindingPointIndex),c.set(Ut,Nt))}function Z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},_t=null,At={},f={},g=new WeakMap,p=[],x=null,v=!1,m=null,d=null,E=null,M=null,S=null,G=null,R=null,L=new ue(0,0,0),D=0,T=!1,w=null,N=null,q=null,X=null,Q=null,$t.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Rt,disable:qt,bindFramebuffer:ee,drawBuffers:jt,useProgram:Se,setBlending:J,setMaterial:ie,setFlipSided:Ie,setCullFace:Ee,setLineWidth:Zt,setPolygonOffset:ge,setScissorTest:Qt,activeTexture:xe,bindTexture:Re,unbindTexture:H,compressedTexImage2D:A,compressedTexImage3D:it,texImage2D:Kt,texImage3D:wt,updateUBOMapping:te,uniformBlockBinding:Mt,texStorage2D:zt,texStorage3D:Yt,texSubImage2D:yt,texSubImage3D:bt,compressedTexSubImage2D:dt,compressedTexSubImage3D:Jt,scissor:Vt,viewport:re,reset:Z}}function Ey(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,u=new WeakMap,f,g=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(H,A){return p?new OffscreenCanvas(H,A):ro("canvas")}function v(H,A,it){let yt=1,bt=Re(H);if((bt.width>it||bt.height>it)&&(yt=it/Math.max(bt.width,bt.height)),yt<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let dt=Math.floor(yt*bt.width),Jt=Math.floor(yt*bt.height);f===void 0&&(f=x(dt,Jt));let zt=A?x(dt,Jt):f;return zt.width=dt,zt.height=Jt,zt.getContext("2d").drawImage(H,0,0,dt,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+dt+"x"+Jt+")."),zt}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),H;return H}function m(H){return H.generateMipmaps}function d(H){n.generateMipmap(H)}function E(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(H,A,it,yt,bt=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let dt=A;if(A===n.RED&&(it===n.FLOAT&&(dt=n.R32F),it===n.HALF_FLOAT&&(dt=n.R16F),it===n.UNSIGNED_BYTE&&(dt=n.R8)),A===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.R8UI),it===n.UNSIGNED_SHORT&&(dt=n.R16UI),it===n.UNSIGNED_INT&&(dt=n.R32UI),it===n.BYTE&&(dt=n.R8I),it===n.SHORT&&(dt=n.R16I),it===n.INT&&(dt=n.R32I)),A===n.RG&&(it===n.FLOAT&&(dt=n.RG32F),it===n.HALF_FLOAT&&(dt=n.RG16F),it===n.UNSIGNED_BYTE&&(dt=n.RG8)),A===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.RG8UI),it===n.UNSIGNED_SHORT&&(dt=n.RG16UI),it===n.UNSIGNED_INT&&(dt=n.RG32UI),it===n.BYTE&&(dt=n.RG8I),it===n.SHORT&&(dt=n.RG16I),it===n.INT&&(dt=n.RG32I)),A===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),it===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),it===n.UNSIGNED_INT&&(dt=n.RGB32UI),it===n.BYTE&&(dt=n.RGB8I),it===n.SHORT&&(dt=n.RGB16I),it===n.INT&&(dt=n.RGB32I)),A===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),it===n.UNSIGNED_INT&&(dt=n.RGBA32UI),it===n.BYTE&&(dt=n.RGBA8I),it===n.SHORT&&(dt=n.RGBA16I),it===n.INT&&(dt=n.RGBA32I)),A===n.RGB&&it===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),A===n.RGBA){let Jt=bt?aa:De.getTransfer(yt);it===n.FLOAT&&(dt=n.RGBA32F),it===n.HALF_FLOAT&&(dt=n.RGBA16F),it===n.UNSIGNED_BYTE&&(dt=Jt===ke?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function S(H,A){let it;return H?A===null||A===Gs||A===vo?it=n.DEPTH24_STENCIL8:A===Ui?it=n.DEPTH32F_STENCIL8:A===xo&&(it=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gs||A===vo?it=n.DEPTH_COMPONENT24:A===Ui?it=n.DEPTH_COMPONENT32F:A===xo&&(it=n.DEPTH_COMPONENT16),it}function G(H,A){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==$n&&H.minFilter!==Pi?Math.log2(Math.max(A.width,A.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?A.mipmaps.length:1}function R(H){let A=H.target;A.removeEventListener("dispose",R),D(A),A.isVideoTexture&&u.delete(A)}function L(H){let A=H.target;A.removeEventListener("dispose",L),w(A)}function D(H){let A=i.get(H);if(A.__webglInit===void 0)return;let it=H.source,yt=g.get(it);if(yt){let bt=yt[A.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&T(H),Object.keys(yt).length===0&&g.delete(it)}i.remove(H)}function T(H){let A=i.get(H);n.deleteTexture(A.__webglTexture);let it=H.source,yt=g.get(it);delete yt[A.__cacheKey],o.memory.textures--}function w(H){let A=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(A.__webglFramebuffer[yt]))for(let bt=0;bt<A.__webglFramebuffer[yt].length;bt++)n.deleteFramebuffer(A.__webglFramebuffer[yt][bt]);else n.deleteFramebuffer(A.__webglFramebuffer[yt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[yt])}else{if(Array.isArray(A.__webglFramebuffer))for(let yt=0;yt<A.__webglFramebuffer.length;yt++)n.deleteFramebuffer(A.__webglFramebuffer[yt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let yt=0;yt<A.__webglColorRenderbuffer.length;yt++)A.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[yt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let it=H.textures;for(let yt=0,bt=it.length;yt<bt;yt++){let dt=i.get(it[yt]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(it[yt])}i.remove(H)}let N=0;function q(){N=0}function X(){let H=N;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),N+=1,H}function Q(H){let A=[];return A.push(H.wrapS),A.push(H.wrapT),A.push(H.wrapR||0),A.push(H.magFilter),A.push(H.minFilter),A.push(H.anisotropy),A.push(H.internalFormat),A.push(H.format),A.push(H.type),A.push(H.generateMipmaps),A.push(H.premultiplyAlpha),A.push(H.flipY),A.push(H.unpackAlignment),A.push(H.colorSpace),A.join()}function at(H,A){let it=i.get(H);if(H.isVideoTexture&&Qt(H),H.isRenderTargetTexture===!1&&H.version>0&&it.__version!==H.version){let yt=H.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(it,H,A);return}}e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+A)}function j(H,A){let it=i.get(H);if(H.version>0&&it.__version!==H.version){Wt(it,H,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+A)}function ft(H,A){let it=i.get(H);if(H.version>0&&it.__version!==H.version){Wt(it,H,A);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+A)}function nt(H,A){let it=i.get(H);if(H.version>0&&it.__version!==H.version){Rt(it,H,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+A)}let _t={[xi]:n.REPEAT,[Ls]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},At={[$n]:n.NEAREST,[Yp]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[Wi]:n.LINEAR_MIPMAP_LINEAR},It={[Kp]:n.NEVER,[im]:n.ALWAYS,[jp]:n.LESS,[Sf]:n.LEQUAL,[Qp]:n.EQUAL,[nm]:n.GEQUAL,[tm]:n.GREATER,[em]:n.NOTEQUAL};function Ht(H,A){if(A.type===Ui&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Pi||A.magFilter===Fl||A.magFilter===Na||A.magFilter===Wi||A.minFilter===Pi||A.minFilter===Fl||A.minFilter===Na||A.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,_t[A.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,_t[A.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,_t[A.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,At[A.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,At[A.minFilter]),A.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,It[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$n||A.minFilter!==Na&&A.minFilter!==Wi||A.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function $t(H,A){let it=!1;H.__webglInit===void 0&&(H.__webglInit=!0,A.addEventListener("dispose",R));let yt=A.source,bt=g.get(yt);bt===void 0&&(bt={},g.set(yt,bt));let dt=Q(A);if(dt!==H.__cacheKey){bt[dt]===void 0&&(bt[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),bt[dt].usedTimes++;let Jt=bt[H.__cacheKey];Jt!==void 0&&(bt[H.__cacheKey].usedTimes--,Jt.usedTimes===0&&T(A)),H.__cacheKey=dt,H.__webglTexture=bt[dt].texture}return it}function lt(H,A,it){return Math.floor(Math.floor(H/it)/A)}function St(H,A,it,yt){let dt=H.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,it,yt,A.data);else{dt.sort((wt,Vt)=>wt.start-Vt.start);let Jt=0;for(let wt=1;wt<dt.length;wt++){let Vt=dt[Jt],re=dt[wt],te=Vt.start+Vt.count,Mt=lt(re.start,A.width,4),Z=lt(Vt.start,A.width,4);re.start<=te+1&&Mt===Z&&lt(re.start+re.count-1,A.width,4)===Mt?Vt.count=Math.max(Vt.count,re.start+re.count-Vt.start):(++Jt,dt[Jt]=re)}dt.length=Jt+1;let zt=n.getParameter(n.UNPACK_ROW_LENGTH),Yt=n.getParameter(n.UNPACK_SKIP_PIXELS),Kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let wt=0,Vt=dt.length;wt<Vt;wt++){let re=dt[wt],te=Math.floor(re.start/4),Mt=Math.ceil(re.count/4),Z=te%A.width,$=Math.floor(te/A.width),Ut=Mt,pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,Z,$,Ut,pt,it,yt,A.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,zt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Kt)}}function Wt(H,A,it){let yt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(yt=n.TEXTURE_3D);let bt=$t(H,A),dt=A.source;e.bindTexture(yt,H.__webglTexture,n.TEXTURE0+it);let Jt=i.get(dt);if(dt.version!==Jt.__version||bt===!0){e.activeTexture(n.TEXTURE0+it);let zt=De.getPrimaries(De.workingColorSpace),Yt=A.colorSpace===us?null:De.getPrimaries(A.colorSpace),Kt=A.colorSpace===us||zt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let wt=v(A.image,!1,s.maxTextureSize);wt=xe(A,wt);let Vt=r.convert(A.format,A.colorSpace),re=r.convert(A.type),te=M(A.internalFormat,Vt,re,A.colorSpace,A.isVideoTexture);Ht(yt,A);let Mt,Z=A.mipmaps,$=A.isVideoTexture!==!0,Ut=Jt.__version===void 0||bt===!0,pt=dt.dataReady,Nt=G(A,wt);if(A.isDepthTexture)te=S(A.format===yo,A.type),Ut&&($?e.texStorage2D(n.TEXTURE_2D,1,te,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,te,wt.width,wt.height,0,Vt,re,null));else if(A.isDataTexture)if(Z.length>0){$&&Ut&&e.texStorage2D(n.TEXTURE_2D,Nt,te,Z[0].width,Z[0].height);for(let Tt=0,gt=Z.length;Tt<gt;Tt++)Mt=Z[Tt],$?pt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,re,Mt.data):e.texImage2D(n.TEXTURE_2D,Tt,te,Mt.width,Mt.height,0,Vt,re,Mt.data);A.generateMipmaps=!1}else $?(Ut&&e.texStorage2D(n.TEXTURE_2D,Nt,te,wt.width,wt.height),pt&&St(A,wt,Vt,re)):e.texImage2D(n.TEXTURE_2D,0,te,wt.width,wt.height,0,Vt,re,wt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,te,Z[0].width,Z[0].height,wt.depth);for(let Tt=0,gt=Z.length;Tt<gt;Tt++)if(Mt=Z[Tt],A.format!==_i)if(Vt!==null)if($){if(pt)if(A.layerUpdates.size>0){let Bt=Pf(Mt.width,Mt.height,A.format,A.type);for(let fe of A.layerUpdates){let Ae=Mt.data.subarray(fe*Bt/Mt.data.BYTES_PER_ELEMENT,(fe+1)*Bt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,fe,Mt.width,Mt.height,1,Vt,Ae)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,wt.depth,Vt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,te,Mt.width,Mt.height,wt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,wt.depth,Vt,re,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,te,Mt.width,Mt.height,wt.depth,0,Vt,re,Mt.data)}else{$&&Ut&&e.texStorage2D(n.TEXTURE_2D,Nt,te,Z[0].width,Z[0].height);for(let Tt=0,gt=Z.length;Tt<gt;Tt++)Mt=Z[Tt],A.format!==_i?Vt!==null?$?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,te,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?pt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,re,Mt.data):e.texImage2D(n.TEXTURE_2D,Tt,te,Mt.width,Mt.height,0,Vt,re,Mt.data)}else if(A.isDataArrayTexture)if($){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,te,wt.width,wt.height,wt.depth),pt)if(A.layerUpdates.size>0){let Tt=Pf(wt.width,wt.height,A.format,A.type);for(let gt of A.layerUpdates){let Bt=wt.data.subarray(gt*Tt/wt.data.BYTES_PER_ELEMENT,(gt+1)*Tt/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,wt.width,wt.height,1,Vt,re,Bt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Vt,re,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,wt.width,wt.height,wt.depth,0,Vt,re,wt.data);else if(A.isData3DTexture)$?(Ut&&e.texStorage3D(n.TEXTURE_3D,Nt,te,wt.width,wt.height,wt.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Vt,re,wt.data)):e.texImage3D(n.TEXTURE_3D,0,te,wt.width,wt.height,wt.depth,0,Vt,re,wt.data);else if(A.isFramebufferTexture){if(Ut)if($)e.texStorage2D(n.TEXTURE_2D,Nt,te,wt.width,wt.height);else{let Tt=wt.width,gt=wt.height;for(let Bt=0;Bt<Nt;Bt++)e.texImage2D(n.TEXTURE_2D,Bt,te,Tt,gt,0,Vt,re,null),Tt>>=1,gt>>=1}}else if(Z.length>0){if($&&Ut){let Tt=Re(Z[0]);e.texStorage2D(n.TEXTURE_2D,Nt,te,Tt.width,Tt.height)}for(let Tt=0,gt=Z.length;Tt<gt;Tt++)Mt=Z[Tt],$?pt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,Vt,re,Mt):e.texImage2D(n.TEXTURE_2D,Tt,te,Vt,re,Mt);A.generateMipmaps=!1}else if($){if(Ut){let Tt=Re(wt);e.texStorage2D(n.TEXTURE_2D,Nt,te,Tt.width,Tt.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,re,wt)}else e.texImage2D(n.TEXTURE_2D,0,te,Vt,re,wt);m(A)&&d(yt),Jt.__version=dt.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function Rt(H,A,it){if(A.image.length!==6)return;let yt=$t(H,A),bt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+it);let dt=i.get(bt);if(bt.version!==dt.__version||yt===!0){e.activeTexture(n.TEXTURE0+it);let Jt=De.getPrimaries(De.workingColorSpace),zt=A.colorSpace===us?null:De.getPrimaries(A.colorSpace),Yt=A.colorSpace===us||Jt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,wt=A.image[0]&&A.image[0].isDataTexture,Vt=[];for(let gt=0;gt<6;gt++)!Kt&&!wt?Vt[gt]=v(A.image[gt],!0,s.maxCubemapSize):Vt[gt]=wt?A.image[gt].image:A.image[gt],Vt[gt]=xe(A,Vt[gt]);let re=Vt[0],te=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),Z=M(A.internalFormat,te,Mt,A.colorSpace),$=A.isVideoTexture!==!0,Ut=dt.__version===void 0||yt===!0,pt=bt.dataReady,Nt=G(A,re);Ht(n.TEXTURE_CUBE_MAP,A);let Tt;if(Kt){$&&Ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Z,re.width,re.height);for(let gt=0;gt<6;gt++){Tt=Vt[gt].mipmaps;for(let Bt=0;Bt<Tt.length;Bt++){let fe=Tt[Bt];A.format!==_i?te!==null?$?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,0,0,fe.width,fe.height,te,fe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,Z,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,0,0,fe.width,fe.height,te,Mt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt,Z,fe.width,fe.height,0,te,Mt,fe.data)}}}else{if(Tt=A.mipmaps,$&&Ut){Tt.length>0&&Nt++;let gt=Re(Vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Z,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(wt){$?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Vt[gt].width,Vt[gt].height,te,Mt,Vt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Z,Vt[gt].width,Vt[gt].height,0,te,Mt,Vt[gt].data);for(let Bt=0;Bt<Tt.length;Bt++){let Ae=Tt[Bt].image[gt].image;$?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,0,0,Ae.width,Ae.height,te,Mt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,Z,Ae.width,Ae.height,0,te,Mt,Ae.data)}}else{$?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,te,Mt,Vt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Z,te,Mt,Vt[gt]);for(let Bt=0;Bt<Tt.length;Bt++){let fe=Tt[Bt];$?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,0,0,te,Mt,fe.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Bt+1,Z,te,Mt,fe.image[gt])}}}m(A)&&d(n.TEXTURE_CUBE_MAP),dt.__version=bt.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function qt(H,A,it,yt,bt,dt){let Jt=r.convert(it.format,it.colorSpace),zt=r.convert(it.type),Yt=M(it.internalFormat,Jt,zt,it.colorSpace),Kt=i.get(A),wt=i.get(it);if(wt.__renderTarget=A,!Kt.__hasExternalTextures){let Vt=Math.max(1,A.width>>dt),re=Math.max(1,A.height>>dt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,dt,Yt,Vt,re,A.depth,0,Jt,zt,null):e.texImage2D(bt,dt,Yt,Vt,re,0,Jt,zt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),ge(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,bt,wt.__webglTexture,0,Zt(A)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,bt,wt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(H,A,it){if(n.bindRenderbuffer(n.RENDERBUFFER,H),A.depthBuffer){let yt=A.depthTexture,bt=yt&&yt.isDepthTexture?yt.type:null,dt=S(A.stencilBuffer,bt),Jt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=Zt(A);ge(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,dt,A.width,A.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,dt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,dt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Jt,n.RENDERBUFFER,H)}else{let yt=A.textures;for(let bt=0;bt<yt.length;bt++){let dt=yt[bt],Jt=r.convert(dt.format,dt.colorSpace),zt=r.convert(dt.type),Yt=M(dt.internalFormat,Jt,zt,dt.colorSpace),Kt=Zt(A);it&&ge(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Yt,A.width,A.height):ge(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Yt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Yt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(H,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let yt=i.get(A.depthTexture);yt.__renderTarget=A,(!yt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),at(A.depthTexture,0);let bt=yt.__webglTexture,dt=Zt(A);if(A.depthTexture.format===io)ge(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(A.depthTexture.format===yo)ge(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Se(H){let A=i.get(H),it=H.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==H.depthTexture){let yt=H.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),yt){let bt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,yt.removeEventListener("dispose",bt)};yt.addEventListener("dispose",bt),A.__depthDisposeCallback=bt}A.__boundDepthTexture=yt}if(H.depthTexture&&!A.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let yt=H.texture.mipmaps;yt&&yt.length>0?jt(A.__webglFramebuffer[0],H):jt(A.__webglFramebuffer,H)}else if(it){A.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[yt]),A.__webglDepthbuffer[yt]===void 0)A.__webglDepthbuffer[yt]=n.createRenderbuffer(),ee(A.__webglDepthbuffer[yt],H,!1);else{let bt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,dt)}}else{let yt=H.texture.mipmaps;if(yt&&yt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ee(A.__webglDepthbuffer,H,!1);else{let bt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,dt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(H,A,it){let yt=i.get(H);A!==void 0&&qt(yt.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&Se(H)}function ve(H){let A=H.texture,it=i.get(H),yt=i.get(A);H.addEventListener("dispose",L);let bt=H.textures,dt=H.isWebGLCubeRenderTarget===!0,Jt=bt.length>1;if(Jt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=A.version,o.memory.textures++),dt){it.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer[zt]=[];for(let Yt=0;Yt<A.mipmaps.length;Yt++)it.__webglFramebuffer[zt][Yt]=n.createFramebuffer()}else it.__webglFramebuffer[zt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){it.__webglFramebuffer=[];for(let zt=0;zt<A.mipmaps.length;zt++)it.__webglFramebuffer[zt]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Jt)for(let zt=0,Yt=bt.length;zt<Yt;zt++){let Kt=i.get(bt[zt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&ge(H)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let zt=0;zt<bt.length;zt++){let Yt=bt[zt];it.__webglColorRenderbuffer[zt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[zt]);let Kt=r.convert(Yt.format,Yt.colorSpace),wt=r.convert(Yt.type),Vt=M(Yt.internalFormat,Kt,wt,Yt.colorSpace,H.isXRRenderTarget===!0),re=Zt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,Vt,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,it.__webglColorRenderbuffer[zt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(it.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,A);for(let zt=0;zt<6;zt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Yt=0;Yt<A.mipmaps.length;Yt++)qt(it.__webglFramebuffer[zt][Yt],H,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Yt);else qt(it.__webglFramebuffer[zt],H,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);m(A)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let zt=0,Yt=bt.length;zt<Yt;zt++){let Kt=bt[zt],wt=i.get(Kt);e.bindTexture(n.TEXTURE_2D,wt.__webglTexture),Ht(n.TEXTURE_2D,Kt),qt(it.__webglFramebuffer,H,Kt,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,0),m(Kt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let zt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(zt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(zt,yt.__webglTexture),Ht(zt,A),A.mipmaps&&A.mipmaps.length>0)for(let Yt=0;Yt<A.mipmaps.length;Yt++)qt(it.__webglFramebuffer[Yt],H,A,n.COLOR_ATTACHMENT0,zt,Yt);else qt(it.__webglFramebuffer,H,A,n.COLOR_ATTACHMENT0,zt,0);m(A)&&d(zt),e.unbindTexture()}H.depthBuffer&&Se(H)}function J(H){let A=H.textures;for(let it=0,yt=A.length;it<yt;it++){let bt=A[it];if(m(bt)){let dt=E(H),Jt=i.get(bt).__webglTexture;e.bindTexture(dt,Jt),d(dt),e.unbindTexture()}}}let ie=[],Ie=[];function Ee(H){if(H.samples>0){if(ge(H)===!1){let A=H.textures,it=H.width,yt=H.height,bt=n.COLOR_BUFFER_BIT,dt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Jt=i.get(H),zt=A.length>1;if(zt)for(let Kt=0;Kt<A.length;Kt++)e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer);let Yt=H.texture.mipmaps;Yt&&Yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Kt=0;Kt<A.length;Kt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),zt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[Kt]);let wt=i.get(A[Kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,it,yt,0,0,it,yt,bt,n.NEAREST),c===!0&&(ie.length=0,Ie.length=0,ie.push(n.COLOR_ATTACHMENT0+Kt),H.depthBuffer&&H.resolveDepthBuffer===!1&&(ie.push(dt),Ie.push(dt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),zt)for(let Kt=0;Kt<A.length;Kt++){e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[Kt]);let wt=i.get(A[Kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let A=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Zt(H){return Math.min(s.maxSamples,H.samples)}function ge(H){let A=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Qt(H){let A=o.render.frame;u.get(H)!==A&&(u.set(H,A),H.update())}function xe(H,A){let it=H.colorSpace,yt=H.format,bt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||it!==or&&it!==us&&(De.getTransfer(it)===ke?(yt!==_i||bt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),A}function Re(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.setTexture2D=at,this.setTexture2DArray=j,this.setTexture3D=ft,this.setTextureCube=nt,this.rebindTextures=Ce,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=ge}function Ty(n,t){function e(i,s=us){let r,o=De.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===Bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===Gs)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===_o)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===_f)return n.RGB;if(i===_i)return n.RGBA;if(i===io)return n.DEPTH_COMPONENT;if(i===yo)return n.DEPTH_STENCIL;if(i===Gl)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===vf)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Wl)return n.RGBA_INTEGER;if(i===Fa||i===Oa||i===Ba||i===ka)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===$l||i===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jl||i===$l)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===jl||i===Ql||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ql)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===th)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ch)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ga||i===fh||i===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ga)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yf||i===ph||i===mh||i===gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zi({vertexShader:Ay,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends as{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,g=null,p=null,x=null,v=new Wf,m=e.getContextAttributes(),d=null,E=null,M=[],S=[],G=new Xt,R=null,L=new An;L.viewport=new Be;let D=new An;D.viewport=new Be;let T=[L,D],w=new El,N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let St=M[lt];return St===void 0&&(St=new ao,M[lt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(lt){let St=M[lt];return St===void 0&&(St=new ao,M[lt]=St),St.getGripSpace()},this.getHand=function(lt){let St=M[lt];return St===void 0&&(St=new ao,M[lt]=St),St.getHandSpace()};function X(lt){let St=S.indexOf(lt.inputSource);if(St===-1)return;let Wt=M[St];Wt!==void 0&&(Wt.update(lt.inputSource,lt.frame,l||o),Wt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",at);for(let lt=0;lt<M.length;lt++){let St=S[lt];St!==null&&(S[lt]=null,M[lt].disconnect(St))}N=null,q=null,v.reset(),t.setRenderTarget(d),p=null,g=null,f=null,s=null,E=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return g!==null?g:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Wt=null,Rt=null,qt=null;m.depth&&(qt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Wt=m.stencil?yo:io,Rt=m.stencil?vo:Gs);let ee={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:r};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(ee),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),E=new ki(g.textureWidth,g.textureHeight,{format:_i,type:Di,depthTexture:new _a(g.textureWidth,g.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Wt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Wt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new ki(p.framebufferWidth,p.framebufferHeight,{format:_i,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function at(lt){for(let St=0;St<lt.removed.length;St++){let Wt=lt.removed[St],Rt=S.indexOf(Wt);Rt>=0&&(S[Rt]=null,M[Rt].disconnect(Wt))}for(let St=0;St<lt.added.length;St++){let Wt=lt.added[St],Rt=S.indexOf(Wt);if(Rt===-1){for(let ee=0;ee<M.length;ee++)if(ee>=S.length){S.push(Wt),Rt=ee;break}else if(S[ee]===null){S[ee]=Wt,Rt=ee;break}if(Rt===-1)break}let qt=M[Rt];qt&&qt.connect(Wt)}}let j=new K,ft=new K;function nt(lt,St,Wt){j.setFromMatrixPosition(St.matrixWorld),ft.setFromMatrixPosition(Wt.matrixWorld);let Rt=j.distanceTo(ft),qt=St.projectionMatrix.elements,ee=Wt.projectionMatrix.elements,jt=qt[14]/(qt[10]-1),Se=qt[14]/(qt[10]+1),Ce=(qt[9]+1)/qt[5],ve=(qt[9]-1)/qt[5],J=(qt[8]-1)/qt[0],ie=(ee[8]+1)/ee[0],Ie=jt*J,Ee=jt*ie,Zt=Rt/(-J+ie),ge=Zt*-J;if(St.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(ge),lt.translateZ(Zt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),qt[10]===-1)lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let Qt=jt+Zt,xe=Se+Zt,Re=Ie-ge,H=Ee+(Rt-ge),A=Ce*Se/xe*Qt,it=ve*Se/xe*Qt;lt.projectionMatrix.makePerspective(Re,H,A,it,Qt,xe),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function _t(lt,St){St===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(St.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let St=lt.near,Wt=lt.far;v.texture!==null&&(v.depthNear>0&&(St=v.depthNear),v.depthFar>0&&(Wt=v.depthFar)),w.near=D.near=L.near=St,w.far=D.far=L.far=Wt,(N!==w.near||q!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,q=w.far),L.layers.mask=lt.layers.mask|2,D.layers.mask=lt.layers.mask|4,w.layers.mask=L.layers.mask|D.layers.mask;let Rt=lt.parent,qt=w.cameras;_t(w,Rt);for(let ee=0;ee<qt.length;ee++)_t(qt[ee],Rt);qt.length===2?nt(w,L,D):w.projectionMatrix.copy(L.projectionMatrix),At(lt,w,Rt)};function At(lt,St,Wt){Wt===null?lt.matrix.copy(St.matrixWorld):(lt.matrix.copy(Wt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(St.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(St.projectionMatrix),lt.projectionMatrixInverse.copy(St.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=so*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(g===null&&p===null))return c},this.setFoveation=function(lt){c=lt,g!==null&&(g.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let It=null;function Ht(lt,St){if(u=St.getViewerPose(l||o),x=St,u!==null){let Wt=u.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Rt=!1;Wt.length!==w.cameras.length&&(w.cameras.length=0,Rt=!0);for(let jt=0;jt<Wt.length;jt++){let Se=Wt[jt],Ce=null;if(p!==null)Ce=p.getViewport(Se);else{let J=f.getViewSubImage(g,Se);Ce=J.viewport,jt===0&&(t.setRenderTargetTextures(E,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(E))}let ve=T[jt];ve===void 0&&(ve=new An,ve.layers.enable(jt),ve.viewport=new Be,T[jt]=ve),ve.matrix.fromArray(Se.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Se.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),jt===0&&(w.matrix.copy(ve.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Rt===!0&&w.cameras.push(ve)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let jt=f.getDepthInformation(Wt[0]);jt&&jt.isValid&&jt.texture&&v.init(t,jt,s.renderState)}}for(let Wt=0;Wt<M.length;Wt++){let Rt=S[Wt],qt=M[Wt];Rt!==null&&qt!==void 0&&qt.update(Rt,St,l||o)}It&&It(lt,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),x=null}let $t=new Om;$t.setAnimationLoop(Ht),this.setAnimationLoop=function(lt){It=lt},this.dispose=function(){}}},vr=new Li,Ry=new Ve;function Iy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Af(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,E,M,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),g(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,E,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let E=t.get(d),M=E.envMap,S=E.envMapRotation;M&&(m.envMap.value=M,vr.copy(S),vr.x*=-1,vr.y*=-1,vr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(vr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,E,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*E,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function g(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,E){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let E=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,M){let S=M.program;i.uniformBlockBinding(E,S)}function l(E,M){let S=s[E.id];S===void 0&&(x(E),S=u(E),s[E.id]=S,E.addEventListener("dispose",m));let G=M.program;i.updateUBOMapping(E,G);let R=t.render.frame;r[E.id]!==R&&(g(E),r[E.id]=R)}function u(E){let M=f();E.__bindingPointIndex=M;let S=n.createBuffer(),G=E.__size,R=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,G,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function f(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(E){let M=s[E.id],S=E.uniforms,G=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,L=S.length;R<L;R++){let D=Array.isArray(S[R])?S[R]:[S[R]];for(let T=0,w=D.length;T<w;T++){let N=D[T];if(p(N,R,T,G)===!0){let q=N.__offset,X=Array.isArray(N.value)?N.value:[N.value],Q=0;for(let at=0;at<X.length;at++){let j=X[at],ft=v(j);typeof j=="number"||typeof j=="boolean"?(N.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,q+Q,N.__data)):j.isMatrix3?(N.__data[0]=j.elements[0],N.__data[1]=j.elements[1],N.__data[2]=j.elements[2],N.__data[3]=0,N.__data[4]=j.elements[3],N.__data[5]=j.elements[4],N.__data[6]=j.elements[5],N.__data[7]=0,N.__data[8]=j.elements[6],N.__data[9]=j.elements[7],N.__data[10]=j.elements[8],N.__data[11]=0):(j.toArray(N.__data,Q),Q+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,M,S,G){let R=E.value,L=M+"_"+S;if(G[L]===void 0)return typeof R=="number"||typeof R=="boolean"?G[L]=R:G[L]=R.clone(),!0;{let D=G[L];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return G[L]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(E){let M=E.uniforms,S=0,G=16;for(let L=0,D=M.length;L<D;L++){let T=Array.isArray(M[L])?M[L]:[M[L]];for(let w=0,N=T.length;w<N;w++){let q=T[w],X=Array.isArray(q.value)?q.value:[q.value];for(let Q=0,at=X.length;Q<at;Q++){let j=X[Q],ft=v(j),nt=S%G,_t=nt%ft.boundary,At=nt+_t;S+=_t,At!==0&&G-At<ft.storage&&(S+=G-At),q.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=S,S+=ft.storage}}}let R=S%G;return R>0&&(S+=G-R),E.__size=S,E.__cache={},this}function v(E){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){let M=E.target;M.removeEventListener("dispose",m);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Mh=class{constructor(t={}){let{canvas:e=sm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,E=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,G=!1;this._outputColorSpace=Ne;let R=0,L=0,D=null,T=-1,w=null,N=new Be,q=new Be,X=null,Q=new ue(0),at=0,j=e.width,ft=e.height,nt=1,_t=null,At=null,It=new Be(0,0,j,ft),Ht=new Be(0,0,j,ft),$t=!1,lt=new lo,St=!1,Wt=!1,Rt=new Ve,qt=new Ve,ee=new K,jt=new Be,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function ve(){return D===null?nt:1}let J=i;function ie(_,I){return e.getContext(_,I)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),J===null){let I="webgl2";if(J=ie(I,_),J===null)throw ie(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ie,Ee,Zt,ge,Qt,xe,Re,H,A,it,yt,bt,dt,Jt,zt,Yt,Kt,wt,Vt,re,te,Mt,Z,$;function Ut(){Ie=new J2(J),Ie.init(),Mt=new Ty(J,Ie),Ee=new V2(J,Ie,t,Mt),Zt=new wy(J,Ie),Ee.reverseDepthBuffer&&g&&Zt.buffers.depth.setReversed(!0),ge=new j2(J),Qt=new uy,xe=new Ey(J,Ie,Zt,Qt,Ee,Mt,ge),Re=new W2(S),H=new Z2(S),A=new sx(J),Z=new k2(J,A),it=new $2(J,A,ge,Z),yt=new tv(J,it,A,ge),Vt=new Q2(J,Ee,xe),Yt=new H2(Qt),bt=new hy(S,Re,H,Ie,Ee,Z,Yt),dt=new Iy(S,Qt),Jt=new dy,zt=new vy(Ie),wt=new B2(S,Re,H,Zt,yt,p,c),Kt=new Sy(S,yt,Ee),$=new Py(J,ge,Ee,Zt),re=new G2(J,Ie,ge),te=new K2(J,Ie,ge),ge.programs=bt.programs,S.capabilities=Ee,S.extensions=Ie,S.properties=Qt,S.renderLists=Jt,S.shadowMap=Kt,S.state=Zt,S.info=ge}Ut();let pt=new Xf(S,J);this.xr=pt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let _=Ie.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ie.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(_){_!==void 0&&(nt=_,this.setSize(j,ft,!1))},this.getSize=function(_){return _.set(j,ft)},this.setSize=function(_,I,F=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=_,ft=I,e.width=Math.floor(_*nt),e.height=Math.floor(I*nt),F===!0&&(e.style.width=_+"px",e.style.height=I+"px"),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(j*nt,ft*nt).floor()},this.setDrawingBufferSize=function(_,I,F){j=_,ft=I,nt=F,e.width=Math.floor(_*F),e.height=Math.floor(I*F),this.setViewport(0,0,_,I)},this.getCurrentViewport=function(_){return _.copy(N)},this.getViewport=function(_){return _.copy(It)},this.setViewport=function(_,I,F,V){_.isVector4?It.set(_.x,_.y,_.z,_.w):It.set(_,I,F,V),Zt.viewport(N.copy(It).multiplyScalar(nt).round())},this.getScissor=function(_){return _.copy(Ht)},this.setScissor=function(_,I,F,V){_.isVector4?Ht.set(_.x,_.y,_.z,_.w):Ht.set(_,I,F,V),Zt.scissor(q.copy(Ht).multiplyScalar(nt).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(_){Zt.setScissorTest($t=_)},this.setOpaqueSort=function(_){_t=_},this.setTransparentSort=function(_){At=_},this.getClearColor=function(_){return _.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,F=!0){let V=0;if(_){let B=!1;if(D!==null){let st=D.texture.format;B=st===Wl||st===Hl||st===Vl}if(B){let st=D.texture.type,tt=st===Di||st===Gs||st===xo||st===vo||st===Bl||st===kl,rt=wt.getClearColor(),ot=wt.getClearAlpha(),mt=rt.r,xt=rt.g,ht=rt.b;tt?(x[0]=mt,x[1]=xt,x[2]=ht,x[3]=ot,J.clearBufferuiv(J.COLOR,0,x)):(v[0]=mt,v[1]=xt,v[2]=ht,v[3]=ot,J.clearBufferiv(J.COLOR,0,v))}else V|=J.COLOR_BUFFER_BIT}I&&(V|=J.DEPTH_BUFFER_BIT),F&&(V|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),wt.dispose(),Jt.dispose(),zt.dispose(),Qt.dispose(),Re.dispose(),H.dispose(),yt.dispose(),Z.dispose(),$.dispose(),bt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Yi),pt.removeEventListener("sessionend",Si),qe.stop()};function Nt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let _=ge.autoReset,I=Kt.enabled,F=Kt.autoUpdate,V=Kt.needsUpdate,B=Kt.type;Ut(),ge.autoReset=_,Kt.enabled=I,Kt.autoUpdate=F,Kt.needsUpdate=V,Kt.type=B}function gt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Bt(_){let I=_.target;I.removeEventListener("dispose",Bt),fe(I)}function fe(_){Ae(_),Qt.remove(_)}function Ae(_){let I=Qt.get(_).programs;I!==void 0&&(I.forEach(function(F){bt.releaseProgram(F)}),_.isShaderMaterial&&bt.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,F,V,B,st){I===null&&(I=Se);let tt=B.isMesh&&B.matrixWorld.determinant()<0,rt=_s(_,I,F,V,B);Zt.setMaterial(V,tt);let ot=F.index,mt=1;if(V.wireframe===!0){if(ot=it.getWireframeAttribute(F),ot===void 0)return;mt=2}let xt=F.drawRange,ht=F.attributes.position,Et=xt.start*mt,vt=(xt.start+xt.count)*mt;st!==null&&(Et=Math.max(Et,st.start*mt),vt=Math.min(vt,(st.start+st.count)*mt)),ot!==null?(Et=Math.max(Et,0),vt=Math.min(vt,ot.count)):ht!=null&&(Et=Math.max(Et,0),vt=Math.min(vt,ht.count));let Ct=vt-Et;if(Ct<0||Ct===1/0)return;Z.setup(B,V,rt,F,ot);let Pt,Gt=re;if(ot!==null&&(Pt=A.get(ot),Gt=te,Gt.setIndex(Pt)),B.isMesh)V.wireframe===!0?(Zt.setLineWidth(V.wireframeLinewidth*ve()),Gt.setMode(J.LINES)):Gt.setMode(J.TRIANGLES);else if(B.isLine){let Dt=V.linewidth;Dt===void 0&&(Dt=1),Zt.setLineWidth(Dt*ve()),B.isLineSegments?Gt.setMode(J.LINES):B.isLineLoop?Gt.setMode(J.LINE_LOOP):Gt.setMode(J.LINE_STRIP)}else B.isPoints?Gt.setMode(J.POINTS):B.isSprite&&Gt.setMode(J.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))Gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Dt=B._multiDrawStarts,de=B._multiDrawCounts,le=B._multiDrawCount,je=ot?A.get(ot).bytesPerElement:1,Ye=Qt.get(V).currentProgram.getUniforms();for(let Fe=0;Fe<le;Fe++)Ye.setValue(J,"_gl_DrawID",Fe),Gt.render(Dt[Fe]/je,de[Fe])}else if(B.isInstancedMesh)Gt.renderInstances(Et,Ct,B.count);else if(F.isInstancedBufferGeometry){let Dt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,de=Math.min(F.instanceCount,Dt);Gt.renderInstances(Et,Ct,de)}else Gt.render(Et,Ct)};function se(_,I,F){_.transparent===!0&&_.side===cn&&_.forceSinglePass===!1?(_.side=Xn,_.needsUpdate=!0,wi(_,I,F),_.side=os,_.needsUpdate=!0,wi(_,I,F),_.side=cn):wi(_,I,F)}this.compile=function(_,I,F=null){F===null&&(F=_),d=zt.get(F),d.init(I),M.push(d),F.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),_!==F&&_.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let V=new Set;return _.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let tt=0;tt<st.length;tt++){let rt=st[tt];se(rt,F,B),V.add(rt)}else se(st,F,B),V.add(st)}),d=M.pop(),V},this.compileAsync=function(_,I,F=null){let V=this.compile(_,I,F);return new Promise(B=>{function st(){if(V.forEach(function(tt){Qt.get(tt).currentProgram.isReady()&&V.delete(tt)}),V.size===0){B(_);return}setTimeout(st,10)}Ie.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let In=null;function pn(_){In&&In(_)}function Yi(){qe.stop()}function Si(){qe.start()}let qe=new Om;qe.setAnimationLoop(pn),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(_){In=_,pt.setAnimationLoop(_),_===null?qe.stop():qe.start()},pt.addEventListener("sessionstart",Yi),pt.addEventListener("sessionend",Si),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(I),I=pt.getCamera()),_.isScene===!0&&_.onBeforeRender(S,_,I,D),d=zt.get(_,M.length),d.init(I),M.push(d),qt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),lt.setFromProjectionMatrix(qt),Wt=this.localClippingEnabled,St=Yt.init(this.clippingPlanes,Wt),m=Jt.get(_,E.length),m.init(),E.push(m),pt.enabled===!0&&pt.isPresenting===!0){let st=S.xr.getDepthSensingMesh();st!==null&&bi(st,I,-1/0,S.sortObjects)}bi(_,I,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(_t,At),Ce=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Ce&&wt.addToRenderList(m,_),this.info.render.frame++,St===!0&&Yt.beginShadows();let F=d.state.shadowsArray;Kt.render(F,_,I),St===!0&&Yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,B=m.transmissive;if(d.setupLights(),I.isArrayCamera){let st=I.cameras;if(B.length>0)for(let tt=0,rt=st.length;tt<rt;tt++){let ot=st[tt];fi(V,B,_,ot)}Ce&&wt.render(_);for(let tt=0,rt=st.length;tt<rt;tt++){let ot=st[tt];ui(m,_,ot,ot.viewport)}}else B.length>0&&fi(V,B,_,I),Ce&&wt.render(_),ui(m,_,I);D!==null&&L===0&&(xe.updateMultisampleRenderTarget(D),xe.updateRenderTargetMipmap(D)),_.isScene===!0&&_.onAfterRender(S,_,I),Z.resetDefaultState(),T=-1,w=null,M.pop(),M.length>0?(d=M[M.length-1],St===!0&&Yt.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function bi(_,I,F,V){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)F=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||lt.intersectsSprite(_)){V&&jt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(qt);let tt=yt.update(_),rt=_.material;rt.visible&&m.push(_,tt,rt,F,jt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||lt.intersectsObject(_))){let tt=yt.update(_),rt=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),jt.copy(_.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),jt.copy(tt.boundingSphere.center)),jt.applyMatrix4(_.matrixWorld).applyMatrix4(qt)),Array.isArray(rt)){let ot=tt.groups;for(let mt=0,xt=ot.length;mt<xt;mt++){let ht=ot[mt],Et=rt[ht.materialIndex];Et&&Et.visible&&m.push(_,tt,Et,F,jt.z,ht)}}else rt.visible&&m.push(_,tt,rt,F,jt.z,null)}}let st=_.children;for(let tt=0,rt=st.length;tt<rt;tt++)bi(st[tt],I,F,V)}function ui(_,I,F,V){let B=_.opaque,st=_.transmissive,tt=_.transparent;d.setupLightsView(F),St===!0&&Yt.setGlobalState(S.clippingPlanes,F),V&&Zt.viewport(N.copy(V)),B.length>0&&Zi(B,I,F),st.length>0&&Zi(st,I,F),tt.length>0&&Zi(tt,I,F),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function fi(_,I,F,V){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new ki(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?_o:Di,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));let st=d.state.transmissionRenderTarget[V.id],tt=V.viewport||N;st.setSize(tt.z*S.transmissionResolutionScale,tt.w*S.transmissionResolutionScale);let rt=S.getRenderTarget();S.setRenderTarget(st),S.getClearColor(Q),at=S.getClearAlpha(),at<1&&S.setClearColor(16777215,.5),S.clear(),Ce&&wt.render(F);let ot=S.toneMapping;S.toneMapping=hs;let mt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),St===!0&&Yt.setGlobalState(S.clippingPlanes,V),Zi(_,F,V),xe.updateMultisampleRenderTarget(st),xe.updateRenderTargetMipmap(st),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let ht=0,Et=I.length;ht<Et;ht++){let vt=I[ht],Ct=vt.object,Pt=vt.geometry,Gt=vt.material,Dt=vt.group;if(Gt.side===cn&&Ct.layers.test(V.layers)){let de=Gt.side;Gt.side=Xn,Gt.needsUpdate=!0,zr(Ct,F,V,Pt,Gt,Dt),Gt.side=de,Gt.needsUpdate=!0,xt=!0}}xt===!0&&(xe.updateMultisampleRenderTarget(st),xe.updateRenderTargetMipmap(st))}S.setRenderTarget(rt),S.setClearColor(Q,at),mt!==void 0&&(V.viewport=mt),S.toneMapping=ot}function Zi(_,I,F){let V=I.isScene===!0?I.overrideMaterial:null;for(let B=0,st=_.length;B<st;B++){let tt=_[B],rt=tt.object,ot=tt.geometry,mt=tt.group,xt=tt.material;xt.allowOverride===!0&&V!==null&&(xt=V),rt.layers.test(F.layers)&&zr(rt,I,F,ot,xt,mt)}}function zr(_,I,F,V,B,st){_.onBeforeRender(S,I,F,V,B,st),_.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),B.onBeforeRender(S,I,F,V,_,st),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=Xn,B.needsUpdate=!0,S.renderBufferDirect(F,I,V,B,_,st),B.side=os,B.needsUpdate=!0,S.renderBufferDirect(F,I,V,B,_,st),B.side=cn):S.renderBufferDirect(F,I,V,B,_,st),_.onAfterRender(S,I,F,V,B,st)}function wi(_,I,F){I.isScene!==!0&&(I=Se);let V=Qt.get(_),B=d.state.lights,st=d.state.shadowsArray,tt=B.state.version,rt=bt.getParameters(_,B.state,st,I,F),ot=bt.getProgramCacheKey(rt),mt=V.programs;V.environment=_.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(_.isMeshStandardMaterial?H:Re).get(_.envMap||V.environment),V.envMapRotation=V.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,mt===void 0&&(_.addEventListener("dispose",Bt),mt=new Map,V.programs=mt);let xt=mt.get(ot);if(xt!==void 0){if(V.currentProgram===xt&&V.lightsStateVersion===tt)return Ji(_,rt),xt}else rt.uniforms=bt.getUniforms(_),_.onBeforeCompile(rt,S),xt=bt.acquireProgram(rt,ot),mt.set(ot,xt),V.uniforms=rt.uniforms;let ht=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ht.clippingPlanes=Yt.uniform),Ji(_,rt),V.needsLights=ys(_),V.lightsStateVersion=tt,V.needsLights&&(ht.ambientLightColor.value=B.state.ambient,ht.lightProbe.value=B.state.probe,ht.directionalLights.value=B.state.directional,ht.directionalLightShadows.value=B.state.directionalShadow,ht.spotLights.value=B.state.spot,ht.spotLightShadows.value=B.state.spotShadow,ht.rectAreaLights.value=B.state.rectArea,ht.ltc_1.value=B.state.rectAreaLTC1,ht.ltc_2.value=B.state.rectAreaLTC2,ht.pointLights.value=B.state.point,ht.pointLightShadows.value=B.state.pointShadow,ht.hemisphereLights.value=B.state.hemi,ht.directionalShadowMap.value=B.state.directionalShadowMap,ht.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ht.spotShadowMap.value=B.state.spotShadowMap,ht.spotLightMatrix.value=B.state.spotLightMatrix,ht.spotLightMap.value=B.state.spotLightMap,ht.pointShadowMap.value=B.state.pointShadowMap,ht.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=xt,V.uniformsList=null,xt}function xs(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=bo.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function Ji(_,I){let F=Qt.get(_);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.batchingColor=I.batchingColor,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.instancingMorph=I.instancingMorph,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function _s(_,I,F,V,B){I.isScene!==!0&&(I=Se),xe.resetTextureUnits();let st=I.fog,tt=V.isMeshStandardMaterial?I.environment:null,rt=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:or,ot=(V.isMeshStandardMaterial?H:Re).get(V.envMap||tt),mt=V.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,xt=!!F.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ht=!!F.morphAttributes.position,Et=!!F.morphAttributes.normal,vt=!!F.morphAttributes.color,Ct=hs;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=S.toneMapping);let Pt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Gt=Pt!==void 0?Pt.length:0,Dt=Qt.get(V),de=d.state.lights;if(St===!0&&(Wt===!0||_!==w)){let on=_===w&&V.id===T;Yt.setState(V,_,on)}let le=!1;V.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==de.state.version||Dt.outputColorSpace!==rt||B.isBatchedMesh&&Dt.batching===!1||!B.isBatchedMesh&&Dt.batching===!0||B.isBatchedMesh&&Dt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Dt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Dt.instancing===!1||!B.isInstancedMesh&&Dt.instancing===!0||B.isSkinnedMesh&&Dt.skinning===!1||!B.isSkinnedMesh&&Dt.skinning===!0||B.isInstancedMesh&&Dt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Dt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Dt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Dt.instancingMorph===!1&&B.morphTexture!==null||Dt.envMap!==ot||V.fog===!0&&Dt.fog!==st||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Yt.numPlanes||Dt.numIntersection!==Yt.numIntersection)||Dt.vertexAlphas!==mt||Dt.vertexTangents!==xt||Dt.morphTargets!==ht||Dt.morphNormals!==Et||Dt.morphColors!==vt||Dt.toneMapping!==Ct||Dt.morphTargetsCount!==Gt)&&(le=!0):(le=!0,Dt.__version=V.version);let je=Dt.currentProgram;le===!0&&(je=wi(V,I,B));let Ye=!1,Fe=!1,ze=!1,oe=je.getUniforms(),Ze=Dt.uniforms;if(Zt.useProgram(je.program)&&(Ye=!0,Fe=!0,ze=!0),V.id!==T&&(T=V.id,Fe=!0),Ye||w!==_){Zt.buffers.depth.getReversed()?(Rt.copy(_.projectionMatrix),om(Rt),am(Rt),oe.setValue(J,"projectionMatrix",Rt)):oe.setValue(J,"projectionMatrix",_.projectionMatrix),oe.setValue(J,"viewMatrix",_.matrixWorldInverse);let mn=oe.map.cameraPosition;mn!==void 0&&mn.setValue(J,ee.setFromMatrixPosition(_.matrixWorld)),Ee.logarithmicDepthBuffer&&oe.setValue(J,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(J,"isOrthographic",_.isOrthographicCamera===!0),w!==_&&(w=_,Fe=!0,ze=!0)}if(B.isSkinnedMesh){oe.setOptional(J,B,"bindMatrix"),oe.setOptional(J,B,"bindMatrixInverse");let on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),oe.setValue(J,"boneTexture",on.boneTexture,xe))}B.isBatchedMesh&&(oe.setOptional(J,B,"batchingTexture"),oe.setValue(J,"batchingTexture",B._matricesTexture,xe),oe.setOptional(J,B,"batchingIdTexture"),oe.setValue(J,"batchingIdTexture",B._indirectTexture,xe),oe.setOptional(J,B,"batchingColorTexture"),B._colorsTexture!==null&&oe.setValue(J,"batchingColorTexture",B._colorsTexture,xe));let nn=F.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&Vt.update(B,F,je),(Fe||Dt.receiveShadow!==B.receiveShadow)&&(Dt.receiveShadow=B.receiveShadow,oe.setValue(J,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ze.envMap.value=ot,Ze.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(Ze.envMapIntensity.value=I.environmentIntensity),Fe&&(oe.setValue(J,"toneMappingExposure",S.toneMappingExposure),Dt.needsLights&&vs(Ze,ze),st&&V.fog===!0&&dt.refreshFogUniforms(Ze,st),dt.refreshMaterialUniforms(Ze,V,nt,ft,d.state.transmissionRenderTarget[_.id]),bo.upload(J,xs(Dt),Ze,xe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(bo.upload(J,xs(Dt),Ze,xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(J,"center",B.center),oe.setValue(J,"modelViewMatrix",B.modelViewMatrix),oe.setValue(J,"normalMatrix",B.normalMatrix),oe.setValue(J,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let on=V.uniformsGroups;for(let mn=0,Mn=on.length;mn<Mn;mn++){let di=on[mn];$.update(di,je),$.bind(di,je)}}return je}function vs(_,I){_.ambientLightColor.needsUpdate=I,_.lightProbe.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function ys(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(_,I,F){let V=Qt.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Qt.get(_.texture).__webglTexture=I,Qt.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:F,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let F=Qt.get(_);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0};let P=J.createFramebuffer();this.setRenderTarget=function(_,I=0,F=0){D=_,R=I,L=F;let V=!0,B=null,st=!1,tt=!1;if(_){let ot=Qt.get(_);if(ot.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(J.FRAMEBUFFER,null),V=!1;else if(ot.__webglFramebuffer===void 0)xe.setupRenderTarget(_);else if(ot.__hasExternalTextures)xe.rebindTextures(_,Qt.get(_.texture).__webglTexture,Qt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ht=_.depthTexture;if(ot.__boundDepthTexture!==ht){if(ht!==null&&Qt.has(ht)&&(_.width!==ht.image.width||_.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(_)}}let mt=_.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(tt=!0);let xt=Qt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(xt[I])?B=xt[I][F]:B=xt[I],st=!0):_.samples>0&&xe.useMultisampledRTT(_)===!1?B=Qt.get(_).__webglMultisampledFramebuffer:Array.isArray(xt)?B=xt[F]:B=xt,N.copy(_.viewport),q.copy(_.scissor),X=_.scissorTest}else N.copy(It).multiplyScalar(nt).floor(),q.copy(Ht).multiplyScalar(nt).floor(),X=$t;if(F!==0&&(B=P),Zt.bindFramebuffer(J.FRAMEBUFFER,B)&&V&&Zt.drawBuffers(_,B),Zt.viewport(N),Zt.scissor(q),Zt.setScissorTest(X),st){let ot=Qt.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+I,ot.__webglTexture,F)}else if(tt){let ot=Qt.get(_.texture),mt=I;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,ot.__webglTexture,F,mt)}else if(_!==null&&F!==0){let ot=Qt.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ot.__webglTexture,F)}T=-1},this.readRenderTargetPixels=function(_,I,F,V,B,st,tt,rt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&tt!==void 0&&(ot=ot[tt]),ot){Zt.bindFramebuffer(J.FRAMEBUFFER,ot);try{let mt=_.textures[rt],xt=mt.format,ht=mt.type;if(!Ee.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-V&&F>=0&&F<=_.height-B&&(_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+rt),J.readPixels(I,F,V,B,Mt.convert(xt),Mt.convert(ht),st))}finally{let mt=D!==null?Qt.get(D).__webglFramebuffer:null;Zt.bindFramebuffer(J.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(_,I,F,V,B,st,tt,rt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=Qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&tt!==void 0&&(ot=ot[tt]),ot)if(I>=0&&I<=_.width-V&&F>=0&&F<=_.height-B){Zt.bindFramebuffer(J.FRAMEBUFFER,ot);let mt=_.textures[rt],xt=mt.format,ht=mt.type;if(!Ee.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Et),J.bufferData(J.PIXEL_PACK_BUFFER,st.byteLength,J.STREAM_READ),_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+rt),J.readPixels(I,F,V,B,Mt.convert(xt),Mt.convert(ht),0);let vt=D!==null?Qt.get(D).__webglFramebuffer:null;Zt.bindFramebuffer(J.FRAMEBUFFER,vt);let Ct=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await rm(J,Ct,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Et),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,st),J.deleteBuffer(Et),J.deleteSync(Ct),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,F=0){let V=Math.pow(2,-F),B=Math.floor(_.image.width*V),st=Math.floor(_.image.height*V),tt=I!==null?I.x:0,rt=I!==null?I.y:0;xe.setTexture2D(_,0),J.copyTexSubImage2D(J.TEXTURE_2D,F,0,0,tt,rt,B,st),Zt.unbindTexture()};let O=J.createFramebuffer(),W=J.createFramebuffer();this.copyTextureToTexture=function(_,I,F=null,V=null,B=0,st=null){st===null&&(B!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let tt,rt,ot,mt,xt,ht,Et,vt,Ct,Pt=_.isCompressedTexture?_.mipmaps[st]:_.image;if(F!==null)tt=F.max.x-F.min.x,rt=F.max.y-F.min.y,ot=F.isBox3?F.max.z-F.min.z:1,mt=F.min.x,xt=F.min.y,ht=F.isBox3?F.min.z:0;else{let nn=Math.pow(2,-B);tt=Math.floor(Pt.width*nn),rt=Math.floor(Pt.height*nn),_.isDataArrayTexture?ot=Pt.depth:_.isData3DTexture?ot=Math.floor(Pt.depth*nn):ot=1,mt=0,xt=0,ht=0}V!==null?(Et=V.x,vt=V.y,Ct=V.z):(Et=0,vt=0,Ct=0);let Gt=Mt.convert(I.format),Dt=Mt.convert(I.type),de;I.isData3DTexture?(xe.setTexture3D(I,0),de=J.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(xe.setTexture2DArray(I,0),de=J.TEXTURE_2D_ARRAY):(xe.setTexture2D(I,0),de=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let le=J.getParameter(J.UNPACK_ROW_LENGTH),je=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Ye=J.getParameter(J.UNPACK_SKIP_PIXELS),Fe=J.getParameter(J.UNPACK_SKIP_ROWS),ze=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Pt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Pt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,mt),J.pixelStorei(J.UNPACK_SKIP_ROWS,xt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ht);let oe=_.isDataArrayTexture||_.isData3DTexture,Ze=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let nn=Qt.get(_),on=Qt.get(I),mn=Qt.get(nn.__renderTarget),Mn=Qt.get(on.__renderTarget);Zt.bindFramebuffer(J.READ_FRAMEBUFFER,mn.__webglFramebuffer),Zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let di=0;di<ot;di++)oe&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(_).__webglTexture,B,ht+di),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.get(I).__webglTexture,st,Ct+di)),J.blitFramebuffer(mt,xt,tt,rt,Et,vt,tt,rt,J.DEPTH_BUFFER_BIT,J.NEAREST);Zt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(B!==0||_.isRenderTargetTexture||Qt.has(_)){let nn=Qt.get(_),on=Qt.get(I);Zt.bindFramebuffer(J.READ_FRAMEBUFFER,O),Zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,W);for(let mn=0;mn<ot;mn++)oe?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,nn.__webglTexture,B,ht+mn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,nn.__webglTexture,B),Ze?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,on.__webglTexture,st,Ct+mn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,on.__webglTexture,st),B!==0?J.blitFramebuffer(mt,xt,tt,rt,Et,vt,tt,rt,J.COLOR_BUFFER_BIT,J.NEAREST):Ze?J.copyTexSubImage3D(de,st,Et,vt,Ct+mn,mt,xt,tt,rt):J.copyTexSubImage2D(de,st,Et,vt,mt,xt,tt,rt);Zt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ze?_.isDataTexture||_.isData3DTexture?J.texSubImage3D(de,st,Et,vt,Ct,tt,rt,ot,Gt,Dt,Pt.data):I.isCompressedArrayTexture?J.compressedTexSubImage3D(de,st,Et,vt,Ct,tt,rt,ot,Gt,Pt.data):J.texSubImage3D(de,st,Et,vt,Ct,tt,rt,ot,Gt,Dt,Pt):_.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,st,Et,vt,tt,rt,Gt,Dt,Pt.data):_.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,st,Et,vt,Pt.width,Pt.height,Gt,Pt.data):J.texSubImage2D(J.TEXTURE_2D,st,Et,vt,tt,rt,Gt,Dt,Pt);J.pixelStorei(J.UNPACK_ROW_LENGTH,le),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,je),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ye),J.pixelStorei(J.UNPACK_SKIP_ROWS,Fe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ze),st===0&&I.generateMipmaps&&J.generateMipmap(de),Zt.unbindTexture()},this.copyTextureToTexture3D=function(_,I,F=null,V=null,B=0){return ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,I,F,V,B)},this.initRenderTarget=function(_){Qt.get(_).__webglFramebuffer===void 0&&xe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?xe.setTextureCube(_,0):_.isData3DTexture?xe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?xe.setTexture2DArray(_,0):xe.setTexture2D(_,0),Zt.unbindTexture()},this.resetState=function(){R=0,L=0,D=null,Zt.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Yf=[{name:"\u041F\u0435\u0440\u0432\u044B\u0439",height:1.88,width:1,shade:[1,1,1]},{name:"\u0412\u0442\u043E\u0440\u043E\u0439",height:1.77,width:1.07,shade:[.94,.97,.99]},{name:"\u0422\u0440\u0435\u0442\u0438\u0439",height:1.96,width:.95,shade:[1.04,1.02,.99]},{name:"\u0427\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439",height:1.84,width:1.1,shade:[.97,.94,.92]},{name:"\u041F\u044F\u0442\u044B\u0439",height:1.91,width:.97,shade:[1.01,1.02,1.06]}];function Hm(n={}){let t=n.id||"";return n.perimeter||n.monument==="umen"||t.startsWith("wall-")?"gate":/^(shinShared|shinRoom|shinSide|waitingYard)$/.test(t)||n.privateFacade||/^(west|east)-palaces-\d+:(garden|back)/.test(t)?null:/^(shinCourt|shinStart|west-palaces-|east-palaces-|queen-mother)/.test(t)?"boundary":/^(cabinet|inner-gate|chamberCourt)/.test(t)?"cabinet":/^(taihe-gate|formal|main-hall|grand-)/.test(t)?"court":/^(residence|ancestral|retirement|west-culture|east-culture|yard|cross|screen)/.test(t)?"escort":"patrol"}function Wm(n,t){let e=2166136261;for(let i of n)e=Math.imul(e^i.charCodeAt(0),16777619);return((e>>>0)+(t===-1?0:2))%Yf.length}function Xm(n,t=-1){let e=Math.PI/16,i=s=>Math.atan2(Math.sin(s),Math.cos(s));return t>=0&&Math.abs(i(n-t*e))<=e*.5+.0096?t:(Math.round(n/e)%32+32)%32}function qm(n,t,e){let i=new Map,s=[],r=new Set,o=new fr,a=document.createElement("canvas");a.width=a.height=64;let c=a.getContext("2d"),l=c.createRadialGradient(32,32,1,32,32,31);l.addColorStop(0,"#241b17bb"),l.addColorStop(.4,"#241b1768"),l.addColorStop(1,"#241b1700"),c.fillStyle=l,c.fillRect(0,0,64,64);let u=new Cn(a);u.colorSpace=Ne;let f=new Wn(.8,.56).rotateX(-Math.PI/2),g=new Hn({map:u,transparent:!0,opacity:.77,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,toneMapped:!1}),p=E=>o.loadAsync(E).then(M=>(M.colorSpace=Ne,M));function x(E,M){let S=E+":"+M;if(!i.has(S)){let G={t:null,error:!1};i.set(S,G);let D=E==="boundary"?"../guards/fan/"+["guard.webp","guard-mid.webp","guard-quarter.webp"][M]:"./textures/palace-guards-v1/"+E+"-"+M+".webp";p(D).then(T=>G.t=T,()=>{G.error=!0})}return i.get(S)}function v(E,M,S,G,R,L,D){if(!R)return!1;let T=[E.toFixed(2),M.toFixed(2),S.toFixed(2)].join(":");if(r.has(T))return!1;r.add(T);let w=Wm(L,D),N=Yf[w],q=N.height*528/510,X=new Wn(q*228/528*N.width,q);X.translate(0,q*(.5-18/528),0);let Q=new Hn({transparent:!1,alphaTest:.2,depthWrite:!0,toneMapped:!1,color:new ue(1,1,1)}),at=new be(X,Q);at.position.set(E,M+.012,S),at.visible=!1;let j=new be(f,g);return j.position.set(E,M+.028,S),j.rotation.y=G,j.visible=!1,n.add(at,j),s.push({x:E,y:M,z:S,heading:G,kit:R,index:w,p:N,g:X,m:Q,sprite:at,shadow:j,frame:-1,atlas:-1}),!0}function m(E=null){let M=0,S=0,G=0,R=null,L=1/0,D=Math.min(t.far,55),T=-Math.sin(t.rotation.y),w=-Math.cos(t.rotation.y);for(let N of s){let q=t.position.x-N.x,X=t.position.z-N.z,Q=t.position.y-1.6-N.y,at=q*q+X*X;if(at>=D*D||Math.abs(Q)>4.4||-q*T-X*w<-2){N.sprite.visible=!1,N.shadow.visible=!1;continue}if(M++,M<=35&&at<625)for(let It=0;It<3;It++)x(N.kit,It);let j=Math.atan2(q,X),ft=Xm(N.heading-j,N.frame),nt=ft%2?2:ft/2%2,_t=x(N.kit,nt);if(_t.error&&(_t=x("boundary",nt),G++),!_t.t){N.sprite.visible=!1,N.shadow.visible=!1;continue}if(N.sprite.rotation.y=j,N.sprite.visible=!0,N.shadow.visible=!0,S++,at<L&&(L=at,R=N.kit+"-"+N.index+":"+ft),N.frame!==ft||N.m.map!==_t.t){let It=Math.floor(nt===2?ft/2:ft/4),Ht=nt===2?8:4;N.m.map||(N.m.needsUpdate=!0),N.m.map=_t.t;let $t=It%Ht/Ht,lt=(1-Math.floor(It/Ht))*.5,St=.75/(Ht*228),Wt=.75/(2*528),Rt=N.g.attributes.uv;Rt.setXY(0,$t+St,lt+.5-Wt),Rt.setXY(1,$t+1/Ht-St,lt+.5-Wt),Rt.setXY(2,$t+St,lt+Wt),Rt.setXY(3,$t+1/Ht-St,lt+Wt),Rt.needsUpdate=!0,N.frame=ft,N.atlas=nt}let At=E??[.84,.81,.82];N.m.color.setRGB(...N.p.shade.map((It,Ht)=>Ef.clamp(It*At[Ht],0,1.4)))}e.dataset.guardVisible=String(S),e.dataset.guardNearest=R||"",e.dataset.guardFailed=String(G)}function d(){let E={};for(let M of s)E[M.kit]=(E[M.kit]||0)+1;e.dataset.guardPosts=JSON.stringify(E)}return{add:v,tick:m,mount:d,posts:s}}var Zf=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function bh(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Zf(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function wh(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Zf(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Zf(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Jf(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function Ym(n){let t=bh(n),e=n.map(s=>wh(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,u=s-a.x,f=r-a.z,g=u*c+f*l,p=u*l-f*c;return g>=-(a.trimStart?0:.78)-o&&g<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(p)<=Jf(a)+o})}function Zm(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var Ly={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},Ha=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Jm=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function $m(n,t,e,i){let s=Ly[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:f}=e,{x0:g,x1:p,z0:x,z1:v}=t,m=(g+p)/2,d=p-g,E=v-x,M=x+E*s.split,S=s.rear?x+E*s.rear:null,G=S?[S,M]:[M];for(let[L,D]of G.entries()){let T=s.gate.map(w=>({at:m+w*d,half:1.43}));o(g,D,p,D,T,2.7,.67);for(let[w,N]of T.entries())a(n+":division-"+L+"-"+w,s.names[0],N.at,D,"z",1,w===0),r([[N.at,D-6],[N.at,D+6]],1.37,"residential"),f.push({id:n+":crossing-"+L+"-"+w,x:N.at,z:D-4})}let R=[x,...G,v];for(let L=0;L<R.length-1;L++){let D=R[L],T=R[L+1],w=(D+T)/2,N=s.names[R.length-2-L];if(n==="princes"&&L===1){let X=[g,m-d*.115,m+d*.115,p],Q=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let at=0;at<3;at++){let[j,ft]=X.slice(at,at+2),nt=(j+ft)/2;i.push({id:n,room:n+":south-"+at,name:Q[at]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:Ha(j,D,ft,T),x:nt,z:w}),f.push({id:n+":south-"+at,x:nt,z:w}),at&&(o(j,D+.5,j,T-.5,[{at:w,half:1.43}],2.2,.58),a(n+":side-"+at,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",j,w,"x",at===1?1:-1))}}else i.push({id:n,room:n+":yard-"+L,name:N,b:Ha(g,D,p,T),x:m,z:w}),f.push({id:n+":yard-"+L,x:m,z:w});r([[g+9,w],[p-9,w]],1.6,"residential");let q=s.gate.map(X=>m+X*d);for(let X of q)r([[X,D],[X,T]],1.68,"residential");r([[m,D+4],[m,T-4]],1.35,"residential");for(let X of[-1,1]){let Q=m+X*(d*.39);c(n+":wing-"+L+"-"+X,Ha(Q-3.1,w-8,Q+3.1,w-2),s.kind,"s",!1);let at=m+X*(d*.31);l(Ha(at-2.7,w+3,at+2.7,T-5),2),u.push([m+X*3.4,w+2]);let j=m+X*(d*.44);r([[j,w+5],[j,T-4]],1.38,"residential",!0)}if(L===0||s.kind==="royal")for(let X of[-1,1]){let Q=m+X*d*.11;c(n+":hall-"+L+"-"+X,Ha(Q-3.1,w-12,Q+3.1,w-4),s.kind)}}return!0}function Km(n,t,e){let i=n.find(s=>Jm(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function jm(n,t,e){if(!n.some(i=>Jm(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Eh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Th=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,zy={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Qm(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Eh(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function t0(n,t,e){let i=n.find(s=>Th(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function e0(n,t,e){let i=n.find(r=>Th(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function n0(n,t,e,i){let s=zy[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:f,lanterns:g,keypoints:p,exits:x}=e,v=(t.x0+t.x1)*.5,m=(t.z0+t.z1)*.5,d=t.z1-t.z0,E=t.x1-t.x0,M=t.z0+d*.615,S=t.z0+d*.49,G=n==="ancestral"?Math.max(v-E*.36,291.5):v-E*.36;i.ritual.push({id:n,b:t,x:v,z:m,split:M,...s}),c(n+":principal",Eh(v-E*.305,t.z0+4.4,v+E*.305,t.z0+Math.min(18,d*.252)),"royal","s",!0);for(let D of[-1,1]){let T=v+D*E*.31,w=D<0?G:v+E*.36;if(c(n+":wing:"+D,Eh(T-3.1,t.z1-d*.24,T+3.1,t.z1-3.4),"ritual","n",!1),r([[w,t.z0+d*.41],[w,M-3.3]],1.25,"ceremony",!0),r([[w,M-3.3],[w,M+3.3]],1.23,"ceremony"),r([[w,M+3.3],[w,t.z1-d*.24-1.6]],1.25,"ceremony",!0),r([[w,S],[v,S]],1.29,"ceremony"),g.push([v+D*5.1,M+3.46],[v+D*5.1,M-5.3]),n!=="ancestral"){let N=v+D*E*.215;l(Eh(N-4.1,S-5.2,N+4.1,S+3.1),0),s.garden==="pine"?u.push({x:N+.12,z:S-2.7,s:.92}):f.push({x:N+.21,z:S-1.6,r:1.55,h:1.33})}else{let N={x:v+D*6.6,z:S-2.4,r:.66};i.ritualObjects.push({...N,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:v,half:1.43},{at:G,half:1.43},{at:v+E*.36,half:1.43}],2.24,.46);for(let[D,T]of[[v,"axis"],[G,"west"],[v+E*.36,"east"]])a(n+":inner:"+T,s.back,D,M,"z",1,!1)}r([[v,t.z0+d*.274],[v,t.z1]],2.62,"ceremony");let R=t.z1-(n==="ancestral"?5:Math.min(11,d*.25)),L=t.z1-1.56;for(let D of[-1,1]){if(!x.includes(D<0?"w":"e"))continue;let T=D<0?t.x0:t.x1,w=T-D*2.15;r([[T,R],[w,R],[w,L],[v,L]],1.13,"ceremony")}return p.push({id:n+":ritual-front",x:v,z:M+7},{id:n+":ritual-back",x:v,z:S-3.1}),!0}function i0(n,t,e){let i=n.find(s=>Th(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function s0(n,t,e){if(!t||!n.some(i=>Th(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Dy="#38575b",Ah="#527875",Sr="#cfb286",Vs="#e6d3ac",Ch="#b77f6d",Uy="#495975";function $f(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Uy:Dy,r.fillRect(0,0,i,s);let o=(p,x,v=2)=>{r.strokeStyle=x,r.lineWidth=v,r.strokeRect(p,p,i-p*2,s-p*2)};for(let[p,x,v]of[[4,Vs,3],[11,Sr,5],[19,Ah,10],[28,Ch,4],[33,Vs,1.8],[39,Sr,2],[49,Vs,1.2]])o(p,x,v);function a(p,x,v,m,d,E=0){r.beginPath(),r.ellipse(p,x,v,m,0,0,Math.PI*2),r.fillStyle=d,r.fill(),E&&(r.strokeStyle=Sr,r.lineWidth=E,r.stroke())}function c(p,x,v,m,d){r.save(),r.translate(p,x),r.rotate(v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-m*.88,-m*.85,-m*.69,-m*1.72,0,-m*1.97),r.bezierCurveTo(m*.76,-m*1.67,m*.8,-m*.67,0,0),r.fillStyle=d,r.fill(),r.lineWidth=1.5,r.strokeStyle=Sr,r.stroke(),r.beginPath(),r.moveTo(0,-m*.4),r.quadraticCurveTo(m*.13,-m,m*.025,-m*1.65),r.strokeStyle=Vs,r.lineWidth=1,r.stroke(),r.restore()}function l(p,x,v){for(let m=0;m<8;m++)c(p,x,m*Math.PI/4,v,[Vs,Ah,Ch,Ah][m%4]);for(let m=0;m<6;m++)c(p,x,m*Math.PI/3+.15,v*.63,m%2?Ch:Sr);a(p,x,v*.24,v*.24,Sr,1.7),a(p,x,v*.1,v*.1,Vs)}function u(p,x,v,m=1){r.save(),r.translate(p,x),r.rotate(v),r.scale(m,m),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Sr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,Ah),c(55,4,2.4,10,Ch),c(23,23,2.2,10,Vs),r.restore()}let f=(p,x,v,m,d=23)=>{r.beginPath(),r.roundRect(p,x,v,m,[d,d,d,d]),r.strokeStyle=Vs,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let p of[70,i-70])for(let x of[81,s-81])l(p,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let p=0;p<4;p++){let x=p*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let p of[75,437])for(let x of[75,437])l(p,x,12)}for(let p=0;p<11e3;p++){let x=Math.sin(p*51.41+4.2)*9754.012%1,v=Math.sin(p*13.8+9)*5347.58%1;r.fillStyle=p%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(v)*s,p%4*.52+.36,p%3*.65+.55)}let g=new Cn(e);return g.colorSpace=Ne,g.anisotropy=4,g}function Ny(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,f=c-o,g=Math.hypot(u,f);if(g<5e-4)return;let p=-f/g,x=u/g,v=5,m=(d,E,M)=>{let S=d*2*Math.PI/v;return[E+p*l*Math.cos(S),M+x*l*Math.cos(S),l*Math.sin(S)]};for(let d=0;d<v;d++)t(m(d,r,o),m(d+1,r,o),m(d,a,c),m(d+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new We;return s.setAttribute("position",new me(n,3)),s.computeVertexNormals(),s}function r0({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=$f(!0),c=$f(),l=$f(!1,!0),u=[c,l].map(R=>i("#eadcc4",R,.83,.03,{emissive:"#d6c6ab",emissiveMap:R,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),p=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),v=i("#b7b7a3",r,.9),m=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),d=i("#9f826b",s,.86),E=Ny();function M(R,L,D,T,w,N=3.35,{trim:q=!0,steps:X=!0,blush:Q=!1}={}){let at=Math.hypot(D-R,T-L);if(at<2.1)return;let j=Math.atan2(L-T,D-R),ft=Math.cos(j),nt=Math.sin(j),_t=(lt,St)=>[R+ft*lt+nt*St,L-nt*lt+ft*St],At=(lt,St,Wt,Rt,qt,ee,jt)=>{let[Se,Ce]=_t(lt,Wt);n(Se,St,Ce,Rt,qt,ee,jt,j)},It=Math.max(1,Math.ceil(at/2.83)),Ht=at/It,$t=w*2;for(let lt=0;lt<It;lt++){let St=(lt+.5)*Ht;At(St,N-.032,0,Ht-.062,.053,$t-.08,u[lt%2]),At(lt*Ht+.046,N-.13,0,.146,.212,$t+.12,x),At(lt*Ht+.046,N-.237,0,.093,.037,$t+.1,m);for(let Wt of[-1,1]){let Rt=Wt*(w-.094),qt=Math.min(.59,(Ht-.35)*.27);At(St,N-.2,Rt,Ht-.17,.225,.07,f);for(let ee of[-1,1])At(St+ee*(Ht*.5-.176),N-.36,Rt,.103,.38,.2,p),At(St+ee*(Ht*.5-.176),N-.503,Rt,.168,.085,.23,m);if(q)for(let ee of[-1,0,1]){let[jt,Se]=_t(St+ee*qt,Rt);t(jt,N-.495,Se,qt*.89,.158,.52,m,j,E)}}}for(let lt of[-1,1]){let St=lt*(w+.006);At(at/2,N-.087,St,at-.08,.075,.103,m),At(at/2,N-.34,St,at-.1,.076,.112,Q?g:x),q&&At(at/2,N-.598,St,at-.16,.053,.088,d)}}function S(R,L,D=3.38,T=!1){n(R,.133,L,.39,.244,.39,v),e(R,(D+.24)*.5,L,.124,D-.24,T?p:g),n(R,D-.16,L,.31,.167,.35,x),n(R,D-.035,L,.39,.085,.42,m)}function G(R,L,D,T,w=3.35){let N=Math.min(D-.21,1.56),q=2*N;n(R,w-.032,L,q,.053,q,u[0]);for(let[X,[Q,at,j]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(R+Q*N,w-.084,L+at*N,q+.07,.08,.105,m,j),!T[X]){n(R+Q*(D-.22),w-.18,L+at*(D-.22),2*D-.43,.22,.11,f,j);for(let ft of[-1,0,1])t(R+Q*(D-.25)+at*ft*.67,w-.37,L+at*(D-.25)-Q*ft*.67,.61,.151,.48,m,j,E)}}return{segment:M,column:S,corner:G}}function o0({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,m,d)=>s[x].push(...v,...m,...d),o=(x,v,m,d,E)=>{r(x,v,m,d),r(x,d,m,E)},a=Math.PI*2,c=(x,v,m)=>[Math.cos(v)*x,m,Math.sin(v)*x];function l(x,v,m=6,d=Math.PI/6){for(let E=1;E<v.length;E++)for(let M=0;M<m;M++){let S=M*a/m+d,G=(M+1)*a/m+d,[R,L]=v[E-1],[D,T]=v[E];o(x,c(L,S,R),c(T,S,D),c(L,G,R),c(T,G,D))}for(let[E,[M,S]]of v.entries())if(E===0||E===v.length-1)for(let G=0;G<m;G++){let R=c(S,G*a/m+d,M),L=c(S,(G+1)*a/m+d,M);E===0?r(x,[0,M,0],R,L):r(x,[0,M,0],L,R)}}function u(x,v,m,d,E=5){let M=m.map((N,q)=>N-v[q]),S=Math.hypot(...M);if(S<1e-4)return;for(let N=0;N<3;N++)M[N]/=S;let G=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(N,q)=>[N[1]*q[2]-N[2]*q[1],N[2]*q[0]-N[0]*q[2],N[0]*q[1]-N[1]*q[0]],L=R(M,G),D=Math.hypot(...L);for(let N=0;N<3;N++)L[N]/=D;let T=R(M,L),w=(N,q)=>q.map((X,Q)=>X+d*(L[Q]*Math.cos(N*a/E)+T[Q]*Math.sin(N*a/E)));for(let N=0;N<E;N++)o(x,w(N,v),w(N+1,v),w(N,m),w(N+1,m))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let d=(E,M)=>{let S=c(f,v,M),G=c(f,m,M),R=S.map((L,D)=>L+(G[D]-L)*E);return R[0]*=1.006,R[2]*=1.006,R};for(let[E,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let S=(E+M)/2;u("metal",d(E,2.84),d(S,2.97),.009,4),u("metal",d(S,2.97),d(M,2.84),.009,4),u("metal",d(E,2.84),d(S,2.74),.009,4),u("metal",d(S,2.74),d(M,2.84),.009,4)}for(let[E,M,S]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",d(E,2.24),d(E,S),.009,4),u("metal",d(E,S),d(M,2.24),.009,4);for(let[E,M,S,G]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(S,v,E),c(G,v+.12,M),.049),u("metal",c(S-.014,v,E+.022),c(G-.017,v+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let d=1;d<m.length;d++){let[E,M]=m[d],[S,G]=m[d-1];u("gold",c(S,v,G),c(E,v,M),d<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},p=Object.entries(s).map(([x,v])=>{let m=new We,d=[];for(let E=0;E<v.length;E+=3)d.push(v[E]+v[E+2],v[E+1]);return m.setAttribute("position",new me(v,3)),m.setAttribute("uv",new me(d,2)),m.computeVertexNormals(),[m,g[x]]});return(x,v,m=0)=>{for(let[d,E]of p)n(x,m,v,.86,.86,.86,E,0,d)}}function a0({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,g,p,x,v)=>i[f].push(...g,...p,...x,...x,...p,...v),r=(f,g,p)=>[Math.cos(g)*f,p,Math.sin(g)*f],o=Math.PI*2;function a(f,g,p=6,x=Math.PI/6){for(let v=1;v<g.length;v++)for(let m=0;m<p;m++){let d=m*o/p+x,E=(m+1)*o/p+x,[M,S]=g[v-1],[G,R]=g[v];s(f,r(S,d,M),r(R,d,G),r(S,E,M),r(R,E,G))}}function c(f,g,p,x,v=5){let m=p.map((D,T)=>D-g[T]),d=Math.hypot(...m);if(d<1e-4)return;for(let D=0;D<3;D++)m[D]/=d;let E=Math.abs(m[1])<.9?[0,1,0]:[1,0,0],M=(D,T)=>[D[1]*T[2]-D[2]*T[1],D[2]*T[0]-D[0]*T[2],D[0]*T[1]-D[1]*T[0]],S=M(m,E),G=Math.hypot(...S);for(let D=0;D<3;D++)S[D]/=G;let R=M(m,S),L=(D,T)=>T.map((w,N)=>w+x*(S[N]*Math.cos(D*o/v)+R[N]*Math.sin(D*o/v)));for(let D=0;D<v;D++)s(f,L(D,g),L(D+1,g),L(D,p),L(D+1,p))}for(let f=0;f<5;f++)for(let g=0;g<8;g++){let p=g*o/8,x=(g+1)*o/8,v=m=>[f%2?0:Math.cos(m)*.018,-.028-f*.049+Math.sin(m)*.033,f%2?Math.cos(m)*.018:0];c("frame",v(p),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let g=f*o/6+Math.PI/6,p=(f+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(S,G,R=.324)=>{let L=r(R,g,G),D=r(R,p,G);return L.map((T,w)=>T+(D[w]-T)*S)};for(let[S,G]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(S+G)*.5;c("gilt",x(S,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(G,-.345),.006,4),c("gilt",x(S,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(G,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let S=1;S<v.length;S++)c("gilt",r(v[S-1][0],g,v[S-1][1]),r(v[S][0],g,v[S][1]),.015,5);let[m,d,E]=r(.423,g,-.383),M=S=>[m,S,E];c("thread",M(d),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let S=0;S<5;S++)c("thread",[m+Math.cos(S*o/5)*.021,-1.272,E+Math.sin(S*o/5)*.021],[m+Math.cos(S*o/5)*.024,-1.309,E+Math.sin(S*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([f,g])=>{let p=new We,x=[];for(let v=0;v<g.length;v+=3)x.push(g[v]+g[v+2],g[v+1]);return p.setAttribute("position",new me(g,3)),p.setAttribute("uv",new me(x,2)),p.computeVertexNormals(),[p,l[f]]});return(f,g,p=3.98)=>{for(let[x,v]of u)n(f,p,g,.89,.89,.89,v,0,x)}}var Rh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),vi=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var c0=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Kf=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?Rh(t,r,e,o):Rh(r,t,o,e)},jf=c0.map(n=>({...n,b:Kf(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),l0=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:Rh(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),Wa=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=c0.find(r=>r.id===n);return{...s,t,id:e,label:i,run:Kf(s,t-1.94,t+1.94,3.74,23.74),landing:Kf(s,t-1.94,t+1.94,1.3,3.76)}}),Fy=Rh(193.25,-426.38,501.5,-423.51),Qf={level:8.77,half:1.44,segments:jf,corners:l0,stairs:Wa};function qi(n,t){for(let e of jf)if(vi(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of Wa){if(vi(i,n,t))return 8.77;if(vi(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function h0(n,t){return vi(Fy,n,t)||Wa.slice(0,2).some(e=>vi(e.run,n,t)||vi(e.landing,n,t))}function u0(n,t){for(let e of l0)if(vi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of jf)if(vi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of Wa)if(vi(e,n,t)||vi(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var td=(n,t)=>Wa.some(e=>vi(e.run,n,t)||vi(e.landing,n,t));var Eo=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),f0=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Oy=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function d0(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:f,rockeries:g,water:p,keypoints:x},v,m){let d=+n.split("-").at(-1),E=n.startsWith("east"),[M,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],G=d%2?"w":"e",R=d%2?"e":"w",L=G==="w"?1:-1,D=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,w=S+.4,N=R==="w"?e.x0:e.x1,q={id:n,name:t,b:e,wing:E?"east-palaces":"west-palaces",frontZ:D,backZ:T,entryX:G==="w"?e.x0:e.x1,wx:N,mid:w,theme:Oy[d]};v.push(q);let X=e.x1-e.x0;o(n+":main",Eo(M-X*.255,e.z0+2.68,M+X*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",Eo(M+L*X*.13-3.1,e.z1-5,M+L*X*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,w,e.x1,w,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,w,"z",1,!1);let Q=[[q.entryX,D],[M,D],[M,w],[M,T],[N,T]];a(Q,1.34,"residence"),a([[M,e.z0+8.14],[M,T]],1.18,"residence");let at=M-L*X*.3,j=w-1.44;a([[at,e.z0+3.7],[at,j]],1.35,"ladies",!0),a([[at,j],[M,j]],.98,"residence");let ft=Eo(M-X*.26,w+.94,M-X*.1,D-1.43),nt=Eo(M+X*.1,w+.94,M+X*.26,D-1.43);for(let Ht of[ft,nt])Ht.z1-Ht.z0>.55&&c(Ht,0);let _t=M+L*X*.3,At=w-2.85,It=Eo(_t-3.3,At-2.2,_t+3.3,At+2);if(c(It,0),m.plots.push({x:_t,z:At,kind:d===3?"bamboo":d===1?"rock":d===2||d===5?"pond":d===4?"pavilion":"peony",n:d,wing:q.wing}),d===2||d===5){let Ht=Eo(_t-3.04,At-1.84,_t+3.04,At+1.57);p.push({id:n+":pond",b:Ht})}else d===4?f.push({x:_t-2.2,z:At,a:_t+2.2,b:At,w:1.45,pavilion:!0,carved:!0}):d===1?g.push({x:_t+.7,z:At,r:1.32,h:1.27},{x:_t-1.43,z:At+.35,r:.61,h:.58}):d===0&&l.push({x:_t+1.8,z:At+.68,s:.68});for(let Ht of[-1,1]){let $t=M+Ht*X*.25;m.benches.push({x:$t,z:e.z1-2,w:1.9,d:.56}),u.push([M+Ht*2.35,w-1.55],[M+Ht*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z:D},{id:n+":back-garden",x:M,z:T}),q}function p0(n,t,e){let i=n.find(r=>f0(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function m0(n,t,e){if(!t||!n.some(i=>f0(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Ih=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),ed=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,g0={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},x0=Object.keys(g0);function _0(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[f,g,p,x]=g0[n],v=t.x1-t.x0,m=t.z1-t.z0,d=(t.x0+t.x1)*.5,E=(t.z0+t.z1)*.5,M=Math.min(11,m*.21),S=Math.min(23,v*.32),G=t.z0+2.9,R=t.z1-2.9,L=d-v*.27,D=d+v*.27;e(n+":store",Ih(L-S*.5,G,L+S*.5,G+M),"service","s",!0),e(n+":work",Ih(D-S*.5,R-M,D+S*.5,R),"service","n",!0);let T=[d,t.z1-6.1],w={id:n,b:t,front:f,back:g,x:d,z:E,entry:T};l.push(w),i([[d,t.z0],[d,t.z1]],Math.min(v*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[q,X]of[[L,1],[D,-1]]){let Q=q+(q<d?-1:1)*S*.42,at=X===1?G+M+3.3:t.z0+4,j=X===1?t.z1-12:R-M-3.3;j-at>6.1&&(i([[Q,at],[Q,j]],1.63,"service",!0),i([[Q,(at+j)/2],[d,(at+j)/2]],1.37,"service"))}let N=[[L,E+m*.095,p],[D,E-m*.095,x]];for(let[q,X,Q]of N){let at=Ih(q-3.05,X-2.02,q+3.05,X+2.02);u.push({kind:Q,x:q,z:X,b:at}),a.push([q-3.47,X+2.2],[q+3.47,X-2.23])}if(m>45)for(let q of[-1,1]){let X=d+q*v*.12,Q=t.z0+m*.22;r(Ih(X-2.2,Q-2.05,X+2.2,Q+2.05),0),o.push({x:X,z:Q,s:.73})}c.push({id:n+":service-front",x:d,z:t.z1-6.1},{id:n+":service-back",x:d,z:t.z0+6.1})}function v0(n,t,e){let i=n.find(s=>ed(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function y0(n,t,e){if(!t||!n.some(s=>ed(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>ed(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var Ph=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),M0=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],S0=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],ln={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:M0,side:S0,portals:[...M0,...S0],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Ph(109,522,215,550),inner:Ph(115,464,209,514),bridgeLandings:[Ph(124,431,200,440.9),Ph(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var b0=[229,432];var E0={x0:-338,x1:633,z0:-541,z1:638},ds=([n,t])=>[n-b0[0],t-b0[1]],Le=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Er=(n,t,e,i)=>Le(n-229,t-432,e-229,i-432),ci=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,nd=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],By=(n,t,e,i,s)=>Le(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var T0=[Le(-14,-103,119,24),Le(108,-32,255,-9),Le(231,-144,286,-18)],id=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],wr=[],Za=[],qa=[],A0=[],Xs=[],Ao=[],sd=[],Co=[],Ja=[],Ws=[],jn=[],To=[],C0=[],$a=[],Ya=[],rd=[],Ni={},li=[],Ka=[],od={plots:[],benches:[]},Lh=[],ad=[],yi={ritual:[],ritualObjects:[],links:[],paving:[]};function tn(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=By(o,a,c,l,t);Xs.push(u),s.push(u),i&&To.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&C0.push({line:n,kind:e}),s}var Ke=(n,t,e="street",i=!1)=>tn(n.map(ds),t,e,i);function Xa(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Le(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Le(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));wr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function br(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return Za.push(c),c}function Kn(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((f,g)=>f.at-g.at))a?Xa(c,t,l-u,t,r,o):Xa(n,c,n,l-u,r,o),c=l+u;a?Xa(c,t,e,t,r,o):Xa(n,c,n,i,r,o)}function fs(n,t,e="residence",i="s",s=!0){let[r,o]=nd(t),a=t.x1-t.x0,c=t.z1-t.z0;qa.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&A0.push({x:r,z:i==="s"?t.z1:t.z0,face:i,id:n,kind:e})}function Hs(n,t=3){sd.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Ws.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function ja(n,t,e,i="sn",s="residence"){let r=Er(...e);Ni[n]=t,Ao.push({id:n,b:r,style:s});let[o,a]=nd(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,G,R,L,D,T)=>i.includes(S)?(br(n+":"+S,t,R,L,D,T,S==="s"),tn(D==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:G,half:1.43}]):[],f=n==="imperial-garden"?162:o,g=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",x=p&&!i.includes("w")?r.z0+10.2:g,v=p&&!i.includes("e")?r.z0+10.2:g,m=()=>u("w",x,r.x0,x,"x",1),d=()=>u("e",v,r.x1,v,"x",-1);if(p&&(i+="we"),Kn(r.x0,r.z0,r.x1,r.z0,u("n",f,f,r.z0,"z",1)),Kn(r.x0,r.z1,r.x1,r.z1,u("s",f,f,r.z1,"z",-1)),Kn(r.x0,r.z0,r.x0,r.z1,m()),Kn(r.x1,r.z0,r.x1,r.z1,d()),p)return d0(n,t,r,{wall:Xa,edge:Kn,gate:br,hall:fs,track:tn,lawn:Hs,trees:Ws,lanterns:jn,galleries:To,rockeries:Ya,water:Co,keypoints:li},Ka,od),r;if(x0.includes(n))return _0(n,r,{hall:fs,track:tn,galleries:To,lawn:Hs,trees:Ws,lanterns:jn,keypoints:li},Lh,ad),r;if(n0(n,r,{track:tn,edge:Kn,gate:br,hall:fs,lawn:Hs,trees:Ws,rockeries:Ya,lanterns:jn,keypoints:li,exits:i},yi)||(li.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||$m(n,r,{track:tn,edge:Kn,gate:br,hall:fs,lawn:Hs,lanterns:jn,keypoints:li},rd))return r;let E=Math.min(c*.57,45),M=Math.min(l*.25,16);if(fs(n+":main",Le(o-E/2,r.z0+5,o+E/2,r.z0+5+M),s),c>28&&l>27){let S=Math.min(l*.44,30),G=Math.min(8,c*.17),R=a+1,L=i.includes("w")?4.6:3,D=i.includes("e")?4.6:3;fs(n+":west",Le(r.x0+L,R-S/2,r.x0+L+G,R+S/2),s,"s",!1),fs(n+":east",Le(r.x1-D-G,R-S/2,r.x1-D,R+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let G=o+S*c*.23,R=Le(G-c*.105,r.z1-l*.32,G+c*.105,r.z1-4);Hs(R,3)}return jn.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function ky(n,t,e=null){Co.push({id:n,b:t,span:e}),e&&(Ja.push({id:n+":bridge",b:e}),Xs.push(e))}function zh(n,t,e,i="sn",s=!1){let r=ja(n,t,e,i,"garden"),[o,a]=nd(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",f=u?162:o;tn([[f,r.z0],[f,r.z1]],7*.5,"garden");let p=u?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,v=l*.18,m=Le(p-x,a-v,p+x,a+v);ky(n+":pond",m,Le(m.x0-2,a-1.6,m.x1+2,a+1.6)),tn([[f,a],[p+Math.sign(p-f)*(x+4),a]],1.6,"garden");for(let E of[-1,1]){let M=o+E*c*.24;Hs(Le(M-c*.16,r.z0+4,M+c*.16,a-v-2),5),Hs(Le(M-c*.16,a+v+2,M+c*.16,r.z1-4),5),jn.push([f+E*4.4,a-l*.32],[f+E*4.4,a+l*.32])}let d=u?f+21:f-(s?-1:1)*c*.22;return tn([[f,a],[d,a]],1.5,"garden"),To.push({x:d-3,z:a,a:d+3,b:a,w:2.25,pavilion:!0}),r}var Fn=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=Er(Fn-i/2,e-s/2,Fn+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,f=Le(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:Le(Fn-229-u,f.z1,Fn-229+u,f.z1+l)},{face:"n",b:Le(Fn-229-u,f.z0-l,Fn-229+u,f.z0)}];$a.push({id:n,top:f,ramps:g,h:a}),fs(n,o,"royal","s",!1),qa.at(-1).base=a,qa.at(-1).monument=!0;let p=Er(Fn-i/2-14,e-s/2-15,Fn+i/2+14,e+s/2+15);Ao.push({id:r?"imperial-family":n,b:p,style:"plaza"}),Ni[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,li.push({id:n,x:Fn-229,z:e+s/2+4-432})}yi.links=Qm($a,162);yi.paving.push(Er(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])tn([[n,295],[n,124]],2.15,"ceremony",!0),li.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])yi.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});ja("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=wr.length-4;n<wr.length;n++)n>=0&&(wr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=ds([Fn,t]);br(n,e,i,s,"z",-1,!0),Kn(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),Ao.push({id:n,b:Er(Fn-48,t-8,Fn+48,t+8),style:"plaza"}),Ni[n]=e,li.push({id:n,x:i,z:s+3})}Ke([[Fn,950],[Fn,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])jn.push(ds([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=ds([n,t]);Ws.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])jn.push(ds([n,t]));Ke([[Fn,44],[Fn,9]],5.8,"axis");Ke([[280,728],[280,793]],2.45,"gallery",!0);Ke([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])Ke([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])Ke([[35,n],[714,n]],2.6,"cross");Ke([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])Ke([[n,38],[n,916]],2.25,"cross");var Gy=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of Gy)ja(...n);var R0=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of R0)tn(n,1.81,"ceremony");yi.walks=R0;for(let n of yi.ritual)yi.paving.push(n.b);var I0=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of I0)tn(n,2.14,"service-lane");for(let n of Lh)for(let t of Za.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;tn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&To.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var Vy=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;ja("west-palaces-"+n,Vy[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}Ke([[259,166],[259,319]],3.25,"ladies",!0);Ke([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Ke([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Ka.filter(t=>t.wing==="west-palaces"))tn([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var Hy=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;ja("east-palaces-"+n,Hy[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}Ke([[521,163],[521,339]],3.4,"east");Ke([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Ke([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Ka.filter(t=>t.wing==="east-palaces"))tn([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");Ke([[521,338],[521,357],[475,357]],2.1,"cross",!0);Ke([[516,171],[516,265]],1.25,"ladies",!0);Ke([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])jn.push(ds([t,n]));zh("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=ds([n,t]);Ya.push({x:s,z:r,r:e,h:i})}Ke([[331,61],[331,75],[302,75]],1.5,"garden");zh("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);zh("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");zh("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Ke([[391,143],[391,169]],2.75,"garden");Ke([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Ke([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Rn=(n,t,e=1.8)=>{let i=Za.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(ds)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");tn(s,e,"residential")};Rn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Rn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Rn("queen-mother:w",[[39,433],[39,454],[100,454]]);Rn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Rn("north-east-princes:e",[[607,124],[607,154]]);Rn("qianlong-garden:n",[[665,146],[607,146]]);Rn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Rn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Rn("retirement:s",[[664.5,449],[607,449]]);Rn("retirement:e",[[716,418],[716,611]]);Rn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Rn("princes:e",[[716,554]]);Rn("princes:s",[[653,615],[716,615]]);Rn("queen-mother:e",[[169,433],[169,522],[152,522]]);Rn("cining-garden:e",[[100,522]]);Rn("qianlong-garden:w",[[665,234]]);Rn("qianlong-garden:e",[[665,234]]);Ke([[581,417],[607,417],[607,475]],2.25,"cross",!0);var Wy=Er(42,875,711,892);Co.push({id:"bridges",b:Wy});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=Er(n-t,872,n+t,895);Ja.push({id:"golden-water-"+n,b:e,axis:"z"}),Xs.push(e)}Ke([[31,870],[721,870]],2.6,"riverbank");Ke([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=ds([t,e]),o=br(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,ln.fronts[1],{monument:"umen"}),li.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}Kn(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Kn(-222,521,ln.base.x0,521,[],8.7,4.2);Kn(ln.base.x1,521,517,521,[],8.7,4.2);function P0(...n){let t=wr.length;Kn(...n);for(let e of wr.slice(t))e.umen=!0}P0(ln.base.x0,521,ln.base.x1,521,ln.fronts.map(n=>({at:n.x,half:1.43})),8.77,ln.base.d);for(let n of ln.side)P0(n.x,ln.wing.z0,n.x,ln.wing.z1,[{at:n.z,half:1.43}],8.77,ln.wing.d);for(let n of[...ln.fronts.filter(t=>t.id!=="south-gate"),...ln.side]){let t=br(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",li.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Xs.push(ln.apron,ln.inner,...ln.bridgeLandings);for(let n of ln.bridgeXs){tn([[n,429],[n,443]],1.35,"ceremonial"),tn([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])jn.push([n+t*3.14,439.3],[n+t*3.14,463.6])}Ao.push({id:"umen-court",b:ln.inner,style:"plaza"},{id:"umen-approach",b:ln.apron,style:"plaza"});Ni["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Kn(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Kn(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])fs("wall-tower",Le(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])Co.push({id:"moat",b:Le(n,t,e,i)});var Xy=Le(-305,-508,600,605),L0=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];tn(L0,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Le(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Le(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Le(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Le(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Ja.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Xs.push(r),tn([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Le(i-10,s-5,i+10,s+5):Le(i-5,s-10,i+5,s+10);Xs.push(a);for(let c of[-1,1]){let l=c*4.4;jn.push(o==="z"?[i+l,s-2]:[i-2,s+l]),jn.push(o==="z"?[i+l,s+2]:[i+2,s+l])}li.push({id:"embankment-"+n,x:i,z:s})}var z0=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of z0){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;Ws.push({x:c+u,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Hs(Le(n,t,e,i),5);for(let n of id){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;tn(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Ni.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ni["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of Qf.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);li.push({id:s,x:o,z:a}),tn([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),jn.push(r(-3.52,26.5),r(3.52,26.5))}Ni.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var D0=wr.filter(n=>!n.remove),w0=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,qy=id.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Le(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Le(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),Yy=D0.map(n=>n.area).concat(qa.map(n=>n.b),yi.ritualObjects.map(({x:n,z:t,r:e})=>Le(n-e,t-e,n+e,t+e)),ad.map(n=>n.b),od.benches.map(({x:n,z:t,w:e,d:i})=>Le(n-e/2,t-i/2,n+e/2,t+i/2)),Ya.map(({x:n,z:t,r:e})=>Le(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function Dh(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var Zy=Dh(Yy),Jy=Dh(Xs),$y=Dh(Ao.map(n=>({...n.b,zone:n}))),Ky=Dh(Ws.map(n=>({...Le(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),U0=Xy;function Uh(n,t,e=!1,i){let s=i!==!1&&u0(n,t);if(s)return e?!0:s;if(!ci(U0,n,t)||Zy(n,t).some(x=>ci(x,n,t,.14)))return null;for(let x of $a){let v=x.top;if(!ci(v,n,t,.23))continue;if((n<v.x0+.37||n>v.x1-.37||t<v.z0+.37||t>v.z1-.37)&&![...x.ramps,...x.joins||[]].some(d=>ci(d.b,n,t,.51)))return null}let r=e0(yi.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=qy.some(x=>ci(x,n,t));if(!o&&T0.some(x=>ci(x,n,t))||Ky(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=Ja.find(x=>ci(x.b,n,t));if(!a&&Co.some(x=>ci(x.b,n,t,.22)))return null;if(e)return!0;let c=$y(n,t).find(x=>ci(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":w0(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Km(rd,n,t)||p0(Ka,n,t)||v0(Lh,n,t)||i0(yi.ritual,n,t);if(l)return{...l,surface:sd.some(x=>ci(x,n,t))?"grass":"stone"};let u=Za.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,g=n<-222||n>517||t<-425||t>521,p=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":w0(p==="east-avenue"?"east-palaces":p),label:Ni[p]??u?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:Jy(n,t).some(x=>ci(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function N0(n,t,e){let i=e===!1?null:qi(n,t);if(i!==null)return i;let s=t0(yi.links,n,t);if(s!==null)return s;for(let r of $a){if(ci(r.top,n,t))return r.h;for(let o of r.ramps)if(ci(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var he={umen:ln,patrol:Qf,formal:yi,residential:rd,ladies:Ka,ladiesDecor:od,service:Lh,serviceProps:ad,serviceLanes:I0,terraces:$a,rockeries:Ya,reserves:T0,thresholds:id,playable:U0,borderWater:z0,outerWalk:L0,paths:Xs,courts:Ao,lawns:sd,water:Co,bridges:Ja,walls:D0,gates:Za,halls:qa,doors:A0,trees:Ws,lanterns:jn,galleries:To,branches:C0,keypoints:li,labels:Ni};var Mi=.16,cd=3.54,jy=n=>n.pavilion?1.14:.68;function O0(n){let t=Jf(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=jy(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function Ro(){return{v:[],idx:[],uv:[]}}function Tr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var F0=([n,t,e])=>[n/2.5,-e/2.5];function B0(n){let t=O0(n),e={top:Ro(),underside:Ro(),fascia:Ro()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,g,p,x=0)=>[r+i*f-s*g,cd+p-x,o+s*f+i*g],u=0;for(let f=1;f<t.length;f++){let[g,p]=t[f-1],[x,v]=t[f],m=u;u+=Math.hypot(x-g,v-p);let d=M=>[l(a,g,p,M),l(a,x,v,M),l(c,x,v,M),l(c,g,p,M)],E=[[a/2.5,m/2.5],[a/2.5,u/2.5],[c/2.5,u/2.5],[c/2.5,m/2.5]];Tr(e.top,d(0),E),Tr(e.underside,d(Mi),E,!0);for(let[M,S,G]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])S||Tr(e.fascia,[l(M,g,p),l(M,x,v),l(M,x,v,Mi),l(M,g,p,Mi)],[[g,p],[x,v],[x,v-Mi],[g,p-Mi]],G)}for(let f of[0,t.length-1]){let[g,p]=t[f];Tr(e.fascia,[l(a,g,p),l(c,g,p),l(c,g,p,Mi),l(a,g,p,Mi)],[[a,0],[c,0],[c,-Mi],[a,-Mi]],f!==0)}return e}function k0({x:n,z:t,r:e,arms:i}){let s={top:Ro(),underside:Ro(),fascia:Ro()},r=[n,cd+.68,t],o=c=>[c[0],c[1]-Mi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,u]]of a.entries()){let f=i[c],g=f?O0({w:f}):[[-e,0],[e,0]];g[0][0]>-e+.001&&g.unshift([-e,0]),g.at(-1)[0]<e-.001&&g.push([e,0]);let p=g.map(([x,v])=>[n+l*e+u*x,cd+v,t+u*e-l*x]);for(let x=1;x<p.length;x++){let v=p[x-1],m=p[x],d=[v,m,r];Tr(s.top,d,d.map(F0)),Tr(s.underside,d.map(o),d.map(F0),!0),(!f||g[x-1][0]<-f-.745||g[x][0]>f+.745)&&Tr(s.fascia,[v,o(v),o(m),m],[[0,0],[0,Mi],[1,Mi],[1,0]])}}return s}function Qa(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],f=(l+u)/2,g=null;for(let p=1;p<=s.length;p++){let x=(s[p-1]+s[p])/2,v=p<s.length&&n.some(m=>a(x,f,m))&&!t.some(m=>a(x,f,m));v&&g===null&&(g=s[p-1]),!v&&g!==null&&(o.push({x0:g,x1:s[p-1],z0:l,z1:u}),g=null)}}return o}function G0(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:f,shutGate:g,door:p,streetLamp:x,galleryLamp:v,ladiesStyle:m,guardModel:d,red:E,plinth:M,pavingMat:S,scene:G,addGardenPondLife:R,fullTrees:L,rockShape:D}=n,T=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),w=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),N=S,q=r("#aa9f89",o,.89),X=r("#d0c3a6",o,.86),Q=r("#874e42",o,.96),at=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),j=r("#bb674a",a,.76),ft=r("#534731",o,.86),nt=r("#8e7042",a,.72),_t=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),At=r("#8f7045",o,.84),It=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),Ht=r("#2d2424",a,.96),$t=r("#674d3d",a,.92),lt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),St=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Wt=r("#4d4438",a,1),Rt=["#455c45","#54684c","#69765a","#747851"].map(P=>r(P,null,1)),qt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ee=(P,O,W,_)=>{let I=[],F=[];for(let V of Qa(P,O)){let B=I.length/3;I.push(V.x0,W,V.z0,V.x0,W,V.z1,V.x1,W,V.z0,V.x1,W,V.z1),F.push(B,B+1,B+2,B+1,B+3,B+2)}I.length&&s(I,F,_)},jt=he.water.map(P=>P.b),Se=he.paths.concat(he.courts.filter(P=>P.style!=="garden").map(P=>P.b)),Ce=[...he.reserves,...jt,...he.lawns],ve=Qa(Se,[...Ce,...he.formal.paving]),J=r("#696b6c",N.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});ee(ve,[],-.008,N),ee(he.formal.paving,Ce,-.009,J),ee(he.thresholds.flatMap(P=>P.line.slice(1).map(([O,W],_)=>{let[I,F]=P.line[_];return{x0:Math.min(O,I)-(O===I?1.31:0),x1:Math.max(O,I)+(O===I?1.31:0),z0:Math.min(W,F)-(W===F?1.31:0),z1:Math.max(W,F)+(W===F?1.31:0)}})),[],.001,N),ee(he.lawns,he.reserves,-.017,w),ee([E0],[...he.reserves,...jt],-.057,T);let ie=(P,O,W,_,I,F,V,B)=>{let st=Math.hypot(W-P,_-O);st>.005&&t((P+W)/2,V+I/2,(O+_)/2,st,I,F,B,Math.atan2(O-_,W-P))};function Ie(P){let O=P.h>5,W=P.h,_=P.d;if(ie(P.x,P.z,P.a,P.b,W-.5,_,.02,Q),ie(P.x,P.z,P.a,P.b,O?1.16:.65,_+.18,.02,q),ie(P.x,P.z,P.a,P.b,.13,_+.26,W-.61,$t),ie(P.x,P.z,P.a,P.b,O?.38:.19,_+.49,W-.45,ft),O){let I=Math.max(1,Math.ceil(Math.hypot(P.a-P.x,P.b-P.z)/18));for(let F=0;F<I;F++){let V=(F+.52)/I,B=P.x+(P.a-P.x)*V,st=P.z+(P.b-P.z)*V;t(B,W-.16,st,.94,.33,.94,Q)}}}for(let P of he.walls)P.umen||Ie(P);let Ee=he.reserves,Zt=[...new Set(Ee.flatMap(P=>[P.x0,P.x1]))].sort((P,O)=>P-O),ge=[...new Set(Ee.flatMap(P=>[P.z0,P.z1]))].sort((P,O)=>P-O),Qt=(P,O)=>Ee.some(W=>P>W.x0&&P<W.x1&&O>W.z0&&O<W.z1);function xe(P,O,W,_){let I=[];for(let{line:V}of he.thresholds)for(let B=1;B<V.length;B++){let[st,tt]=V[B-1],[rt,ot]=V[B];_&&st===rt&&Math.min(tt,ot)<=P&&Math.max(tt,ot)>=P&&I.push(st),!_&&tt===ot&&Math.min(st,rt)<=P&&Math.max(st,rt)>=P&&I.push(tt)}let F=O;for(let V of I.filter(B=>B>O-1.6&&B<W+1.6).sort((B,st)=>B-st)){let B=Math.min(W,V-1.72);B>F&&(_?ie(F,P,B,P,2.4,.51,0,Q):ie(P,F,P,B,2.4,.51,0,Q)),F=Math.max(F,V+1.72)}W>F&&(_?(ie(F,P,W,P,2.4,.51,0,Q),ie(F,P,W,P,.17,.73,2.42,ft)):(ie(P,F,P,W,2.4,.51,0,Q),ie(P,F,P,W,.17,.73,2.42,ft)))}for(let P of Zt)for(let O=1;O<ge.length;O++){let W=ge[O-1],_=ge[O],I=(W+_)/2;Qt(P-.01,I)!==Qt(P+.01,I)&&xe(P,W,_,!1)}for(let P of ge)for(let O=1;O<Zt.length;O++){let W=Zt[O-1],_=Zt[O],I=(W+_)/2;Qt(I,P-.01)!==Qt(I,P+.01)&&xe(P,W,_,!0)}function Re(P,O,W,_,I,F,V,B=0,st=!1,tt=!1){let rt=_*.5;for(let ot of[-1,1]){let mt=rt+.67,xt=rt*.44,ht=(Ye,Fe)=>[P+Math.sin(B)*ot*Ye,Fe,O+Math.cos(B)*ot*Ye],[Et,vt,Ct]=ht((mt+xt)/2,I+F*.26),[Pt,Gt,Dt]=ht(xt/2,I+F*.76);e(Et,vt,Ct,W+1.6,.24,Math.hypot(mt-xt,F*.52)+.08,V,B,u,ot*Math.atan2(F*.52,mt-xt)),e(Pt,Gt,Dt,W+.98,.24,Math.hypot(xt,F*.48)+.09,V,B,u,ot*Math.atan2(F*.48,xt));let[de,le,je]=ht(mt-.03,I+.045);if(t(de,le,je,W+1.63,.18,.17,nt,B),st){let Ye=Math.max(8,Math.min(96,Math.ceil(W/1.05)));for(let Fe=0;Fe<Ye;Fe++){let ze=(Fe+.5-Ye/2)*(W+.7)/Ye,oe=Math.cos(B)*ze,Ze=-Math.sin(B)*ze;e(Et+oe,vt+.13,Ct+Ze,.055,.04,Math.hypot(mt-xt,F*.52),At,B,u,ot*Math.atan2(F*.52,mt-xt)),e(Pt+oe,I+F*.76+.13,Dt+Ze,.055,.04,Math.hypot(xt,F*.48),At,B,u,ot*Math.atan2(F*.48,xt))}}for(let Ye of[-1,1]){let Fe=de+Ye*(W+.98)*.5*Math.cos(B),ze=je-Ye*(W+.98)*.5*Math.sin(B);e(Fe,I+.225,ze,.52,.22,.33,nt,B,u,0,.24*Ye)}}if(t(P,I+F+.12,O,W+1.12,.24,.25,nt,B),tt){let ot=Math.cos(B),mt=Math.sin(B);for(let xt of[-1,1]){let ht=xt*(W*.5-.045),Et=[],vt=[];for(let[Pt,Gt]of[[-rt,-.17],[rt,-.17],[rt,.14*F],[rt*.44,.52*F],[0,F],[-rt*.44,.52*F],[-rt,.14*F]])Et.push(P+ht*ot+Pt*mt,I+Gt,O-ht*mt+Pt*ot),vt.push((Pt+rt)/3,(Gt+.17)/3);let Ct=[];for(let Pt=1;Pt<6;Pt++)Ct.push(...xt>0?[0,Pt+1,Pt]:[0,Pt,Pt+1]);s(Et,Ct,at,vt)}}}function H(P,O,W,_,I){ie(P,O,W,_,.16,.28,I+.71,X),ie(P,O,W,_,.14,.27,I+.1,q);let F=Math.max(1,Math.ceil(Math.hypot(W-P,_-O)/3.2));for(let V=0;V<=F;V++){let B=V/F,st=P+(W-P)*B,tt=O+(_-O)*B;t(st,I+.43,tt,.21,.84,.21,X),t(st,I+.88,tt,.28,.14,.28,q)}}for(let P of he.terraces){let{top:O,h:W,ramps:_}=P,I=(O.x0+O.x1)/2,F=(O.z0+O.z1)/2,V=O.x1-O.x0,B=O.z1-O.z0,st=P.id.startsWith("outer");for(let tt=0;tt<3;tt++){let rt=(2-tt)*(st?1.18:.32),ot=(tt+.5)*W/3;if(t(I,ot,F,V+rt,W/3-.016,B+rt,st||tt===1?X:q),st)for(let mt of[-1,1]){let xt=F+mt*(B+rt)*.5,ht=I+mt*(V+rt)*.5;ie(I-(V+rt)*.5,xt,I+(V+rt)*.5,xt,.112,.24,ot+W/6-.09,q),ie(ht,F-(B+rt)*.5,ht,F+(B+rt)*.5,.112,.24,ot+W/6-.09,q);for(let Et=0;Et<Math.floor(V/4.2);Et++){let vt=I-V*.47+(Et+.5)*4.2;t(vt,ot-.08,xt+mt*.021,3.54,.43,.06,X),t(vt,ot-.3,xt+mt*.04,3.68,.041,.086,q)}}}ee([O],[],W+.012,N);for(let tt of[O.x0+.14,O.x1-.14])H(tt,O.z0+.12,tt,O.z1-.12,W);for(let{face:tt,b:rt}of _){let ot=tt==="s"?O.z1-.13:O.z0+.13;H(O.x0+.13,ot,rt.x0-.15,ot,W),H(rt.x1+.15,ot,O.x1-.13,ot,W);let mt=rt.z1-rt.z0,xt=Math.ceil(W/.155);for(let Et=0;Et<xt;Et++){let vt=(Et+.5)/xt,Ct=(Et+1)*W/xt,Pt=tt==="s"?rt.z1-vt*mt:rt.z0+vt*mt;t(I,Ct/2,Pt,rt.x1-rt.x0,Ct,mt/xt-.014,X)}for(let Et of[rt.x0+.09,rt.x1-.09]){let vt=(tt==="s"?1:-1)*Math.atan2(W,mt);e(Et,W/2+.63,(rt.z0+rt.z1)/2,.23,.17,Math.hypot(W,mt),X,0,u,vt);for(let Ct=0;Ct<5;Ct++){let Pt=Ct/5,Gt=tt==="s"?rt.z1-Pt*mt:rt.z0+Pt*mt;t(Et,Pt*W+.29,Gt,.21,.6,.21,q)}}let ht=tt==="s"?rt.z1+1.5:rt.z0-1.5;for(let Et of[-1,1])d([I,ht,tt==="s"?0:Math.PI,1],Et,{id:"formal-"+I+":"+ht})}for(let{face:tt,b:rt}of P.joins||[]){let ot=tt==="s"?O.z1-.13:O.z0+.13;H(O.x0+.13,ot,rt.x0-.15,ot,W),H(rt.x1+.15,ot,O.x1-.13,ot,W)}}for(let{b:P,h0:O,h1:W}of he.formal.links){let _=P.x1-P.x0,I=(P.x0+P.x1)*.5,F=Math.max(1,Math.ceil(Math.abs(W-O)/.145)),V=(P.z1-P.z0)/F;for(let B=0;B<F;B++){let st=O+(W-O)*(B+.5)/F,tt=P.z0+(B+.5)*V;t(I,st*.5-.028,tt,_,st+.008,V-.003,X),ee([{x0:P.x0+.09,x1:P.x1-.09,z0:tt-V*.5+.002,z1:tt+V*.5-.002}],[],st+.012,N)}for(let B of[P.x0+.12,P.x1-.12]){let st=W-O,tt=P.z1-P.z0,rt=-Math.atan2(st,tt);e(B,(O+W)*.5+.81,(P.z0+P.z1)*.5,.24,.135,Math.hypot(tt,st),X,0,u,rt);let ot=Math.ceil(tt/2.5);for(let mt=0;mt<=ot;mt++){let xt=mt/ot,ht=P.z0+xt*tt,Et=O+xt*st;t(B,Et+.412,ht,.24,.808,.24,X),t(B,Et+.9,ht,.3,.13,.3,q)}}}let{level:A,segments:it,stairs:yt,corners:bt}=he.patrol,dt=r("#a78369",o,.91),Jt=r("#b7a08a",o,.82),zt=(P,O,W,_,I,F=.31)=>ie(P,O,W,_,.128,F,I,Jt),Yt=(P,O,W)=>P.axis==="x"?[O,P.wall+P.inward*W]:[P.wall+P.inward*W,O],Kt=(P,O,W,_)=>t((P.x0+P.x1)*.5,O,(P.z0+P.z1)*.5,P.x1-P.x0,W,P.z1-P.z0,_),wt=(P,O,W,_,I=!1)=>{if(W-O<.08)return;let F=Yt(P,O,_),V=Yt(P,W,_);ie(...F,...V,I?.68:.76,I?.44:.35,A,Q),zt(...F,...V,A+(I?.68:.76),I?.57:.43)};for(let P of it){let{lo:O,hi:W,b:_}=P;Kt(_,A-.12,.237,dt),wt(P,O-1.58,W+1.58,-1.55,!0);for(let F=O+1.8;F<W-.6;F+=3.05){let[V,B]=Yt(P,F,-1.55),st=P.axis==="x";t(V,A+.91,B,st?1.26:.51,.46,st?.51:1.26,Q),t(V,A+1.16,B,st?1.35:.6,.105,st?.6:1.35,Jt)}let I=O+1.56;for(let F of yt.filter(V=>V.wall===P.wall&&V.axis===P.axis).sort((V,B)=>V.t-B.t))wt(P,I,F.t-2.13,1.55),I=F.t+2.13;wt(P,I,W-1.56,1.55);for(let F=O+11;F<W-6;F+=29){let[V,B]=Yt(P,F,1.53);x(V,B,A)}}ee(it.map(P=>P.b),[],A+.012,N);for(let P of yt){let{t:O,axis:W,inward:_,run:I,landing:F}=P,V=(vt,Ct)=>Yt(P,O+vt,Ct),B=W==="x";Kt(F,A/2-.022,A,Q),ee([F],[...it.map(vt=>vt.b)],A+.012,N);let st=58,tt=20/st,rt=A/st;for(let vt=0;vt<st;vt++){let Ct=rt*(vt+1),Pt=23.74-(vt+.5)*tt,[Gt,Dt]=V(0,Pt),[de,le]=V(0,Pt+tt*.4);t(Gt,Ct*.5-.041,Dt,B?4.25:tt-.004,Ct+.08,B?tt-.004:4.25,dt),t(de,Ct-.022,le,B?4.255:.059,.059,B?.059:4.255,Jt)}for(let vt of[-2.08,2.08]){let[Ct,Pt]=V(vt,13.74),Gt=Math.atan2(A,20)*_,Dt=B?0:Math.PI/2;e(Ct,A*.5+.39,Pt,.39,.73,Math.hypot(20,A)+.12,Q,Dt,u,Gt),e(Ct,A*.5+.78,Pt,.5,.13,Math.hypot(20,A)+.12,Jt,Dt,u,Gt);let de=V(vt,1.31),le=V(vt,3.75);ie(...de,...le,.76,.37,A,Q),zt(...de,...le,A+.76,.47);for(let[je,Ye]of[[23.78,0],[3.74,A]]){let[Fe,ze]=V(vt,je);t(Fe,Ye+.54,ze,.6,1.07,.59,X),t(Fe,Ye+1.102,ze,.7,.136,.69,Jt)}}let[ot,mt]=V(0,25.25),xt=B?_>0?0:Math.PI:_>0?Math.PI/2:-Math.PI/2;for(let vt of[-1,1])d([ot,mt,xt,1],vt,{id:"wall-"+P.id});let[ht,Et]=V(0,27.5);ee([{x0:ht-(B?5:3.75),z0:Et-(B?3.75:5),x1:ht+(B?5:3.75),z1:Et+(B?3.75:5)}],[],.018,N)}for(let{x:P,z:O}of bt){for(let W of[-2.11,2.11])for(let _ of[-2.11,2.11])t(P+W,A+.22,O+_,.66,.42,.66,X),i(P+W,A+1.85,O+_,.21,3.37,j);t(P,A+3.46,O,5.25,.25,5.25,nt),Re(P,O,5.98,5.52,A+3.65,1.33,It,0,!0),Re(P,O,4,3.76,A+4.9,1.21,It,Math.PI/2)}for(let P of he.halls){let{x:O,z:W,w:_,d:I,kind:F}=P,V=F==="royal",B=F==="tower",st=F==="ladies",tt=P.base||0,rt=tt+(V?1.05:B?3.5:st?.43:.32);if(B){t(O,3.36,W,_,6.73,I,Q),t(O,.45,W,_+.32,.91,I+.32,q);continue}let ot=P.id==="outer-middle",mt=P.id==="outer-north",xt=P.id==="outer-south",ht=ot?5.8:mt?7.4:P.monument?9.8:V?5.1:B?5:3.34;t(O,(rt+tt)*.5-.04,W,_+1.56,rt-tt,I+1.55,q),t(O,rt+ht*.5,W,_-.95,ht,I-.95,at);let Et=Math.min(15,Math.max(3,Math.floor(_/(P.monument?8:V?5.5:3.5)))|1);for(let vt of[-1,1]){let Ct=W+vt*I*.497,Pt=(_-.8)/Et;for(let Gt=0;Gt<=Et;Gt++){let Dt=O+(Gt-Et*.5)*Pt;if(i(Dt,rt+ht*.49,Ct,V?.25:.14,ht,j),t(Dt,rt+.16,Ct,.52,.31,.52,X),Gt===Et)continue;let de=Dt+Pt*.5;t(de,rt+ht*.56,Ct-vt*.1,Pt-.47,ht*.59,.16,$t);for(let le of[-.25,.25])t(de+Pt*le,rt+ht*.56,Ct-vt*.194,.057,ht*.56,.045,j);(P.monument||st)&&Gt%2===0&&(t(de,rt+ht*.2,Ct-vt*.055,Pt-.28,.1,.08,X),t(de,rt+ht*.86,Ct-vt*.035,Pt-.24,.23,.24,nt));for(let le of[.28,.58,.82])t(de,rt+ht*le,Ct-vt*.205,Pt-.39,.064,.045,j)}t(O,rt+ht-.09,Ct,_+.42,.23,.27,nt)}if(P.monument)for(let vt of[-1,1]){let Ct=W+vt*(I*.5+.15),Pt=rt+ht-.52;t(O,Pt,Ct,_+.3,.39,.45,lt),t(O,Pt+.22,Ct,_+.36,.088,.47,nt);for(let Gt=0;Gt<Et;Gt++){let Dt=O+(Gt-(Et-1)*.5)*_/Et;t(Dt,Pt-.24,Ct,.52,.33,.62,nt);for(let de of[-.26,0,.26])t(Dt+de,Pt+.03,Ct+.31*vt,.075,.22,.11,lt);Gt%2===0&&(xt||mt||ot?v(Dt,Ct+vt*.38,Pt-.36):(i(Dt,Pt-.87,Ct+vt*.29,.14,.56,nt),t(Dt,Pt-1.11,Ct+vt*.29,.4,.48,.39,St)))}}if(ot){let vt=rt+ht+.14,Ct=[],Pt=[],Gt=[],Dt=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let de=1;de<Dt.length;de++)for(let le of[0,1])for(let je of[-1,1]){let Ye=Dt[de-1],Fe=Dt[de],ze=Ct.length/3,oe=(nn,on)=>[O+_*.5*nn[1]*(le?je:on),vt+nn[0],W+I*.5*nn[1]*(le?on:je)];for(let nn of[oe(Ye,-1),oe(Ye,1),oe(Fe,-1),oe(Fe,1)])Ct.push(...nn),Gt.push(nn[0]*.15,nn[2]*.15);let Ze=le?je===1:je===-1;Pt.push(...Ze?[ze,ze+2,ze+1,ze+1,ze+2,ze+3]:[ze,ze+1,ze+2,ze+1,ze+3,ze+2])}s(Ct,Pt,It,Gt);for(let de of[-1,1])t(O,vt-.03,W+de*I*.527,_*1.065,.16,.28,nt),t(O+de*_*.527,vt-.03,W,.28,.16,I*1.065,nt);i(O,vt+4.22,W,.27,.39,nt),i(O,vt+4.49,W,.13,.2,It)}else if(Re(O,W,_,I,rt+ht+.12,mt?3.48:P.monument?4.4:V?2.45:1.55,V||B?It:st?lt:ft,0,!!P.monument||st,!0),V||B){let vt=rt+ht+(mt?3.61:P.monument?4.78:V?1.87:1.27);P.monument&&t(O,vt-.92,W,_*.78,1.85,I*.68,at),Re(O,W,_*.82,I*(P.monument?.72:.62),vt,mt?2.57:V?3.25:1.64,It,0,!!P.monument)}if(V)for(let vt=0;vt<4;vt++)t(O,tt+.105+vt*.198,W+I/2+1.4-vt*.26,Math.min(_*.31,23),.24+vt*.15,.36,X)}let Vt=bh(he.galleries),re=(P,O)=>{for(let[W,_]of Object.entries(P))_.idx.length&&s(_.v,_.idx,W==="top"?O:W==="fascia"?nt:_t,_.uv)};for(let P of Vt.values()){let{x:O,z:W,r:_,carved:I,arms:F}=P;re(k0(P),I?lt:ft),t(O,3.43,W,2*_,.16,2*_,_t),I&&m.corner(O,W,_,F);for(let[V,B]of[[-1,0],[1,2]])for(let[st,tt]of[[-1,3],[1,1]]){if(F[B]||F[tt])continue;let rt=O+V*(_-.31),ot=W+st*(_-.31);I?m.column(rt,ot,3.36,W<-175):(i(rt,1.73,ot,.112,3.4,j),t(rt,.15,ot,.32,.28,.32,q))}}for(let P of he.galleries){let{x:O,z:W,a:_,b:I,w:F,pavilion:V,carved:B,L:st,trimStart:tt,trimEnd:rt}=wh(P,Vt);if(st<.56)continue;let ot=Math.atan2(W-I,_-O),mt=(_+O)/2,xt=(I+W)/2;re(B0({...P,x:O,z:W,a:_,b:I,L:st,trimStart:tt,trimEnd:rt}),B?lt:ft),t(mt,3.43,xt,st+(tt||rt?0:.04),.16,F*2+.37,_t,ot),B&&m.segment(O,W,_,I,F,3.35,{blush:O%2>1});for(let Et of[-1,1]){let vt=(F+.11)*Et;t(mt+Math.sin(ot)*vt,3.31,xt+Math.cos(ot)*vt,st+(tt||rt?0:.23),.17,.22,j,ot)}if(st<2.1)continue;let ht=Math.max(1,Math.ceil(st/(V?2.8:5.7)));for(let Et=0;Et<=ht;Et++){let vt=(Et+.07)/(ht+.14),Ct=O+(_-O)*vt,Pt=W+(I-W)*vt;if(B||t(Ct,3.32,Pt,.17,.21,F*2+.38,nt,ot),Et%2===0&&Et!==ht&&st>2.2){let Gt=1.77/st;v(Ct+(_-O)*Gt,Pt+(I-W)*Gt,3.35)}for(let Gt of[-1,1]){let Dt=(F+.11)*Gt,de=O+(_-O)*vt+Math.sin(ot)*Dt,le=W+(I-W)*vt+Math.cos(ot)*Dt;B?m.column(de,le,3.39,W<-175):(i(de,1.73,le,.112,3.4,j),t(de,.15,le,.32,.28,.32,q))}}}let te=he.umen,Mt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Z=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),$=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Ut=r("#c59756",a,.69);for(let P of he.walls.filter(O=>O.umen))ie(P.x,P.z,P.a,P.b,8.52,P.d,0,Mt),ie(P.x,P.z,P.a,P.b,.64,P.d+.3,-.025,q),ie(P.x,P.z,P.a,P.b,.115,P.d+.32,.62,X),ie(P.x,P.z,P.a,P.b,.34,P.d+.4,8.43,Jt);for(let P of te.portals){let O=P.axis==="z",W=O?te.base.d:te.wing.d,_=1.43,I=3.54,F=18,V=[],B=[],st=[],tt=(ot,mt,xt)=>[P.x+(O?ot:xt),mt,P.z+(O?xt:ot)],rt=(ot,mt,xt=!1)=>{let ht=V.length/3;for(let Et of ot)V.push(...Et),st.push(Et[O?0:2]/4.24,(xt?Et[O?2:0]:Et[1])/4.24);B.push(...mt?[ht,ht+2,ht+1,ht+1,ht+2,ht+3]:[ht,ht+1,ht+2,ht+1,ht+3,ht+2])};for(let ot=0;ot<F;ot++){let mt=-_*Math.cos(Math.PI*ot/F),xt=-_*Math.cos(Math.PI*(ot+1)/F),ht=I+Math.sqrt(Math.max(0,_*_-mt*mt)),Et=I+Math.sqrt(Math.max(0,_*_-xt*xt)),vt=W*.5;for(let Ct of[-1,1])rt([tt(mt,ht,Ct*vt),tt(xt,Et,Ct*vt),tt(mt,8.77,Ct*vt),tt(xt,8.77,Ct*vt)],Ct<0===O);rt([tt(mt,ht,-vt),tt(xt,Et,-vt),tt(mt,ht,vt),tt(xt,Et,vt)],!O,!0)}s(V,B,Mt,st);for(let ot of[-1,1]){let mt=ot*(W*.5+.011);for(let Et of[-1,1]){let vt=P.x+(O?Et*1.57:mt),Ct=P.z+(O?mt:Et*1.57);t(vt,1.8,Ct,.28,3.54,O?.23:.33,Z),t(vt,3.51,Ct,.39,.19,.39,X)}for(let Et=0;Et<15;Et++){let vt=(Et+.5)*Math.PI/15,Ct=_+.16,Pt=Ct*Math.cos(vt),Gt=I+Ct*Math.sin(vt),Dt=P.x+(O?Pt:mt),de=P.z+(O?mt:Pt);e(Dt,Gt,de,.312,.329,.205,Et===7?X:Z,O?0:-Math.PI/2,u,0,vt)}let xt=P.z+(O?mt*1.027:0),ht=P.x+(O?0:mt*1.03);for(let Et of[-2.4,2.4])t(ht+(O?Et:0),3.49,xt+(O?0:Et),.35,.48,.35,St),t(ht+(O?Et:0),3.77,xt+(O?0:Et),.46,.079,.46,nt)}p([P.x,P.z,O?0:Math.PI/2],{outer:!0,open:!0})}function pt(P,O,W,_,I,F=0,V=!1){let B=(rt,ot)=>[P+Math.cos(F)*rt+Math.sin(F)*ot,O-Math.sin(F)*rt+Math.cos(F)*ot],st=V?11:5,tt=V?5.3:3.85;t(P,I+.1,O,W+.7,.21,_+.55,q,F),t(P,I+tt+.035,O,W+.57,.21,_+.52,_t,F);for(let rt of[-1,1])for(let ot=0;ot<=st;ot++){let mt=(ot/st-.5)*W,[xt,ht]=B(mt,rt*_*.44);i(xt,I+tt*.5,ht,V?.21:.16,tt,$),t(xt,I+.17,ht,.66,.29,.66,X,F);let Et=rt*_*.453;if(ot===0)for(let[vt,Ct]of[[tt-.22,lt],[tt+.105,Ut],[tt+.28,nt]]){let[Pt,Gt]=B(0,Et);t(Pt,I+vt,Gt,W+.47,.135,.32,Ct,F)}for(let vt of[-.22,.22]){let[Ct,Pt]=B(mt+vt,rt*(_*.45+.09));t(Ct,I+tt-.38,Pt,.185,.34,.52,lt,F)}if(ot%2===1&&ot!==st||!V&&ot===2){let[vt,Ct]=B(mt+.77,rt*_*.44);t(vt,I+tt-1.11,Ct,.32,.49,.32,St,F),t(vt,I+tt-.815,Ct,.37,.09,.38,nt,F)}}if(Re(P,O,W,_,I+tt+.31,V?2.36:1.55,It,F,!0),V){t(P,I+tt+1.66,O,W*.82,1.68,_*.66,at,F),Re(P,O,W*.88,_*.73,I+tt+2.42,2.19,It,F,!0);let[rt,ot]=B(0,_*.47);t(rt,I+tt-.52,ot,4,.83,.31,lt,F),t(rt,I+tt-.52,ot+.17,3.44,.52,.06,Ut,F)}}pt(162,521,48.8,12.42,8.79,0,!0);for(let P of[122,202])pt(P,528,19.5,6.45,8.77,Math.PI/2),pt(P,543,12.1,10.48,8.77,0),Re(P,543,10.2,8.8,14.4,1.8,It,Math.PI/2,!0);let Nt=te.apron;for(let[P,O,W,_]of[[Nt.x0,529,Nt.x0,Nt.z1],[Nt.x1,529,Nt.x1,Nt.z1],[Nt.x0,Nt.z1,159.55,Nt.z1],[164.45,Nt.z1,Nt.x1,Nt.z1]])ie(P,O,W,_,.56,.47,-.29,q);for(let P of[442.3,460.7]){let O=124;for(let W of te.bridgeXs){let _=W===162?4.04:3.1;W-_>O&&H(O,P,W-_,P,.015),O=W+_}H(O,P,200,P,.015)}for(let P of[473,484,495,505])for(let O of[132.2,191.8])x(O,P);for(let P of he.gates){if(P.monument==="umen"){let W=P.axis==="x"?Math.PI/2:0;for(let _ of[-1,1])for(let I of[-1,1])d([P.x,P.z,W,I],_,{...P,distance:P.axis==="x"?3.69:7.7});continue}let O=P.axis==="x"?Math.PI/2:0;if(g(P.x,P.z,O,P.connected,{id:P.id,label:P.label,requires:P.requires||[]}),P.id==="taihe-gate"||P.id==="inner-gate"){t(P.x,4.52,P.z,23.5,.27,5.6,nt),Re(P.x,P.z,22.9,5,4.68,1.85,It);for(let W of[-9,-5,5,9])i(P.x+W,2.24,P.z-1.48,.18,4.43,j),t(P.x+W,3.55,P.z-1.5,.38,.48,.37,St)}if(P.perimeter){let W=P.axis==="x",_=W?13:15;Re(P.x,P.z,_,7.2,12.25,2.1,It,O),t(P.x,7.699,P.z,W?5.55:_-.9,2.1,W?_-.9:5.55,at);for(let I of[-1,1])for(let F of[-1,1]){let V=P.x+(W?F*2.83:I*5.28),B=P.z+(W?I*5.28:F*2.83);i(V,A+1.71,B,.22,3.45,j)}}}for(let{x:P,z:O,face:W,id:_,kind:I}of he.doors)d([P,O+(W==="s"?.42:-.42),W==="s"?0:Math.PI,1],1,{id:_,privateFacade:I==="ladies"||_?.startsWith("queen-mother")});let Tt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],gt=r("#586745",null,.94),Bt=r("#76625a",o,.9);function fe(P,O,W,_){i(P,W*.5,O,.026,W,gt);for(let I=0;I<5;I++){let F=I*Math.PI*.4;e(P+Math.cos(F)*_*.45,W+Math.sin(F)*_*.2,O+Math.sin(F)*_*.45,_*.49,_*.39,_*.47,Tt[I%3],F,D,.19,.11)}e(P,W,O,_*.26,_*.24,_*.27,X,0,D)}for(let P of he.ladiesDecor.benches){let{x:O,z:W,w:_,d:I}=P;t(O,.49,W,_,.16,I+.18,X);for(let F of[-1,1])t(O+F*(_*.5-.34),.231,W,.43,.45,I,q)}for(let{x:P,z:O,kind:W,n:_}of he.ladiesDecor.plots){if(W==="bamboo")for(let I=0;I<14;I++){let F=2.399*I,V=.21+1.63*Math.sqrt(I/14),B=P+Math.cos(F)*V,st=O+Math.sin(F)*V*.77,tt=1.86+I%5*.24;i(B,tt*.5,st,.038,tt,gt);for(let rt=0;rt<4;rt++){let ot=F+rt*1.73,mt=tt*(.51+.115*rt);e(B+Math.cos(ot)*.21,mt,st+Math.sin(ot)*.21,.56,.052,.18,gt,ot,D,.12,.19)}}else if(W==="peony"||W==="pavilion")for(let I=0;I<10;I++){let F=2.399*I,V=.45+.21*I,B=P+Math.cos(F)*V,st=O+Math.sin(F)*V*.67;e(B,.24,st,.47,.45,.39,gt,F,D),fe(B,st,.52+I%3*.07,.23)}if(W!=="pond")for(let I of[-1,1]){let F=P+I*2.85,V=O+1.93;i(F,.24,V,.29,.45,Bt),i(F,.45,V,.34,.11,q),fe(F,V,.79,.27)}}for(let[P,O]of he.rockeries.entries()){let W=P%3===0?X:q;e(O.x,O.h*.42,O.z,O.r,O.h,O.r*.82,W,P*1.12,D,.19,.15);for(let _=0;_<3;_++){let I=P+_*2.39,F=O.r*(_*.16+.32);e(O.x+Math.cos(I)*O.r*.48,O.h*(.19+_*.105),O.z+Math.sin(I)*O.r*.42,F,O.h*(.47+_*.055),F*.77,W,I,D,.17,-.28)}}for(let[P,O]of he.trees.entries())if(L.push([O.x,O.z,4.35*O.s+P%5*.24,P]),P%4===0)for(let W=0;W<3;W++){let _=W*2.39+P,I=.37+W*.29;e(O.x+Math.cos(_)*1.24,.15+I*.21,O.z+Math.sin(_)*1.24,I,.29+I*.3,I*.82,q,_,D,.19,.12)}for(let[P,O]of he.lanterns)x(P,O);let Ae=r("#99704f",a,.88),se=r("#624634",a,.93),In=r("#95654b",o,.9),pn=r("#6c796d",o,.82),Yi=r("#9a8b69",null,.94),Si=r("#665747",null,.92);function qe(P,O,W,_=.84,I=.6,F=.53){t(P,W+F/2,O,_,F,I,Ae);for(let V of[-1,1])t(P+V*_*.383,W+F*.51,O,.09,F+.04,I+.045,se),t(P,W+F+.018,O+V*I*.37,_+.04,.047,.096,se);for(let V of[-1,0,1])t(P+V*_*.21,W+F*.52,O+I*.501,.014,F*.92,.012,se)}function bi(P,O,W=1,_=In){let I=[.64,.81,.95,1,.95,.77,.48,.52];for(let F=0;F<I.length;F++)i(P,W*(.064+F*.113),O,I[F]*.32*W,.124*W,F===I.length-1?se:_);i(P,W*.876,O,.122*W,.025,$t)}function ui(P,O,W,_=.76){e(P,_*.38,O,_,_*.8,_*.8,Yi,W,D,.1,.11),i(P,_*.71,O,.146*_,.11,Si)}function fi(P,O,W,_){t(P,.52,O,W,.16,_,Zi);for(let I of[-1,1])t(P+I*(W*.5-.24),.232,O,.23,.47,_*.79,se)}let Zi=r("#77543d",a,.81);function zr(P,O){t(P,.6,O,2.1,.19,1.18,Ae),t(P,.45,O,.34,.19,1.68,se);for(let W of[-1,1]){let _=O+W*.75;i(P,.44,_,.49,.14,se,"z"),i(P,.44,_+W*.08,.37,.075,Ae,"z");for(let I=0;I<6;I++)e(P,.44,_+W*.13,.065,.66,.067,se,0,u,0,I*Math.PI/6);i(P,.44,_+W*.15,.107,.081,Ut,"z"),t(P+.93,.69,O+W*.34,2.85,.075,.09,se)}qe(P-.62,O,.71,.64,.56,.47)}for(let{kind:P,x:O,z:W}of he.serviceProps)if(P==="cargo"||P==="food"){qe(O-1.42,W-.59,0,1.17,.82,.62),qe(O-.21,W-.52,0,.98,.79,.51),qe(O-1.45,W-.59,.62,.75,.66,.47);for(let _=0;_<3;_++)ui(O+_*.56,W+.55,_*.71,.81-.07*_);P==="food"&&(bi(O+1.6,W-.61,.91,pn),bi(O+2.25,W-.47,.65),ui(O+1.6,W+.57,1.32,.68))}else if(P==="jar"){let _=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let I=0;I<_.length;I++){let[F,V,B]=_[I];bi(O+F,W+V,B,I%3?In:pn)}for(let I of[-2.27,2.24])qe(O+I,W+.65,0,.64,.61,.41)}else if(P==="cart")zr(O,W),ui(O-1.68,W+.71,.81,.79),ui(O-2.27,W+.63,.36,.78);else if(P==="records")fi(O,W,3.8,1.01),qe(O-1.13,W,.6,.84,.69,.32),qe(O+.21,W,.6,.91,.72,.28),ui(O+1.18,W,.12,.58),t(O,.5,W-1.18,4.2,.15,.37,se);else if(P==="timber"){for(let _=0;_<8;_++)t(O+_%2*.11,.22+Math.floor(_/2)*.135,W-1.04+_%2*.26,4.45,.133,.24,Ae);for(let _ of[-1,1])t(O+_*1.45,.13,W-.88,.22,.21,.77,se);fi(O,W+.69,3.8,.66)}else if(P==="workbench"){fi(O,W,4.65,.91),t(O-1.3,.65,W-.16,1.75,.083,.32,Ae),qe(O+.82,W,.61,.68,.54,.27);for(let _ of[-2.42,2.32])ui(O+_,W+.71,_,.72)}else fi(O-.22,W-.59,4.4,.74),fi(O-.22,W+.51,4.4,.74),qe(O+2.5,W,0,.68,.58,.4);let wi=r("#756345",null,.65,.38);for(let{x:P,z:O,r:W}of he.formal.ritualObjects){t(P,.133,O,W*1.72,.24,W*1.71,X);for(let _=0;_<3;_++){let I=_*Math.PI*2/3;i(P+Math.cos(I)*W*.38,.396,O+Math.sin(I)*W*.38,.087,.52,wi)}for(let _=0;_<7;_++){let I=.55+_*.118,F=W*(.44+.4*Math.sin(_/6*Math.PI*.66));i(P,I,O,F,.133,wi)}i(P,1.345,O,W*.77,.125,wi),i(P,1.426,O,W*.55,.079,$t)}let xs=[];for(let P of he.water){let{b:O,id:W}=P,_=O.x1-O.x0,I=O.z1-O.z0,F=(O.x0+O.x1)/2,V=(O.z0+O.z1)/2;if(W.endsWith(":pond")){let B=_/2,st=I/2;ee([O],[],-.57,qt),xs.push(R(G,{x:F,z:V,rx:B,rz:st,y:-.18,clusters:[[-B*.65,-st*.54,.76,0],[B*.48,st*.5,.69,1]],lanes:[[0,0,B*.57,st*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[tt,rt,ot,mt]of[[O.x0,O.z0,O.x1,O.z0],[O.x0,O.z1,O.x1,O.z1],[O.x0,O.z0,O.x0,O.z1],[O.x1,O.z0,O.x1,O.z1]])ie(tt,rt,ot,mt,.13,.24,-.05,X)}else if(ee([O],[],-.34,qt),W==="bridges")for(let B of[O.z0,O.z1])ie(O.x0,B,O.x1,B,.38,.32,-.28,q)}for(let[P,O,W,_]of he.borderWater){let I=P===W,F=I?183:162;I?(ie(P,O,W,F-2.38,.29,.45,-.04,q),ie(W,F+2.38,W,_,.29,.45,-.04,q)):(ie(P,O,F-2.38,_,.29,.45,-.04,q),ie(F+2.38,_,W,_,.29,.45,-.04,q))}let{x0:Ji,x1:_s,z0:vs,z1:ys}=he.playable;for(let[P,O,W,_]of[[Ji,vs,_s,vs],[_s,vs,_s,ys],[Ji,ys,_s,ys],[Ji,vs,Ji,ys]]){ie(P,O,W,_,.47,.59,-.04,q);let I=Math.ceil(Math.hypot(W-P,_-O)/8);for(let F=0;F<=I;F++){let V=F/I,B=P+(W-P)*V,st=O+(_-O)*V;t(B,.33,st,.52,.73,.52,X)}ie(P,O,W,_,.095,.24,.68,X)}for(let{b:P,axis:O,overMoat:W,id:_}of he.bridges){let I=(P.x0+P.x1)/2,F=(P.z0+P.z1)/2,V=P.x1-P.x0,B=P.z1-P.z0;t(I,-.17,F,V,.36,B,q),ee([P],[],.023,N);for(let st of[-1,1])if(O==="z"){let tt=I+st*(V*.5-.14),rt=_.startsWith("golden-water-");ie(tt,P.z0,tt,P.z1,rt?.145:.12,rt?.24:.17,.57,X),rt&&ie(tt,P.z0,tt,P.z1,.16,.28,.05,Z);let ot=W?Math.ceil(B/2.5):rt?11:7;for(let mt=0;mt<ot;mt++){let xt=P.z0+(mt+.5)*B/ot;t(tt,.287,xt,rt?.26:.22,.58,rt?.24:.22,X),rt&&(t(tt,.695,xt,.3,.15,.29,X),(mt===0||mt===ot-1)&&(t(tt,.52,xt,.39,1.05,.4,q),i(tt,1.1,xt,.18,.2,X)))}}else{let tt=F+st*(B*.5-.13);ie(P.x0,tt,P.x1,tt,.12,.17,.57,X);let rt=W?Math.ceil(V/2.5):7;for(let ot=0;ot<rt;ot++)t(P.x0+(ot+.5)*V/rt,.28,tt,.22,.57,.22,X)}}return xs}var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),$e=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Qy={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},V0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function H0(n,t){if(!$e(hn.bounds,n,t)&&!$e(V0,n,t)||n<10.58&&!$e(V0,n,t)||hn.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=hn.bridges.find(s=>$e(s,n,t));if(e)return{id:e.id,surface:"bridge"};if($e(Qy,n,t))return null;let i=hn.lawns.find(s=>$e(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function qs(n,t){let e=hn.bridges.find(s=>$e(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var bn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Nh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=bn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var vn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Fh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=vn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Ar={x:60.39,z:-61.95,r:1.88},en=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Ar,columns:Array.from({length:6},(n,t)=>[Ar.x+Math.cos(t*Math.PI/3+Math.PI/6)*Ar.r,Ar.z+Math.sin(t*Math.PI/3+Math.PI/6)*Ar.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function ld(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-u*f))}return i}function Oh(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=en;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-Ar.x,t-Ar.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>ld(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var W0=en.eastGate,Qn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:W0.z-1.11,z1:W0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Io=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Bh(n,t){let e=Qn,i=e.bridge;if(!Io(e.bounds,n,t))return Io(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!Io(e.approach,e.approach.x1,t))return null;if(Io(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Io({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>ld(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Cr(n,t){let e=Qn.bridge;if(!Io(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var tM=Qn.eastGate,Y0=94.46,Z0=97.42,hd=-82.52,X0=-64.22,q0=(Y0+Z0)/2,Rr=Object.freeze({entry:tM,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:hd+.12,z1:X0-.12}],frame:{west:Y0,east:Z0,north:hd,south:X0,center:q0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:q0,z:hd,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function kh(n,t){let e=Rr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Xe=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),On=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Bn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function Ys(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let p=Math.sign(o-l);return Xe(r-i,r+i,Math.min(l-p*u,o+p*f),Math.max(l-p*u,o+p*f))}let g=Math.sign(r-c);return Xe(Math.min(c-g*u,r+g*f),Math.max(c-g*u,r+g*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var Gh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Xe(16.7,48.2,-.68,17.92),gates:[On("n",26.92),On("e",4.25),On("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Xe(18.14,23.93,1.3,7.85),Xe(35.35,45.55,1.12,3),Xe(33.8,45.55,6.35,9.2)],trees:[Bn(20.3,5.08,1),Bn(38.57,2,2),Bn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Xe(19.2,31.72,10,16.62),door:On("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Xe(36.03,45.51,11.02,16.53),door:On("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Xe(9.84,40.02,-43.96,-25.34),gates:[On("s",18.25),On("e",-36.73),On("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Xe(11.98,15.92,-32.95,-26.96),Xe(21.05,28.42,-32.67,-27.14),Xe(33,38.67,-34.51,-27.22),Xe(27.5,35.86,-42.42,-38.76)],trees:[Bn(13.71,-29.3,3),Bn(26.45,-29.53,0),Bn(35.29,-31.32,2),Bn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Xe(11.53,25.24,-42.35,-34.62),door:On("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Xe(68.22,93.49,-49.76,-11.72),gates:[On("w",-17.44),On("w",-36.73),On("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Xe(70.14,76.37,-48.12,-39.42),Xe(79.8,91.74,-47.62,-38.86),Xe(69.53,72.19,-32.22,-22.05),Xe(80.04,91.09,-18.96,-13.02)],trees:[Bn(72.57,-44.12,1),Bn(87.87,-43.83,0),Bn(70.69,-27.49,4),Bn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Xe(79.03,91.63,-29.82,-20.3),door:On("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Xe(53.03,100.29,-94.76,-85.35),gates:[On("s",54.34),On("s",95.94),On("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Xe(57.28,69.94,-93.47,-90.96),Xe(79.25,92.89,-93.47,-90.96),Xe(61.35,71.22,-88.16,-86.29),Xe(78.81,91.72,-88.16,-86.29)],trees:[Bn(60.32,-92.05,4),Bn(67.59,-92.07,0),Bn(82.57,-92.06,2),Bn(90.03,-92.03,3),Bn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],ud=[Ys("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Ys("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Ys("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Ys("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Ys("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Ys("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Ys("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Ys("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Vh=Object.freeze({courts:Gh,links:ud}),fd=Object.fromEntries([...Gh,...ud,...Gh.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),J0=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),eM=(n,t,e)=>n==="w"||n==="e"?e:t,$0=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(eM(n,e,i)-t.axis)<1.13;function Hh(n,t){for(let e of ud)if(e.arms.some(i=>$e(i,n,t)))return{id:e.id,surface:"stone"};for(let e of Gh){let i=e.bounds;if($e(i,n,t)){if(J0(i,n,t,.32).some(s=>!e.gates.some(r=>$0(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if($e(Xe(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!J0(r,n,t,.21).every(a=>$0(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>$e(s,n,t))?"grass":"stone"}}}return null}var kn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),ec=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Ir=2.16,nM=ec.slice(1).map(([n,t],e)=>{let[i,s]=ec[e],r=e===0?.34:Ir,o=e===ec.length-2?.34:Ir;if(n===i){let c=Math.sign(t-s);return kn(n-Ir,n+Ir,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return kn(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-Ir,t+Ir)}),dd=kn(240.13,258.53,-104.05,-91.35),iM=kn(241.37,257.24,-112.24,-103.98),sM=kn(240.94,258.05,-107.08,-103.98),Xh=kn(252.56,257.86,-112.33,-107.08),Wh=249.34,tc=254.48,rM=[{id:"juniorRoomWest",x:243.68,bounds:kn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:kn(246.43,252.56,-112.33,-107.08)}],ti=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),oM=1.51,Po=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:oM,arms:[kn(258.18,275.51,-102.51,-99.49),kn(272.49,275.51,-114.34,-99.49)],bounds:kn(260,285,-134,-114),lawns:[kn(261.12,269.02,-126.44,-115.6),kn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function aM(n,t){let e=Po;if(e.arms.some(s=>$e(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!$e(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>$e(s,n,t))?"grass":"stone"}}var ps=Object.freeze({line:ec,arms:nM,w:Ir,court:dd,room:Xh,threshold:tc,gallery:sM,courtyardEntry:Wh,adjacentRooms:rM,lawns:[kn(241.66,246.31,-101.98,-94.48),kn(252.03,257.07,-102.72,-101.78),kn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ti("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ti("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ti("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ti("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ti("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ti("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ti("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ti("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ti("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ti("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ti("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Wh,dd.z0,"z",1),{...ti("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",tc,Xh.z1,"z",0),portal:"quarters"},ti("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ti("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...ec,[244.7,-95.12],[249.34,-99.7],[Wh,dd.z0],[Wh,-105.65],[tc,-105.65],[tc,Xh.z1]]});function nc(n,t){let e=ps;if(e.arms.some(r=>$e(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return $e(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:$e(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Po.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>$e(r,n,t))?"grass":"stone"}:aM(n,t)}function K0(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!$e(iM,t,e)&&!$e(Xh,t,e)?null:!nc(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:tc,z:-105.74,yaw:0,pitch:-.04}:null}function qh(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function j0(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var ic={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:bn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:bn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:vn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:en.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:en.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Rr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[bn.entries.toCourt.x,0,bn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[vn.entry.x,0,vn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[en.entry.x,0,en.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[en.eastGate.x,0,en.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Rr.entry.x,0,Rr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},cM=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,pd=H0;var Yh=(n,t,e)=>qs(n,t)+Cr(n,t)+N0(n,t,e);function Zs(n,t,e){return e===!0?qi(n,t)!==null:e===!1&&td(n,t)&&(qi(n,t)??0)>.19?!1:!!nc(n,t)||!!Hh(n,t)||!!kh(n,t)||!!Bh(n,t)||!!Oh(n,t)||!!Fh(n,t)||!!Nh(n,t)||!!pd(n,t)||ic.rooms.gallery.walkable.some(i=>cM(i,n,t))||!!Uh(n,t,!0,e)}function Q0(n,t,e,i,s=()=>!0,r=!1){function o(a,c){let l=qi(a,c),u=r?qi(n,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){n=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&td(a,c)){n=a,t=c,r=!0;return}Zs(a,c,!1)&&s(a,c)&&(n=a,t=c,r=!1)}return o(n+e,t),o(n,t+i),[n,t,r]}function tg(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function eg(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var ng={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function ig(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<ng.z0||t>ng.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function lM(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ms=(n,t={})=>new hr({color:n,roughness:.84,...t});function Pr(n,t,e,i){let s=new We;return s.setIndex(t),s.setAttribute("position",new me(n,3)),i&&s.setAttribute("color",new me(i,3)),s.computeVertexNormals(),new be(s,e)}function sg(n={}){let t=new Dn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new ue(n.base??"#f4dec2"),c=new ue(n.spots??"#e57432"),l=new ue("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[m,d,E]=e[x],M=v/o*Math.PI*2;i.push(m,Math.cos(M)*d,Math.sin(M)*E);let S=4;for(let[L,D,T,w]of u){let N=Math.atan2(Math.sin(M-D),Math.cos(M-D));S=Math.min(S,Math.hypot((m-L)/T,N/w)+Math.sin(M*7+m*51)*.066+Math.cos(M*4-m*28)*.06)}let G=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(m*193+Math.sin(M*7)*.49)*Math.sin(M*51+m*66);if(G.multiplyScalar(.98+.053*R),m>.19&&m<.25&&Math.cos(M)>.94&&G.lerp(l,.2),r.push(G.r,G.g,G.b),x){let L=(x-1)*o+v,D=(x-1)*o+(v+1)%o;s.push(L,L+o,D,D,L+o,D+o)}}let f=Pr(i,s,ms("#fff",{vertexColors:!0,side:cn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let g=ms("#d6a177",{side:cn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new Dn;p.position.x=-.37,p.add(Pr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(p);for(let x of[-1,1]){let v=Pr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(v);let m=new be(new Vi(.016,10,7),ms("#31211d",{roughness:.57}));m.position.set(.248,.038,x*.081),t.add(m)}return t.add(Pr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:p}}function rg(n,t,e){let i=new Dn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new ue(e%2?"#3e623d":"#557747"),f=new ue("#87a36e"),g=new ue("#7d7250"),p=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let m=x/l,d=t+a+p*v/c,E=n*m*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),M=.004+.012*m*m*Math.sin(v*.25)-.004*m;s.push(Math.cos(d)*E,M,Math.sin(d)*E);let S=u.clone().lerp(g,m**8*.27),G=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+m*.47)),30)*(.4+m*.6);if(S.lerp(f,G*.27+Math.sin(v*.3+m*7)**2*.093),o.push(S.r,S.g,S.b),x&&v){let R=x*(c+1)+v,L=(x-1)*(c+1)+v;r.push(L-1,L,R-1,L,R,R-1)}}return i.add(Pr(s,r,ms("#fff",{vertexColors:!0,side:cn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function og(n="#d68698"){let t=new Dn,e=new Dn,i=ms("#fff",{vertexColors:!0,side:cn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=ms("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new be(new Vi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,f=.018+.009*(l%3),g=new be(new Vi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*f,.067+.004*(l%3),Math.cos(u)*f),e.add(g)}let o=new ue("#f6e5cb"),a=new ue(n),c=new ue("#e9b69f");for(let[l,u,f,g,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],m=[];for(let M=0;M<l;M++){let S=p+M/l*Math.PI*2+.046*Math.sin(M*2.3),G=x.length/3,R=Math.cos(S),L=Math.sin(S),D=1+.088*Math.sin(M*2.41);for(let T=0;T<=12;T++){let w=T/12,N=.025+u*w*D,q=f*(.036+.964*Math.sin(Math.PI*w)**.73);for(let X=0;X<=6;X++){let Q=X/6*2-1,at=.017+g*w**1.18+Q*Q*.021*Math.sin(w*Math.PI)-.017*Math.pow(w,6);x.push(R*N-L*q*Q,at,L*N+R*q*Q);let j=Math.exp(-Q*Q*62)*.07,ft=o.clone().lerp(c,(1-w)**3*.52).lerp(a,.06+.4*Math.pow(w,2.1)+Math.abs(Q)**3*.25+j);if(m.push(ft.r,ft.g,ft.b),T&&X){let nt=G+T*7+X,_t=nt-7;v.push(_t-1,_t,nt-1,_t,nt,nt-1)}}}}e.add(Pr(x,v,i,m))}return t.add(e),t}function hM(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new Cn(i);o.colorSpace=Ne,o.minFilter=Wi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,f,g],p)=>{let x=new be(new Wn(f,g),new Hn({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(p-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(u?0:Math.sin(l*.00115+f*.79)*.022)}}function ag(n,t,e,i,s,r,o){let a=new be(t(),ms("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new be(t(),ms("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function cg(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;ag(n,()=>new Wn(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=hM(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,x,v,m],d)=>{let E=rg(v,m,d);return E.position.set(p,o+.012,x),n.add(E),E}),u=og();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:f,tail:g}=sg();return n.add(f),p=>{let x=p===null,v=p??0,m=lM(v,x);f.position.set(m.x,m.y,m.z),f.rotation.y=m.yaw,g.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let d=0;d<l.length;d++)l[d].position.y=o+.013+(x?0:Math.sin(v*.0012+d)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function Zh(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:f}=t;ag(n,()=>{let R=l?new va(1,72):new Wn(2,2);return R.scale(o,a,1),R},s,r,c,e,i);let p=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[R,L]of p)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<p.length;R++){let L=2*R,D=2*((R+1)%p.length);v.push(L,L+1,D,D,L+1,D+1)}let m=Pr(x,v,ms("#3c4642",{side:cn,emissive:"#122326",emissiveIntensity:.31}));n.add(m);let d=[],E=[],M=[];for(let[R,L]of u.entries()){let[D,T,w,N]=L;for(let[X,Q]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[at,j,ft]=Q,nt=rg(ft*w,1.3*(R+X),R+X);nt.position.set(s+D+at*w,c+.012,r+T+j*w),n.add(nt),d.push(nt)}let q=og(N);q.scale.setScalar(w),q.position.set(s+D,c+.035,r+T),n.add(q),E.push(q)}let S=new Aa(.91,1,44);for(let[R,L]of f.entries()){let D=sg(R%2?{base:"#e4b466",spots:"#c75d38"}:{});D.fish.scale.setScalar(L[4]),n.add(D.fish);let T=new be(S,new Hn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:cn}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,n.add(T),M.push({...D,lane:L,wake:T})}let G=!1;return(R,L=s,D=r)=>{if(G&&Math.hypot(L-s,D-r)>34)return;G=!0;let T=R===null,w=R??0;for(let[N,{fish:q,tail:X,wake:Q,lane:at}]of M.entries()){let[j,ft,nt,_t,At,It,Ht]=at,$t=It+w*Ht,lt=Math.cos($t),St=Math.sin($t);q.position.set(s+j+nt*lt,c-.133+Math.sin($t*2)*.012,r+ft+_t*St),q.rotation.y=Math.atan2(-_t*lt,-nt*St),X.rotation.y=T?.08:Math.sin(w*.0069+N*1.1)*.29;let Wt=(w*7e-4+N*.37)%1;Q.position.x=q.position.x,Q.position.z=q.position.z,Q.scale.setScalar((.12+.22*Wt)*At),Q.material.opacity=(1-Wt)*.19}for(let[N,q]of d.entries())q.position.y=c+.013+(T?0:Math.sin(w*.0012+N)*.005);for(let[N,q]of E.entries())q.position.y=c+.035+(T?0:Math.sin(w*.00135+N*.7)*.006)}}var wn=n=>document.getElementById(n),gs=wn("view"),ei=wn("walk"),Lr=wn("guide"),hi=wn("stick"),md=wn("portal"),lg=wn("enter"),Jh=matchMedia("(prefers-reduced-motion: reduce)").matches,yn;try{yn=new Mh({canvas:gs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{wn("unsupported").hidden=!1,wn("controls").hidden=!0,wn("help").hidden=!0,hi.style.display="none"}if(yn)try{uM()}catch(n){wn("unsupported").hidden=!1,wn("controls").hidden=!0,wn("help").hidden=!0,hi.style.display="none",console.error(n)}function uM(){let n=new ga;n.background=new ue("#425064"),n.fog=new ma("#425064",.0265);let t=new An(65,1,.065,70);t.rotation.order="YXZ",yn.outputColorSpace=Ne,yn.toneMapping=Ul,yn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(yn.shadowMap.enabled=!0,yn.shadowMap.type=Al);let i=()=>{let h=ei.clientWidth,y=ei.clientHeight;!h||!y||(t.aspect=h/y,t.fov=h<y?74:61,t.updateProjectionMatrix(),yn.setPixelRatio(Math.min(devicePixelRatio,h<y?1.5:1.55)),yn.setSize(h,y,!1))};addEventListener("resize",i),i();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let y=document.createElement("canvas");y.width=y.height=256;let b=y.getContext("2d");if(h==="wood"){b.fillStyle="#98644d",b.fillRect(0,0,256,256);for(let z=0;z<520;z++){let U=s(z)*256,k=s(z+100)*256;b.strokeStyle=z%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",b.lineWidth=.25+s(z+65)*1.25,b.beginPath(),b.moveTo(U,k),b.bezierCurveTo(U-3,k+50,U+4,k+125,U-1,k+210),b.stroke()}for(let z=0;z<3800;z++)b.fillStyle=z%2?"#25140b0d":"#fff0c20c",b.fillRect(s(z+1e3)*256,s(z+1943)*256,s(z+19)*5+1,s(z+83)*2+1)}else if(h==="stone"){b.fillStyle="#8c8a83",b.fillRect(0,0,256,256);for(let z=0;z<7e3;z++){let U=s(z+583)*.1;b.fillStyle=z%2?"rgba(25,27,34,"+U+")":"rgba(255,235,204,"+U+")";let k=1+s(z+443)*5;b.fillRect(s(z+1e3)*256,s(z+1943)*256,k,k*.77)}for(let z=0;z<14;z++){let U=b.createRadialGradient(s(z+14)*256,s(z+21)*256,0,s(z+14)*256,s(z+21)*256,45);U.addColorStop(0,z%2?"#f7dab821":"#181f2a2a"),U.addColorStop(1,"#71666f00"),b.fillStyle=U,b.fillRect(0,0,256,256)}}else{let z=b.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),z.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),z.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),b.fillStyle=z,b.fillRect(0,0,256,256)}let C=new Cn(y);return C.colorSpace=Ne,C.wrapS=C.wrapT=xi,C.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy()),C}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new fr,f=0;ei.dataset.artCount="0";function g(){e&&(yn.shadowMap.needsUpdate=!0),ei.dataset.artCount=String(++f)}function p(h,y,{bump:b=0,repeatX:C=1,repeatY:z=1}={}){return u.load("textures/"+h,U=>{U.colorSpace=Ne,U.wrapS=U.wrapT=xi,U.repeat.set(C,z),U.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());for(let k of y)k.map=U,b>0&&(k.bumpMap=U,k.bumpScale=b),k.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let y=h.getContext("2d"),b=y.createRadialGradient(63,132,5,63,132,132);b.addColorStop(0,"#fff2cb"),b.addColorStop(.44,"#eec18b"),b.addColorStop(.78,"#b27650"),b.addColorStop(1,"#754027"),y.fillStyle=b,y.fillRect(0,0,128,256);for(let z=0;z<3900;z++)y.fillStyle=z%3?"#5e3a221d":"#fff4d818",y.fillRect(s(z+700)*128,s(z+21)*256,.6+s(z+38)*1.3,1+s(z+447)*5);let C=new Cn(h);return C.colorSpace=Ne,C.wrapS=xi,C}let v=document.createElement("canvas");v.width=1024,v.height=512;let m=v.getContext("2d"),d=m.createLinearGradient(0,0,0,512);for(let[h,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])d.addColorStop(h,y);m.fillStyle=d,m.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let y=s(h+518)*1024,b=165+s(h+701)*100,C=12+s(h+629)*84,z=m.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),z.addColorStop(1,"#51596400"),m.save(),m.translate(y,b),m.scale(C,3+s(h+859)*7),m.fillStyle=z,m.fillRect(-1,-1,2,2),m.restore()}let E=new Cn(v);E.colorSpace=Ne,E.mapping=go,n.background=E;let M=(h,y=null,b=.76,C=0,z={})=>new hr({color:h,map:y,roughness:b,metalness:C,...z}),S=M("#d6b3ab",o,.47),G=M("#e0b7a0",o,.54),R=M("#66504a",o,.57),L=M("#d7b092",o,.49),D=M("#58483b",o,.61),T=M("#91735b",o,.59),w=M("#427575",o,.73),N=M("#3d515e",o),q=M("#748d6a",o,.75),X=M("#cf9849",null,.51,.32),Q=M("#5d513d",null,.44,.49),at=M("#c4bcb0",a,.73),j=M("#9f9690",a,.74),ft=M("#8e7770",a,.89),nt=document.createElement("canvas");nt.width=nt.height=512;let _t=nt.getContext("2d");_t.fillStyle="#a5a29a",_t.fillRect(0,0,512,512),_t.globalAlpha=.34,_t.drawImage(a.image,0,0,512,512),_t.globalAlpha=1;for(let h=0;h<24;h++){let y=s(h+307)*512,b=s(h+408)*512,C=22+s(h+587)*65,z=_t.createRadialGradient(y,b,0,y,b,C);z.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),z.addColorStop(1,"#00000000"),_t.fillStyle=z,_t.fillRect(y-C,b-C,C*2,C*2)}for(let h=0;h<4;h++){let y=h*128,b=h%2?128:0;for(let C=-1;C<2;C++){let z=C*256+b,U=h*2+(C+2)%2+2e3;_t.fillStyle=s(U)>.5?"#d9d3c712":"#635f5816",_t.fillRect(z,y,256,128),_t.fillStyle="#46423b34",_t.fillRect(z,y,256,2),_t.fillRect(z,y,2,128),_t.fillStyle="#e7ded124",_t.fillRect(z,y+2,256,1),_t.fillRect(z+2,y,1,128)}}let At=new Cn(nt);At.colorSpace=Ne,At.wrapS=At.wrapT=xi,At.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let It=M("#c6c1b6",At,.94),Ht=M("#bcb7aa",At,.92),$t=[],lt=[];function St(h,y,b=It,C=null){let z=new We,U=C||[];if(!C)for(let et=0;et<h.length;et+=3)U.push(h[et]/4.24,-h[et+2]/4.24);z.setIndex(y),z.setAttribute("position",new me(h,3)),z.setAttribute("uv",new me(U,2)),z.computeVertexNormals();let k=new be(z,b);k.receiveShadow=e,n.add(k)}function Wt(){let h=[],y=[];for(let b of Qa($t,lt)){let C=h.length/3,z=.004;h.push(b.x0,z,b.z0,b.x0,z,b.z1,b.x1,z,b.z0,b.x1,z,b.z1),y.push(C,C+1,C+2,C+1,C+3,C+2)}St(h,y)}function Rt(h,y){let b=[],C=[];for(let U=0;U<=32;U++){let k=h.x0+(h.x1-h.x0)*U/32,et=(h.z0+h.z1)/2,Y=y(k,et)+.032;if(b.push(k,Y,h.z0,k,Y,h.z1),U){let ct=U*2;C.push(ct-2,ct-1,ct,ct-1,ct+1,ct)}}St(b,C,Ht)}let qt=M("#777878",a,.84),ee=M("#777d80",a,.86),jt=document.createElement("canvas");jt.width=jt.height=256;let Se=jt.getContext("2d");Se.fillStyle="#46533b",Se.fillRect(0,0,256,256);for(let h=0;h<26;h++){let y=s(h+871)*256,b=s(h+187)*256,C=21+s(h+31)*26,z=Se.createRadialGradient(y,b,0,y,b,C);z.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),z.addColorStop(1,"#0000"),Se.fillStyle=z,Se.fillRect(y-C,b-C,C*2,C*2)}for(let h=0;h<3600;h++){let y=s(h+100)*256,b=s(h+1387)*256;Se.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Se.lineWidth=.6+s(h+57)*.8,Se.beginPath(),Se.moveTo(y,b),Se.lineTo(y+s(h+11)*3-1.6,b+s(h+576)*3.9),Se.stroke()}let Ce=new Cn(jt);Ce.colorSpace=Ne,Ce.wrapS=Ce.wrapT=xi,Ce.repeat.set(3.1,2.4),Ce.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let ve=M("#aab78e",Ce,1),J=x(),ie=M("#b9a184",J,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:J}),Ie=M("#e9c78e",J,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:J}),Ee=M("#f3d9b8",null,.52,.09),Zt=M("#f4d0a6",null,.62,.08),ge=M("#e5b97c",null,.53,.13);p("lacquer.webp",[S,G,L],{bump:.02}),p("stone.webp",[at,j],{bump:.019}),p("plaster.webp",[ft],{bump:.014}),p("filigree.webp",[Ee,ge,Zt],{bump:.01});let Qt=M("#843a2b",null,.88),xe=M("#813d42",o,.88),Re=M("#af8852",null,.62,.18),H=M("#343e46",null,.83),A=M("#6e6445",null,.79),it=new Ns(1,1,1),yt=new ri(1,1,1,16),bt=new Vi(1,16,10),dt=new Wn(1,1),Jt=new ri(.226,.315,1,6),zt=new ri(.245,.224,1,6),Yt=new ri(.208,.177,.455,6),Kt=[],wt=[],Vt=[],re=[],te=[];function Mt(h,y,b,C,z,U,k,et=0,Y=it,ct=0,ut=0){Kt.push({x:h,y,z:b,w:C,h:z,d:U,m:k,rot:et,g:Y,rx:ct,rz:ut})}function Z(...h){Mt(...h)}function $(h,y,b,C,z,U,k="y"){Mt(h,y,b,C,z,C,U,0,yt,k==="z"?Math.PI/2:0,k==="x"?Math.PI/2:0)}function Ut(h,y,b){let[C,z,U]=h;return[C+Math.cos(U)*y+Math.sin(U)*b,z-Math.sin(U)*y+Math.cos(U)*b]}function pt(h,y,b,C,z,U,k,et,Y=0){let[ct,ut]=Ut(h,y,C);Z(ct,b,ut,z,U,k,et,h[2]+Y)}function Nt(h,y,b,C,z,U,k=0){let et=new be(new Ra(C,z,5,20),U);return et.position.set(h,y,b),et.rotation.y=k,n.add(et),et}function Tt(h,y,b,C,z,U=!1,k=1,et=0){let Y=new Hn({map:z,transparent:!0,opacity:U?.37:.56,color:U?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...U?{blending:mo}:{}}),ct=new be(dt,Y);ct.position.set(h,y,b),ct.rotation.x=-Math.PI/2,ct.rotation.z=et,ct.scale.set(C*k,C,1),ct.renderOrder=U?2:1,n.add(ct)}function gt(h,y,b=4.03){Z(h,.119,y,.66,.23,.66,j),Z(h,.255,y,.57,.1,.57,at),$(h,.385,y,.268,.17,Q),$(h,2.1,y,.223,3.54,S),$(h,3.78,y,.238,.14,L),Z(h,3.98,y,.67,.26,.67,G);for(let[C,z,U]of[[.78,4.12,w],[.63,4.23,q],[.87,4.32,R]])Z(h,z,y,C,.12,C,U);Tt(h,.014,y,1.42,l),$(h,.422,y,.252,.04,X),$(h,3.719,y,.253,.034,X);for(let C of[.552,3.64]){let z=new be(new ri(.226,.226,.143,23,1,!0),Ee);z.position.set(h,C,y),n.add(z)}}function Bt(h,y,b,C,z=!0){let U=Math.min(.072,y*.092,b*.095),k=U*.72;z&&pt(h,0,C+b/2,.055,y,b,.05,ie);for(let Y of[C,C+b])pt(h,0,Y,0,y+U,.072,.097,R),pt(h,0,Y,-.054,y-U,.012,.014,ge);for(let Y of[-1,1])pt(h,Y*y*.5,C+b*.5,0,U,b,.096,L),pt(h,Y*y*.5,C+b*.5,-.053,U*.19,b-.07,.014,ge);let et=y>1.75?7:y>1.04?5:3;for(let Y=1;Y<=et;Y++){let ct=y*(Y/(et+1)-.5);pt(h,ct,C+b*.5,0,k*.58,b-.066,.059,L)}for(let Y of[.205,.795])pt(h,0,C+b*Y,-.013,y-U,k*.7,.091,R)}let fe=a0({block:Mt,surface:M,wood:o}),Ae=r0({box:Z,block:Mt,cyl:$,surface:M,wood:o,stone:a,boxG:it});function se(h,y,b){fe(h,y,3.98),Tt(h-.12,.022,y,3.52,c,!0,.86)}function In(h,y,b){let z=b*.77;$(h,3.88,y,.015,.55,Q),Mt(h,3.14+.3,y,1,.125,1,R,.26,Jt),Mt(h,3.14-.265,y,.91,.086,.91,R,.26,zt);let U=new be(Yt,Ie.clone());U.position.set(h,3.14,y),U.rotation.y=.26,n.add(U),wt.push([U,z]),Mt(h,3.14+.215,y,1.02,.049,1.02,Re,.26,zt),Mt(h,3.14-.224,y,.87,.037,.87,Re,.26,zt);for(let et=0;et<6;et++){let Y=et*Math.PI/3+.26;$(h+Math.sin(Y)*.214,3.14,y+Math.cos(Y)*.214,.014,.47,L)}$(h,3.14+.39,y,.065,.09,Re),$(h,3.14-.34,y,.052,.09,Re),$(h,3.14-.43,y,.034,.14,Qt),$(h,3.14-.545,y,.031,.13,xe),$(h,3.14-.625,y,.023,.079,Re);let k=new be(new Wn(1.09,1.09),new Hn({map:c,transparent:!0,opacity:.27,blending:mo,depthWrite:!1}));k.position.set(h,3.14,y),n.add(k),wt.push([k,z,!0]),Tt(h-.12,.022,y,3.72,c,!0,.86)}function pn(h,y,b,C=!1){for(let[z,U,k]of[[3.89,.13,X],[4.01,.26,R],[4.17,.102,w],[4.26,.085,q],[4.39,.2,S]])Z(h,z,y,C?b:U,.1,C?U:b,k);for(let z of[-1,1]){let U=z*.137;Z(h+(C?0:U),4.082,y+(C?U:0),C?b-.16:.035,.194,C?.035:b-.16,Ee),Z(h+(C?0:U*1.12),4.225,y+(C?U*1.12:0),C?b-.16:.022,.048,C?.022:b-.16,ge)}}function Yi(h,y={}){let{outer:b=!1}=y;he.thresholds.find(k=>Math.hypot(h[0]-k.x,h[1]-k.z)<.09)&&(y={...y,open:!0});let z=eg(h,y,ys(h[0],h[1])),U=b?S:L;for(let k of[-1,1])pt(h,k*1.41,1.77,0,.2,3.54,.34,U),pt(h,k*1.41,.2,0,.37,.31,.39,j);pt(h,0,3.38,0,3.03,.22,.41,U),pt(h,0,3.54,0,3.26,.145,.49,X),pt(h,0,3.71,0,3.3,.155,.48,w),pt(h,0,.065,0,2.64,.12,.43,T),Ji(h,z)}Z(0,-.17,-2.61,4.52,.27,24.76,qt),Z(5.22,-.171,-12.95,10.48,.27,4.57,qt),$t.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),Z(-2.27,.005,-2.64,.13,.025,24.5,ee),Z(2.27,.005,-.59,.13,.025,20.56,ee),Z(4.1,.005,-15.19,12.76,.025,.13,ee),Z(6.34,.005,-10.71,8.2,.025,.13,ee);let Si=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Si)gt(-2.2,h),h>=-9.08&&gt(2.2,h);gt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])gt(h,-15.18),h>2.2&&gt(h,-10.73);for(let h=0;h<Si.length-1;h++){let y=(Si[h]+Si[h+1])/2,b=Si[h]-Si[h+1];if(Z(-2.32,1.88,y,.19,3.7,b,ft),Z(-2.31,4.082,y,.2,.727,b,R),Z(-2.19,.47,y,.11,.73,b-.19,S),Z(-2.15,.85,y,.13,.1,b-.28,L),Bt([-2.16,y,-Math.PI/2],b-.62,1.88,1.04,!0),Z(-2.086,3.112,y,.077,.32,b-.37,Ee),Z(-2.082,3.289,y,.067,.039,b-.34,X),Tt(-.65,.018,y+.035,3.1,c,!0,1.06,.08),pn(-2.16,y,b),y>-10.4){pn(2.16,y,b),Z(2.21,.5,y,.22,.11,b-.3,L),Z(2.21,.14,y,.22,.12,b-.28,j);for(let C=-2;C<=2;C++)Z(2.21,.34,y+C*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let y=h<-14?2.16:2.28,b=10.14;for(let C=0;C<3;C++){let z=y+(b-y)*C/3,U=y+(b-y)*(C+1)/3,k=(z+U)/2,et=U-z;if(pn(k,h,et,!0),h<-14)Z(k,1.9,h,et,3.72,.17,ft),Z(k,.44,h,et-.2,.72,.15,S),Bt([k,h+.17,Math.PI],et-.58,1.78,1.04,!0);else{Z(k,.51,h,et-.24,.12,.24,L),Z(k,.12,h,et-.27,.12,.22,j);for(let Y=-2;Y<=2;Y++)Z(k+Y*.43,.33,h,.083,.32,.083,R)}}}Z(0,1.84,-15.22,4.51,3.68,.22,ft),Bt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),Z(0,4.054,-15.16,4.51,.79,.18,R),Z(0,3.814,-15.03,4.22,.216,.104,Ee),Z(0,3.971,-14.99,4.43,.04,.06,X);for(let h of[-1,1])Z(h*1.8,1.67,9.47,.94,3.34,.2,S),Z(h*1.43,1.65,10.1,.19,3.3,1.34,L);Z(0,3.9,9.47,4.51,1.46,.2,R),Z(0,-.074,10.16,2.88,.15,1.52,qt),Z(0,3.33,10.16,2.88,.17,1.52,L),Z(0,1.64,10.94,2.89,3.31,.16,R),Bt([0,10.79,0],2.42,1.78,1.03,!0);let qe=[],bi=new Map,ui=new Set,fi=qm(n,t,ei),Zi=[];function zr(h,y){let b=ps.court;return h>b.x0+.1&&h<b.x1-.1&&y>b.z0+.1&&y<b.z1-.1||he.ladies.some(({b:C})=>h>C.x0+.1&&h<C.x1-.1&&y>C.z0+.1&&y<C.z1-.1)||he.courts.some(({id:C,b:z})=>C==="queen-mother"&&h>z.x0+.1&&h<z.x1-.1&&y>z.z0+.1&&y<z.z1-.1)}function wi(h,y,b,C,z,U,k){return y<3&&zr(h,b)||!fi.add(h,y,b,C,z,U,k)?null:(Zi.push([h,y,b]),[h,b])}function xs(h,y,b={}){let C=Hm(b);if(!C)return null;let z=C==="boundary"&&/^(west-palaces-|east-palaces-|queen-mother)/.test(b.id||"")?-h[3]:h[3],[U,k]=Ut(h,y*1.93,z*(b.distance??(b.perimeter?3.15:.78)));return wi(U,b.y??Yh(U,k,!1),k,h[2]+(z<0?Math.PI:0),C,String(b.id||h.slice(0,2).join(",")),y)}function Ji(h,y){if(ui.has(y.id))return;ui.add(y.id);let b=new Dn,C=[],z=[],U=[];b.position.set(y.x,0,y.z),b.rotation.y=h[2];let k=(et,Y,ct,ut,Lt,Ft,kt,pe)=>{let ye=new gn;ye.position.set(Y,ct,ut),ye.scale.set(Lt,Ft,kt),et.add(ye);let _e=he.gates.some(Zn=>Zn.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",Tn=pe.id+"|"+_e,fn=bi.get(Tn);fn||(fn={mat:pe,parts:[],mesh:null},bi.set(Tn,fn));let Yn={node:ye,batch:fn,i:fn.parts.length};fn.parts.push(Yn),U.push(Yn)};for(let et of[-1,1]){let Y=new Dn;Y.position.x=et*1.28,b.add(Y),C.push({pivot:Y,side:et});let ct=-et*.64;k(Y,ct,1.657,0,1.267,2.994,.119,S),y.portal&&et===1&&k(Y,-1.279,1.657,0,.061,2.994,.142,L);for(let ut of[-1,1]){let Lt=ut*.068;k(Y,ct,1,Lt,1.046,1.015,.026,L),k(Y,ct,2.43,Lt,1.046,1.007,.026,L);for(let Ft of[1.5,1.69,2.92])k(Y,ct,Ft,Lt,1.206,.047,.081,R);for(let Ft of[-1,1])k(Y,ct+Ft*.503,2.43,Lt,.031,1.02,.051,ge),k(Y,ct+Ft*.491,1,Lt,.025,.99,.047,T);for(let Ft of[-.31,0,.31])k(Y,ct+Ft,2.43,Lt,.031,.896,.051,R);k(Y,-et*1.03,1.387,Lt,.126,.163,.052,Re),k(Y,-et*1.036,1.347,ut*.107,.059,.071,.047,Q)}}if(y.guardSide&&y.monument!=="umen")for(let et of y.pair?[-1,1]:[1]){let Y=xs([...h,y.guardSide],et,y);Y&&z.push(Y)}b.updateMatrixWorld(!0),qe.push({gate:y,group:b,parts:U,angle:h[2],hinges:C,guards:z,open:0,waiting:!1,swing:1,access:"unbuilt"})}function _s(){for(let h of bi.values()){let y=new co(it,h.mat,h.parts.length);for(let b of h.parts)y.setMatrixAt(b.i,b.node.matrixWorld);y.receiveShadow=e,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,h.mesh=y,n.add(y)}}function vs(h){for(let{pivot:y,side:b}of h.hinges)y.rotation.y=b*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:y,batch:b,i:C}of h.parts)b.mesh.setMatrixAt(C,y.matrixWorld),b.mesh.instanceMatrix.needsUpdate=!0}function ys(h,y){return ps.gates.find(b=>Math.hypot(h-b.x,y-b.z)<.15)||he.gates.find(b=>Math.hypot(h-b.x,y-b.z)<.1)||he.thresholds.filter(b=>Math.hypot(h-b.x,y-b.z)<.1).map(b=>({...b,label:b.name,guardSide:1,pair:!0}))[0]}function P(h,y,b,C=!1){for(let z of qe){if(!z.open&&!z.waiting&&Math.abs(z.gate.x-h)>4.4&&z.access!=="portal"||!z.open&&!z.waiting&&Math.abs(z.gate.z-y)>4.4&&z.access!=="portal")continue;let U=qh(h,y,z.gate,z.waiting),k=z.access==="open"&&(U.near||!U.clear&&z.open>.55);if(k&&!z.waiting&&z.open<.02){let Y=(h-z.gate.x)*Math.sin(z.angle)+(y-z.gate.z)*Math.cos(z.angle);z.swing=z.gate.id==="cabinet"||Y<=0?1:-1}z.waiting=k;let et=j0(z.open,k,b,Jh||C);z.open!==et&&(z.open=et,vs(z))}}function O(h,y){return Zi.some(([b,C,z])=>Math.abs(b-h)<.25&&Math.abs(z-y)<.25&&Math.abs(C-Yh(h,y,ji))<.5)?!1:qe.every(b=>{let C=b.gate;if(Math.abs(C.x-h)>3.2||Math.abs(C.z-y)>3.2)return!0;let z=qh(h,y,C);return(C.id==="cross"||C.id==="screen")&&Math.abs(z.along)<.19&&Math.abs(z.cross)>1.23&&Math.abs(z.cross)<ps.w+.06?!1:(b.access==="open"&&b.open>=.78||z.clear)&&b.guards.every(([k,et])=>Math.hypot(h-k,y-et)>.27)})}Yi([0,9.3,0]),Yi([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])se(-.1,h,h+8);se(4.3,-12.95,6),se(8.35,-12.95,7);let W=M("#625e57",o,.86),_=M("#536a69",o,.86);function I(h,y,b,C,z,U=!1){if(C<.33||z<.44)return;let k=(Y,ct,ut,Lt,Ft,kt,pe=0)=>Z(h+(U?ct:Y),b+pe,y+(U?Y:ct),U?Ft:Lt,ut,U?Lt:Ft,kt);k(0,0,.048,z*.64,C,W);for(let Y of[-1,1])k(Y*z*.33,0,.071,.085,C,_,-.014),k(Y*z*.371,0,.094,.035,C,ge,-.022);let et=Math.max(1,Math.floor(C/2.8));for(let Y=0;Y<et;Y++){let ct=(Y+.5)*C/et-C*.5;k(0,ct,.088,z*.71,.175,R,-.017),k(0,ct,.096,z*.59,.047,_,-.021)}}Z(0,4.56,-2.66,4.7,.26,24.8,R),Z(6.26,4.56,-12.95,8.1,.26,4.6,R),I(0,-2.57,4.404,23.72,4.4),I(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let y=9.18-.714*h;Z(0,4.35,y,4.66,.136,.105,h%4===0?w:T),h%4===0&&Z(0,4.22,y,4.68,.07,.25,R)}for(let h=0;h<12;h++){let y=2.24+h*.707;Z(y,4.35,-12.95,.1,.133,4.64,h%4===0?w:T),h%4===0&&Z(y,4.24,-12.95,.19,.09,4.56,R)}let F=M("#737d81",a);p("stone.webp",[F],{bump:.012,repeatX:8,repeatY:8}),Z(6.8,-.52,3.6,8.9,.61,20.5,F),Z(6.77,-.534,-8.7,8.91,.54,4.35,F);let V=M("#aeaa9b",a,.61),B=M("#686c6c",a,.8),st=document.createElement("canvas");st.width=256,st.height=128;let tt=st.getContext("2d"),rt=tt.createLinearGradient(0,0,256,128);rt.addColorStop(0,"#1c3032"),rt.addColorStop(.52,"#304448"),rt.addColorStop(1,"#243c40"),tt.fillStyle=rt,tt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let y=s(h+4)*256,b=s(h+25)*128,C=6+s(h+378)*26;tt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",tt.lineWidth=.25+s(h+51)*.65,tt.beginPath(),tt.moveTo(y,b),tt.quadraticCurveTo(y+C*.6,b+1.6,y+C,b-.47),tt.stroke()}let ot=new Cn(st);ot.colorSpace=Ne,ot.wrapS=ot.wrapT=xi,ot.repeat.set(2.2,1.8);let mt=(h,y,b,C)=>Z((h.x0+h.x1)*.5,y,(h.z0+h.z1)*.5,h.x1-h.x0,b,h.z1-h.z0,C),xt=hn.bounds,ht=hn.pool,Et={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...Et,x1:ht.x0},{...Et,x0:ht.x1},{x0:ht.x0,x1:ht.x1,z0:Et.z0,z1:ht.z0},{x0:ht.x0,x1:ht.x1,z0:ht.z1,z1:Et.z1}])mt(h,-.34,.34,F);$t.push(xt),lt.push(ht,...hn.lawns);for(let h of hn.lawns)mt(h,-.045,.106,ve);let vt=cg(n,ht,ot,{lit:e}),Ct=M("#c0b9ab",a,.77),Pt=M("#928773",a,.83),Gt=M("#a1865f",a,.71,.13),Dt=M("#8b7c65",a,.89),de=new ri(.093,.099,1,16),le=new Vi(1,8,6);function je(h,y,b,C){Mt(h,y,b,.99,.029,.99,Dt,0,de,Math.PI/2),Mt(h,y,b+C*.021,.027,.03,.023,Gt,0,bt);for(let z=0;z<5;z++){let U=z*Math.PI*2/5;Mt(h+Math.cos(U)*.045,y+Math.sin(U)*.045,b+C*.022,.028,.015,.016,Gt,0,le,0,U)}}let Ye=new ri(.071,.109,1,6),Fe=new ri(.087,.054,1,8);function ze(h,y,b,C,{bridge:z=!1,height:U=.43,finish:k=()=>0}={}){let et=b-h,Y=C-y,ct=Math.hypot(et,Y);if(ct<.075)return;let ut=-Math.atan2(Y,et),Lt=et/ct,Ft=Y/ct,kt=z?.5:.65,pe=Math.max(1,Math.round(ct/kt)),ye=ct/pe,_e=(U-.119)/.311,Tn=fn=>.119+(fn-.119)*_e;for(let fn=0;fn<pe;fn++){let Yn=(fn+.5)*ye,Zn=h+Yn*Lt,Ai=y+Yn*Ft,yu=k(Zn,Ai),Mu=z?Math.atan2(k(Zn+.015,Ai)-k(Zn-.015,Ai),.03):0;Mt(Zn,yu+U,Ai,ye+(z?.012:.003),.101,.129,Ct,ut,it,0,Mu),Mt(Zn,yu+U-.067,Ai,ye-.009,.035,.109,Pt,ut,it,0,Mu),Mt(Zn,yu+.119,Ai,ye-.011,.059,.139,V,ut,it,0,Mu);for(let Bg of[-1,1]){let Wd=Yn+Bg*ye*.24,wc=h+Wd*Lt,Ec=y+Wd*Ft,Su=k(wc,Ec);Mt(wc,Su+Tn(.204),Ec,.98,.131*_e,.98,Ct,ut,Ye),Mt(wc,Su+Tn(.284),Ec,1,.088*_e,1,Pt,ut,Fe),Z(wc,Su+Tn(.352),Ec,.111,.075*_e,.111,V,ut)}}for(let fn of[0,ct]){let Yn=h+fn*Lt,Zn=y+fn*Ft,Ai=k(Yn,Zn);Z(Yn,Ai+.096,Zn,.24,.14,.24,V,ut),Z(Yn,Ai+U*.56,Zn,.183,U*.76,.183,Ct,ut),Z(Yn,Ai+U+.032,Zn,.235,.079,.235,Pt,ut),Mt(Yn,Ai+U+.113,Zn,.106,.074,.106,Ct,ut,bt)}}let oe=hn.bridges[0],Ze=(oe.z0+oe.z1)/2,nn=oe.z1-oe.z0;for(let h of[ht.x0,ht.x1]){let y=(ht.z0+ht.z1)/2,b=ht.z1-ht.z0,C=h===ht.x0?.062:-.062;Z(h,-.258,y,.29,.61,b+.13,B),Z(h,.056,y,.291,.113,b+.18,V),Z(h,.118,y,.326,.047,b+.18,Pt);for(let[z,U]of[[ht.z0+.2,oe.z0-.43],[oe.z1+.39,-10.51],[-9.21,ht.z1-.21]])ze(h+C,z,h+C,U)}for(let h of[ht.z0,ht.z1]){let y=(ht.x0+ht.x1)*.5,b=ht.x1-ht.x0,C=h===ht.z0?.073:-.073;Z(y,-.258,h,b,.6,.24,B),Z(y,.057,h,b-.19,.112,.29,V),Z(y,.116,h,b-.23,.047,.31,Pt),ze(ht.x0+.24,h+C,ht.x1-.24,h+C)}Rt(oe,qs);let on=21,mn=(oe.x1-oe.x0)/on;for(let h=0;h<on;h++){let y=oe.x0+(h+.5)*mn,b=qs(y,Ze),C=Math.atan2(qs(y+.01,Ze)-qs(y-.01,Ze),.02);Mt(y,b-.209,Ze,mn+.022,.362,nn+.3,B,0,it,0,C);for(let z of[oe.z0-.155,oe.z1+.155])Mt(y,b-.062,z,mn-.013,.173,.129,h%4?V:Ct,0,it,0,C),Mt(y,b+.028,z,mn+.004,.044,.159,Pt,0,it,0,C),h%3===1&&je(y,b-.033,z+(z>Ze?.071:-.071),z>Ze?1:-1)}for(let h of[oe.z0-.106,oe.z1+.106]){let y=C=>qs(C,Ze),b=[oe.x0+.05,oe.x0+1.5,(oe.x0+oe.x1)*.5,oe.x1-1.5,oe.x1-.05];ze(b[0],h,b.at(-1),h,{bridge:!0,height:.69,finish:y});for(let C of b.slice(1,-1)){let z=y(C);Z(C,z+.379,h,.162,.757,.206,Ct),Z(C,z+.749,h,.224,.098,.253,Pt),Mt(C,z+.831,h,.122,.109,.122,Ct,0,bt)}}function Mn(h,y,b,C){Z(h,-.05,y,b+.6,.42,C+.75,j),Z(h,1.53,y,b,2.7,C,ft);let z=y+C/2+.065;for(let k=-Math.floor(b/2);k<=Math.floor(b/2);k+=2)Z(h+k,1.43,z,.15,2.63,.18,S),Bt([h+k+.82,z,Math.PI],1.28,1.71,.76,!0);let U=Math.atan2(1.06,C/2);for(let k of[-1,1])Mt(h,3.34,y+k*C*.26,b+.85,.16,Math.hypot(C/2,1.06)+.65,H,0,it,k*U),Z(h,2.83,y+k*(C/2+.35),b+.94,.16,.17,A);Z(h,3.91,y,b+.46,.17,.15,A)}let di=document.createElement("canvas");di.width=512,di.height=128;let pi=di.getContext("2d");pi.fillStyle="#938e80",pi.fillRect(0,0,512,128),pi.globalAlpha=.38,pi.drawImage(a.image,0,0,512,128),pi.globalAlpha=1;for(let h=0;h<2;h++){let y=h*64,b=h*64;for(let C=-1;C<4;C++){let z=C*128+b;pi.fillStyle=C%3?"#615b5015":"#e0d7b921",pi.fillRect(z,y,128,64),pi.fillStyle="#504b413e",pi.fillRect(z,y,128,2),pi.fillRect(z,y,2,64),pi.fillStyle="#d5cec01f",pi.fillRect(z+2,y,1,64)}}let Lo=new Cn(di);Lo.colorSpace=Ne,Lo.wrapS=Lo.wrapT=xi,Lo.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let hg=M("#ada99e",Lo,.94,0,{side:cn}),sc=[],gd=[],xd=[];function ug(h,y,b,C){for(let z of[-1,1]){let U=z*.218,k=.035,et=.375,Y=b*.5,ct=sc.length/3,ut=C?h-Y:y-Y,Lt=ut+b;C?sc.push(ut,k,y+U,Lt,k,y+U,ut,et,y+U,Lt,et,y+U):sc.push(h+U,k,ut,h+U,k,Lt,h+U,et,ut,h+U,et,Lt),gd.push(ut/2.86,0,Lt/2.86,0,ut/2.86,1,Lt/2.86,1),xd.push(ct,ct+1,ct+2,ct+2,ct+1,ct+3)}}function fg(){let h=new We;h.setIndex(xd),h.setAttribute("position",new me(sc,3)),h.setAttribute("uv",new me(gd,2)),h.computeVertexNormals();let y=new be(h,hg);y.receiveShadow=e,n.add(y)}function _d(h,y,b,C){if(b<.08)return;let z=(k,et,Y,ct,ut,Lt)=>Z(h+(C?k:0),et,y+(C?0:k),C?Y:ut,ct,C?ut:Y,Lt);z(0,.202,b,.4,.408,j),ug(h,y,b,C),z(0,.415,b,.087,.445,V),z(0,2.38,b,.051,.365,L),z(0,2.528,b+.035,.073,.485,T);for(let k of[-1,1])Z(h+(C?0:k*.255),2.581,y+(C?k*.255:0),C?b+.04:.14,.07,C?.14:b+.04,A);let U=Math.floor(b/3.25);for(let k=1;k<=U;k++)z((k/(U+1)-.5)*b,.21,.115,.38,.451,V)}function Ge(h,y,b){let C=(y+b)/2,z=b-y;Z(h,1.18,C,.29,2.52,z,ft),_d(h,C,z,!1),Z(h,2.52,C,.53,.17,z+.12,H),Z(h-.13,2.43,C,.17,.061,z+.1,A)}function Oe(h,y,b){let C=(y+b)/2,z=b-y;Z(C,1.18,h,z,2.52,.29,ft),_d(C,h,z,!0),Z(C,2.52,h,z+.12,.17,.53,H),Z(C,2.42,h+.13,z+.1,.058,.17,A)}let zo=hn.exits.east,Dr=hn.exits.south,Do=hn.exits.north;Ge(xt.x1+.3,xt.z0,zo.z-1.42),Ge(xt.x1+.3,zo.z+1.42,xt.z1),Oe(xt.z1-.24,xt.x0,Dr.x-1.42),Oe(xt.z1-.24,Dr.x+1.42,xt.x1+.34),Oe(xt.z0-.23,xt.x0,Do.x-1.42),Oe(xt.z0-.23,Do.x+1.42,xt.x1+.34),Ge(xt.x0+.225,xt.z0,-14.91),Ge(xt.x0+.225,-10.97,xt.z1);function an(h,y,b,C=!1,z={}){let U=[h,y,b];Yi(U,{outer:!0,open:C,...z});let k=Math.cos(b),et=-Math.sin(b);for(let Y of[-1,1])gt(h+Y*1.76*k,y+Y*1.76*et,4.03);for(let Y=-2;Y<=2;Y++){let ct=Y*.22;pt(U,0,4.512-Math.abs(Y)*.123,ct,4.31+Math.abs(Y)*.14,.122,.277,H)}pt(U,0,4.67,0,4.48,.082,.15,A),pt(U,0,4.09,0,4.1,.15,.916,w)}an(xt.x1+.26,zo.z,Math.PI/2,!0),an(Dr.x,xt.z1-.17,0,Dr.open,{id:"yardSouth",label:Dr.label}),an(Do.x,xt.z0-.16,Math.PI,Do.open,{id:"yardNorth",label:Do.label});let $i=[xt.x1+.26,zo.z,Math.PI/2],rc=M("#a78350",null,.61,.29),dg=M("#4e382c",o,.69);pt($i,0,3.98,-.53,2.038,.78,.145,dg),pt($i,0,3.982,-.61,1.77,.753,.032,Zt);for(let h of[3.59,4.37])pt($i,0,h,-.608,2.11,.039,.096,rc);for(let h of[-1,1]){let y=h*1.196;pt($i,y,3.945,-.57,.246,.63,.089,S),pt($i,y,4.31,-.567,.332,.07,.155,rc),pt($i,h*1.56,4.22,-.427,.294,.13,.28,w),pt($i,h*1.56,4.13,-.431,.225,.06,.237,rc),pt($i,h*1.57,3.65,-.396,.401,.12,.27,L)}for(let h=0;h<12;h++){let y=(h-5.5)*.291;pt($i,y,4.315,-.654,.093,.083,.05,[w,rc,T][h%3])}let $h=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,y,b]of e?$h:[$h[0],$h[3]]){let C=new La("#ffbb78",b,5.6,2);C.position.set(h,1.71,y),n.add(C),Tt(h+.38,.012,y,1.24,l,!1,.73,.11)}let pg=new Fs(1,1),mg=M("#4e5441",a,.99),gg=M("#5c584c",a,.96);for(let h of hn.trees){for(let y=0;y<7;y++){let b=y*2.399+h.variant*.58,C=.14+s(y+h.variant*27)*.11,z=h.x+Math.cos(b)*C,U=h.z+Math.sin(b)*C;Mt(z,.038,U,.093+s(y+19)*.043,.071+s(y+10)*.055,.084,y%3?gg:mg,b,pg,.16,.22)}Tt(h.x,.019,h.z,2.14,l,!1,.67,.34)}let xg=o0({block:Mt,surface:M,stone:a,wood:o}),oc=[],vd=[],_g=Ym(he.galleries);function yd(h,y,b=0){return b<3&&(_g(h,y,.22)||Zm(oc,h,y))?!1:(xg(h,y,b),!0)}function Ms(h,y){vd.push([h,y])}for(let[h,y]of hn.posts)Ms(h,y);let Gn=bn.bounds,Kh=Gn.x1+.19,jh=Gn.z0-.18,Qh=Gn.z1+.18;function Pn(h,y,b,C,z=!1){let U=y===C,k=U?b-h:C-y,et=(h+b)*.5,Y=(y+C)*.5;Z(et,1.9,Y,U?k:.185,3.8,U?.185:k,ft),Z(et,.49,Y,U?k:.214,.78,U?.214:k,R),Z(et,.91,Y,U?k:.227,.084,U?.227:k,L);let ct=Math.max(1,Math.floor(k/1.13));if(k>.39)for(let ut=0;ut<ct;ut++)for(let Lt of[-.118,.118]){let Ft=((ut+.5)/ct-.5)*k,kt=k/ct-.091;Z(et+(U?Ft:Lt),.47,Y+(U?Lt:Ft),U?kt:.043,.47,U?.043:kt,L),Z(et+(U?Ft:Lt*1.22),.47,Y+(U?Lt*1.22:Ft),U?kt-.068:.018,.36,U?.018:kt-.068,R)}for(let ut of[3.51,3.65,3.87])Z(et,ut,Y,U?k:.22,.075,U?.22:k,ut===3.65?Ee:L);if(!z)for(let[ut,Lt]of[[.23,1],[.77,-1]]){let Ft=U?h+k*ut:h,kt=U?y:y+k*ut,pe=Math.min(1.05,k*.36);Z(Ft,2.035,kt,U?pe:.226,1.35,U?.226:pe,R);let ye=U?[Ft,kt+.173,Math.PI]:[Ft+.173,kt,-Math.PI/2],_e=U?[Ft,kt-.173,0]:[Ft-.173,kt,Math.PI/2];Bt(ye,pe-.11,1.29,1.39,!0),Bt(_e,pe-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Pn(...h);function Js(h,y,b,C){y>3&&oc.push(...h);let z=et=>Array.from(new Set(h.flatMap(Y=>[Y[et+"0"],Y[et+"1"]]))).sort((Y,ct)=>Y-ct),U=z("x"),k=z("z");for(let et=1;et<U.length;et++)for(let Y=1;Y<k.length;Y++){let[ct,ut,Lt,Ft]=[U[et-1],U[et],k[Y-1],k[Y]],kt=(ct+ut)*.5,pe=(Lt+Ft)*.5;h.some(ye=>$e(ye,kt,pe))&&mt({x0:ct,x1:ut,z0:Lt,z1:Ft},y,b,C)}}let Md=bn.approach.slice(0,4);$t.push(...bn.approach),Js(Md,4.14,.28,R),I(37.22,-12.95,4.017,4.77,2.45,!0),I(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let y=0;y<8;y++){let b=34.55+(h+.5)*1.01,C=-19.12+(y+.5)*1;if(!Md.some(U=>$e(U,b,C)))continue;Z(b,4,C,1.02,.105,.17,(y+h)%4===0?S:T)}for(let[h,y,b]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])se(h,y,b);$t.push(Gn),lt.push(...bn.lawns);for(let h of bn.lawns)mt(h,-.045,.106,ve);Ge(Gn.x0-.16,Gn.z0,-18.8),Ge(Gn.x0-.16,-16.08,Gn.z1),an(Gn.x0-.13,bn.entries.toCourt.z,Math.PI/2,!0);let Uo=bn.exits.east,No=bn.exits.north,Fo=bn.exits.south;Ge(Kh,Gn.z0,Uo.z-1.42),Ge(Kh,Uo.z+1.42,Gn.z1),Oe(jh,Gn.x0,No.x-1.42),Oe(jh,No.x+1.42,Gn.x1+.19),Oe(Qh,Gn.x0,Fo.x-1.42),Oe(Qh,Fo.x+1.42,Gn.x1+.19),an(Kh,Uo.z,Math.PI/2,Uo.open),an(No.x,jh,Math.PI,No.open,{id:"residenceNorth",label:No.label}),an(Fo.x,Qh,0,Fo.open,{id:"residenceSouth",label:Fo.label}),Mn(47.22,-28.54,8.63,3.71),Mn(60.35,-4.75,6.65,3.66);for(let[h,y]of bn.posts)Ms(h,y);let ni=vn.bounds,Ur=vn.northGate,Oo=vn.eastGate,tu=ni.z0-.18,eu=ni.z1+.18,nu=ni.x1+.18,iu=ni.x0-.15,Bo=54.34,Sd=52.92,bd=55.76;$t.push(...vn.approach),Js(vn.approach,4.18,.24,R),I(Bo,-28.05,4.061,5.27,2.67);for(let h of[Sd,bd])Pn(h,-31,h,-24.83);for(let h=0;h<6;h++){let y=-30.61+h*1.03;Z(Bo,4.03,y,2.91,.132,.179,h%2?T:w)}se(Bo,-28.16,18),$t.push(ni),lt.push(...vn.lawns);for(let h of vn.lawns)mt(h,-.045,.106,ve);Oe(eu,ni.x0,Sd),Oe(eu,bd,ni.x1),an(Bo,eu,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Oe(tu,ni.x0,Ur.x-1.42),Oe(tu,Ur.x+1.42,ni.x1),Ge(nu,ni.z0,Oo.z-1.42),Ge(nu,Oo.z+1.42,ni.z1),an(Ur.x,tu,Math.PI,Ur.open,{id:"northCourtNorth",label:Ur.label}),an(nu,Oo.z,Math.PI/2,Oo.open,{id:"northCourtEast",label:Oo.label});let ko=vn.westGate;Ge(iu,ni.z0,ko.z-1.42),Ge(iu,ko.z+1.42,ni.z1),an(iu,ko.z,-Math.PI/2,ko.open,{id:"northCourtWest",label:ko.label});for(let h=0;h<vn.arcade.length;h++){let y=vn.arcade[h];if(gt(46.1,y,3.81),gt(47.24,y,3.81),vn.arcade[h+1]-y<2.1){let b=y+.98;pn(46.14,b,1.96),Z(46.64,4.35,b,1.73,.27,2,R),Z(46.64,4.52,b,2.06,.17,2.05,H)}}Mn(47.47,-47.33,8.95,3.92),Mn(60.49,-48.16,8.48,3.89);for(let[h,y]of vn.posts)Ms(h,y);let He=en.bounds,un=en.pond,Nr=en.northGate,$s=en.eastGate,ac=en.entry.x,wd=52.88,Ed=55.8;$t.push(...en.approach),Js(en.approach,4.23,.23,R),I(ac,-48.46,4.114,6.37,2.63);for(let h of[wd,Ed])Pn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let y=-50.94+h*1.03;Z(ac,4.07,y,2.87,.135,.178,h%3?T:w)}se(ac,-48.23,21),Oe(He.z1+.15,He.x0,wd),Oe(He.z1+.15,Ed,He.x1),an(ac,He.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Oe(He.z0-.18,He.x0,Nr.x-1.42),Oe(He.z0-.18,Nr.x+1.42,He.x1+.19),Ge(He.x1+.18,He.z0,$s.z-1.42),Ge(He.x1+.18,$s.z+1.42,He.z1),Ge(He.x0-.16,He.z0,He.z1),an(Nr.x,He.z0-.18,Math.PI,Nr.open,{id:"gardenNorth",label:Nr.label}),an(He.x1+.18,$s.z,Math.PI/2,$s.open,{id:"gardenEast",label:$s.label});let Ks=new uo;Ks.moveTo(He.x0,-He.z0),Ks.lineTo(He.x1,-He.z0),Ks.lineTo(He.x1,-He.z1),Ks.lineTo(He.x0,-He.z1),Ks.closePath();let Td=new cr;Td.absellipse(un.x,-un.z,un.rx+.08,un.rz+.08,0,Math.PI*2,!0),Ks.holes.push(Td);let Ad=new Ca(Ks,42),cc=Ad.attributes.uv;for(let h=0;h<cc.count;h++)cc.setXY(h,cc.getX(h)*.12,cc.getY(h)*.12);let lc=new be(Ad,ve);lc.rotation.x=-Math.PI*.5,lc.position.y=.008,lc.receiveShadow=e,n.add(lc);let vg=Zh(n,{x:un.x,z:un.z,rx:un.rx+.045,rz:un.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},ot,{lit:e}),yg=new Fs(1,1);for(let[h,y,b]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let C=un.x+Math.cos(h)*(un.rx-.22),z=un.z+Math.sin(h)*(un.rz-.27);Mt(C,b*.27-.077,z,y,b*.68,y*.81,h>2&&h<3?j:V,h,yg,.12,.34)}for(let h=0;h<56;h++){let y=h/56*Math.PI*2,b=(h+1)/56*Math.PI*2,C=un.x+Math.cos(y)*(un.rx+.105),z=un.x+Math.cos(b)*(un.rx+.105),U=un.z+Math.sin(y)*(un.rz+.105),k=un.z+Math.sin(b)*(un.rz+.105),et=Math.hypot(z-C,k-U),Y=-Math.atan2(k-U,z-C),ct=(C+z)*.5,ut=(U+k)*.5;Z(ct,-.163,ut,et+.02,.25,.174,j,Y),Z(ct,-.029,ut,et+.009,.132,.197,h%5===0?j:V,Y),Z(ct,.043,ut,et+.004,.031,.15,Ct,Y)}let Mg=M("#c0bcab",At,.94,0,{side:cn});function Cd(h){for(let y of h.paths){let b=[],C=[],z=[];for(let et=0;et<y.length;et++){let[Y,ct]=y[et],[ut,Lt]=y[Math.max(0,et-1)],[Ft,kt]=y[Math.min(y.length-1,et+1)],pe=Math.hypot(Ft-ut,kt-Lt),ye=h.pathHalfWidth;for(let _e of[-1,1]){let Tn=Y+(kt-Lt)/pe*ye*_e,fn=ct-(Ft-ut)/pe*ye*_e;b.push(Tn,.026,fn),C.push(Tn/4.24,-fn/4.24)}if(et>0){let _e=et*2;z.push(_e-2,_e-1,_e,_e,_e-1,_e+1)}}let U=new We;U.setIndex(z),U.setAttribute("position",new me(b,3)),U.setAttribute("uv",new me(C,2)),U.computeVertexNormals();let k=new be(U,Mg);k.receiveShadow=e,n.add(k)}}Cd(en);let su=en.pavilion,ru=su.x,ou=su.z,Ss=(h,y,b,C,z)=>{let U=new be(new ri(y,b,C,6),z);U.rotation.y=Math.PI/6,U.position.set(ru,h,ou),U.castShadow=e,U.receiveShadow=e,n.add(U)};Ss(-.04,2.38,2.41,.1,V),Ss(.01,2.35,2.39,.06,j);for(let[h,y]of su.columns)gt(h,y);Ss(4.24,2.61,2.62,.16,Ee),Ss(4.38,2.86,2.89,.12,A),Ss(4.55,2.98,3.12,.213,H),Ss(4.89,2.35,2.98,.49,H),Ss(5.34,1.08,2.36,.41,H),Ss(5.62,.4,1.08,.22,A),$(ru,5.88,ou,.115,.39,X),se(ru,ou,26);for(let[h,y]of en.lamps)Ms(h,y);let hc=new Fs(1,1);for(let[h,y]of en.rocks.entries())Mt(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,h%2?j:V,h*.86,hc,.19,.28);Mn(48.05,-75.25,8.8,4),Mn(60.16,-75.14,8.9,3.85);let En=Qn.bounds,Sg=Qn.approach,Ue=Qn.water,mi=Qn.bridge,Fr=En.x0-.16,js=En.x1+.18,Go=$s.z;$t.push(Sg);for(let h of[Go-1.41,Go+1.41])Oe(h,$s.x,Fr);Ge(Fr,En.z0,Go-1.42),Ge(Fr,Go+1.42,En.z1),an(Fr,Go,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Oe(En.z0-.16,Fr,js),Oe(En.z1+.16,Fr,js);let Ei=Qn.eastGate;Ge(js,En.z0,Ei.z-1.42),Ge(js,Ei.z+1.42,En.z1);let uc=(h,y,b,C)=>Z((h+y)/2,-.019,(b+C)/2,y-h,.052,C-b,ve);uc(En.x0,Ue.x0,En.z0,En.z1),uc(Ue.x1,En.x1,En.z0,En.z1),uc(Ue.x0,Ue.x1,En.z0,Ue.z0),uc(Ue.x0,Ue.x1,Ue.z1,En.z1);let bg=Zh(n,{x:(Ue.x0+Ue.x1)*.5,z:(Ue.z0+Ue.z1)*.5,rx:(Ue.x1-Ue.x0)*.5,rz:(Ue.z1-Ue.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},ot,{lit:e});for(let h of[Ue.x0,Ue.x1])for(let[y,b]of[[Ue.z0,mi.z0],[mi.z1,Ue.z1]]){let C=Math.ceil((b-y)/.76),z=(b-y)/C,U=h===Ue.x0?1:-1;for(let et=0;et<C;et++){let Y=y+(et+.5)*z;Z(h,-.137,Y,.22,.21,z+.005,j),Z(h+U*.025,-.03,Y,.215,.164,z-.013,et%4?V:j),Z(h+U*.025,.06,Y,.235,.034,z-.006,Ct)}let k=h+U*.09;ze(k,y+.23,k,y+Math.min(1.63,(b-y)*.41),{height:.38}),ze(k,b-Math.min(1.74,(b-y)*.42),k,b-.24,{height:.38})}for(let h of[Ue.z0,Ue.z1]){let y=(Ue.x0+Ue.x1)*.5;Z(y,-.048,h,Ue.x1-Ue.x0,.22,.22,V),Z(y,.064,h,Ue.x1-Ue.x0+.1,.035,.23,Ct),ze(Ue.x0+.13,h,Ue.x1-.13,h,{height:.38})}Cd(Qn),Rt(mi,Cr);let fc=(mi.z0+mi.z1)/2,wg=mi.z1-mi.z0,au=18,cu=(mi.x1-mi.x0)/au;for(let h=0;h<au;h++){let y=mi.x0+(h+.5)*cu,b=Cr(y,fc),C=Math.atan2(Cr(y+.01,fc)-Cr(y-.01,fc),.02);Z(y,b-.18,fc,cu+.016,.31,wg+.21,j,0,it,0,C);for(let z of[mi.z0-.077,mi.z1+.077])Z(y,b+.27,z,cu+.012,.113,.126,V,0,it,0,C),(h%4===0||h===au-1)&&Z(y,b+.143,z,.123,.36,.15,j)}for(let[h,y]of Qn.lamps)Ms(h,y);for(let[h,y]of Qn.rocks.entries())Mt(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,h%2?j:V,h*.86,hc,.19,.28);let qn=Rr,ne=qn.frame;an(js,Ei.z,Math.PI/2,Ei.open,{id:"eastGardenEast",label:Ei.label}),$t.push(...qn.arms);let Eg=[{x0:Ei.x-.14,x1:ne.west+.02,z0:ne.neckNorth-.18,z1:ne.neckSouth+.2},{x0:ne.west-.18,x1:ne.east+.2,z0:ne.north-.14,z1:ne.south+.17}];Js(Eg,4.52,.23,R),Pn(Ei.x,ne.neckNorth,ne.west,ne.neckNorth),Pn(Ei.x,ne.neckSouth,ne.west,ne.neckSouth),Oe(ne.south,ne.west,ne.east),Ge(ne.east,ne.north,ne.south);let dc=ne.south-ne.north,pc=(ne.north+ne.south)/2;Z(ne.east,3.54,pc,.265,1.96,dc,ft),Z(ne.east-.155,3.94,pc,.128,.21,dc,R),Z(ne.east-.18,3.86,pc,.07,.042,dc,ge),Z(ne.east-.16,2.77,pc,.08,.102,dc,L);for(let h=0;h<qn.bays.length;h++){let y=qn.bays[h];gt(ne.west,y),h&&pn(ne.west,(y+qn.bays[h-1])/2,y-qn.bays[h-1]);let b=[ne.east-.14,y,Math.PI/2];pt(b,0,1.52,.143,1.72,1.79,.154,R),Bt(b,1.58,1.27,1.03,!0)}let mc=ne.west+.03,Tg=[[ne.north,ne.neckNorth],[ne.neckSouth,ne.south]];for(let[h,y]of Tg){if(y-h<.25)continue;let b=(h+y)*.5,C=y-h;Z(mc,.143,b,.38,.28,C,j),Z(mc,.8,b,.225,.129,C,L),Z(mc,.34,b,.19,.09,C,R);let z=Math.floor(C/.47);for(let U=0;U<z;U++)Z(mc,.57,h+(U+.5)*C/z,.1,.46,.104,U%5===0?S:L)}for(let h=0;h<15;h++){let y=ne.north+.54+h*1.22;Z(ne.center,4.21,y,3.54,.15,.143,h%3?T:w)}for(let[h,y]of qn.lanterns.entries())se(ne.center,y,31+h);se(91.37,Ei.z,30);let lu=ne.south-ne.north+.52,gc=(ne.north+ne.south)/2;for(let h of[-1,1]){let y=ne.center+h*1.03;Mt(y,4.91,gc,2.24,.19,lu,H,0,it,0,-h*.345),Z(ne.center+h*2.087,4.57,gc,.108,.13,lu+.07,A),Z(91.91,4.64,Ei.z+h*1.72,4.95,.15,.16,H)}Z(ne.center,5.25,gc,.198,.16,lu+.2,A),I(ne.center,gc,4.343,ne.south-ne.north-.49,ne.east-ne.west-.19),Oe(ne.north,ne.west-.05,qn.end.x-1.42),Oe(ne.north,qn.end.x+1.42,ne.east+.05),an(qn.end.x,qn.end.z,Math.PI,qn.end.open,{id:"sideGalleryNorth",label:qn.end.label}),Z(92.1,-.07,-74.7,5.32,.14,14.95,ve),Ge(js,ne.north,En.z0-.16),Oe(ne.north,js,ne.west-.04),Mn(106.6,-86.86,7.4,4.1);function xc(h,y,{room:b=!1,id:C,label:z}={}){for(let[U,k,et,Y,ct]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ut=y.filter(kt=>kt.side===U).sort((kt,pe)=>kt.axis-pe.axis),Lt=(kt,pe)=>{if(!(pe-kt<.025))if(b){ct==="z"?Pn(kt,k,pe,k):Pn(k,kt,k,pe);let ye=ct==="z",_e=(kt+pe)*.5;Z(ye?_e:k,3.98,ye?k:_e,ye?pe-kt:.204,.4,ye?.204:pe-kt,R),Z(ye?_e:k,4.11,ye?k:_e,ye?pe-kt:.234,.046,ye?.234:pe-kt,ge)}else ct==="z"?Oe(k,kt,pe):Ge(k,kt,pe)},Ft=et;for(let kt of ut){Lt(Ft,Math.max(et,kt.axis-1.42)),Ft=kt.axis+1.42;let pe=ct==="z"?kt.axis:k,ye=ct==="z"?k:kt.axis,_e=U==="n"?Math.PI:U==="s"?0:U==="e"?Math.PI/2:-Math.PI/2;kt.skip||an(pe,ye,_e,kt.open,{id:b?C:C&&`${C}:${U}:${kt.axis}`,label:kt.label||z,requires:kt.requires})}Lt(Ft,Y)}}function Rd(h,y=!1){$t.push(...h.arms),Js(h.arms,4.32,.22,R);let b=[...new Set(h.arms.flatMap(Y=>[Y.x0,Y.x1]))].sort((Y,ct)=>Y-ct),C=[...new Set(h.arms.flatMap(Y=>[Y.z0,Y.z1]))].sort((Y,ct)=>Y-ct),z=(Y,ct)=>h.arms.some(ut=>Y>ut.x0&&Y<ut.x1&&ct>ut.z0&&ct<ut.z1),U=(Y,ct,ut)=>[0,h.line.length-1].some(Lt=>{let[Ft,kt]=h.line[Lt],[pe,ye]=h.line[Lt?Lt-1:1];return ut==="z"?pe===Ft&&Math.abs(ct-kt)<.6&&Math.abs(Y-Ft)<=h.w:ye===kt&&Math.abs(Y-Ft)<.6&&Math.abs(ct-kt)<=h.w}),k=(Y,ct,ut)=>{if(U((ct+ut)/2,Y,"z"))return;let Lt=Math.ceil((ut-ct)/4.3);for(let Ft=0;Ft<Lt;Ft++)Pn(ct+(ut-ct)*Ft/Lt,Y,ct+(ut-ct)*(Ft+1)/Lt,Y)},et=(Y,ct,ut)=>{if(U(Y,(ct+ut)/2,"x"))return;let Lt=Math.ceil((ut-ct)/4.3);for(let Ft=0;Ft<Lt;Ft++)Pn(Y,ct+(ut-ct)*Ft/Lt,Y,ct+(ut-ct)*(Ft+1)/Lt)};for(let Y of b)for(let ct=1;ct<C.length;ct++){let ut=C[ct-1],Lt=C[ct],Ft=(ut+Lt)/2;z(Y-.008,Ft)!==z(Y+.008,Ft)&&et(Y,ut,Lt)}for(let Y of C)for(let ct=1;ct<b.length;ct++){let ut=b[ct-1],Lt=b[ct],Ft=(ut+Lt)/2;z(Ft,Y-.008)!==z(Ft,Y+.008)&&k(Y,ut,Lt)}for(let Y=1;Y<h.line.length;Y++){let[ct,ut]=h.line[Y-1],[Lt,Ft]=h.line[Y],kt=Math.hypot(ct-Lt,ut-Ft),pe=Math.max(1,Math.floor(kt/1.3));for(let _e=0;_e<pe;_e++){let Tn=(_e+.5)/pe,fn=ct+(Lt-ct)*Tn,Yn=ut+(Ft-ut)*Tn;Z(fn,4.14,Yn,ct===Lt?h.w*2+.12:.17,.14,ct===Lt?.17:h.w*2+.12,_e%3===0?w:T)}y?Ae.segment(ct,ut,Lt,Ft,h.w-.08,4.08,{blush:!0}):kt>1.4&&I((ct+Lt)/2,(ut+Ft)/2,4.192,kt-.39,h.w*2-.21,ct!==Lt);let ye=Math.max(1,Math.floor(kt/5.6));for(let _e=0;_e<ye;_e++){let Tn=(_e+.5)/ye;se(ct+(Lt-ct)*Tn,ut+(Ft-ut)*Tn,40+Y+_e)}}}let Id=M("#53624f",o,.83),Pd=M("#765354",o,.87),Ag=M("#aa865f",o,.91);function hu(h){let{x:y,z:b,w:C,d:z,kind:U}=h;if(U==="bookWall"){Z(y,1.05,b,C,1.98,.081,R);for(let k of[-1,0,1])Z(y+k*(C*.5-.056),1.01,b,.114,2,z+.06,L);for(let k of[.21,.59,1,1.43,1.89])if(Z(y,k,b,C,.071,z+.16,L),k<1.6)for(let et=0;et<11;et++){let Y=y-C*.435+et*C*.086,ct=.165+et*7%5*.021;Z(Y,k+.04+ct*.5,b+z*.13,.16+et%4*.025,ct,z*.7,[ie,q,L,w][(et+Math.round(k*8))%4])}}else if(U==="rack"){Z(y,1.08,b,C,.16,z,R),Z(y,2.01,b,C+.12,.14,z+.1,L);for(let k of[-1,1])Z(y,1.02,b+k*(z-.11)*.5,C,2.03,.12,R);for(let k of[.23,.61,1.05,1.51])Z(y,k,b,C,.072,z,L);for(let k=0;k<8;k++){let et=b-z*.36+k*z*.103;Z(y,.84+k%2*.025,et,C*.68,.32,.115,[ie,w,L][k%3]),Z(y,1.27+k%3*.035,et,C*.6,.29,.135,[ie,q,L][k%3])}}else if(U==="chest")Z(y,.33,b,C,.64,z,R),Z(y,.68,b,C+.07,.11,z+.07,L),Z(y,.41,b+z*.52,C*.16,.12,.038,X);else if(U==="bed"){Z(y,.23,b,C,.39,z,R),Z(y,.46,b,C-.19,.2,z-.17,Id),Z(y-.55,.6,b+.03,C*.64,.12,z*.83,Pd);for(let k of[-1,1])for(let et of[-1,1])Z(y+k*(C*.5-.07),1.25,b+et*(z*.5-.07),.13,2.5,.13,L);Z(y,2.49,b,C+.13,.14,z+.13,L),Z(y-C*.46,1.49,b,.08,1.81,z-.02,Qt)}else if(U==="screen"){Z(y,.12,b,C+.2,.19,z+.23,R),Z(y,1.06,b,C,1.65,z,L);for(let k=-1;k<=1;k++)Bt([y+k*C/3,b+z*.55,Math.PI],C/3-.17,1.25,.44,!0)}else{let k=U==="bench"?.46:.76;Z(y,k,b,C+.065,.12,z+.065,L);for(let et of[-1,1])for(let Y of[-1,1])Z(y+et*C*.37,k*.48,b+Y*z*.34,.13,k*.98,.13,R);U==="table"&&(Z(y+.37,k+.086,b+.04,.73,.041,.33,ie),Z(y-.67,k+.095,b-.053,.26,.115,.23,Q))}}function Cg(h){let y=h.bounds,b=(y.x0+y.x1)/2,C=(y.z0+y.z1)/2,z=y.x1-y.x0,U=y.z1-y.z0;xc(y,[h.door],{room:!0,id:h.id,label:h.label}),Z(b,4.28,C,z+.66,.28,U+.51,R),Z(b,4.41,C,z+.98,.16,U+.83,w);for(let k of[-1,1]){let et=(U+1.16)*.5;Mt(b,4.93,C+k*et*.48,z+1.36,.19,et+.24,H,0,it,k*.26,0),Z(b,4.56,C+k*(et+.08),z+1.44,.14,.12,A)}Z(b,5.29,C,z+1.53,.145,.16,A),I(b,C,4.123,z-.57,U-.4,!0);for(let k=y.x0+.95;k<y.x1-.4;k+=1.36)Z(k,4.03,C,.145,.15,U+.3,T);for(let k of[b-z*.23,b+z*.23])In(k,C,Math.round(k)%31);if(h.style!=="guard"){let k=h.style==="private"||h.style==="reading"?Id:Pd;Z(b,.004,C,z*.53,.032,U*.54,Ag),Z(b,.018,C,z*.53-.2,.022,U*.54-.2,k)}for(let k of h.furniture)hu(k)}for(let h of Vh.links)Rd(h);for(let h of Vh.courts){let y=h.bounds;$t.push(y),lt.push(...h.lawns);for(let b of h.lawns)mt(b,-.045,.106,ve);xc(y,h.gates,{id:h.id});for(let[b,C]of h.lamps)Ms(b,C);for(let b of h.rooms)Cg(b)}let Pe=ps,uu=M("#564739",a,.91),Rg=M("#6d554b",o,.83);function Ig(){$t.push(...Pe.arms),Js(Pe.arms,4.33,.231,R);let h=[];for(let U of Pe.arms)h.push({x0:U.x0-11.1,x1:U.x1+11.1,z0:U.z0-9.4,z1:U.z1+9.4});Js(h,-.188,.164,uu),Oe(-30.63,120.4,232.3),Oe(-10.35,120.4,234),Ge(234,-81.4,-30.6),Ge(255.12,-80.4,-30.4),Ge(120.41,-29.6,-24.8),Oe(-41.12,97.32,114.3),Mn(132.03,-33.95,9.12,4.85),Mn(154.7,-34.86,12.5,5.1),Mn(187.14,-34.7,11.8,5),Mn(218.83,-7.42,12.1,4.9),Mn(260.96,-58.63,9.5,4.9),Mn(228.4,-69.3,10.3,5.5);let y=[...new Set(Pe.arms.flatMap(U=>[U.x0,U.x1]))].sort((U,k)=>U-k),b=[...new Set(Pe.arms.flatMap(U=>[U.z0,U.z1]))].sort((U,k)=>U-k),C=(U,k)=>Pe.arms.some(et=>U>et.x0&&U<et.x1&&k>et.z0&&k<et.z1);function z(U,k,et,Y){let ct=k-U,ut=(U+k)*.5;if(ct<.015||!Y&&Math.abs(et-Pe.line[0][0])<.52&&Math.abs(ut-Pe.line[0][1])<=Pe.w||Y&&Math.abs(et-Pe.line.at(-1)[1])<.62&&Math.abs(ut-Pe.line.at(-1)[0])<=Pe.w)return;Z(Y?ut:et,.68,Y?et:ut,Y?ct:.2,1.37,Y?.2:ct,ft),Z(Y?ut:et,.158,Y?et:ut,Y?ct:.3,.3,Y?.3:ct,uu),Z(Y?ut:et,1.376,Y?et:ut,Y?ct:.33,.12,Y?.33:ct,Ct);let Lt=Math.max(1,Math.ceil(ct/3.62)),Ft=ct/Lt;for(let kt=0;kt<Lt;kt++){let pe=U+(kt+.5)*Ft,ye=Y?pe:et,_e=Y?et:pe;Z(ye,.21,_e,.34,.34,.35,V),$(ye,2.07,_e,.132,3.54,S),Z(ye,3.96,_e,.47,.23,.47,Rg),Z(ye,4.103,_e,.53,.105,.52,w)}Z(Y?ut:et,4.09,Y?et:ut,Y?ct:.24,.23,Y?.24:ct,L),Z(Y?ut:et,4.263,Y?et:ut,Y?ct+.07:.52,.112,Y?.52:ct+.07,H)}for(let U of y)for(let k=1;k<b.length;k++){let et=b[k-1],Y=b[k],ct=(et+Y)*.5;C(U-.008,ct)!==C(U+.008,ct)&&z(et,Y,U,!1)}for(let U of b)for(let k=1;k<y.length;k++){let et=y[k-1],Y=y[k],ct=(et+Y)*.5;C(ct,U-.008)!==C(ct,U+.008)&&z(et,Y,U,!0)}for(let U=1;U<Pe.line.length;U++){let[k,et]=Pe.line[U-1],[Y,ct]=Pe.line[U],ut=Math.hypot(Y-k,ct-et),Lt=Math.max(1,Math.ceil(ut/2.42));for(let kt=0;kt<Lt;kt++){let pe=(kt+.5)/Lt,ye=k+(Y-k)*pe,_e=et+(ct-et)*pe;Z(ye,4.16,_e,k===Y?Pe.w*2+.18:.128,.133,k===Y?.128:Pe.w*2+.18,kt%3?T:w)}U===Pe.line.length-1&&Ae.segment(k,et,Y,ct,Pe.w-.1,4.09,{blush:!0});let Ft=Math.max(1,Math.round(ut/8.1));for(let kt=0;kt<Ft;kt++){let pe=(kt+.5)/Ft;se(k+(Y-k)*pe,et+(ct-et)*pe,60+U*7+kt)}}for(let U of Pe.gates.filter(k=>k.id==="cross"||k.id==="screen")){U.axis==="x"?(Ge(U.x,U.z-Pe.w,U.z-1.42),Ge(U.x,U.z+1.42,U.z+Pe.w)):(Oe(U.z,U.x-Pe.w,U.x-1.42),Oe(U.z,U.x+1.42,U.x+Pe.w)),an(U.x,U.z,U.axis==="x"?Math.PI/2:Math.PI,!0);let k=[U.x,U.z,U.axis==="x"?Math.PI/2:Math.PI];pt(k,0,3.94,-.49,1.87,.3,.103,R),pt(k,0,3.78,-.56,1.91,.039,.096,ge)}}function Pg(){let h=Pe.court,y=Pe.room,b=Pe.gallery,C=Pe.threshold;$t.push(h,b),lt.push(...Pe.lawns);for(let ut of Pe.lawns)mt(ut,-.045,.106,ve);xc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Pe.courtyardEntry,open:!0},{side:"e",axis:Po.line[0][1],open:!0}]);for(let[ut,Lt]of Pe.posts)Ms(ut,Lt);for(let ut of[b.x0,b.x1])Pn(ut,b.z0,ut,h.z0,!0);let z=(b.x0+b.x1)*.5,U=b.x1-b.x0,k=(y.z0+h.z0)*.5,et=h.z0-y.z0;oc.push({x0:b.x0-.4,x1:b.x1+.4,z0:y.z0-.26,z1:h.z0+.26}),Pn(b.x0,y.z0,b.x1,y.z0,!0),Pn(b.x0,y.z0,b.x0,b.z0,!0),Pn(b.x1,y.z0,b.x1,b.z0,!0);for(let ut of Pe.adjacentRooms)Pn(ut.bounds.x1,y.z0,ut.bounds.x1,b.z0,!0);let Y=[...Pe.adjacentRooms,{id:"shinRoom",x:C,bounds:y}],ct=b.x0;for(let ut of Y){Pn(ct,b.z0,ut.x-1.42,b.z0,!0);let Lt=ut.id==="shinRoom";an(ut.x,b.z0,0,!1,{id:ut.id,label:Lt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ct=ut.x+1.42}Pn(ct,b.z0,b.x1,b.z0,!0);for(let ut of[y.z0,b.z0,h.z0])Z(z,3.97,ut,U+.075,.43,.186,R),Z(z,4.105,ut,U+.11,.051,.23,T);Z(z,4.28,k,U+.45,.251,et+.43,R);for(let ut of[-1,1])Mt(z,4.86,k+ut*et*.26,U+.8,.154,et*.547+.33,H,0,it,ut*.275,0);Z(z,5.25,k,U+.9,.138,.146,A),Ae.segment(b.x0+.14,-105.6,b.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ut of[243.68,249.4,254.48])se(ut,-105.67,Math.round(ut))}function Lg(){let h=Po,y=h.bounds,[b]=h.line.at(-1);Rd(h,!0),$t.push(y),lt.push(...h.lawns),xc(y,[{side:"s",axis:b,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let U of h.lawns)mt(U,-.045,.106,ve);for(let[U,k]of h.lamps)Ms(U,k);for(let[U,k]of h.pillars)gt(U,k,3.54);let C=h.hall;oc.push({x0:C.x-C.w/2-.48,x1:C.x+C.w/2+.48,z0:C.z-C.d/2-.09,z1:C.z+C.d/2+.09}),Ae.segment(C.x-C.w/2+.19,C.z,C.x+C.w/2-.19,C.z,C.d*.5-.28,4.045,{blush:!0}),$t.push({x0:C.x-C.w/2,x1:C.x+C.w/2,z0:C.z-C.d/2,z1:C.z+C.d/2});for(let U of[-1,1]){let k=C.z+U*C.d*.47;pn(C.x,k,C.w,!0),Z(C.x,3.82,k,C.w+.32,.13,.2,Ee),Z(C.x,3.93,k,C.w+.45,.094,.24,w),Mt(C.x,4.52,C.z+U*C.d*.245,C.w+.82,.154,C.d*.525,H,0,it,U*.275,0),Z(C.x,4.1,C.z+U*C.d*.515,C.w+.96,.102,.164,A)}Z(C.x,4.99,C.z,C.w+1,.157,.184,A),Z(C.x,4.16,C.z,C.w,.183,C.d,R);for(let[U,k]of[[266.04,-128.88],[274.19,-128.88]])se(U,k,Math.round(U));for(let U of h.benches)hu({...U,kind:"bench"});hu({...h.screen,kind:"screen"});for(let[U,k,et,Y]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Mt(U,Y*.24,k,et,Y*.61,et*.74,V,.72,hc,.18,.24);Mn(265.61,-140.97,7.68,3.89),mt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,uu)}Ig(),Pg(),Lg();for(let[h,y]of vd)yd(h,y)&&Tt(h,.028,y,3.63,c,!0,.77);Wt(),fg();let zg=Kt.length,Ld=[],Dg=G0({box:Z,block:Mt,cyl:$,meshPaving:St,surface:M,stone:a,wood:o,meadowMap:Ce,waterMap:ot,boxG:it,sphere:bt,shutGate:an,door:Yi,streetLamp:yd,galleryLamp:fe,ladiesStyle:Ae,guardModel:xs,red:S,plinth:j,pavingMat:It,scene:n,addGardenPondLife:Zh,fullTrees:Ld,rockShape:hc});for(let h of he.patrol.segments){let y=[h.lo+34,h.hi-37,h.lo+(h.hi-h.lo)*.36,h.lo+(h.hi-h.lo)*.67];for(let[b,C]of y.entries()){let z=h.axis==="x",U=z?C:h.wall+h.inward*.93,k=z?h.wall+h.inward*.93:C;qi(U,k)===he.patrol.level&&wi(U,he.patrol.level,k,z?h.inward===1?Math.PI:0:h.inward===1?-Math.PI/2:Math.PI/2,"gate","wall-"+h.id+b,b%2?1:-1)}}fi.mount();let fu=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>M(h,null,1)),Ug=new Fs(1,1),zd=D.clone();function Vo(h,y,b){Vt.push([h,y,b]),$(h,1.2,y,.115,2.64,zd);for(let C=0;C<6;C++){let z=C*2.39+b,U=h+Math.cos(z)*(.75+.43*s(C+10)),k=y+Math.sin(z)*(.59+.45*s(C+117)),et=2.42+s(C+1)*1.25,Y=new K(h,1.66+s(C+35)*.7,y),ct=new K(U,et,k),ut=ct.clone().sub(Y),Lt=new be(yt,D);Lt.position.copy(Y.clone().addScaledVector(ut,.5)),Lt.scale.set(.047,ut.length(),.047),Lt.quaternion.setFromUnitVectors(new K(0,1,0),ut.normalize()),n.add(Lt),re.push(Lt);for(let Ft=0;Ft<20;Ft++){let kt=Ft*2.39,pe=.22+s(Ft+C*37+b*9)*.58,ye=U+Math.sin(kt)*pe,_e=k+Math.cos(kt)*pe,Tn=et+s(Ft+72+C*59)*.62-.29;Mt(ye,Tn,_e,.22+s(Ft+52)*.28,.16+s(Ft+73)*.2,.26+s(Ft+624)*.16,fu[(b+C+Ft)%fu.length],kt,Ug)}}}Vo(92.11,-73.72,1),Vo(92.04,-79.24,2),Vo(5.54,4.9,0),Vo(5.67,-3,1);for(let h of[...hn.trees,...bn.trees,...vn.trees,...en.trees,...Qn.trees,...Vh.courts.flatMap(y=>y.trees),...ps.trees,...Po.trees])Vo(h.x,h.z,h.variant);for(let[h,y]of[[5.49,-3],[5.54,4.9]])Z(h,-.11,y,1.88,.18,1.63,j),Z(h,-.016,y,1.6,.07,1.35,q);n.add(new Pa("#b8bfd5","#755641",1.21),new Da("#c4aa8d",.25));let Ki=new ks("#a3bedf",1.08);if(Ki.position.set(5,12,2),Ki.target.position.set(0,0,-3),n.add(Ki,Ki.target),e){Ki.castShadow=!0;let h=Ki.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Ki.shadow.mapSize.set(1024,1024),Ki.shadow.bias=-15e-5,Ki.shadow.normalBias=.026,yn.shadowMap.autoUpdate=!1,yn.shadowMap.needsUpdate=!0}let Dd=new ks("#ffc284",1.06);Dd.position.set(-5,5,9),n.add(Dd);let _c=new ks("#ebd5af",0);_c.position.set(-5,12,6),n.add(_c);let Ud=new ks("#ffad62",.53);Ud.position.set(1,2,-14),n.add(Ud);let vc=new Map;for(let h=0;h<Kt.length;h++){let y=Kt[h];y.newGround=h>=zg;let b=y.newGround?68:32,C=(y.newGround?"grounds:":"original:")+Math.floor(y.x/b)+","+Math.floor(y.z/b),z=y.g.id+"-"+y.m.id+"-"+C;vc.has(z)||vc.set(z,[]),vc.get(z).push(y)}let Ho=new gn;for(let h of vc.values()){let y=new co(h[0].g,h[0].m,h.length);h.forEach((b,C)=>{Ho.position.set(b.x,b.y,b.z),Ho.rotation.set(b.rx,b.rot,b.rz,h[0].newGround?"YXZ":"XYZ"),Ho.scale.set(b.w,b.h,b.d),Ho.updateMatrix(),y.setMatrixAt(C,Ho.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),e&&(y.castShadow=y.material!==F&&y.material!==qt&&y.material!==It,y.receiveShadow=!0),(fu.includes(y.material)||y.material===zd)&&te.push(y)}let du=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ne,h.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let y=new Hn({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:cn,toneMapped:!1});for(let[b,C,z]of Vt){let U=3.63+z%3*.22,k=h.image.width/h.image.height,et=new be(dt,y);et.position.set(b,U*.5-.045,C),et.scale.set(U*k*(z%2?-1:1),U,1),n.add(et),du.push(et)}for(let[b,C,z,U]of Ld){let k=new be(dt,y);k.position.set(b,z*.5-.053,C),k.scale.set(z*(h.image.width/h.image.height)*(U%2?-1:1),z,1),n.add(k),du.push(k)}for(let b of[...te,...re])b.visible=!1;g()},void 0,()=>{}),_s(),n.updateMatrixWorld(!0);let{x:ce,z:ae,yaw:sn}=ic.route.spawn,bs=-.037,ji=!1,Wo=0,Xo=0,qo=0,Fi=null,Or=null,pu=!1,Nd=0,Yo=window.PTASHKA_PROGRESS,rn=new URLSearchParams(location.search),mu=Yo?.read(),Fd=rn.get("preview")?.startsWith("guard-"),yc=Fd||rn.get("preview")==="patrol"||rn.get("preview")==="ring"||rn.get("preview")==="umen"||rn.get("preview")==="ladies"||rn.get("preview")==="service"||rn.get("preview")==="carving"||rn.get("preview")==="formal"||rn.get("preview")==="palace";if(yc&&(ce=208,ae=-394.5,sn=0),Fd){let h={"guard-south":[162,534,0,!1],"guard-north":[162,-413,0,!1],"guard-east":[503,183,-Math.PI/2,!1],"guard-west":[-207,183,Math.PI/2,!1],"guard-wall":[20,521,-Math.PI/2,!0],"guard-ladies":[244.7,-86.7,0,!1],"guard-cabinet":[0,4.8,Math.PI,!1]};h[rn.get("preview")]&&([ce,ae,sn,ji]=h[rn.get("preview")])}if(rn.get("preview")==="ring"&&(ce=20,ae=491,sn=Math.PI),rn.get("preview")==="umen"&&(ce=162,ae=567,sn=0),rn.get("preview")==="ladies"&&(ce=292,ae=-138,sn=0),rn.get("preview")==="service"&&(sn=Math.PI,ce=-111.5,ae=121),rn.get("preview")==="carving"&&(ce=297,ae=-128,sn=0,bs=.12),rn.get("preview")==="palace"&&(ce=162,ae=311,sn=0,bs=.035),rn.get("preview")==="formal"&&(ce=162,ae=311,sn=0,bs=.035),!yc&&rn.get("start")==="umen"&&(ce=162,ae=514,sn=0),!yc&&rn.get("from")!=="cabinet"&&(rn.get("resume")==="1"||mu?.active==="walk")){let h=mu?.walk,y=!!h&&(h.layer==="wall"||h.layer==null&&h0(h.x,h.z))&&qi(h.x,h.z)!==null,b=h&&(K0(h)||(Zs(h.x,h.z,y)?h:m0(he.ladies,h,(C,z)=>Zs(C,z,!1))??y0(he.service,h,(C,z)=>Zs(C,z,!1))??s0(he.formal.ritual,h,(C,z)=>Zs(C,z,!1))??jm(he.residential,h,(C,z)=>Zs(C,z,!1))??ig(h.x,h.z,ht)));b&&Zs(b.x,b.z,b===h&&y)&&(ce=b.x,ae=b.z,ji=b===h&&y,sn=b.yaw??h.yaw,bs=Math.max(-.62,Math.min(.59,b.pitch??h.pitch)))}let Mc=!1,Sc=0,Od="";function Br(h=!1){if(yc)return;let y={x:+ce.toFixed(5),z:+ae.toFixed(5),yaw:+Math.atan2(Math.sin(sn),Math.cos(sn)).toFixed(5),pitch:+bs.toFixed(5),layer:ji?"wall":"ground",label:wn("place").textContent},b=JSON.stringify(y);!h&&(!Mc||Od===b)||Yo?.save("walk",y,{claim:h})&&(Od=b,Mc=!0)}function gu(h){for(let y of qe)y.access=tg(y.gate,h)}gu(mu),addEventListener("storage",h=>{(h.key===Yo?.key||h.key===null)&&gu(Yo?.read())}),addEventListener("pageshow",()=>gu(Yo?.read())),P(ce,ae,0,!0),ei.dataset.doorLayout=JSON.stringify(qe.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let Ng=1.67,Ti=new Set,xu=new Xt,ws=new Xt,kr=new Xt,Bd=new Xt,_u=()=>wn("controls").classList.add("faded"),Fg=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function kd(){pu&&(Br(),location.assign(ic.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Br()),addEventListener("keydown",h=>{Lr.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&kd(),Fg.includes(h.code)&&(h.preventDefault(),Ti.add(h.code),_u()))}),addEventListener("keyup",h=>Ti.delete(h.code));let bc=()=>{Ti.clear(),kr.set(0,0),Fi=null,Or=null,Wo=Xo=0,hi.style.setProperty("--jx","0px"),hi.style.setProperty("--jy","0px"),gs.classList.remove("grabbing")};addEventListener("blur",()=>{Br(),bc()}),document.addEventListener("visibilitychange",()=>{qo=0,document.hidden&&(Br(),bc())}),gs.addEventListener("pointerdown",h=>{h.button!==0||Fi||(Fi={id:h.pointerId,x:h.clientX,y:h.clientY},gs.setPointerCapture(h.pointerId),gs.classList.add("grabbing"),_u())}),gs.addEventListener("pointermove",h=>{Fi?.id===h.pointerId&&(sn-=(h.clientX-Fi.x)*.0046,bs=Math.max(-.62,Math.min(.59,bs-(h.clientY-Fi.y)*.00385)),Fi.x=h.clientX,Fi.y=h.clientY)});let Og=h=>{Fi?.id===h.pointerId&&(Fi=null,gs.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])gs.addEventListener(h,Og);function Gd(h){let y=hi.getBoundingClientRect(),b=y.width*.335,C=(h.clientX-(y.left+y.width*.5))/b,z=(h.clientY-(y.top+y.height*.5))/b,U=Math.hypot(C,z);U>1&&(C/=U,z/=U);let k=.13,et=Math.min(1,U);if(et<k)Wo=Xo=0;else{let Y=(et-k)/(et*(1-k));Wo=C*Y,Xo=z*Y}hi.style.setProperty("--jx",C*b+"px"),hi.style.setProperty("--jy",z*b+"px")}hi.addEventListener("pointerdown",h=>{Or===null&&(Or=h.pointerId,hi.setPointerCapture(h.pointerId),Gd(h),_u())}),hi.addEventListener("pointermove",h=>{Or===h.pointerId&&Gd(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])hi.addEventListener(h,y=>{Or===y.pointerId&&(Or=null,Wo=Xo=0,hi.style.setProperty("--jx","0px"),hi.style.setProperty("--jy","0px"))});lg.onclick=kd,wn("help").onclick=()=>{bc(),Lr.showModal()},wn("close").onclick=()=>Lr.close(),Lr.addEventListener("click",h=>{h.target===Lr&&Lr.close()});let vu="",Qi=null;function Vd(){let h=ic.portals.cabinetDoor;pu=Math.hypot(ce-h.at[0],ae-h.at[2])<2.1&&(Math.cos(sn)<-.22||ae>8.38);let b=nc(ce,ae)||Hh(ce,ae)||(ce>89.21?kh(ce,ae):null)||(ce>64.38?Bh(ce,ae):null)||(ae<-44.28?Oh(ce,ae):null)||(ae<-24.62?Fh(ce,ae):null)||(ce>34.54?Nh(ce,ae):null),C=b||(ce>10.23?pd(ce,ae):null),z=Math.abs(ce)<2.06&&ae>=-15.15&&ae<=9.44||ce>=-2.05&&ce<=10.25&&ae>=-15.05&&ae<=-10.95;Qi=!C&&!z?Uh(ce,ae,!1,ji):null,Qi&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),n.fog.density=.0068,_c.intensity=.84):!Qi&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),n.fog.density=.0265,_c.intensity=0);let U=Qi?.id||(ps.labels[b?.id]||fd[b?.id]?b.id:b?.id==="sideGallery"?"sideGallery":b?.id==="eastGardenPassage"?"eastGardenPassage":b?.id==="eastGarden"?b.surface==="bridge"?"eastGardenBridge":"eastGarden":b?.id==="gardenPassage"?"gardenPassage":b?.id==="gardenPavilion"?"gardenPavilion":b?.id==="garden"?"garden":b?.id==="northPassage"?"northPassage":b?.id==="privateCourt"?"privateCourt":b?.id==="eastPassage"?"eastPassage":b?.id==="residence"?"residence":C?.surface==="bridge"?"bridge":C?.surface==="grass"?"lawn":C?"courtyard":ce>8.04?"gate":ce>1.92||ae<-10.9?"turn":ae>6.1?"cabinet":"gallery");vu!==U&&(vu=U,wn("place").textContent=Qi?.label||{...ps.labels,...fd,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[vu]),lg.hidden=!pu;let k=qe.filter(Y=>Y.access==="open"?qh(ce,ae,Y.gate,Y.waiting).near:Math.hypot(ce-Y.gate.x,ae-Y.gate.z)<2.1).sort((Y,ct)=>Math.hypot(ce-Y.gate.x,ae-Y.gate.z)-Math.hypot(ce-ct.gate.x,ae-ct.gate.z))[0],et=U==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":k?k.gate.label+(k.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":k.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":k.access==="portal"?"":k.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):U==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":U==="courtyard"&&ce>33.37&&Math.abs(ae-zo.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":U==="privateCourt"&&ae<-43&&Math.abs(ce-Ur.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":U==="garden"&&ae<-70.3&&Math.abs(ce-Nr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":U==="eastGarden"&&ce>88.1&&Math.abs(ae-Ei.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":U==="sideGallery"&&ae<qn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":U==="residence"&&ae<-23.45&&Math.abs(ce-Bo)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":U==="residence"&&ce>60.1&&Math.abs(ae-Uo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":U==="courtyard"&&ae>-5.68&&Math.abs(ce-Dr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";ei.dataset.surface=Qi?.surface||C?.surface||"stone",ei.dataset.district=Qi?.id||(U==="eastGardenBridge"?U:b?.id||""),ei.dataset.groundsZone=Qi?.zone||"",ei.dataset.groundsLabel=Qi?.label||"",ei.dataset.routeDoors=JSON.stringify(qe.map(Y=>[Y.gate.id,+Y.open.toFixed(3),Y.guards.length,Y.access])),et!==md.textContent&&(md.textContent=et,md.hidden=!et)}function Hd(h){if(requestAnimationFrame(Hd),document.hidden){qo=0;return}let y=qo?Math.min((h-qo)/1e3,.12):0;if(qo=h,!Lr.open){sn+=(Number(Ti.has("ArrowLeft"))-Number(Ti.has("ArrowRight")))*y*1.68;let C=Number(Ti.has("KeyW")||Ti.has("ArrowUp"))-Number(Ti.has("KeyS")||Ti.has("ArrowDown"))-Xo,z=Number(Ti.has("KeyD"))-Number(Ti.has("KeyA"))+Wo;ws.set(z,C),ws.lengthSq()>1&&ws.normalize(),xu.set(-Math.sin(sn),-Math.cos(sn)),Bd.set(xu.x*ws.y+Math.cos(sn)*ws.x,xu.y*ws.y-Math.sin(sn)*ws.x).multiplyScalar(3),P(ce,ae,y);let U=Math.max(1,Math.ceil(y/.016)),k=y/U,et=1-Math.exp(-k/(ws.lengthSq()>.001?.085:.05));for(let Y=0;Y<U;Y++){kr.lerp(Bd,et),kr.lengthSq()<2e-5&&kr.set(0,0);let[ct,ut,Lt]=Q0(ce,ae,kr.x*k,kr.y*k,O,ji);ce=ct,ae=ut,ji=Lt}if(t.position.set(ce,Ng+Yh(ce,ae,ji),ae),t.rotation.set(bs,sn,0,"YXZ"),h>Nd)if(Nd=h+90,Vd(),ei.dataset.position=[ce,ae,sn].map(Y=>Y.toFixed(3)).join(","),ei.dataset.eyeHeight=t.position.y.toFixed(3),ei.dataset.walkLayer=ji?"wall":"ground",!Mc&&Sc===0){if(Br(!0),Sc=h+800,Mc&&rn.get("from")==="cabinet"){let Y=new URL(location.href);Y.searchParams.delete("from"),history.replaceState(null,"",Y)}}else h>=Sc&&(Sc=h+800,Br())}for(let C of du)C.rotation.y=Math.atan2(t.position.x-C.position.x,t.position.z-C.position.z);for(let[C,z,U]of wt){let k=Jh?0:Math.sin(h*.0029+z)*.01+Math.sin(h*.0057+z)*.005;U?(C.quaternion.copy(t.quaternion),C.material.opacity=.24+k):C.material.emissiveIntensity=1.75+k}let b=Jh?null:h;vt(b),vg(b,ce,ae),bg(b,ce,ae);for(let C of Dg)C(b,ce,ae);Jh||(ot.offset.x=h*7e-6%1,ot.offset.y=h*11e-6%1),fi.tick(),yn.render(n,t)}gs.addEventListener("webglcontextlost",h=>{h.preventDefault(),bc(),wn("unsupported").hidden=!1},{once:!0}),Vd(),requestAnimationFrame(Hd)}})();
