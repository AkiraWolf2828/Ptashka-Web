(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var bc="177";var Od=0,$h=1,Bd=2;var Kh=1,wc=2,gi=3,Ci=0,An=1,Xe=2,Pi=0,xs=1,br=2,jh=3,Qh=4,kd=5,Ji=100,Vd=101,Gd=102,Hd=103,Wd=104,Xd=200,qd=201,Yd=202,Zd=203,Xa=204,qa=205,Jd=206,$d=207,Kd=208,jd=209,Qd=210,tf=211,ef=212,nf=213,sf=214,Ec=0,Tc=1,Ac=2,_s=3,Cc=4,Rc=5,Ic=6,Pc=7,tu=0,rf=1,of=2,Li=0,af=1,cf=2,lf=3,Lc=4,hf=5,uf=6,df=7;var eu=300,As=301,Cs=302,wr=303,Dc=304,Wo=306,Jn=1e3,Zi=1001,Ya=1002,Dn=1003,ff=1004;var Xo=1005;var ri=1006,Uc=1007;var xi=1008;var ci=1009,nu=1010,iu=1011,Er=1012,Nc=1013,ns=1014,li=1015,Tr=1016,Fc=1017,zc=1018,Ar=1020,su=35902,ru=1021,ou=1022,Kn=1023,fr=1026,Cr=1027,Oc=1028,Bc=1029,au=1030,kc=1031;var Vc=1033,qo=33776,Yo=33777,Zo=33778,Jo=33779,Gc=35840,Hc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,Jc=37808,$c=37809,Kc=37810,jc=37811,Qc=37812,tl=37813,el=37814,nl=37815,il=37816,sl=37817,rl=37818,ol=37819,al=37820,cl=37821,$o=36492,ll=36494,hl=36495,cu=36283,ul=36284,dl=36285,fl=36286;var po=2300,Za=2301,Wa=2302,Oh=2400,Bh=2401,kh=2402;var pf=3200,mf=3201;var lu=0,gf=1,Di="",Fe="srgb",ys="srgb-linear",mo="linear",Le="srgb";var gs=7680;var Vh=519,xf=512,_f=513,yf=514,hu=515,vf=516,Mf=517,Sf=518,bf=519,Gh=35044;var uu="300 es",di=2e3,go=2001;var Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hh=Math.PI/180,Ja=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function sm(i,t){return(i%t+t)%t}function uh(i,t,e){return(1-e)*i+e*t}function no(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],w=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=w;return}if(d!==w||c!==f||l!==p||u!==_){let x=1-a,m=c*f+l*p+u*_+d*w,P=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let B=Math.sqrt(y),R=Math.atan2(B,m*P);x=Math.sin(x*R)/B,a=Math.sin(a*R)/B}let S=a*P;if(c=c*x+f*S,l=l*x+p*S,u=u*x+_*S,d=d*x+w*S,x===1-a){let B=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=B,l*=B,u*=B,d*=B}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+u*d+c*p-l*f,t[e+1]=c*_+u*f+l*d-a*p,t[e+2]=l*_+u*p+a*f-c*d,t[e+3]=u*_-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"YZX":this._x=f*u*d+l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d-f*p*_;break;case"XZY":this._x=f*u*d-l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new H,ud=new Ii,ne=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],w=s[0],x=s[3],m=s[6],P=s[1],y=s[4],S=s[7],B=s[2],R=s[5],D=s[8];return r[0]=o*w+a*P+c*B,r[3]=o*x+a*y+c*R,r[6]=o*m+a*S+c*D,r[1]=l*w+u*P+d*B,r[4]=l*x+u*y+d*R,r[7]=l*m+u*S+d*D,r[2]=f*w+p*P+_*B,r[5]=f*x+p*y+_*R,r[8]=f*m+p*S+_*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/_;return t[0]=d*w,t[1]=(s*l-u*n)*w,t[2]=(a*n-s*o)*w,t[3]=f*w,t[4]=(u*e-s*c)*w,t[5]=(s*r-a*e)*w,t[6]=p*w,t[7]=(n*c-l*e)*w,t[8]=(o*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fh.makeScale(t,e)),this}rotate(t){return this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new ne;function du(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=pr("canvas");return i.style.display="block",i}var dd={};function vs(i){i in dd||(dd[i]=!0,console.warn(i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Af(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var fd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?mo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:t,whitePoint:n,transfer:mo,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:fd,fromXYZ:pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Se=rm();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,$a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=pr("canvas")),js.width=t.width,js.height=t.height;let s=js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,mr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ph(s[o].image)):r.push(ph(s[o]))}else r=ph(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ph(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,mh=new H,vn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=ri,o=xi,a=Kn,c=ci,l=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Rr(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jn:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jn:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=eu;vn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],w=c[2],x=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-w)<.01&&Math.abs(_-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+w)<.1&&Math.abs(_+x)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,S=(p+1)/2,B=(m+1)/2,R=(u+f)/4,D=(d+w)/4,k=(_+x)/4;return y>S&&y>B?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=D/n):S>B?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=k/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=D/r,s=k/r),this.set(n,s,r,e),this}let P=Math.sqrt((x-_)*(x-_)+(d-w)*(d-w)+(f-u)*(f-u));return Math.abs(P)<.001&&(P=1),this.x=(x-_)/P,this.y=(d-w)/P,this.z=(f-u)/P,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new vn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),ba.subVectors(this.max,io),Qs.subVectors(t.a,io),tr.subVectors(t.b,io),er.subVectors(t.c,io),Vi.subVectors(tr,Qs),Gi.subVectors(er,tr),ds.subVectors(Qs,er);let e=[0,-Vi.z,Vi.y,0,-Gi.z,Gi.y,0,-ds.z,ds.y,Vi.z,0,-Vi.x,Gi.z,0,-Gi.x,ds.z,0,-ds.x,-Vi.y,Vi.x,0,-Gi.y,Gi.x,0,-ds.y,ds.x,0];return!gh(e,Qs,tr,er,ba)||(e=[1,0,0,0,1,0,0,0,1],!gh(e,Qs,tr,er,ba))?!1:(wa.crossVectors(Vi,Gi),e=[wa.x,wa.y,wa.z],gh(e,Qs,tr,er,ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new H,new H,new H,new H,new H,new H,new H,new H],ni=new H,Sa=new pi,Qs=new H,tr=new H,er=new H,Vi=new H,Gi=new H,ds=new H,io=new H,ba=new H,wa=new H,fs=new H;function gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=t.dot(fs),l=e.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var cm=new pi,so=new H,xh=new H,$i=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(xh)),this.expandByPoint(so.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bi=new H,_h=new H,Ea=new H,Hi=new H,yh=new H,Ta=new H,vh=new H,Qa=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_h.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ea),a=Hi.dot(this.direction),c=-Hi.dot(Ea),l=Hi.lengthSq(),u=Math.abs(1-o*o),d,f,p,_;if(u>0)if(d=o*c-a,f=o*a-c,_=r*u,d>=0)if(f>=-_)if(f<=_){let w=1/u;d*=w,f*=w,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_h).addScaledVector(Ea,f),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){yh.subVectors(e,t),Ta.subVectors(n,t),vh.crossVectors(yh,Ta);let o=this.direction.dot(vh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);let c=a*this.direction.dot(Ta.crossVectors(Hi,Ta));if(c<0)return null;let l=a*this.direction.dot(yh.cross(Hi));if(l<0||c+l>o)return null;let u=-a*Hi.dot(vh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,f,p,_,w,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,w,x)}set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,w,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=w,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*d,_=a*u,w=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+_*l,e[5]=f-w*l,e[9]=-a*c,e[2]=w-f*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,_=l*u,w=l*d;e[0]=f+w*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=w+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,_=l*u,w=l*d;e[0]=f-w*a,e[4]=-o*d,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=w-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,p=o*d,_=a*u,w=a*d;e[0]=c*u,e[4]=_*l-p,e[8]=f*l+w,e[1]=c*d,e[5]=w*l+f,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,_=a*c,w=a*l;e[0]=c*u,e[4]=w-f*d,e[8]=_*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+_,e[10]=f-w*d}else if(t.order==="XZY"){let f=o*c,p=o*l,_=a*c,w=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+w,e[5]=o*u,e[9]=p*d-_,e[2]=_*d-p,e[6]=a*u,e[10]=w*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lm,t,hm)}lookAt(t,e,n){let s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Wi.crossVectors(n,On),Wi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Wi.crossVectors(n,On)),Wi.normalize(),Aa.crossVectors(On,Wi),s[0]=Wi.x,s[4]=Aa.x,s[8]=On.x,s[1]=Wi.y,s[5]=Aa.y,s[9]=On.y,s[2]=Wi.z,s[6]=Aa.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],w=n[6],x=n[10],m=n[14],P=n[3],y=n[7],S=n[11],B=n[15],R=s[0],D=s[4],k=s[8],T=s[12],b=s[1],V=s[5],Z=s[9],Y=s[13],j=s[2],lt=s[6],$=s[10],ht=s[14],tt=s[3],ft=s[7],bt=s[11],Gt=s[15];return r[0]=o*R+a*b+c*j+l*tt,r[4]=o*D+a*V+c*lt+l*ft,r[8]=o*k+a*Z+c*$+l*bt,r[12]=o*T+a*Y+c*ht+l*Gt,r[1]=u*R+d*b+f*j+p*tt,r[5]=u*D+d*V+f*lt+p*ft,r[9]=u*k+d*Z+f*$+p*bt,r[13]=u*T+d*Y+f*ht+p*Gt,r[2]=_*R+w*b+x*j+m*tt,r[6]=_*D+w*V+x*lt+m*ft,r[10]=_*k+w*Z+x*$+m*bt,r[14]=_*T+w*Y+x*ht+m*Gt,r[3]=P*R+y*b+S*j+B*tt,r[7]=P*D+y*V+S*lt+B*ft,r[11]=P*k+y*Z+S*$+B*bt,r[15]=P*T+y*Y+S*ht+B*Gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],_=t[3],w=t[7],x=t[11],m=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+w*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+x*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+m*(-s*a*u-e*c*d+e*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],_=t[12],w=t[13],x=t[14],m=t[15],P=d*x*l-w*f*l+w*c*p-a*x*p-d*c*m+a*f*m,y=_*f*l-u*x*l-_*c*p+o*x*p+u*c*m-o*f*m,S=u*w*l-_*d*l+_*a*p-o*w*p-u*a*m+o*d*m,B=_*d*c-u*w*c-_*a*f+o*w*f+u*a*x-o*d*x,R=e*P+n*y+s*S+r*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/R;return t[0]=P*D,t[1]=(w*f*r-d*x*r-w*s*p+n*x*p+d*s*m-n*f*m)*D,t[2]=(a*x*r-w*c*r+w*s*l-n*x*l-a*s*m+n*c*m)*D,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*D,t[4]=y*D,t[5]=(u*x*r-_*f*r+_*s*p-e*x*p-u*s*m+e*f*m)*D,t[6]=(_*c*r-o*x*r-_*s*l+e*x*l+o*s*m-e*c*m)*D,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*p+e*c*p)*D,t[8]=S*D,t[9]=(_*d*r-u*w*r-_*n*p+e*w*p+u*n*m-e*d*m)*D,t[10]=(o*w*r-_*a*r+_*n*l-e*w*l-o*n*m+e*a*m)*D,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*p-e*a*p)*D,t[12]=B*D,t[13]=(u*w*s-_*d*s+_*n*f-e*w*f-u*n*x+e*d*x)*D,t[14]=(_*a*s-o*w*s-_*n*c+e*w*c+o*n*x-e*a*x)*D,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*f+e*a*f)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,_=r*d,w=o*u,x=o*d,m=a*d,P=c*l,y=c*u,S=c*d,B=n.x,R=n.y,D=n.z;return s[0]=(1-(w+m))*B,s[1]=(p+S)*B,s[2]=(_-y)*B,s[3]=0,s[4]=(p-S)*R,s[5]=(1-(f+m))*R,s[6]=(x+P)*R,s[7]=0,s[8]=(_+y)*D,s[9]=(x-P)*D,s[10]=(1-(f+w))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let l=1/r,u=1/o,d=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=d,ii.elements[9]*=d,ii.elements[10]*=d,e.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=di){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===go)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),f=(e+t)*l,p=(n+s)*u,_,w;if(a===di)_=(o+r)*d,w=-2*d;else if(a===go)_=r*d,w=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=w,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new H,ii=new Ue,lm=new H(0,0,0),hm=new H(1,1,1),Wi=new H,Aa=new H,On=new H,md=new Ue,gd=new Ii,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(md,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gd.setFromEuler(this),this.setFromQuaternion(gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,xd=new H,ir=new Ii,wi=new Ue,Ca=new H,ro=new H,dm=new H,fm=new Ii,_d=new H(1,0,0),yd=new H(0,1,0),vd=new H(0,0,1),Md={type:"added"},pm={type:"removed"},sr={type:"childadded",child:null},Mh={type:"childremoved",child:null},nn=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new oi,n=new Ii,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ne}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(_d,t)}rotateY(t){return this.rotateOnAxis(yd,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_d,t)}translateY(t){return this.translateOnAxis(yd,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ro,Ca,this.up):wi.lookAt(Ca,ro,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(wi),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),sr.child=t,this.dispatchEvent(sr),sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new H(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new H,Ei=new H,Sh=new H,Ti=new H,rr=new H,or=new H,Sd=new H,bh=new H,wh=new H,Eh=new H,Th=new Pe,Ah=new Pe,Ch=new Pe,Yi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ei.subVectors(n,e),Sh.subVectors(t,e);let o=si.dot(si),a=si.dot(Ei),c=si.dot(Sh),l=Ei.dot(Ei),u=Ei.dot(Sh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Th.setScalar(0),Ah.setScalar(0),Ch.setScalar(0),Th.fromBufferAttribute(t,e),Ah.fromBufferAttribute(t,n),Ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(Ah,r.y),o.addScaledVector(Ch,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ei.subVectors(t,e),si.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),si.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;rr.subVectors(s,n),or.subVectors(r,n),bh.subVectors(t,n);let c=rr.dot(bh),l=or.dot(bh);if(c<=0&&l<=0)return e.copy(n);wh.subVectors(t,s);let u=rr.dot(wh),d=or.dot(wh);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(rr,o);Eh.subVectors(t,r);let p=rr.dot(Eh),_=or.dot(Eh);if(_>=0&&p<=_)return e.copy(r);let w=p*l-c*_;if(w<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(or,a);let x=u*_-p*d;if(x<=0&&d-u>=0&&p-_>=0)return Sd.subVectors(r,s),a=(d-u)/(d-u+(p-_)),e.copy(s).addScaledVector(Sd,a);let m=1/(x+w+f);return o=w*m,a=f*m,e.copy(n).addScaledVector(rr,o).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ra={h:0,s:0,l:0};function Rh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=sm(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Rh(o,r,t+1/3),this.g=Rh(o,r,t),this.b=Rh(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Se.workingToColorSpace(_n.copy(this),t),Math.round(fe(_n.r*255,0,255))*65536+Math.round(fe(_n.g*255,0,255))*256+Math.round(fe(_n.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Fe){Se.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ra);let n=uh(Xi.h,Ra.h,e),s=uh(Xi.s,Ra.s,e),r=uh(Xi.l,Ra.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Qt;Qt.NAMES=Cf;var mm=0,Ki=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=xs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==Ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$n=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tn=new H,Ia=new It,gm=0,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gh,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=no(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=no(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=no(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=no(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=no(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gh&&(t.usage=this.usage),t}};var yo=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vo=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},xm=0,Zn=new Ue,Ih=new nn,ar=new H,Bn=new pi,oo=new pi,ln=new H,Ye=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(du(t)?vo:yo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Bn.min,oo.min),Bn.expandByPoint(ln),ln.addVectors(Bn.max,oo.max),Bn.expandByPoint(ln)):(Bn.expandByPoint(oo.min),Bn.expandByPoint(oo.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ln.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(t,l),ln.add(ar)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<n.count;k++)a[k]=new H,c[k]=new H;let l=new H,u=new H,d=new H,f=new It,p=new It,_=new It,w=new H,x=new H;function m(k,T,b){l.fromBufferAttribute(n,k),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,k),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,b),u.sub(l),d.sub(l),p.sub(f),_.sub(f);let V=1/(p.x*_.y-_.x*p.y);isFinite(V)&&(w.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(V),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(V),a[k].add(w),a[T].add(w),a[b].add(w),c[k].add(x),c[T].add(x),c[b].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let k=0,T=P.length;k<T;++k){let b=P[k],V=b.start,Z=b.count;for(let Y=V,j=V+Z;Y<j;Y+=3)m(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let y=new H,S=new H,B=new H,R=new H;function D(k){B.fromBufferAttribute(s,k),R.copy(B);let T=a[k];y.copy(T),y.sub(B.multiplyScalar(B.dot(T))).normalize(),S.crossVectors(R,T);let V=S.dot(c[k])<0?-1:1;o.setXYZW(k,y.x,y.y,y.z,V)}for(let k=0,T=P.length;k<T;++k){let b=P[k],V=b.start,Z=b.count;for(let Y=V,j=V+Z;Y<j;Y+=3)D(t.getX(Y+0)),D(t.getX(Y+1)),D(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,d=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),w=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,w),o.fromBufferAttribute(e,x),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let w=0,x=c.length;w<x;w++){a.isInterleavedBufferAttribute?p=c[w]*a.data.stride+a.offset:p=c[w]*u;for(let m=0;m<u;m++)f[_++]=l[p++]}return new Ln(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bd=new Ue,ps=new Qa,Pa=new $i,wd=new H,La=new H,Da=new H,Ua=new H,Ph=new H,Na=new H,Ed=new H,Fa=new H,le=class extends nn{constructor(t=new Ye,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ph.fromBufferAttribute(d,t),o?Na.addScaledVector(Ph,u):Na.addScaledVector(Ph.sub(e),u))}e.add(Na)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(Pa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Pa,wd)===null||ps.origin.distanceToSquared(wd)>(t.far-t.near)**2))&&(bd.copy(r).invert(),ps.copy(t.ray).applyMatrix4(bd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,w=f.length;_<w;_++){let x=f[_],m=o[x.materialIndex],P=Math.max(x.start,p.start),y=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let S=P,B=y;S<B;S+=3){let R=a.getX(S),D=a.getX(S+1),k=a.getX(S+2);s=za(this,m,t,n,l,u,d,R,D,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),w=Math.min(a.count,p.start+p.count);for(let x=_,m=w;x<m;x+=3){let P=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);s=za(this,o,t,n,l,u,d,P,y,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,w=f.length;_<w;_++){let x=f[_],m=o[x.materialIndex],P=Math.max(x.start,p.start),y=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=P,B=y;S<B;S+=3){let R=S,D=S+1,k=S+2;s=za(this,m,t,n,l,u,d,R,D,k),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),w=Math.min(c.count,p.start+p.count);for(let x=_,m=w;x<m;x+=3){let P=x,y=x+1,S=x+2;s=za(this,o,t,n,l,u,d,P,y,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function _m(i,t,e,n,s,r,o,a){let c;if(t.side===An?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fa);return l<e.near||l>e.far?null:{distance:l,point:Fa.clone(),object:i}}function za(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,La),i.getVertexPosition(c,Da),i.getVertexPosition(l,Ua);let u=_m(i,t,e,n,La,Da,Ua,Ed);if(u){let d=new H;Yi.getBarycoord(Ed,La,Da,Ua,d),s&&(u.uv=Yi.getInterpolatedAttribute(s,a,c,l,d,new It)),r&&(u.uv1=Yi.getInterpolatedAttribute(r,a,c,l,d,new It)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,c,l,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};Yi.getNormal(La,Da,Ua,f.normal),u.face=f,u.barycoord=d}return u}var ji=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(d,2));function _(w,x,m,P,y,S,B,R,D,k,T){let b=S/D,V=B/k,Z=S/2,Y=B/2,j=R/2,lt=D+1,$=k+1,ht=0,tt=0,ft=new H;for(let bt=0;bt<$;bt++){let Gt=bt*V-Y;for(let ie=0;ie<lt;ie++){let jt=ie*b-Z;ft[w]=jt*P,ft[x]=Gt*y,ft[m]=j,l.push(ft.x,ft.y,ft.z),ft[w]=0,ft[x]=0,ft[m]=R>0?1:-1,u.push(ft.x,ft.y,ft.z),d.push(ie/D),d.push(1-bt/k),ht+=1}}for(let bt=0;bt<k;bt++)for(let Gt=0;Gt<D;Gt++){let ie=f+Gt+lt*bt,jt=f+Gt+lt*(bt+1),it=f+(Gt+1)+lt*(bt+1),gt=f+(Gt+1)+lt*bt;c.push(ie,jt,gt),c.push(jt,it,gt),tt+=6}a.addGroup(p,tt,T),p+=tt,f+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var Rf={clone:Rs,merge:Mn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qi=new H,Td=new It,Ad=new It,gn=class extends Mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cr=-90,lr=1,tc=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(cr,lr,t,e);s.layers=this.layers,this.add(s);let r=new gn(cr,lr,t,e);r.layers=this.layers,this.add(r);let o=new gn(cr,lr,t,e);o.layers=this.layers,this.add(o);let a=new gn(cr,lr,t,e);a.layers=this.layers,this.add(a);let c=new gn(cr,lr,t,e);c.layers=this.layers,this.add(c);let l=new gn(cr,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},So=class extends vn{constructor(t=[],e=As,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ec=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Pi});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=ri),new tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let w of t.hand.values()){let x=e.getJointPose(w,n),m=this._getHandJoint(l,w);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wo=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var nc=class extends vn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Dn,u=Dn,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eo=class extends Ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new Ue,Cd=new Ue,Oa=[],Rd=new pi,bm=new Ue,ao=new le,co=new $i,xr=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Rd.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),co.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ao.geometry=this.geometry,ao.material=this.material,ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),t.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),Cd.multiplyMatrices(n,hr),ao.matrixWorld=Cd,ao.raycast(t,Oa);for(let o=0,a=Oa.length;o<a;o++){let c=Oa[o];c.instanceId=r,c.object=this,e.push(c)}Oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new nc(new Float32Array(s*this.count),s,this.count,Oc,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lh=new H,wm=new H,Em=new ne,ui=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lh.subVectors(n,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Em.getNormalMatrix(t),s=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new $i,Ba=new H,_r=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],w=s[10],x=s[11],m=s[12],P=s[13],y=s[14],S=s[15];if(n[0].setComponents(c-r,f-l,x-p,S-m).normalize(),n[1].setComponents(c+r,f+l,x+p,S+m).normalize(),n[2].setComponents(c+o,f+u,x+_,S+P).normalize(),n[3].setComponents(c-o,f-u,x-_,S-P).normalize(),n[4].setComponents(c-a,f-d,x-w,S-y).normalize(),e===di)n[5].setComponents(c+a,f+d,x+w,S+y).normalize();else if(e===go)n[5].setComponents(a,d,w,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){return ms.center.set(0,0,0),ms.radius=.7071067811865476,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kn=class extends vn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},To=class extends vn{constructor(t,e,n=ns,s,r,o,a=Dn,c=Dn,l,u=fr,d=1){if(u!==fr&&u!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Ao=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,u=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],_=0,w=[],x=n/2,m=0;P(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(p,2));function P(){let S=new H,B=new H,R=0,D=(e-t)/n;for(let k=0;k<=r;k++){let T=[],b=k/r,V=b*(e-t)+t;for(let Z=0;Z<=s;Z++){let Y=Z/s,j=Y*c+a,lt=Math.sin(j),$=Math.cos(j);B.x=V*lt,B.y=-b*n+x,B.z=V*$,d.push(B.x,B.y,B.z),S.set(lt,D,$).normalize(),f.push(S.x,S.y,S.z),p.push(Y,1-b),T.push(_++)}w.push(T)}for(let k=0;k<s;k++)for(let T=0;T<r;T++){let b=w[T][k],V=w[T+1][k],Z=w[T+1][k+1],Y=w[T][k+1];(t>0||T!==0)&&(u.push(b,V,Y),R+=3),(e>0||T!==r-1)&&(u.push(V,Z,Y),R+=3)}l.addGroup(m,R,0),m+=R}function y(S){let B=_,R=new It,D=new H,k=0,T=S===!0?t:e,b=S===!0?1:-1;for(let Z=1;Z<=s;Z++)d.push(0,x*b,0),f.push(0,b,0),p.push(.5,.5),_++;let V=_;for(let Z=0;Z<=s;Z++){let j=Z/s*c+a,lt=Math.cos(j),$=Math.sin(j);D.x=T*$,D.y=x*b,D.z=T*lt,d.push(D.x,D.y,D.z),f.push(0,b,0),R.x=lt*.5+.5,R.y=$*.5*b+.5,p.push(R.x,R.y),_++}for(let Z=0;Z<s;Z++){let Y=B+Z,j=V+Z;S===!0?u.push(j,j+1,Y):u.push(j+1,j,Y),k+=3}l.addGroup(m,k,S===!0?1:2),m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ic=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(P){let y=new H,S=new H,B=new H;for(let R=0;R<e.length;R+=3)p(e[R+0],y),p(e[R+1],S),p(e[R+2],B),c(y,S,B,P)}function c(P,y,S,B){let R=B+1,D=[];for(let k=0;k<=R;k++){D[k]=[];let T=P.clone().lerp(S,k/R),b=y.clone().lerp(S,k/R),V=R-k;for(let Z=0;Z<=V;Z++)Z===0&&k===R?D[k][Z]=T:D[k][Z]=T.clone().lerp(b,Z/V)}for(let k=0;k<R;k++)for(let T=0;T<2*(R-k)-1;T++){let b=Math.floor(T/2);T%2===0?(f(D[k][b+1]),f(D[k+1][b]),f(D[k][b])):(f(D[k][b+1]),f(D[k+1][b+1]),f(D[k+1][b]))}}function l(P){let y=new H;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(P),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function u(){let P=new H;for(let y=0;y<r.length;y+=3){P.x=r[y+0],P.y=r[y+1],P.z=r[y+2];let S=x(P)/2/Math.PI+.5,B=m(P)/Math.PI+.5;o.push(S,1-B)}_(),d()}function d(){for(let P=0;P<o.length;P+=6){let y=o[P+0],S=o[P+2],B=o[P+4],R=Math.max(y,S,B),D=Math.min(y,S,B);R>.9&&D<.1&&(y<.2&&(o[P+0]+=1),S<.2&&(o[P+2]+=1),B<.2&&(o[P+4]+=1))}}function f(P){r.push(P.x,P.y,P.z)}function p(P,y){let S=P*3;y.x=t[S+0],y.y=t[S+1],y.z=t[S+2]}function _(){let P=new H,y=new H,S=new H,B=new H,R=new It,D=new It,k=new It;for(let T=0,b=0;T<r.length;T+=9,b+=6){P.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[b+0],o[b+1]),D.set(o[b+2],o[b+3]),k.set(o[b+4],o[b+5]),B.copy(P).add(y).add(S).divideScalar(3);let V=x(B);w(R,b+0,P,V),w(D,b+2,y,V),w(k,b+4,S,V)}}function w(P,y,S,B){B<0&&P.x===1&&(o[y]=P.x-1),S.x===0&&S.z===0&&(o[y]=B/2/Math.PI+.5)}function x(P){return Math.atan2(P.z,-P.x)}function m(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new Ue;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(fe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(fe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sc=class extends yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ka=new H,Dh=new pu,Uh=new pu,Nh=new pu,rc=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),p),w=Math.pow(d.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p);w<1e-4&&(w=1),_<1e-4&&(_=w),x<1e-4&&(x=w),Dh.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,_,w,x),Uh.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,_,w,x),Nh.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,_,w,x)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Uh.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Nh.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Dh.calc(c),Uh.calc(c),Nh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Id(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Tm(i,t){let e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function Cm(i,t){return i*i*t}function uo(i,t,e,n){return Tm(i,t)+Am(i,e)+Cm(i,n)}function Rm(i,t){let e=1-i;return e*e*e*t}function Im(i,t){let e=1-i;return 3*e*e*i*t}function Pm(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function fo(i,t,e,n,s){return Rm(i,t)+Im(i,e)+Pm(i,n)+Lm(i,s)}var Co=class extends Vn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends Vn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fo(t,s.x,r.x,o.x,a.x),fo(t,s.y,r.y,o.y,a.y),fo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Vn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ac=class extends Vn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Vn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Vn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(uo(t,s.x,r.x,o.x),uo(t,s.y,r.y,o.y),uo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Id(a,c.x,l.x,u.x,d.x),Id(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Pd=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:rc,CubicBezierCurve:Co,CubicBezierCurve3:oc,EllipseCurve:yr,LineCurve:Ro,LineCurve3:ac,QuadraticBezierCurve:Io,QuadraticBezierCurve3:cc,SplineCurve:Po}),lc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pd[s.type]().fromJSON(s))}return this}},Ms=class extends lc{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ro(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Io(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Co(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new yr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vr=class extends Ms{constructor(t){super(t),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ms().fromJSON(s))}return this}};function Dm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=If(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Om(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=e;f<s;f+=e){let p=i[f],_=i[f+1];p<a&&(a=p),_<c&&(c=_),p>u&&(u=p),_>d&&(d=_)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return Lo(r,o,e,a,c,l,0),o}function If(i,t,e,n,s){let r;if(s===Jm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ld(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ld(o/n|0,i[o],i[o+1],r);return r&&Mr(r,r.next)&&(Uo(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Mr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Nm(i,n,s,r):Um(i)){t.push(c.i,i.i,l.i),Uo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Fm(Ss(i),t),Lo(i,t,e,n,s,r,2)):o===2&&zm(i,t,e,n,s,r):Lo(Ss(i),t,e,n,s,r,1);break}}}function Um(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=p&&ho(s,a,r,c,o,l,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Nm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,p=Math.min(a,c,l),_=Math.min(u,d,f),w=Math.max(a,c,l),x=Math.max(u,d,f),m=Hh(p,_,t,e,n),P=Hh(w,x,t,e,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=m&&S&&S.z<=P;){if(y.x>=p&&y.x<=w&&y.y>=_&&y.y<=x&&y!==s&&y!==o&&ho(a,u,c,d,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=w&&S.y>=_&&S.y<=x&&S!==s&&S!==o&&ho(a,u,c,d,l,f,S.x,S.y)&&Ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=w&&y.y>=_&&y.y<=x&&y!==s&&y!==o&&ho(a,u,c,d,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=P;){if(S.x>=p&&S.x<=w&&S.y>=_&&S.y<=x&&S!==s&&S!==o&&ho(a,u,c,d,l,f,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Mr(n,s)&&Lf(n,e,e.next,s)&&Do(n,s)&&Do(s,n)&&(t.push(n.i,e.i,s.i),Uo(e),Uo(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function zm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qm(o,a)){let c=Df(o,a);o=Ss(o,o.next),c=Ss(c,c.next),Lo(o,t,e,n,s,r,0),Lo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Om(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=If(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Xm(l))}s.sort(Bm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function Bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function km(i,t){let e=Vm(i,t);if(!e)return t;let n=Df(e,i);return Ss(n,n.next),Ss(e,e.next)}function Vm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Mr(i,e))return e;do{if(Mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Pf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Do(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Gm(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Gm(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Hm(i,t,e,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Hh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ho(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Pf(i,t,e,n,s,r,o,a)}function qm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ym(i,t)&&(Do(i,t)&&Do(t,i)&&Zm(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Mr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Mr(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=Ga(Ge(i,t,e)),r=Ga(Ge(i,t,n)),o=Ga(Ge(e,n,i)),a=Ga(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Va(i,e,t)||r===0&&Va(i,n,t)||o===0&&Va(e,i,n)||a===0&&Va(e,t,n))}function Va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function Ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Do(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Zm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Df(i,t){let e=Wh(i.i,i.x,i.y),n=Wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ld(i,t,e,n){let s=Wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xh=class{static triangulate(t,e,n=2){return Dm(t,e,n)}},dr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Dd(t),Ud(n,t);let o=t.length;e.forEach(Dd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ud(n,e[c]);let a=Xh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Dd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ud(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qi=class i extends ic{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Un=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,f=e/c,p=[],_=[],w=[],x=[];for(let m=0;m<u;m++){let P=m*f-o;for(let y=0;y<l;y++){let S=y*d-r;_.push(S,-P,0),w.push(0,0,1),x.push(y/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let P=0;P<a;P++){let y=P+l*m,S=P+l*(m+1),B=P+1+l*(m+1),R=P+1+l*m;p.push(y,S,R),p.push(S,B,R)}this.setIndex(p),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(w,3)),this.setAttribute("uv",new re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},No=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,f=(e-t)/s,p=new H,_=new It;for(let w=0;w<=s;w++){for(let x=0;x<=n;x++){let m=r+x/n*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,u.push(_.x,_.y)}d+=f}for(let w=0;w<s;w++){let x=w*(n+1);for(let m=0;m<n;m++){let P=m+x,y=P,S=P+n+1,B=P+n+2,R=P+1;a.push(y,S,R),a.push(S,B,R)}}this.setIndex(a),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Fo=class i extends Ye{constructor(t=new vr([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function l(u){let d=s.length/3,f=u.extractPoints(e),p=f.shape,_=f.holes;dr.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,m=_.length;x<m;x++){let P=_[x];dr.isClockWise(P)===!0&&(_[x]=P.reverse())}let w=dr.triangulateShape(p,_);for(let x=0,m=_.length;x<m;x++){let P=_[x];p=p.concat(P)}for(let x=0,m=p.length;x<m;x++){let P=p[x];s.push(P.x,P.y,0),r.push(0,0,1),o.push(P.x,P.y)}for(let x=0,m=w.length;x<m;x++){let P=w[x],y=P[0]+d,S=P[1]+d,B=P[2]+d;n.push(y,S,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $m(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function $m(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mi=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new H,f=new H,p=[],_=[],w=[],x=[];for(let m=0;m<=n;m++){let P=[],y=m/n,S=0;m===0&&o===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let B=0;B<=e;B++){let R=B/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),w.push(f.x,f.y,f.z),x.push(R+S,1-y),P.push(l++)}u.push(P)}for(let m=0;m<n;m++)for(let P=0;P<e;P++){let y=u[m][P+1],S=u[m][P],B=u[m+1][P],R=u[m+1][P+1];(m!==0||o>0)&&p.push(y,S,R),(m!==n-1||c<Math.PI)&&p.push(S,B,R)}this.setIndex(p),this.setAttribute("position",new re(_,3)),this.setAttribute("normal",new re(w,3)),this.setAttribute("uv",new re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zo=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new H,d=new H,f=new H;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let w=_/s*r,x=p/n*Math.PI*2;d.x=(t+e*Math.cos(x))*Math.cos(w),d.y=(t+e*Math.cos(x))*Math.sin(w),d.z=e*Math.sin(x),a.push(d.x,d.y,d.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let w=(s+1)*p+_-1,x=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,P=(s+1)*p+_;o.push(w,x,P),o.push(x,m,P)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var bs=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hc=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ha(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,c=2*n-e;break;case kh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),w=_*_,x=w*_,m=-f*x+2*f*w-f*_,P=(1+f)*x+(-1.5-2*f)*w+(-.5+f)*_+1,y=(-1-p)*x+(1.5+p)*w+.5*_,S=p*x-p*w;for(let B=0;B!==a;++B)r[B]=m*o[u+B]+P*o[l+B]+y*o[c+B]+S*o[d+B];return r}},fc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},pc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new dc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Km(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let w=e[d+_];if(w!==e[f+_]||w!==e[p+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Za;var ts=class extends Gn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=po;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="color";var gc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="number";var xc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oo=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Gn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=po;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="vector";var qh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null}}},Uf=new yc,Sr=class{constructor(t){this.manager=t!==void 0?t:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var vc=class extends Sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=qh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=pr("img");function c(){u(),qh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Bo=class extends Sr{constructor(t){super(t)}load(t,e,n,s){let r=new vn,o=new vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Es=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ko=class extends Es{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fh=new Ue,Nd=new H,Fd=new H,Mc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zd=new Ue,lo=new H,zh=new H,Yh=class extends Mc{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(t.matrixWorld),n.position.copy(lo),zh.copy(n.position),zh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zh),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),zd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zd)}},Vo=class extends Es{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Go=class extends Mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends Mc{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ho=class extends Es{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Sc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mu="\\[\\]\\.:\\/",jm=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",Qm="[^"+mu.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",gu),e0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],Jh=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Jh;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);function xu(i,t,e,n){let s=o0(n);switch(e){case ru:return i*t;case Oc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case kc:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Vc:return i*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Gc:case Wc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case ll:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(i){switch(i){case ci:case nu:return{byteLength:1,components:1};case Er:case iu:case Tr:return{byteLength:2,components:1};case Fc:case zc:return{byteLength:2,components:4};case ns:case Nc:case li:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a0(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],w=d[p];w.start<=_.start+_.count+1?_.count=Math.max(_.count,w.start+w.count-_.start):(++f,d[f]=w)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let w=d[p];i.bufferSubData(l,w.start*u.BYTES_PER_ELEMENT,u,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,ag=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:y0,bsdfs:v0,iridescence_fragment:M0,bumpmap_pars_fragment:S0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:U0,displacementmap_vertex:N0,emissivemap_fragment:F0,emissivemap_pars_fragment:z0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:k0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:tg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:$0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:eg,lights_toon_pars_fragment:ng,lights_phong_fragment:ig,lights_phong_pars_fragment:sg,lights_physical_fragment:rg,lights_physical_pars_fragment:og,lights_fragment_begin:ag,lights_fragment_maps:cg,lights_fragment_end:lg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:fg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:yg,morphinstance_vertex:vg,morphcolor_vertex:Mg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Fg,premultiplied_alpha_fragment:zg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:kg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:cx,backgroundCube_vert:lx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:dx,depth_vert:fx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:vx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:bx,meshlambert_frag:wx,meshmatcap_vert:Ex,meshmatcap_frag:Tx,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Ux,points_vert:Nx,points_frag:Fx,shadow_vert:zx,shadow_frag:Ox,sprite_vert:Bx,sprite_frag:kx},St={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},_i={basic:{uniforms:Mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Mn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Mn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Mn([St.points,St.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Mn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Mn([St.common,St.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Mn([St.sprite,St.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Mn([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Mn([St.lights,St.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};_i.physical={uniforms:Mn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var pl={r:0,b:0,g:0},Is=new oi,Vx=new Ue;function Gx(i,t,e,n,s,r,o){let a=new Qt(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function _(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function w(y){let S=!1,B=_(y);B===null?m(a,c):B&&B.isColor&&(m(B,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let B=_(S);B&&(B.isCubeTexture||B.mapping===Wo)?(u===void 0&&(u=new le(new ji(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Rs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,D,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Is.copy(S.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(Is)),u.material.toneMapped=Se.getTransfer(B.colorSpace)!==Le,(d!==B||f!==B.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=B,f=B.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new le(new Un(2,2),new ai({name:"BackgroundMaterial",uniforms:Rs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Se.getTransfer(B.colorSpace)!==Le,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(d!==B||f!==B.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=B,f=B.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(pl,fu(i)),n.buffers.color.setClear(pl.r,pl.g,pl.b,S,o)}function P(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:w,addToRenderList:x,dispose:P}}function Hx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,V,Z,Y,j){let lt=!1,$=d(Y,Z,V);r!==$&&(r=$,l(r.object)),lt=p(b,Y,Z,j),lt&&_(b,Y,Z,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,S(b,V,Z,Y),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,V,Z){let Y=Z.wireframe===!0,j=n[b.id];j===void 0&&(j={},n[b.id]=j);let lt=j[V.id];lt===void 0&&(lt={},j[V.id]=lt);let $=lt[Y];return $===void 0&&($=f(c()),lt[Y]=$),$}function f(b){let V=[],Z=[],Y=[];for(let j=0;j<e;j++)V[j]=0,Z[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:Y,object:b,attributes:{},index:null}}function p(b,V,Z,Y){let j=r.attributes,lt=V.attributes,$=0,ht=Z.getAttributes();for(let tt in ht)if(ht[tt].location>=0){let bt=j[tt],Gt=lt[tt];if(Gt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Gt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Gt=b.instanceColor)),bt===void 0||bt.attribute!==Gt||Gt&&bt.data!==Gt.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function _(b,V,Z,Y){let j={},lt=V.attributes,$=0,ht=Z.getAttributes();for(let tt in ht)if(ht[tt].location>=0){let bt=lt[tt];bt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));let Gt={};Gt.attribute=bt,bt&&bt.data&&(Gt.data=bt.data),j[tt]=Gt,$++}r.attributes=j,r.attributesNum=$,r.index=Y}function w(){let b=r.newAttributes;for(let V=0,Z=b.length;V<Z;V++)b[V]=0}function x(b){m(b,0)}function m(b,V){let Z=r.newAttributes,Y=r.enabledAttributes,j=r.attributeDivisors;Z[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),j[b]!==V&&(i.vertexAttribDivisor(b,V),j[b]=V)}function P(){let b=r.newAttributes,V=r.enabledAttributes;for(let Z=0,Y=V.length;Z<Y;Z++)V[Z]!==b[Z]&&(i.disableVertexAttribArray(Z),V[Z]=0)}function y(b,V,Z,Y,j,lt,$){$===!0?i.vertexAttribIPointer(b,V,Z,j,lt):i.vertexAttribPointer(b,V,Z,Y,j,lt)}function S(b,V,Z,Y){w();let j=Y.attributes,lt=Z.getAttributes(),$=V.defaultAttributeValues;for(let ht in lt){let tt=lt[ht];if(tt.location>=0){let ft=j[ht];if(ft===void 0&&(ht==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),ht==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){let bt=ft.normalized,Gt=ft.itemSize,ie=t.get(ft);if(ie===void 0)continue;let jt=ie.buffer,it=ie.type,gt=ie.bytesPerElement,Ft=it===i.INT||it===i.UNSIGNED_INT||ft.gpuType===Nc;if(ft.isInterleavedBufferAttribute){let Et=ft.data,Ot=Et.stride,pe=ft.offset;if(Et.isInstancedInterleavedBuffer){for(let $t=0;$t<tt.locationSize;$t++)m(tt.location+$t,Et.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let $t=0;$t<tt.locationSize;$t++)x(tt.location+$t);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let $t=0;$t<tt.locationSize;$t++)y(tt.location+$t,Gt/tt.locationSize,it,bt,Ot*gt,(pe+Gt/tt.locationSize*$t)*gt,Ft)}else{if(ft.isInstancedBufferAttribute){for(let Et=0;Et<tt.locationSize;Et++)m(tt.location+Et,ft.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<tt.locationSize;Et++)x(tt.location+Et);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Et=0;Et<tt.locationSize;Et++)y(tt.location+Et,Gt/tt.locationSize,it,bt,Gt*gt,Gt/tt.locationSize*Et*gt,Ft)}}else if($!==void 0){let bt=$[ht];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(tt.location,bt);break;case 3:i.vertexAttrib3fv(tt.location,bt);break;case 4:i.vertexAttrib4fv(tt.location,bt);break;default:i.vertexAttrib1fv(tt.location,bt)}}}}P()}function B(){k();for(let b in n){let V=n[b];for(let Z in V){let Y=V[Z];for(let j in Y)u(Y[j].object),delete Y[j];delete V[Z]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let V=n[b.id];for(let Z in V){let Y=V[Z];for(let j in Y)u(Y[j].object),delete Y[j];delete V[Z]}delete n[b.id]}function D(b){for(let V in n){let Z=n[V];if(Z[b.id]===void 0)continue;let Y=Z[b.id];for(let j in Y)u(Y[j].object),delete Y[j];delete Z[b.id]}}function k(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:D,initAttributes:w,enableAttribute:x,disableUnusedAttributes:P}}function Wx(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];e.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let _=0;for(let w=0;w<d;w++)_+=u[w]*f[w];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Kn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let k=D===Tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==ci&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==li&&!k)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:w,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:P,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:B,maxSamples:R}}function qx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ui,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,w=d.clipIntersection,x=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!x)r?u(null):l();else{let P=r?0:n,y=P*4,S=m.clippingState||null;c.value=S,S=u(_,f,y,p);for(let B=0;B!==y;++B)S[B]=e[B];m.clippingState=S,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,p,_){let w=d!==null?d.length:0,x=null;if(w!==0){if(x=c.value,_!==!0||x===null){let m=p+w*4,P=f.matrixWorldInverse;a.getNormalMatrix(P),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,S=p;y!==w;++y,S+=4)o.copy(d[y]).applyMatrix4(P,a),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,x}}function Yx(i){let t=new WeakMap;function e(o,a){return a===wr?o.mapping=As:a===Dc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wr||a===Dc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ec(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pr=4,Nf=[.125,.215,.35,.446,.526,.582],Ds=20,_u=new Go,Ff=new Qt,yu=null,vu=0,Mu=0,Su=!1,Ls=(1+Math.sqrt(5))/2,Ir=1/Ls,zf=[new H(-Ls,Ir,0),new H(Ls,Ir,0),new H(-Ir,0,Ls),new H(Ir,0,Ls),new H(0,Ls,-Ir),new H(0,Ls,Ir),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Zx=new H,xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zx}=r;yu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yu,vu,Mu),this._renderer.xr.enabled=Su,t.scissorTest=!1,ml(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yu=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Tr,format:Kn,colorSpace:ys,depthBuffer:!1},s=Of(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Of(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jx(r)),this._blurMaterial=$x(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,_u)}_sceneToCubeUV(t,e,n,s,r){let c=new gn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Ff),d.toneMapping=Li,d.autoClear=!1;let _=new $n({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),w=new le(new ji,_),x=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,x=!0):(_.color.copy(Ff),x=!0);for(let P=0;P<6;P++){let y=P%3;y===0?(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[P],r.y,r.z)):y===1?(c.up.set(0,0,l[P]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[P],r.z)):(c.up.set(0,l[P],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[P]));let S=this._cubeSize;ml(s,y*S,P>2?S:0,S,S),d.setRenderTarget(s),x&&d.render(w,c),d.render(t,c)}w.geometry.dispose(),w.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===As||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ml(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,_u)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zf[(s-r-1)%zf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new le(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ds-1),w=r/_,x=isFinite(r)?1+Math.floor(u*w):Ds;x>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ds}`);let m=[],P=0;for(let D=0;D<Ds;++D){let k=D/w,T=Math.exp(-k*k/2);m.push(T),D===0?P+=T:D<x&&(P+=2*T)}for(let D=0;D<m.length;D++)m[D]=m[D]/P;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-n;let S=this._sizeLods[s],B=3*S*(s>y-Pr?s-y+Pr:0),R=4*(this._cubeSize-S);ml(e,B,R,3*S,2*S),c.setRenderTarget(e),c.render(d,_u)}};function Jx(i){let t=[],e=[],n=[],s=i,r=i-Pr+1+Nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Pr?c=Nf[o-i+Pr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,w=3,x=2,m=1,P=new Float32Array(w*_*p),y=new Float32Array(x*_*p),S=new Float32Array(m*_*p);for(let R=0;R<p;R++){let D=R%3*2/3-1,k=R>2?0:-1,T=[D,k,0,D+2/3,k,0,D+2/3,k+1,0,D,k,0,D+2/3,k+1,0,D,k+1,0];P.set(T,w*_*R),y.set(f,x*_*R);let b=[R,R,R,R,R,R];S.set(b,m*_*R)}let B=new Ye;B.setAttribute("position",new Ln(P,w)),B.setAttribute("uv",new Ln(y,x)),B.setAttribute("faceIndex",new Ln(S,m)),t.push(B),s>Pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Of(i,t,e){let n=new fi(i,t,e);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ml(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $x(i,t,e){let n=new Float32Array(Ds),s=new H(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Bf(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function kf(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function Kx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===wr||c===Dc,u=c===As||c===Cs;if(l||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new xl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qx(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,_=d.attributes.position,w=0;if(p!==null){let P=p.array;w=p.version;for(let y=0,S=P.length;y<S;y+=3){let B=P[y+0],R=P[y+1],D=P[y+2];f.push(B,R,R,D,D,B)}}else if(_!==void 0){let P=_.array;w=_.version;for(let y=0,S=P.length/3-1;y<S;y+=3){let B=y+0,R=y+1,D=y+2;f.push(B,R,R,D,D,B)}}else return;let x=new(du(f)?vo:yo)(f,1);x.version=w;let m=r.get(d);m&&t.remove(m),r.set(d,x)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function t_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let x=0;for(let m=0;m<_;m++)x+=p[m];e.update(x,n,1)}function d(f,p,_,w){if(_===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],w[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,w,0,_);let m=0;for(let P=0;P<_;P++)m+=p[P]*w[P];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function e_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function n_(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),w===!0&&(y=3);let S=a.attributes.position.count*y,B=1;S>t.maxTextureSize&&(B=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*B*4*d),D=new xo(R,S,B,d);D.type=li,D.needsUpdate=!0;let k=y*4;for(let b=0;b<d;b++){let V=x[b],Z=m[b],Y=P[b],j=S*B*4*b;for(let lt=0;lt<V.count;lt++){let $=lt*k;p===!0&&(s.fromBufferAttribute(V,lt),R[j+$+0]=s.x,R[j+$+1]=s.y,R[j+$+2]=s.z,R[j+$+3]=0),_===!0&&(s.fromBufferAttribute(Z,lt),R[j+$+4]=s.x,R[j+$+5]=s.y,R[j+$+6]=s.z,R[j+$+7]=0),w===!0&&(s.fromBufferAttribute(Y,lt),R[j+$+8]=s.x,R[j+$+9]=s.y,R[j+$+10]=s.z,R[j+$+11]=Y.itemSize===4?s.w:1)}}f={count:d,texture:D,size:new It(S,B)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let w=0;w<l.length;w++)p+=l[w];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function i_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var rp=new vn,Vf=new To(1,1),op=new xo,ap=new ja,cp=new So,Gf=[],Hf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),rn(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),rn(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),rn(e,n)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vf.compareFunction=hu,r=Vf):r=rp,e.setTexture2D(t||r,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ap,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||cp,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||op,s)}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}function w_(i,t){i.uniform1fv(this.addr,t)}function E_(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function T_(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function A_(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function C_(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R_(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function L_(i,t){i.uniform2iv(this.addr,t)}function D_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function N_(i,t){i.uniform1uiv(this.addr,t)}function F_(i,t){i.uniform2uiv(this.addr,t)}function z_(i,t){i.uniform3uiv(this.addr,t)}function O_(i,t){i.uniform4uiv(this.addr,t)}function B_(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rp,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ap,r[o])}function V_(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cp,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||op,r[o])}function H_(i){switch(i){case 5126:return w_;case 35664:return E_;case 35665:return T_;case 35666:return A_;case 35674:return C_;case 35675:return R_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return z_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Yf(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),o=bu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yf(e,l===void 0?new wu(a,i,t):new Eu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Tu(a),Yf(e,d)),e=d}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X_=37297,q_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new ne;function Z_(i){Se._getMatrix(Jf,Se.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case mo:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y_(i.getShaderSource(t),o)}else return s}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $_(i,t){let e;switch(t){case af:e="Linear";break;case cf:e="Reinhard";break;case lf:e="Cineon";break;case Lc:e="ACESFilmic";break;case uf:e="AgX";break;case df:e="Neutral";break;case hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new H;function K_(){Se.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function Q_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ko(i){return i!==""}function Kf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(e1,i1)}var n1=new Map;function i1(i,t){let e=ae[t];if(e===void 0){let n=n1.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Au(e)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(s1,r1)}function r1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function o1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function a1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Cs:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function l1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case rf:t="ENVMAP_BLENDING_MIX";break;case of:t="ENVMAP_BLENDING_ADD";break}return t}function h1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=o1(e),l=a1(e),u=c1(e),d=l1(e),f=h1(e),p=j_(e),_=Q_(r),w=s.createProgram(),x,m,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ko).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ko).join(`
`),m.length>0&&(m+=`
`)):(x=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),m=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?ae.tonemapping_pars_fragment:"",e.toneMapping!==Li?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),K_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),o=Au(o),o=Kf(o,e),o=jf(o,e),a=Au(a),a=Kf(a,e),a=jf(a,e),o=Qf(o),a=Qf(a),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=P+x+o,S=P+m+a,B=Zf(s,s.VERTEX_SHADER,y),R=Zf(s,s.FRAGMENT_SHADER,S);s.attachShader(w,B),s.attachShader(w,R),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function D(V){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(w).trim(),Y=s.getShaderInfoLog(B).trim(),j=s.getShaderInfoLog(R).trim(),lt=!0,$=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,B,R);else{let ht=$f(s,B,"vertex"),tt=$f(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+Z+`
`+ht+`
`+tt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Y===""||j==="")&&($=!1);$&&(V.diagnostics={runnable:lt,programLog:Z,vertexShader:{log:Y,prefix:x},fragmentShader:{log:j,prefix:m}})}s.deleteShader(B),s.deleteShader(R),k=new Lr(s,w),T=t1(s,w)}let k;this.getUniforms=function(){return k===void 0&&D(this),k};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(w,X_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=B,this.fragmentShader=R,this}var d1=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=d1++,this.code=t,this.usedTimes=0}};function f1(i,t,e,n,s,r,o){let a=new _o,c=new Cu,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,b,V,Z,Y){let j=Z.fog,lt=Y.geometry,$=T.isMeshStandardMaterial?Z.environment:null,ht=(T.isMeshStandardMaterial?e:t).get(T.envMap||$),tt=ht&&ht.mapping===Wo?ht.image.height:null,ft=_[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let bt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Gt=bt!==void 0?bt.length:0,ie=0;lt.morphAttributes.position!==void 0&&(ie=1),lt.morphAttributes.normal!==void 0&&(ie=2),lt.morphAttributes.color!==void 0&&(ie=3);let jt,it,gt,Ft;if(ft){let ve=_i[ft];jt=ve.vertexShader,it=ve.fragmentShader}else jt=T.vertexShader,it=T.fragmentShader,c.update(T),gt=c.getVertexShaderID(T),Ft=c.getFragmentShaderID(T);let Et=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),pe=Y.isInstancedMesh===!0,$t=Y.isBatchedMesh===!0,me=!!T.map,Ae=!!T.matcap,se=!!ht,G=!!T.aoMap,qe=!!T.lightMap,xe=!!T.bumpMap,ge=!!T.normalMap,zt=!!T.displacementMap,te=!!T.emissiveMap,qt=!!T.metalnessMap,ee=!!T.roughnessMap,he=T.anisotropy>0,U=T.clearcoat>0,M=T.dispersion>0,q=T.iridescence>0,rt=T.sheen>0,ct=T.transmission>0,nt=he&&!!T.anisotropyMap,Bt=U&&!!T.clearcoatMap,xt=U&&!!T.clearcoatNormalMap,Nt=U&&!!T.clearcoatRoughnessMap,kt=q&&!!T.iridescenceMap,ut=q&&!!T.iridescenceThicknessMap,Pt=rt&&!!T.sheenColorMap,Kt=rt&&!!T.sheenRoughnessMap,Jt=!!T.specularMap,ot=!!T.specularColorMap,F=!!T.specularIntensityMap,O=ct&&!!T.transmissionMap,yt=ct&&!!T.thicknessMap,et=!!T.gradientMap,Ut=!!T.alphaMap,dt=T.alphaTest>0,st=!!T.alphaHash,Tt=!!T.extensions,Vt=Li;T.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let be={shaderID:ft,shaderType:T.type,shaderName:T.name,vertexShader:jt,fragmentShader:it,defines:T.defines,customVertexShaderID:gt,customFragmentShaderID:Ft,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:$t,batchingColor:$t&&Y._colorsTexture!==null,instancing:pe,instancingColor:pe&&Y.instanceColor!==null,instancingMorph:pe&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ys,alphaToCoverage:!!T.alphaToCoverage,map:me,matcap:Ae,envMap:se,envMapMode:se&&ht.mapping,envMapCubeUVHeight:tt,aoMap:G,lightMap:qe,bumpMap:xe,normalMap:ge,displacementMap:f&&zt,emissiveMap:te,normalMapObjectSpace:ge&&T.normalMapType===gf,normalMapTangentSpace:ge&&T.normalMapType===lu,metalnessMap:qt,roughnessMap:ee,anisotropy:he,anisotropyMap:nt,clearcoat:U,clearcoatMap:Bt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Nt,dispersion:M,iridescence:q,iridescenceMap:kt,iridescenceThicknessMap:ut,sheen:rt,sheenColorMap:Pt,sheenRoughnessMap:Kt,specularMap:Jt,specularColorMap:ot,specularIntensityMap:F,transmission:ct,transmissionMap:O,thicknessMap:yt,gradientMap:et,opaque:T.transparent===!1&&T.blending===xs&&T.alphaToCoverage===!1,alphaMap:Ut,alphaTest:dt,alphaHash:st,combine:T.combine,mapUv:me&&w(T.map.channel),aoMapUv:G&&w(T.aoMap.channel),lightMapUv:qe&&w(T.lightMap.channel),bumpMapUv:xe&&w(T.bumpMap.channel),normalMapUv:ge&&w(T.normalMap.channel),displacementMapUv:zt&&w(T.displacementMap.channel),emissiveMapUv:te&&w(T.emissiveMap.channel),metalnessMapUv:qt&&w(T.metalnessMap.channel),roughnessMapUv:ee&&w(T.roughnessMap.channel),anisotropyMapUv:nt&&w(T.anisotropyMap.channel),clearcoatMapUv:Bt&&w(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&w(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&w(T.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&w(T.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&w(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&w(T.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&w(T.sheenRoughnessMap.channel),specularMapUv:Jt&&w(T.specularMap.channel),specularColorMapUv:ot&&w(T.specularColorMap.channel),specularIntensityMapUv:F&&w(T.specularIntensityMap.channel),transmissionMapUv:O&&w(T.transmissionMap.channel),thicknessMapUv:yt&&w(T.thicknessMap.channel),alphaMapUv:Ut&&w(T.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(ge||he),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!lt.attributes.uv&&(me||Ut),fog:!!j,useFog:T.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ot,skinning:Y.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:me&&T.map.isVideoTexture===!0&&Se.getTransfer(T.map.colorSpace)===Le,decodeVideoTextureEmissive:te&&T.emissiveMap.isVideoTexture===!0&&Se.getTransfer(T.emissiveMap.colorSpace)===Le,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Xe,flipSided:T.side===An,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Tt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&T.extensions.multiDraw===!0||$t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let V in T.defines)b.push(V),b.push(T.defines[V]);return T.isRawShaderMaterial===!1&&(P(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function P(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let b=_[T.type],V;if(b){let Z=_i[b];V=Rf.clone(Z.uniforms)}else V=T.uniforms;return V}function B(T,b){let V;for(let Z=0,Y=u.length;Z<Y;Z++){let j=u[Z];if(j.cacheKey===b){V=j,++V.usedTimes;break}}return V===void 0&&(V=new u1(i,b,T,r),u.push(V)),V}function R(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function D(T){c.remove(T)}function k(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:B,releaseProgram:R,releaseShaderCache:D,programs:u,dispose:k}}function p1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function np(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,_,w,x){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:w,group:x},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=w,m.group=x),t++,m}function a(d,f,p,_,w,x){let m=o(d,f,p,_,w,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(d,f,p,_,w,x){let m=o(d,f,p,_,w,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||m1),n.length>1&&n.sort(f||ep),s.length>1&&s.sort(f||ep)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function g1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new np,i.set(n,[o])):s>=r.length?(o=new np,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Qt};break;case"SpotLight":e={position:new H,direction:new H,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y1=0;function v1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M1(i){let t=new x1,e=_1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Ue,o=new Ue;function a(l){let u=0,d=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,_=0,w=0,x=0,m=0,P=0,y=0,S=0,B=0,R=0,D=0;l.sort(v1);for(let T=0,b=l.length;T<b;T++){let V=l[T],Z=V.color,Y=V.intensity,j=V.distance,lt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)u+=Z.r*Y,d+=Z.g*Y,f+=Z.b*Y;else if(V.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(V.sh.coefficients[$],Y);D++}else if(V.isDirectionalLight){let $=t.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let ht=V.shadow,tt=e.get(V);tt.shadowIntensity=ht.intensity,tt.shadowBias=ht.bias,tt.shadowNormalBias=ht.normalBias,tt.shadowRadius=ht.radius,tt.shadowMapSize=ht.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=lt,n.directionalShadowMatrix[p]=V.shadow.matrix,P++}n.directional[p]=$,p++}else if(V.isSpotLight){let $=t.get(V);$.position.setFromMatrixPosition(V.matrixWorld),$.color.copy(Z).multiplyScalar(Y),$.distance=j,$.coneCos=Math.cos(V.angle),$.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),$.decay=V.decay,n.spot[w]=$;let ht=V.shadow;if(V.map&&(n.spotLightMap[B]=V.map,B++,ht.updateMatrices(V),V.castShadow&&R++),n.spotLightMatrix[w]=ht.matrix,V.castShadow){let tt=e.get(V);tt.shadowIntensity=ht.intensity,tt.shadowBias=ht.bias,tt.shadowNormalBias=ht.normalBias,tt.shadowRadius=ht.radius,tt.shadowMapSize=ht.mapSize,n.spotShadow[w]=tt,n.spotShadowMap[w]=lt,S++}w++}else if(V.isRectAreaLight){let $=t.get(V);$.color.copy(Z).multiplyScalar(Y),$.halfWidth.set(V.width*.5,0,0),$.halfHeight.set(0,V.height*.5,0),n.rectArea[x]=$,x++}else if(V.isPointLight){let $=t.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),$.distance=V.distance,$.decay=V.decay,V.castShadow){let ht=V.shadow,tt=e.get(V);tt.shadowIntensity=ht.intensity,tt.shadowBias=ht.bias,tt.shadowNormalBias=ht.normalBias,tt.shadowRadius=ht.radius,tt.shadowMapSize=ht.mapSize,tt.shadowCameraNear=ht.camera.near,tt.shadowCameraFar=ht.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=lt,n.pointShadowMatrix[_]=V.shadow.matrix,y++}n.point[_]=$,_++}else if(V.isHemisphereLight){let $=t.get(V);$.skyColor.copy(V.color).multiplyScalar(Y),$.groundColor.copy(V.groundColor).multiplyScalar(Y),n.hemi[m]=$,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let k=n.hash;(k.directionalLength!==p||k.pointLength!==_||k.spotLength!==w||k.rectAreaLength!==x||k.hemiLength!==m||k.numDirectionalShadows!==P||k.numPointShadows!==y||k.numSpotShadows!==S||k.numSpotMaps!==B||k.numLightProbes!==D)&&(n.directional.length=p,n.spot.length=w,n.rectArea.length=x,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=P,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+B-R,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=D,k.directionalLength=p,k.pointLength=_,k.spotLength=w,k.rectAreaLength=x,k.hemiLength=m,k.numDirectionalShadows=P,k.numPointShadows=y,k.numSpotShadows=S,k.numSpotMaps=B,k.numLightProbes=D,n.version=y1++)}function c(l,u){let d=0,f=0,p=0,_=0,w=0,x=u.matrixWorldInverse;for(let m=0,P=l.length;m<P;m++){let y=l[m];if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),d++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let S=n.hemi[w];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),w++}}}return{setup:a,setupView:c,state:n}}function ip(i){let t=new M1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function S1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ip(i),t.set(s,[a])):r>=o.length?(a=new ip(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var b1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`;function E1(i,t,e){let n=new _r,s=new It,r=new It,o=new Pe,a=new hc({depthPacking:mf}),c=new uc,l={},u=e.maxTextureSize,d={[Ci]:An,[An]:Ci,[Xe]:Xe},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:b1,fragmentShader:w1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ye;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new le(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let m=this.type;this.render=function(R,D,k){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Pi),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let Y=m!==gi&&this.type===gi,j=m===gi&&this.type!==gi;for(let lt=0,$=R.length;lt<$;lt++){let ht=R[lt],tt=ht.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ft=tt.getFrameExtents();if(s.multiply(ft),r.copy(tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,tt.mapSize.y=r.y)),tt.map===null||Y===!0||j===!0){let Gt=this.type!==gi?{minFilter:Dn,magFilter:Dn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new fi(s.x,s.y,Gt),tt.map.texture.name=ht.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let bt=tt.getViewportCount();for(let Gt=0;Gt<bt;Gt++){let ie=tt.getViewport(Gt);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),Z.viewport(o),tt.updateMatrices(ht,Gt),n=tt.getFrustum(),S(D,k,tt.camera,ht,this.type)}tt.isPointLightShadow!==!0&&this.type===gi&&P(tt,k),tt.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(T,b,V)};function P(R,D){let k=t.update(w);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(D,null,k,f,w,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(D,null,k,p,w,null)}function y(R,D,k,T){let b=null,V=k.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(V!==void 0)b=V;else if(b=k.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let Z=b.uuid,Y=D.uuid,j=l[Z];j===void 0&&(j={},l[Z]=j);let lt=j[Y];lt===void 0&&(lt=b.clone(),j[Y]=lt,D.addEventListener("dispose",B)),b=lt}if(b.visible=D.visible,b.wireframe=D.wireframe,T===gi?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:d[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Z=i.properties.get(b);Z.light=k}return b}function S(R,D,k,T,b){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===gi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,R.matrixWorld);let Y=t.update(R),j=R.material;if(Array.isArray(j)){let lt=Y.groups;for(let $=0,ht=lt.length;$<ht;$++){let tt=lt[$],ft=j[tt.materialIndex];if(ft&&ft.visible){let bt=y(R,ft,T,b);R.onBeforeShadow(i,R,D,k,Y,bt,tt),i.renderBufferDirect(k,null,Y,bt,R,tt),R.onAfterShadow(i,R,D,k,Y,bt,tt)}}}else if(j.visible){let lt=y(R,j,T,b);R.onBeforeShadow(i,R,D,k,Y,lt,null),i.renderBufferDirect(k,null,Y,lt,R,null),R.onAfterShadow(i,R,D,k,Y,lt,null)}}let Z=R.children;for(let Y=0,j=Z.length;Y<j;Y++)S(Z[Y],D,k,T,b)}function B(R){R.target.removeEventListener("dispose",B);for(let k in l){let T=l[k],b=R.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var T1={[Ec]:Tc,[Ac]:Ic,[Cc]:Pc,[_s]:Rc,[Tc]:Ec,[Ic]:Ac,[Pc]:Cc,[Rc]:_s};function A1(i,t){function e(){let O=!1,yt=new Pe,et=null,Ut=new Pe(0,0,0,0);return{setMask:function(dt){et!==dt&&!O&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){O=dt},setClear:function(dt,st,Tt,Vt,be){be===!0&&(dt*=Vt,st*=Vt,Tt*=Vt),yt.set(dt,st,Tt,Vt),Ut.equals(yt)===!1&&(i.clearColor(dt,st,Tt,Vt),Ut.copy(yt))},reset:function(){O=!1,et=null,Ut.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,et=null,Ut=null,dt=null;return{setReversed:function(st){if(yt!==st){let Tt=t.get("EXT_clip_control");st?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),yt=st;let Vt=dt;dt=null,this.setClear(Vt)}},getReversed:function(){return yt},setTest:function(st){st?Et(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(st){et!==st&&!O&&(i.depthMask(st),et=st)},setFunc:function(st){if(yt&&(st=T1[st]),Ut!==st){switch(st){case Ec:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=st}},setLocked:function(st){O=st},setClear:function(st){dt!==st&&(yt&&(st=1-st),i.clearDepth(st),dt=st)},reset:function(){O=!1,et=null,Ut=null,dt=null,yt=!1}}}function s(){let O=!1,yt=null,et=null,Ut=null,dt=null,st=null,Tt=null,Vt=null,be=null;return{setTest:function(ve){O||(ve?Et(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(ve){yt!==ve&&!O&&(i.stencilMask(ve),yt=ve)},setFunc:function(ve,cn,dn){(et!==ve||Ut!==cn||dt!==dn)&&(i.stencilFunc(ve,cn,dn),et=ve,Ut=cn,dt=dn)},setOp:function(ve,cn,dn){(st!==ve||Tt!==cn||Vt!==dn)&&(i.stencilOp(ve,cn,dn),st=ve,Tt=cn,Vt=dn)},setLocked:function(ve){O=ve},setClear:function(ve){be!==ve&&(i.clearStencil(ve),be=ve)},reset:function(){O=!1,yt=null,et=null,Ut=null,dt=null,st=null,Tt=null,Vt=null,be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],_=null,w=!1,x=null,m=null,P=null,y=null,S=null,B=null,R=null,D=new Qt(0,0,0),k=0,T=!1,b=null,V=null,Z=null,Y=null,j=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(tt)[1]),$=ht>=1):tt.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),$=ht>=2);let ft=null,bt={},Gt=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),jt=new Pe().fromArray(Gt),it=new Pe().fromArray(ie);function gt(O,yt,et,Ut){let dt=new Uint8Array(4),st=i.createTexture();i.bindTexture(O,st),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<et;Tt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(yt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return st}let Ft={};Ft[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Et(i.DEPTH_TEST),o.setFunc(_s),xe(!1),ge($h),Et(i.CULL_FACE),G(Pi);function Et(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ot(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function pe(O,yt){return d[O]!==yt?(i.bindFramebuffer(O,yt),d[O]=yt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function $t(O,yt){let et=p,Ut=!1;if(O){et=f.get(yt),et===void 0&&(et=[],f.set(yt,et));let dt=O.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Tt=dt.length;st<Tt;st++)et[st]=i.COLOR_ATTACHMENT0+st;et.length=dt.length,Ut=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(et)}function me(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Ae={[Ji]:i.FUNC_ADD,[Vd]:i.FUNC_SUBTRACT,[Gd]:i.FUNC_REVERSE_SUBTRACT};Ae[Hd]=i.MIN,Ae[Wd]=i.MAX;let se={[Xd]:i.ZERO,[qd]:i.ONE,[Yd]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[jd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[tf]:i.CONSTANT_COLOR,[ef]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function G(O,yt,et,Ut,dt,st,Tt,Vt,be,ve){if(O===Pi){w===!0&&(Ot(i.BLEND),w=!1);return}if(w===!1&&(Et(i.BLEND),w=!0),O!==kd){if(O!==x||ve!==T){if((m!==Ji||S!==Ji)&&(i.blendEquation(i.FUNC_ADD),m=Ji,S=Ji),ve)switch(O){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case br:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}P=null,y=null,B=null,R=null,D.set(0,0,0),k=0,x=O,T=ve}return}dt=dt||yt,st=st||et,Tt=Tt||Ut,(yt!==m||dt!==S)&&(i.blendEquationSeparate(Ae[yt],Ae[dt]),m=yt,S=dt),(et!==P||Ut!==y||st!==B||Tt!==R)&&(i.blendFuncSeparate(se[et],se[Ut],se[st],se[Tt]),P=et,y=Ut,B=st,R=Tt),(Vt.equals(D)===!1||be!==k)&&(i.blendColor(Vt.r,Vt.g,Vt.b,be),D.copy(Vt),k=be),x=O,T=!1}function qe(O,yt){O.side===Xe?Ot(i.CULL_FACE):Et(i.CULL_FACE);let et=O.side===An;yt&&(et=!et),xe(et),O.blending===xs&&O.transparent===!1?G(Pi):G(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ut=O.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),te(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function ge(O){O!==Od?(Et(i.CULL_FACE),O!==V&&(O===$h?i.cullFace(i.BACK):O===Bd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),V=O}function zt(O){O!==Z&&($&&i.lineWidth(O),Z=O)}function te(O,yt,et){O?(Et(i.POLYGON_OFFSET_FILL),(Y!==yt||j!==et)&&(i.polygonOffset(yt,et),Y=yt,j=et)):Ot(i.POLYGON_OFFSET_FILL)}function qt(O){O?Et(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function ee(O){O===void 0&&(O=i.TEXTURE0+lt-1),ft!==O&&(i.activeTexture(O),ft=O)}function he(O,yt,et){et===void 0&&(ft===null?et=i.TEXTURE0+lt-1:et=ft);let Ut=bt[et];Ut===void 0&&(Ut={type:void 0,texture:void 0},bt[et]=Ut),(Ut.type!==O||Ut.texture!==yt)&&(ft!==et&&(i.activeTexture(et),ft=et),i.bindTexture(O,yt||Ft[O]),Ut.type=O,Ut.texture=yt)}function U(){let O=bt[ft];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(O){jt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),jt.copy(O))}function Kt(O){it.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),it.copy(O))}function Jt(O,yt){let et=l.get(yt);et===void 0&&(et=new WeakMap,l.set(yt,et));let Ut=et.get(O);Ut===void 0&&(Ut=i.getUniformBlockIndex(yt,O.name),et.set(O,Ut))}function ot(O,yt){let Ut=l.get(yt).get(O);c.get(yt)!==Ut&&(i.uniformBlockBinding(yt,Ut,O.__bindingPointIndex),c.set(yt,Ut))}function F(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,bt={},d={},f=new WeakMap,p=[],_=null,w=!1,x=null,m=null,P=null,y=null,S=null,B=null,R=null,D=new Qt(0,0,0),k=0,T=!1,b=null,V=null,Z=null,Y=null,j=null,jt.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Et,disable:Ot,bindFramebuffer:pe,drawBuffers:$t,useProgram:me,setBlending:G,setMaterial:qe,setFlipSided:xe,setCullFace:ge,setLineWidth:zt,setPolygonOffset:te,setScissorTest:qt,activeTexture:ee,bindTexture:he,unbindTexture:U,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:kt,texImage3D:ut,updateUBOMapping:Jt,uniformBlockBinding:ot,texStorage2D:xt,texStorage3D:Nt,texSubImage2D:rt,texSubImage3D:ct,compressedTexSubImage2D:nt,compressedTexSubImage3D:Bt,scissor:Pt,viewport:Kt,reset:F}}function C1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,M){return p?new OffscreenCanvas(U,M):pr("canvas")}function w(U,M,q){let rt=1,ct=he(U);if((ct.width>q||ct.height>q)&&(rt=q/Math.max(ct.width,ct.height)),rt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let nt=Math.floor(rt*ct.width),Bt=Math.floor(rt*ct.height);d===void 0&&(d=_(nt,Bt));let xt=M?_(nt,Bt):d;return xt.width=nt,xt.height=Bt,xt.getContext("2d").drawImage(U,0,0,nt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Bt+")."),xt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),U;return U}function x(U){return U.generateMipmaps}function m(U){i.generateMipmap(U)}function P(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,M,q,rt,ct=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let nt=M;if(M===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),M===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),M===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),M===i.RGBA){let Bt=ct?mo:Se.getTransfer(rt);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=Bt===Le?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function S(U,M){let q;return U?M===null||M===ns||M===Ar?q=i.DEPTH24_STENCIL8:M===li?q=i.DEPTH32F_STENCIL8:M===Er&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ns||M===Ar?q=i.DEPTH_COMPONENT24:M===li?q=i.DEPTH_COMPONENT32F:M===Er&&(q=i.DEPTH_COMPONENT16),q}function B(U,M){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Dn&&U.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function R(U){let M=U.target;M.removeEventListener("dispose",R),k(M),M.isVideoTexture&&u.delete(M)}function D(U){let M=U.target;M.removeEventListener("dispose",D),b(M)}function k(U){let M=n.get(U);if(M.__webglInit===void 0)return;let q=U.source,rt=f.get(q);if(rt){let ct=rt[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&T(U),Object.keys(rt).length===0&&f.delete(q)}n.remove(U)}function T(U){let M=n.get(U);i.deleteTexture(M.__webglTexture);let q=U.source,rt=f.get(q);delete rt[M.__cacheKey],o.memory.textures--}function b(U){let M=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(M.__webglFramebuffer[rt]))for(let ct=0;ct<M.__webglFramebuffer[rt].length;ct++)i.deleteFramebuffer(M.__webglFramebuffer[rt][ct]);else i.deleteFramebuffer(M.__webglFramebuffer[rt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[rt])}else{if(Array.isArray(M.__webglFramebuffer))for(let rt=0;rt<M.__webglFramebuffer.length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[rt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let rt=0;rt<M.__webglColorRenderbuffer.length;rt++)M.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[rt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=U.textures;for(let rt=0,ct=q.length;rt<ct;rt++){let nt=n.get(q[rt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(q[rt])}n.remove(U)}let V=0;function Z(){V=0}function Y(){let U=V;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),V+=1,U}function j(U){let M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function lt(U,M){let q=n.get(U);if(U.isVideoTexture&&qt(U),U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){let rt=U.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(q,U,M);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function $(U,M){let q=n.get(U);if(U.version>0&&q.__version!==U.version){Ft(q,U,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function ht(U,M){let q=n.get(U);if(U.version>0&&q.__version!==U.version){Ft(q,U,M);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function tt(U,M){let q=n.get(U);if(U.version>0&&q.__version!==U.version){Et(q,U,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let ft={[Jn]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},bt={[Dn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Uc]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Gt={[xf]:i.NEVER,[bf]:i.ALWAYS,[_f]:i.LESS,[hu]:i.LEQUAL,[yf]:i.EQUAL,[Sf]:i.GEQUAL,[vf]:i.GREATER,[Mf]:i.NOTEQUAL};function ie(U,M){if(M.type===li&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ri||M.magFilter===Uc||M.magFilter===Xo||M.magFilter===xi||M.minFilter===ri||M.minFilter===Uc||M.minFilter===Xo||M.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,ft[M.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,ft[M.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,ft[M.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,bt[M.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,bt[M.minFilter]),M.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Dn||M.minFilter!==Xo&&M.minFilter!==xi||M.type===li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function jt(U,M){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",R));let rt=M.source,ct=f.get(rt);ct===void 0&&(ct={},f.set(rt,ct));let nt=j(M);if(nt!==U.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ct[nt].usedTimes++;let Bt=ct[U.__cacheKey];Bt!==void 0&&(ct[U.__cacheKey].usedTimes--,Bt.usedTimes===0&&T(M)),U.__cacheKey=nt,U.__webglTexture=ct[nt].texture}return q}function it(U,M,q){return Math.floor(Math.floor(U/q)/M)}function gt(U,M,q,rt){let nt=U.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,rt,M.data);else{nt.sort((ut,Pt)=>ut.start-Pt.start);let Bt=0;for(let ut=1;ut<nt.length;ut++){let Pt=nt[Bt],Kt=nt[ut],Jt=Pt.start+Pt.count,ot=it(Kt.start,M.width,4),F=it(Pt.start,M.width,4);Kt.start<=Jt+1&&ot===F&&it(Kt.start+Kt.count-1,M.width,4)===ot?Pt.count=Math.max(Pt.count,Kt.start+Kt.count-Pt.start):(++Bt,nt[Bt]=Kt)}nt.length=Bt+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ut=0,Pt=nt.length;ut<Pt;ut++){let Kt=nt[ut],Jt=Math.floor(Kt.start/4),ot=Math.ceil(Kt.count/4),F=Jt%M.width,O=Math.floor(Jt/M.width),yt=ot,et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,F),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,F,O,yt,et,q,rt,M.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function Ft(U,M,q){let rt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=i.TEXTURE_3D);let ct=jt(U,M),nt=M.source;e.bindTexture(rt,U.__webglTexture,i.TEXTURE0+q);let Bt=n.get(nt);if(nt.version!==Bt.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let xt=Se.getPrimaries(Se.workingColorSpace),Nt=M.colorSpace===Di?null:Se.getPrimaries(M.colorSpace),kt=M.colorSpace===Di||xt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let ut=w(M.image,!1,s.maxTextureSize);ut=ee(M,ut);let Pt=r.convert(M.format,M.colorSpace),Kt=r.convert(M.type),Jt=y(M.internalFormat,Pt,Kt,M.colorSpace,M.isVideoTexture);ie(rt,M);let ot,F=M.mipmaps,O=M.isVideoTexture!==!0,yt=Bt.__version===void 0||ct===!0,et=nt.dataReady,Ut=B(M,ut);if(M.isDepthTexture)Jt=S(M.format===Cr,M.type),yt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Jt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Jt,ut.width,ut.height,0,Pt,Kt,null));else if(M.isDataTexture)if(F.length>0){O&&yt&&e.texStorage2D(i.TEXTURE_2D,Ut,Jt,F[0].width,F[0].height);for(let dt=0,st=F.length;dt<st;dt++)ot=F[dt],O?et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,Pt,Kt,ot.data):e.texImage2D(i.TEXTURE_2D,dt,Jt,ot.width,ot.height,0,Pt,Kt,ot.data);M.generateMipmaps=!1}else O?(yt&&e.texStorage2D(i.TEXTURE_2D,Ut,Jt,ut.width,ut.height),et&&gt(M,ut,Pt,Kt)):e.texImage2D(i.TEXTURE_2D,0,Jt,ut.width,ut.height,0,Pt,Kt,ut.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Jt,F[0].width,F[0].height,ut.depth);for(let dt=0,st=F.length;dt<st;dt++)if(ot=F[dt],M.format!==Kn)if(Pt!==null)if(O){if(et)if(M.layerUpdates.size>0){let Tt=xu(ot.width,ot.height,M.format,M.type);for(let Vt of M.layerUpdates){let be=ot.data.subarray(Vt*Tt/ot.data.BYTES_PER_ELEMENT,(Vt+1)*Tt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Vt,ot.width,ot.height,1,Pt,be)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,ut.depth,Pt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Jt,ot.width,ot.height,ut.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,ot.width,ot.height,ut.depth,Pt,Kt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Jt,ot.width,ot.height,ut.depth,0,Pt,Kt,ot.data)}else{O&&yt&&e.texStorage2D(i.TEXTURE_2D,Ut,Jt,F[0].width,F[0].height);for(let dt=0,st=F.length;dt<st;dt++)ot=F[dt],M.format!==Kn?Pt!==null?O?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Jt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,ot.width,ot.height,Pt,Kt,ot.data):e.texImage2D(i.TEXTURE_2D,dt,Jt,ot.width,ot.height,0,Pt,Kt,ot.data)}else if(M.isDataArrayTexture)if(O){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Jt,ut.width,ut.height,ut.depth),et)if(M.layerUpdates.size>0){let dt=xu(ut.width,ut.height,M.format,M.type);for(let st of M.layerUpdates){let Tt=ut.data.subarray(st*dt/ut.data.BYTES_PER_ELEMENT,(st+1)*dt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ut.width,ut.height,1,Pt,Kt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Kt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,ut.width,ut.height,ut.depth,0,Pt,Kt,ut.data);else if(M.isData3DTexture)O?(yt&&e.texStorage3D(i.TEXTURE_3D,Ut,Jt,ut.width,ut.height,ut.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Kt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,ut.width,ut.height,ut.depth,0,Pt,Kt,ut.data);else if(M.isFramebufferTexture){if(yt)if(O)e.texStorage2D(i.TEXTURE_2D,Ut,Jt,ut.width,ut.height);else{let dt=ut.width,st=ut.height;for(let Tt=0;Tt<Ut;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Jt,dt,st,0,Pt,Kt,null),dt>>=1,st>>=1}}else if(F.length>0){if(O&&yt){let dt=he(F[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Jt,dt.width,dt.height)}for(let dt=0,st=F.length;dt<st;dt++)ot=F[dt],O?et&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Pt,Kt,ot):e.texImage2D(i.TEXTURE_2D,dt,Jt,Pt,Kt,ot);M.generateMipmaps=!1}else if(O){if(yt){let dt=he(ut);e.texStorage2D(i.TEXTURE_2D,Ut,Jt,dt.width,dt.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Kt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Pt,Kt,ut);x(M)&&m(rt),Bt.__version=nt.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function Et(U,M,q){if(M.image.length!==6)return;let rt=jt(U,M),ct=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);let nt=n.get(ct);if(ct.version!==nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let Bt=Se.getPrimaries(Se.workingColorSpace),xt=M.colorSpace===Di?null:Se.getPrimaries(M.colorSpace),Nt=M.colorSpace===Di||Bt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let kt=M.isCompressedTexture||M.image[0].isCompressedTexture,ut=M.image[0]&&M.image[0].isDataTexture,Pt=[];for(let st=0;st<6;st++)!kt&&!ut?Pt[st]=w(M.image[st],!0,s.maxCubemapSize):Pt[st]=ut?M.image[st].image:M.image[st],Pt[st]=ee(M,Pt[st]);let Kt=Pt[0],Jt=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),F=y(M.internalFormat,Jt,ot,M.colorSpace),O=M.isVideoTexture!==!0,yt=nt.__version===void 0||rt===!0,et=ct.dataReady,Ut=B(M,Kt);ie(i.TEXTURE_CUBE_MAP,M);let dt;if(kt){O&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,F,Kt.width,Kt.height);for(let st=0;st<6;st++){dt=Pt[st].mipmaps;for(let Tt=0;Tt<dt.length;Tt++){let Vt=dt[Tt];M.format!==Kn?Jt!==null?O?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,Vt.width,Vt.height,Jt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,F,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,0,0,Vt.width,Vt.height,Jt,ot,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt,F,Vt.width,Vt.height,0,Jt,ot,Vt.data)}}}else{if(dt=M.mipmaps,O&&yt){dt.length>0&&Ut++;let st=he(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,F,st.width,st.height)}for(let st=0;st<6;st++)if(ut){O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Pt[st].width,Pt[st].height,Jt,ot,Pt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,F,Pt[st].width,Pt[st].height,0,Jt,ot,Pt[st].data);for(let Tt=0;Tt<dt.length;Tt++){let be=dt[Tt].image[st].image;O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,be.width,be.height,Jt,ot,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,F,be.width,be.height,0,Jt,ot,be.data)}}else{O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Jt,ot,Pt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,F,Jt,ot,Pt[st]);for(let Tt=0;Tt<dt.length;Tt++){let Vt=dt[Tt];O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,0,0,Jt,ot,Vt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Tt+1,F,Jt,ot,Vt.image[st])}}}x(M)&&m(i.TEXTURE_CUBE_MAP),nt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function Ot(U,M,q,rt,ct,nt){let Bt=r.convert(q.format,q.colorSpace),xt=r.convert(q.type),Nt=y(q.internalFormat,Bt,xt,q.colorSpace),kt=n.get(M),ut=n.get(q);if(ut.__renderTarget=M,!kt.__hasExternalTextures){let Pt=Math.max(1,M.width>>nt),Kt=Math.max(1,M.height>>nt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,Nt,Pt,Kt,M.depth,0,Bt,xt,null):e.texImage2D(ct,nt,Nt,Pt,Kt,0,Bt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),te(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ct,ut.__webglTexture,0,zt(M)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ct,ut.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(U,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),M.depthBuffer){let rt=M.depthTexture,ct=rt&&rt.isDepthTexture?rt.type:null,nt=S(M.stencilBuffer,ct),Bt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=zt(M);te(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,nt,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,U)}else{let rt=M.textures;for(let ct=0;ct<rt.length;ct++){let nt=rt[ct],Bt=r.convert(nt.format,nt.colorSpace),xt=r.convert(nt.type),Nt=y(nt.internalFormat,Bt,xt,nt.colorSpace),kt=zt(M);q&&te(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Nt,M.width,M.height):te(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $t(U,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(M.depthTexture);rt.__renderTarget=M,(!rt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),lt(M.depthTexture,0);let ct=rt.__webglTexture,nt=zt(M);if(M.depthTexture.format===fr)te(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(M.depthTexture.format===Cr)te(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function me(U){let M=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){let rt=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let ct=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",ct)};rt.addEventListener("dispose",ct),M.__depthDisposeCallback=ct}M.__boundDepthTexture=rt}if(U.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let rt=U.texture.mipmaps;rt&&rt.length>0?$t(M.__webglFramebuffer[0],U):$t(M.__webglFramebuffer,U)}else if(q){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=i.createRenderbuffer(),pe(M.__webglDepthbuffer[rt],U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}else{let rt=U.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pe(M.__webglDepthbuffer,U,!1);else{let ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(U,M,q){let rt=n.get(U);M!==void 0&&Ot(rt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&me(U)}function se(U){let M=U.texture,q=n.get(U),rt=n.get(M);U.addEventListener("dispose",D);let ct=U.textures,nt=U.isWebGLCubeRenderTarget===!0,Bt=ct.length>1;if(Bt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=M.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[xt]=[];for(let Nt=0;Nt<M.mipmaps.length;Nt++)q.__webglFramebuffer[xt][Nt]=i.createFramebuffer()}else q.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let xt=0;xt<M.mipmaps.length;xt++)q.__webglFramebuffer[xt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let xt=0,Nt=ct.length;xt<Nt;xt++){let kt=n.get(ct[xt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&te(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let xt=0;xt<ct.length;xt++){let Nt=ct[xt];q.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[xt]);let kt=r.convert(Nt.format,Nt.colorSpace),ut=r.convert(Nt.type),Pt=y(Nt.internalFormat,kt,ut,Nt.colorSpace,U.isXRRenderTarget===!0),Kt=zt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Pt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,q.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,M);for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Nt=0;Nt<M.mipmaps.length;Nt++)Ot(q.__webglFramebuffer[xt][Nt],U,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt);else Ot(q.__webglFramebuffer[xt],U,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);x(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let xt=0,Nt=ct.length;xt<Nt;xt++){let kt=ct[xt],ut=n.get(kt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),ie(i.TEXTURE_2D,kt),Ot(q.__webglFramebuffer,U,kt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),x(kt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),ie(xt,M),M.mipmaps&&M.mipmaps.length>0)for(let Nt=0;Nt<M.mipmaps.length;Nt++)Ot(q.__webglFramebuffer[Nt],U,M,i.COLOR_ATTACHMENT0,xt,Nt);else Ot(q.__webglFramebuffer,U,M,i.COLOR_ATTACHMENT0,xt,0);x(M)&&m(xt),e.unbindTexture()}U.depthBuffer&&me(U)}function G(U){let M=U.textures;for(let q=0,rt=M.length;q<rt;q++){let ct=M[q];if(x(ct)){let nt=P(U),Bt=n.get(ct).__webglTexture;e.bindTexture(nt,Bt),m(nt),e.unbindTexture()}}}let qe=[],xe=[];function ge(U){if(U.samples>0){if(te(U)===!1){let M=U.textures,q=U.width,rt=U.height,ct=i.COLOR_BUFFER_BIT,nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(U),xt=M.length>1;if(xt)for(let kt=0;kt<M.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer);let Nt=U.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let kt=0;kt<M.length;kt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[kt]);let ut=n.get(M[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,ct,i.NEAREST),c===!0&&(qe.length=0,xe.length=0,qe.push(i.COLOR_ATTACHMENT0+kt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(qe.push(nt),xe.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let kt=0;kt<M.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[kt]);let ut=n.get(M[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let M=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function zt(U){return Math.min(s.maxSamples,U.samples)}function te(U){let M=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qt(U){let M=o.render.frame;u.get(U)!==M&&(u.set(U,M),U.update())}function ee(U,M){let q=U.colorSpace,rt=U.format,ct=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==ys&&q!==Di&&(Se.getTransfer(q)===Le?(rt!==Kn||ct!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function he(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=Z,this.setTexture2D=lt,this.setTexture2DArray=$,this.setTexture3D=ht,this.setTextureCube=tt,this.rebindTextures=Ae,this.setupRenderTarget=se,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=te}function R1(i,t){function e(n,s=Di){let r,o=Se.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Tr)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===Kn)return i.RGBA;if(n===fr)return i.DEPTH_COMPONENT;if(n===Cr)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===au)return i.RG;if(n===kc)return i.RG_INTEGER;if(n===Vc)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Jo)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Hc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===ll||n===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var I1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P1=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:I1,fragmentShader:P1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,_=null,w=new Iu,x=e.getContextAttributes(),m=null,P=null,y=[],S=[],B=new It,R=null,D=new gn;D.viewport=new Pe;let k=new gn;k.viewport=new Pe;let T=[D,k],b=new Sc,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let gt=y[it];return gt===void 0&&(gt=new gr,y[it]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(it){let gt=y[it];return gt===void 0&&(gt=new gr,y[it]=gt),gt.getGripSpace()},this.getHand=function(it){let gt=y[it];return gt===void 0&&(gt=new gr,y[it]=gt),gt.getHandSpace()};function Y(it){let gt=S.indexOf(it.inputSource);if(gt===-1)return;let Ft=y[gt];Ft!==void 0&&(Ft.update(it.inputSource,it.frame,l||o),Ft.dispatchEvent({type:it.type,data:it.inputSource}))}function j(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",lt);for(let it=0;it<y.length;it++){let gt=S[it];gt!==null&&(S[it]=null,y[it].disconnect(gt))}V=null,Z=null,w.reset(),t.setRenderTarget(m),p=null,f=null,d=null,s=null,P=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(it){l=it},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",j),s.addEventListener("inputsourceschange",lt),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Et=null,Ot=null;x.depth&&(Ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=x.stencil?Cr:fr,Et=x.stencil?Ar:ns);let pe={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),P=new fi(f.textureWidth,f.textureHeight,{format:Kn,type:ci,depthTexture:new To(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ft={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),P=new fi(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function lt(it){for(let gt=0;gt<it.removed.length;gt++){let Ft=it.removed[gt],Et=S.indexOf(Ft);Et>=0&&(S[Et]=null,y[Et].disconnect(Ft))}for(let gt=0;gt<it.added.length;gt++){let Ft=it.added[gt],Et=S.indexOf(Ft);if(Et===-1){for(let pe=0;pe<y.length;pe++)if(pe>=S.length){S.push(Ft),Et=pe;break}else if(S[pe]===null){S[pe]=Ft,Et=pe;break}if(Et===-1)break}let Ot=y[Et];Ot&&Ot.connect(Ft)}}let $=new H,ht=new H;function tt(it,gt,Ft){$.setFromMatrixPosition(gt.matrixWorld),ht.setFromMatrixPosition(Ft.matrixWorld);let Et=$.distanceTo(ht),Ot=gt.projectionMatrix.elements,pe=Ft.projectionMatrix.elements,$t=Ot[14]/(Ot[10]-1),me=Ot[14]/(Ot[10]+1),Ae=(Ot[9]+1)/Ot[5],se=(Ot[9]-1)/Ot[5],G=(Ot[8]-1)/Ot[0],qe=(pe[8]+1)/pe[0],xe=$t*G,ge=$t*qe,zt=Et/(-G+qe),te=zt*-G;if(gt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(te),it.translateZ(zt),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Ot[10]===-1)it.projectionMatrix.copy(gt.projectionMatrix),it.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let qt=$t+zt,ee=me+zt,he=xe-te,U=ge+(Et-te),M=Ae*me/ee*qt,q=se*me/ee*qt;it.projectionMatrix.makePerspective(he,U,M,q,qt,ee),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function ft(it,gt){gt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(gt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let gt=it.near,Ft=it.far;w.texture!==null&&(w.depthNear>0&&(gt=w.depthNear),w.depthFar>0&&(Ft=w.depthFar)),b.near=k.near=D.near=gt,b.far=k.far=D.far=Ft,(V!==b.near||Z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),V=b.near,Z=b.far),D.layers.mask=it.layers.mask|2,k.layers.mask=it.layers.mask|4,b.layers.mask=D.layers.mask|k.layers.mask;let Et=it.parent,Ot=b.cameras;ft(b,Et);for(let pe=0;pe<Ot.length;pe++)ft(Ot[pe],Et);Ot.length===2?tt(b,D,k):b.projectionMatrix.copy(D.projectionMatrix),bt(it,b,Et)};function bt(it,gt,Ft){Ft===null?it.matrix.copy(gt.matrixWorld):(it.matrix.copy(Ft.matrixWorld),it.matrix.invert(),it.matrix.multiply(gt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(gt.projectionMatrix),it.projectionMatrixInverse.copy(gt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ja*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(it){c=it,f!==null&&(f.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(b)};let Gt=null;function ie(it,gt){if(u=gt.getViewerPose(l||o),_=gt,u!==null){let Ft=u.views;p!==null&&(t.setRenderTargetFramebuffer(P,p.framebuffer),t.setRenderTarget(P));let Et=!1;Ft.length!==b.cameras.length&&(b.cameras.length=0,Et=!0);for(let $t=0;$t<Ft.length;$t++){let me=Ft[$t],Ae=null;if(p!==null)Ae=p.getViewport(me);else{let G=d.getViewSubImage(f,me);Ae=G.viewport,$t===0&&(t.setRenderTargetTextures(P,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(P))}let se=T[$t];se===void 0&&(se=new gn,se.layers.enable($t),se.viewport=new Pe,T[$t]=se),se.matrix.fromArray(me.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(me.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),$t===0&&(b.matrix.copy(se.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Et===!0&&b.cameras.push(se)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let $t=d.getDepthInformation(Ft[0]);$t&&$t.isValid&&$t.texture&&w.init(t,$t,s.renderState)}}for(let Ft=0;Ft<y.length;Ft++){let Et=S[Ft],Ot=y[Ft];Et!==null&&Ot!==void 0&&Ot.update(Et,gt,l||o)}Gt&&Gt(it,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let jt=new sp;jt.setAnimationLoop(ie),this.setAnimationLoop=function(it){Gt=it},this.dispose=function(){}}},Ps=new oi,L1=new Ue;function D1(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,fu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,P,y,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),d(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),_(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),w(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,P,y):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===An&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===An&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let P=t.get(m),y=P.envMap,S=P.envMapRotation;y&&(x.envMap.value=y,Ps.copy(S),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),x.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(Ps)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,P,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*P,x.scale.value=y*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,P){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,m){m.matcap&&(x.matcap.value=m.matcap)}function w(x,m){let P=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(P,y){let S=y.program;n.uniformBlockBinding(P,S)}function l(P,y){let S=s[P.id];S===void 0&&(_(P),S=u(P),s[P.id]=S,P.addEventListener("dispose",x));let B=y.program;n.updateUBOMapping(P,B);let R=t.render.frame;r[P.id]!==R&&(f(P),r[P.id]=R)}function u(P){let y=d();P.__bindingPointIndex=y;let S=i.createBuffer(),B=P.__size,R=P.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,B,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function d(){for(let P=0;P<a;P++)if(o.indexOf(P)===-1)return o.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){let y=s[P.id],S=P.uniforms,B=P.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,D=S.length;R<D;R++){let k=Array.isArray(S[R])?S[R]:[S[R]];for(let T=0,b=k.length;T<b;T++){let V=k[T];if(p(V,R,T,B)===!0){let Z=V.__offset,Y=Array.isArray(V.value)?V.value:[V.value],j=0;for(let lt=0;lt<Y.length;lt++){let $=Y[lt],ht=w($);typeof $=="number"||typeof $=="boolean"?(V.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,Z+j,V.__data)):$.isMatrix3?(V.__data[0]=$.elements[0],V.__data[1]=$.elements[1],V.__data[2]=$.elements[2],V.__data[3]=0,V.__data[4]=$.elements[3],V.__data[5]=$.elements[4],V.__data[6]=$.elements[5],V.__data[7]=0,V.__data[8]=$.elements[6],V.__data[9]=$.elements[7],V.__data[10]=$.elements[8],V.__data[11]=0):($.toArray(V.__data,j),j+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(P,y,S,B){let R=P.value,D=y+"_"+S;if(B[D]===void 0)return typeof R=="number"||typeof R=="boolean"?B[D]=R:B[D]=R.clone(),!0;{let k=B[D];if(typeof R=="number"||typeof R=="boolean"){if(k!==R)return B[D]=R,!0}else if(k.equals(R)===!1)return k.copy(R),!0}return!1}function _(P){let y=P.uniforms,S=0,B=16;for(let D=0,k=y.length;D<k;D++){let T=Array.isArray(y[D])?y[D]:[y[D]];for(let b=0,V=T.length;b<V;b++){let Z=T[b],Y=Array.isArray(Z.value)?Z.value:[Z.value];for(let j=0,lt=Y.length;j<lt;j++){let $=Y[j],ht=w($),tt=S%B,ft=tt%ht.boundary,bt=tt+ft;S+=ft,bt!==0&&B-bt<ht.storage&&(S+=B-bt),Z.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=ht.storage}}}let R=S%B;return R>0&&(S+=B-R),P.__size=S,P.__cache={},this}function w(P){let y={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(y.boundary=4,y.storage=4):P.isVector2?(y.boundary=8,y.storage=8):P.isVector3||P.isColor?(y.boundary=16,y.storage=12):P.isVector4?(y.boundary=16,y.storage=16):P.isMatrix3?(y.boundary=48,y.storage=48):P.isMatrix4?(y.boundary=64,y.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),y}function x(P){let y=P.target;y.removeEventListener("dispose",x);let S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let P in s)i.deleteBuffer(s[P]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var _l=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),w=new Int32Array(4),x=null,m=null,P=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,B=!1;this._outputColorSpace=Fe;let R=0,D=0,k=null,T=-1,b=null,V=new Pe,Z=new Pe,Y=null,j=new Qt(0),lt=0,$=e.width,ht=e.height,tt=1,ft=null,bt=null,Gt=new Pe(0,0,$,ht),ie=new Pe(0,0,$,ht),jt=!1,it=new _r,gt=!1,Ft=!1,Et=new Ue,Ot=new Ue,pe=new H,$t=new Pe,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function se(){return k===null?tt:1}let G=n;function qe(A,X){return e.getContext(A,X)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",st,!1),G===null){let X="webgl2";if(G=qe(X,A),G===null)throw qe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let xe,ge,zt,te,qt,ee,he,U,M,q,rt,ct,nt,Bt,xt,Nt,kt,ut,Pt,Kt,Jt,ot,F,O;function yt(){xe=new jx(G),xe.init(),ot=new R1(G,xe),ge=new Xx(G,xe,t,ot),zt=new A1(G,xe),ge.reverseDepthBuffer&&f&&zt.buffers.depth.setReversed(!0),te=new e_(G),qt=new p1,ee=new C1(G,xe,zt,qt,ge,ot,te),he=new Yx(S),U=new Kx(S),M=new a0(G),F=new Hx(G,M),q=new Qx(G,M,te,F),rt=new i_(G,q,M,te),Pt=new n_(G,ge,ee),Nt=new qx(qt),ct=new f1(S,he,U,xe,ge,F,Nt),nt=new D1(S,qt),Bt=new g1,xt=new S1(xe),ut=new Gx(S,he,U,zt,rt,p,c),kt=new E1(S,rt,ge),O=new U1(G,te,ge,zt),Kt=new Wx(G,xe,te),Jt=new t_(G,xe,te),te.programs=ct.programs,S.capabilities=ge,S.extensions=xe,S.properties=qt,S.renderLists=Bt,S.shadowMap=kt,S.state=zt,S.info=te}yt();let et=new Pu(S,G);this.xr=et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize($,ht,!1))},this.getSize=function(A){return A.set($,ht)},this.setSize=function(A,X,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,ht=X,e.width=Math.floor(A*tt),e.height=Math.floor(X*tt),J===!0&&(e.style.width=A+"px",e.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set($*tt,ht*tt).floor()},this.setDrawingBufferSize=function(A,X,J){$=A,ht=X,tt=J,e.width=Math.floor(A*J),e.height=Math.floor(X*J),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Gt)},this.setViewport=function(A,X,J,K){A.isVector4?Gt.set(A.x,A.y,A.z,A.w):Gt.set(A,X,J,K),zt.viewport(V.copy(Gt).multiplyScalar(tt).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,X,J,K){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,X,J,K),zt.scissor(Z.copy(ie).multiplyScalar(tt).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){zt.setScissorTest(jt=A)},this.setOpaqueSort=function(A){ft=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,J=!0){let K=0;if(A){let W=!1;if(k!==null){let pt=k.texture.format;W=pt===Vc||pt===kc||pt===Bc}if(W){let pt=k.texture.type,_t=pt===ci||pt===ns||pt===Er||pt===Ar||pt===Fc||pt===zc,At=ut.getClearColor(),Rt=ut.getClearAlpha(),Ht=At.r,Xt=At.g,vt=At.b;_t?(_[0]=Ht,_[1]=Xt,_[2]=vt,_[3]=Rt,G.clearBufferuiv(G.COLOR,0,_)):(w[0]=Ht,w[1]=Xt,w[2]=vt,w[3]=Rt,G.clearBufferiv(G.COLOR,0,w))}else K|=G.COLOR_BUFFER_BIT}X&&(K|=G.DEPTH_BUFFER_BIT),J&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),ut.dispose(),Bt.dispose(),xt.dispose(),qt.dispose(),he.dispose(),U.dispose(),rt.dispose(),F.dispose(),O.dispose(),ct.dispose(),et.dispose(),et.removeEventListener("sessionstart",ks),et.removeEventListener("sessionend",Vs),Cn.stop()};function Ut(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let A=te.autoReset,X=kt.enabled,J=kt.autoUpdate,K=kt.needsUpdate,W=kt.type;yt(),te.autoReset=A,kt.enabled=X,kt.autoUpdate=J,kt.needsUpdate=K,kt.type=W}function st(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Tt(A){let X=A.target;X.removeEventListener("dispose",Tt),Vt(X)}function Vt(A){be(A),qt.remove(A)}function be(A){let X=qt.get(A).programs;X!==void 0&&(X.forEach(function(J){ct.releaseProgram(J)}),A.isShaderMaterial&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,J,K,W,pt){X===null&&(X=me);let _t=W.isMesh&&W.matrixWorld.determinant()<0,At=Pl(A,X,J,K,W);zt.setMaterial(K,_t);let Rt=J.index,Ht=1;if(K.wireframe===!0){if(Rt=q.getWireframeAttribute(J),Rt===void 0)return;Ht=2}let Xt=J.drawRange,vt=J.attributes.position,Dt=Xt.start*Ht,_e=(Xt.start+Xt.count)*Ht;pt!==null&&(Dt=Math.max(Dt,pt.start*Ht),_e=Math.min(_e,(pt.start+pt.count)*Ht)),Rt!==null?(Dt=Math.max(Dt,0),_e=Math.min(_e,Rt.count)):vt!=null&&(Dt=Math.max(Dt,0),_e=Math.min(_e,vt.count));let Oe=_e-Dt;if(Oe<0||Oe===1/0)return;F.setup(W,K,At,J,Rt);let ye,oe=Kt;if(Rt!==null&&(ye=M.get(Rt),oe=Jt,oe.setIndex(ye)),W.isMesh)K.wireframe===!0?(zt.setLineWidth(K.wireframeLinewidth*se()),oe.setMode(G.LINES)):oe.setMode(G.TRIANGLES);else if(W.isLine){let Yt=K.linewidth;Yt===void 0&&(Yt=1),zt.setLineWidth(Yt*se()),W.isLineSegments?oe.setMode(G.LINES):W.isLineLoop?oe.setMode(G.LINE_LOOP):oe.setMode(G.LINE_STRIP)}else W.isPoints?oe.setMode(G.POINTS):W.isSprite&&oe.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Yt=W._multiDrawStarts,en=W._multiDrawCounts,we=W._multiDrawCount,Fn=Rt?M.get(Rt).bytesPerElement:1,Fi=qt.get(K).currentProgram.getUniforms();for(let wn=0;wn<we;wn++)Fi.setValue(G,"_gl_DrawID",wn),oe.render(Yt[wn]/Fn,en[wn])}else if(W.isInstancedMesh)oe.renderInstances(Dt,Oe,W.count);else if(J.isInstancedBufferGeometry){let Yt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,en=Math.min(J.instanceCount,Yt);oe.renderInstances(Dt,Oe,en)}else oe.render(Dt,Oe)};function ve(A,X,J){A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Ws(A,X,J),A.side=Ci,A.needsUpdate=!0,Ws(A,X,J),A.side=Xe):Ws(A,X,J)}this.compile=function(A,X,J=null){J===null&&(J=A),m=xt.get(J),m.init(X),y.push(m),J.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),A!==J&&A.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let K=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let _t=0;_t<pt.length;_t++){let At=pt[_t];ve(At,J,W),K.add(At)}else ve(pt,J,W),K.add(pt)}),m=y.pop(),K},this.compileAsync=function(A,X,J=null){let K=this.compile(A,X,J);return new Promise(W=>{function pt(){if(K.forEach(function(_t){qt.get(_t).currentProgram.isReady()&&K.delete(_t)}),K.size===0){W(A);return}setTimeout(pt,10)}xe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let cn=null;function dn(A){cn&&cn(A)}function ks(){Cn.stop()}function Vs(){Cn.start()}let Cn=new sp;Cn.setAnimationLoop(dn),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(A){cn=A,et.setAnimationLoop(A),A===null?Cn.stop():Cn.start()},et.addEventListener("sessionstart",ks),et.addEventListener("sessionend",Vs),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(X),X=et.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,X,k),m=xt.get(A,y.length),m.init(X),y.push(m),Ot.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),it.setFromProjectionMatrix(Ot),Ft=this.localClippingEnabled,gt=Nt.init(this.clippingPlanes,Ft),x=Bt.get(A,P.length),x.init(),P.push(x),et.enabled===!0&&et.isPresenting===!0){let pt=S.xr.getDepthSensingMesh();pt!==null&&Gs(pt,X,-1/0,S.sortObjects)}Gs(A,X,0,S.sortObjects),x.finish(),S.sortObjects===!0&&x.sort(ft,bt),Ae=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ae&&ut.addToRenderList(x,A),this.info.render.frame++,gt===!0&&Nt.beginShadows();let J=m.state.shadowsArray;kt.render(J,A,X),gt===!0&&Nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=x.opaque,W=x.transmissive;if(m.setupLights(),X.isArrayCamera){let pt=X.cameras;if(W.length>0)for(let _t=0,At=pt.length;_t<At;_t++){let Rt=pt[_t];Hs(K,W,A,Rt)}Ae&&ut.render(A);for(let _t=0,At=pt.length;_t<At;_t++){let Rt=pt[_t];Fr(x,A,Rt,Rt.viewport)}}else W.length>0&&Hs(K,W,A,X),Ae&&ut.render(A),Fr(x,A,X);k!==null&&D===0&&(ee.updateMultisampleRenderTarget(k),ee.updateRenderTargetMipmap(k)),A.isScene===!0&&A.onAfterRender(S,A,X),F.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],gt===!0&&Nt.setGlobalState(S.clippingPlanes,m.state.camera)):m=null,P.pop(),P.length>0?x=P[P.length-1]:x=null};function Gs(A,X,J,K){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||it.intersectsSprite(A)){K&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ot);let _t=rt.update(A),At=A.material;At.visible&&x.push(A,_t,At,J,$t.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||it.intersectsObject(A))){let _t=rt.update(A),At=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),$t.copy(_t.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(Ot)),Array.isArray(At)){let Rt=_t.groups;for(let Ht=0,Xt=Rt.length;Ht<Xt;Ht++){let vt=Rt[Ht],Dt=At[vt.materialIndex];Dt&&Dt.visible&&x.push(A,_t,Dt,J,$t.z,vt)}}else At.visible&&x.push(A,_t,At,J,$t.z,null)}}let pt=A.children;for(let _t=0,At=pt.length;_t<At;_t++)Gs(pt[_t],X,J,K)}function Fr(A,X,J,K){let W=A.opaque,pt=A.transmissive,_t=A.transparent;m.setupLightsView(J),gt===!0&&Nt.setGlobalState(S.clippingPlanes,J),K&&zt.viewport(V.copy(K)),W.length>0&&os(W,X,J),pt.length>0&&os(pt,X,J),_t.length>0&&os(_t,X,J),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Hs(A,X,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new fi(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Tr:ci,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let pt=m.state.transmissionRenderTarget[K.id],_t=K.viewport||V;pt.setSize(_t.z*S.transmissionResolutionScale,_t.w*S.transmissionResolutionScale);let At=S.getRenderTarget();S.setRenderTarget(pt),S.getClearColor(j),lt=S.getClearAlpha(),lt<1&&S.setClearColor(16777215,.5),S.clear(),Ae&&ut.render(J);let Rt=S.toneMapping;S.toneMapping=Li;let Ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),gt===!0&&Nt.setGlobalState(S.clippingPlanes,K),os(A,J,K),ee.updateMultisampleRenderTarget(pt),ee.updateRenderTargetMipmap(pt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let vt=0,Dt=X.length;vt<Dt;vt++){let _e=X[vt],Oe=_e.object,ye=_e.geometry,oe=_e.material,Yt=_e.group;if(oe.side===Xe&&Oe.layers.test(K.layers)){let en=oe.side;oe.side=An,oe.needsUpdate=!0,zr(Oe,J,K,ye,oe,Yt),oe.side=en,oe.needsUpdate=!0,Xt=!0}}Xt===!0&&(ee.updateMultisampleRenderTarget(pt),ee.updateRenderTargetMipmap(pt))}S.setRenderTarget(At),S.setClearColor(j,lt),Ht!==void 0&&(K.viewport=Ht),S.toneMapping=Rt}function os(A,X,J){let K=X.isScene===!0?X.overrideMaterial:null;for(let W=0,pt=A.length;W<pt;W++){let _t=A[W],At=_t.object,Rt=_t.geometry,Ht=_t.group,Xt=_t.material;Xt.allowOverride===!0&&K!==null&&(Xt=K),At.layers.test(J.layers)&&zr(At,X,J,Rt,Xt,Ht)}}function zr(A,X,J,K,W,pt){A.onBeforeRender(S,X,J,K,W,pt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(S,X,J,K,A,pt),W.transparent===!0&&W.side===Xe&&W.forceSinglePass===!1?(W.side=An,W.needsUpdate=!0,S.renderBufferDirect(J,X,K,W,A,pt),W.side=Ci,W.needsUpdate=!0,S.renderBufferDirect(J,X,K,W,A,pt),W.side=Xe):S.renderBufferDirect(J,X,K,W,A,pt),A.onAfterRender(S,X,J,K,W,pt)}function Ws(A,X,J){X.isScene!==!0&&(X=me);let K=qt.get(A),W=m.state.lights,pt=m.state.shadowsArray,_t=W.state.version,At=ct.getParameters(A,W.state,pt,X,J),Rt=ct.getProgramCacheKey(At),Ht=K.programs;K.environment=A.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(A.isMeshStandardMaterial?U:he).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Tt),Ht=new Map,K.programs=Ht);let Xt=Ht.get(Rt);if(Xt!==void 0){if(K.currentProgram===Xt&&K.lightsStateVersion===_t)return ea(A,At),Xt}else At.uniforms=ct.getUniforms(A),A.onBeforeCompile(At,S),Xt=ct.acquireProgram(At,Rt),Ht.set(Rt,Xt),K.uniforms=At.uniforms;let vt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(vt.clippingPlanes=Nt.uniform),ea(A,At),K.needsLights=Dl(A),K.lightsStateVersion=_t,K.needsLights&&(vt.ambientLightColor.value=W.state.ambient,vt.lightProbe.value=W.state.probe,vt.directionalLights.value=W.state.directional,vt.directionalLightShadows.value=W.state.directionalShadow,vt.spotLights.value=W.state.spot,vt.spotLightShadows.value=W.state.spotShadow,vt.rectAreaLights.value=W.state.rectArea,vt.ltc_1.value=W.state.rectAreaLTC1,vt.ltc_2.value=W.state.rectAreaLTC2,vt.pointLights.value=W.state.point,vt.pointLightShadows.value=W.state.pointShadow,vt.hemisphereLights.value=W.state.hemi,vt.directionalShadowMap.value=W.state.directionalShadowMap,vt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,vt.spotShadowMap.value=W.state.spotShadowMap,vt.spotLightMatrix.value=W.state.spotLightMatrix,vt.spotLightMap.value=W.state.spotLightMap,vt.pointShadowMap.value=W.state.pointShadowMap,vt.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=Xt,K.uniformsList=null,Xt}function Or(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Lr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ea(A,X){let J=qt.get(A);J.outputColorSpace=X.outputColorSpace,J.batching=X.batching,J.batchingColor=X.batchingColor,J.instancing=X.instancing,J.instancingColor=X.instancingColor,J.instancingMorph=X.instancingMorph,J.skinning=X.skinning,J.morphTargets=X.morphTargets,J.morphNormals=X.morphNormals,J.morphColors=X.morphColors,J.morphTargetsCount=X.morphTargetsCount,J.numClippingPlanes=X.numClippingPlanes,J.numIntersection=X.numClipIntersection,J.vertexAlphas=X.vertexAlphas,J.vertexTangents=X.vertexTangents,J.toneMapping=X.toneMapping}function Pl(A,X,J,K,W){X.isScene!==!0&&(X=me),ee.resetTextureUnits();let pt=X.fog,_t=K.isMeshStandardMaterial?X.environment:null,At=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ys,Rt=(K.isMeshStandardMaterial?U:he).get(K.envMap||_t),Ht=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),vt=!!J.morphAttributes.position,Dt=!!J.morphAttributes.normal,_e=!!J.morphAttributes.color,Oe=Li;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Oe=S.toneMapping);let ye=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=ye!==void 0?ye.length:0,Yt=qt.get(K),en=m.state.lights;if(gt===!0&&(Ft===!0||A!==b)){let fn=A===b&&K.id===T;Nt.setState(K,A,fn)}let we=!1;K.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==en.state.version||Yt.outputColorSpace!==At||W.isBatchedMesh&&Yt.batching===!1||!W.isBatchedMesh&&Yt.batching===!0||W.isBatchedMesh&&Yt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Yt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Yt.instancing===!1||!W.isInstancedMesh&&Yt.instancing===!0||W.isSkinnedMesh&&Yt.skinning===!1||!W.isSkinnedMesh&&Yt.skinning===!0||W.isInstancedMesh&&Yt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Yt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Yt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Yt.instancingMorph===!1&&W.morphTexture!==null||Yt.envMap!==Rt||K.fog===!0&&Yt.fog!==pt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Nt.numPlanes||Yt.numIntersection!==Nt.numIntersection)||Yt.vertexAlphas!==Ht||Yt.vertexTangents!==Xt||Yt.morphTargets!==vt||Yt.morphNormals!==Dt||Yt.morphColors!==_e||Yt.toneMapping!==Oe||Yt.morphTargetsCount!==oe)&&(we=!0):(we=!0,Yt.__version=K.version);let Fn=Yt.currentProgram;we===!0&&(Fn=Ws(K,X,W));let Fi=!1,wn=!1,as=!1,Ee=Fn.getUniforms(),Me=Yt.uniforms;if(zt.useProgram(Fn.program)&&(Fi=!0,wn=!0,as=!0),K.id!==T&&(T=K.id,wn=!0),Fi||b!==A){zt.buffers.depth.getReversed()?(Et.copy(A.projectionMatrix),Tf(Et),Af(Et),Ee.setValue(G,"projectionMatrix",Et)):Ee.setValue(G,"projectionMatrix",A.projectionMatrix),Ee.setValue(G,"viewMatrix",A.matrixWorldInverse);let pn=Ee.map.cameraPosition;pn!==void 0&&pn.setValue(G,pe.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&Ee.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ee.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,wn=!0,as=!0)}if(W.isSkinnedMesh){Ee.setOptional(G,W,"bindMatrix"),Ee.setOptional(G,W,"bindMatrixInverse");let fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ee.setValue(G,"boneTexture",fn.boneTexture,ee))}W.isBatchedMesh&&(Ee.setOptional(G,W,"batchingTexture"),Ee.setValue(G,"batchingTexture",W._matricesTexture,ee),Ee.setOptional(G,W,"batchingIdTexture"),Ee.setValue(G,"batchingIdTexture",W._indirectTexture,ee),Ee.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(G,"batchingColorTexture",W._colorsTexture,ee));let Je=J.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Pt.update(W,J,Fn),(wn||Yt.receiveShadow!==W.receiveShadow)&&(Yt.receiveShadow=W.receiveShadow,Ee.setValue(G,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Me.envMap.value=Rt,Me.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Me.envMapIntensity.value=X.environmentIntensity),wn&&(Ee.setValue(G,"toneMappingExposure",S.toneMappingExposure),Yt.needsLights&&Ll(Me,as),pt&&K.fog===!0&&nt.refreshFogUniforms(Me,pt),nt.refreshMaterialUniforms(Me,K,tt,ht,m.state.transmissionRenderTarget[A.id]),Lr.upload(G,Or(Yt),Me,ee)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Lr.upload(G,Or(Yt),Me,ee),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ee.setValue(G,"center",W.center),Ee.setValue(G,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(G,"normalMatrix",W.normalMatrix),Ee.setValue(G,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let fn=K.uniformsGroups;for(let pn=0,zi=fn.length;pn<zi;pn++){let ke=fn[pn];O.update(ke,Fn),O.bind(ke,Fn)}}return Fn}function Ll(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Dl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,X,J){let K=qt.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),qt.get(A.texture).__webglTexture=X,qt.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let J=qt.get(A);J.__webglFramebuffer=X,J.__useDefaultFramebuffer=X===void 0};let Ul=G.createFramebuffer();this.setRenderTarget=function(A,X=0,J=0){k=A,R=X,D=J;let K=!0,W=null,pt=!1,_t=!1;if(A){let Rt=qt.get(A);if(Rt.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(G.FRAMEBUFFER,null),K=!1;else if(Rt.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(Rt.__hasExternalTextures)ee.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let vt=A.depthTexture;if(Rt.__boundDepthTexture!==vt){if(vt!==null&&qt.has(vt)&&(A.width!==vt.image.width||A.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);let Xt=qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[X])?W=Xt[X][J]:W=Xt[X],pt=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?W=qt.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[J]:W=Xt,V.copy(A.viewport),Z.copy(A.scissor),Y=A.scissorTest}else V.copy(Gt).multiplyScalar(tt).floor(),Z.copy(ie).multiplyScalar(tt).floor(),Y=jt;if(J!==0&&(W=Ul),zt.bindFramebuffer(G.FRAMEBUFFER,W)&&K&&zt.drawBuffers(A,W),zt.viewport(V),zt.scissor(Z),zt.setScissorTest(Y),pt){let Rt=qt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Rt.__webglTexture,J)}else if(_t){let Rt=qt.get(A.texture),Ht=X;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rt.__webglTexture,J,Ht)}else if(A!==null&&J!==0){let Rt=qt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,J)}T=-1},this.readRenderTargetPixels=function(A,X,J,K,W,pt,_t,At=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt){zt.bindFramebuffer(G.FRAMEBUFFER,Rt);try{let Ht=A.textures[At],Xt=Ht.format,vt=Ht.type;if(!ge.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-K&&J>=0&&J<=A.height-W&&(A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At),G.readPixels(X,J,K,W,ot.convert(Xt),ot.convert(vt),pt))}finally{let Ht=k!==null?qt.get(k).__webglFramebuffer:null;zt.bindFramebuffer(G.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,X,J,K,W,pt,_t,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(Rt=Rt[_t]),Rt)if(X>=0&&X<=A.width-K&&J>=0&&J<=A.height-W){zt.bindFramebuffer(G.FRAMEBUFFER,Rt);let Ht=A.textures[At],Xt=Ht.format,vt=Ht.type;if(!ge.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At),G.readPixels(X,J,K,W,ot.convert(Xt),ot.convert(vt),0);let _e=k!==null?qt.get(k).__webglFramebuffer:null;zt.bindFramebuffer(G.FRAMEBUFFER,_e);let Oe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ef(G,Oe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.deleteBuffer(Dt),G.deleteSync(Oe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,J=0){let K=Math.pow(2,-J),W=Math.floor(A.image.width*K),pt=Math.floor(A.image.height*K),_t=X!==null?X.x:0,At=X!==null?X.y:0;ee.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,_t,At,W,pt),zt.unbindTexture()};let na=G.createFramebuffer(),Nl=G.createFramebuffer();this.copyTextureToTexture=function(A,X,J=null,K=null,W=0,pt=null){pt===null&&(W!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=W,W=0):pt=0);let _t,At,Rt,Ht,Xt,vt,Dt,_e,Oe,ye=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(J!==null)_t=J.max.x-J.min.x,At=J.max.y-J.min.y,Rt=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,Xt=J.min.y,vt=J.isBox3?J.min.z:0;else{let Je=Math.pow(2,-W);_t=Math.floor(ye.width*Je),At=Math.floor(ye.height*Je),A.isDataArrayTexture?Rt=ye.depth:A.isData3DTexture?Rt=Math.floor(ye.depth*Je):Rt=1,Ht=0,Xt=0,vt=0}K!==null?(Dt=K.x,_e=K.y,Oe=K.z):(Dt=0,_e=0,Oe=0);let oe=ot.convert(X.format),Yt=ot.convert(X.type),en;X.isData3DTexture?(ee.setTexture3D(X,0),en=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ee.setTexture2DArray(X,0),en=G.TEXTURE_2D_ARRAY):(ee.setTexture2D(X,0),en=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let we=G.getParameter(G.UNPACK_ROW_LENGTH),Fn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Fi=G.getParameter(G.UNPACK_SKIP_PIXELS),wn=G.getParameter(G.UNPACK_SKIP_ROWS),as=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ht),G.pixelStorei(G.UNPACK_SKIP_ROWS,Xt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,vt);let Ee=A.isDataArrayTexture||A.isData3DTexture,Me=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Je=qt.get(A),fn=qt.get(X),pn=qt.get(Je.__renderTarget),zi=qt.get(fn.__renderTarget);zt.bindFramebuffer(G.READ_FRAMEBUFFER,pn.__webglFramebuffer),zt.bindFramebuffer(G.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let ke=0;ke<Rt;ke++)Ee&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,W,vt+ke),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.get(X).__webglTexture,pt,Oe+ke)),G.blitFramebuffer(Ht,Xt,_t,At,Dt,_e,_t,At,G.DEPTH_BUFFER_BIT,G.NEAREST);zt.bindFramebuffer(G.READ_FRAMEBUFFER,null),zt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||qt.has(A)){let Je=qt.get(A),fn=qt.get(X);zt.bindFramebuffer(G.READ_FRAMEBUFFER,na),zt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Nl);for(let pn=0;pn<Rt;pn++)Ee?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.__webglTexture,W,vt+pn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Je.__webglTexture,W),Me?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fn.__webglTexture,pt,Oe+pn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fn.__webglTexture,pt),W!==0?G.blitFramebuffer(Ht,Xt,_t,At,Dt,_e,_t,At,G.COLOR_BUFFER_BIT,G.NEAREST):Me?G.copyTexSubImage3D(en,pt,Dt,_e,Oe+pn,Ht,Xt,_t,At):G.copyTexSubImage2D(en,pt,Dt,_e,Ht,Xt,_t,At);zt.bindFramebuffer(G.READ_FRAMEBUFFER,null),zt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Me?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(en,pt,Dt,_e,Oe,_t,At,Rt,oe,Yt,ye.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(en,pt,Dt,_e,Oe,_t,At,Rt,oe,ye.data):G.texSubImage3D(en,pt,Dt,_e,Oe,_t,At,Rt,oe,Yt,ye):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pt,Dt,_e,_t,At,oe,Yt,ye.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pt,Dt,_e,ye.width,ye.height,oe,ye.data):G.texSubImage2D(G.TEXTURE_2D,pt,Dt,_e,_t,At,oe,Yt,ye);G.pixelStorei(G.UNPACK_ROW_LENGTH,we),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Fi),G.pixelStorei(G.UNPACK_SKIP_ROWS,wn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,as),pt===0&&X.generateMipmaps&&G.generateMipmap(en),zt.unbindTexture()},this.copyTextureToTexture3D=function(A,X,J=null,K=null,W=0){return vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,X,J,K,W)},this.initRenderTarget=function(A){qt.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){R=0,D=0,k=null,zt.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Ze=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),He=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,N1={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},lp={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function hp(i,t){if(!He(Ze.bounds,i,t)&&!He(lp,i,t)||i<10.58&&!He(lp,i,t)||Ze.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||Ze.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=Ze.bridges.find(s=>He(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(He(N1,i,t))return null;let n=Ze.lawns.find(s=>He(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function is(i,t){let e=Ze.bridges.find(s=>He(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var hn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function vl(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=hn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var on=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Ml(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=on;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Us={x:60.39,z:-61.95,r:1.88},We=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Us,columns:Array.from({length:6},(i,t)=>[Us.x+Math.cos(t*Math.PI/3+Math.PI/6)*Us.r,Us.z+Math.sin(t*Math.PI/3+Math.PI/6)*Us.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function Du(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function Sl(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=We;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-Us.x,t-Us.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>Du(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var up=We.eastGate,Nn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:up.z-1.11,z1:up.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Ur=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function bl(i,t){let e=Nn,n=e.bridge;if(!Ur(e.bounds,i,t))return Ur(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!Ur(e.approach,e.approach.x1,t))return null;if(Ur(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Ur({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>Du(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Ns(i,t){let e=Nn.bridge;if(!Ur(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var F1=Nn.eastGate,pp=94.46,mp=97.42,Uu=-82.52,dp=-64.22,fp=(pp+mp)/2,Fs=Object.freeze({entry:F1,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Uu+.12,z1:dp-.12}],frame:{west:pp,east:mp,north:Uu,south:dp,center:fp,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:fp,z:Uu,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function wl(i,t){let e=Fs;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var ze=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Sn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),bn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function ss(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let p=Math.sign(o-l);return ze(r-n,r+n,Math.min(l-p*u,o+p*d),Math.max(l-p*u,o+p*d))}let f=Math.sign(r-c);return ze(Math.min(c-f*u,r+f*d),Math.max(c-f*u,r+f*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var El=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:ze(16.7,48.2,-.68,17.92),gates:[Sn("n",26.92),Sn("e",4.25),Sn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[ze(18.14,23.93,1.3,7.85),ze(35.35,45.55,1.12,3),ze(33.8,45.55,6.35,9.2)],trees:[bn(20.3,5.08,1),bn(38.57,2,2),bn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:ze(19.2,31.72,10,16.62),door:Sn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:ze(36.03,45.51,11.02,16.53),door:Sn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:ze(9.84,40.02,-43.96,-25.34),gates:[Sn("s",18.25),Sn("e",-36.73),Sn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[ze(11.98,15.92,-32.95,-26.96),ze(21.05,28.42,-32.67,-27.14),ze(33,38.67,-34.51,-27.22),ze(27.5,35.86,-42.42,-38.76)],trees:[bn(13.71,-29.3,3),bn(26.45,-29.53,0),bn(35.29,-31.32,2),bn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:ze(11.53,25.24,-42.35,-34.62),door:Sn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:ze(68.22,93.49,-49.76,-11.72),gates:[Sn("w",-17.44),Sn("w",-36.73),Sn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[ze(70.14,76.37,-48.12,-39.42),ze(79.8,91.74,-47.62,-38.86),ze(69.53,72.19,-32.22,-22.05),ze(80.04,91.09,-18.96,-13.02)],trees:[bn(72.57,-44.12,1),bn(87.87,-43.83,0),bn(70.69,-27.49,4),bn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:ze(79.03,91.63,-29.82,-20.3),door:Sn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:ze(53.03,100.29,-94.76,-85.35),gates:[Sn("s",54.34),Sn("s",95.94),Sn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[ze(57.28,69.94,-93.47,-90.96),ze(79.25,92.89,-93.47,-90.96),ze(61.35,71.22,-88.16,-86.29),ze(78.81,91.72,-88.16,-86.29)],trees:[bn(60.32,-92.05,4),bn(67.59,-92.07,0),bn(82.57,-92.06,2),bn(90.03,-92.03,3),bn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Nu=[ss("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),ss("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),ss("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),ss("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),ss("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),ss("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),ss("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),ss("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Tl=Object.freeze({courts:El,links:Nu}),Fu=Object.fromEntries([...El,...Nu,...El.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),gp=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),z1=(i,t,e)=>i==="w"||i==="e"?e:t,xp=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(z1(i,e,n)-t.axis)<1.13;function Al(i,t){for(let e of Nu)if(e.arms.some(n=>He(n,i,t)))return{id:e.id,surface:"stone"};for(let e of El){let n=e.bounds;if(He(n,i,t)){if(gp(n,i,t,.32).some(s=>!e.gates.some(r=>xp(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(He(ze(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!gp(r,i,t,.21).every(a=>xp(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>He(s,i,t))?"grass":"stone"}}}return null}var jn=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),jo=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],zs=2.16,O1=jo.slice(1).map(([i,t],e)=>{let[n,s]=jo[e],r=e===0?.34:zs,o=e===jo.length-2?.34:zs;if(i===n){let c=Math.sign(t-s);return jn(i-zs,i+zs,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return jn(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-zs,t+zs)}),B1=jn(240.13,258.53,-104.05,-91.35),k1=jn(241.37,257.24,-112.24,-103.98),Hn=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),V1=1.51,Nr=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:V1,arms:[jn(258.18,275.51,-102.51,-99.49),jn(272.49,275.51,-114.34,-99.49)],bounds:jn(260,285,-134,-114),lawns:[jn(261.12,269.02,-126.44,-115.6),jn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function G1(i,t){let e=Nr;if(e.arms.some(s=>He(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!He(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>He(s,i,t))?"grass":"stone"}}var rs=Object.freeze({line:jo,arms:O1,w:zs,court:B1,room:k1,threshold:249.34,lawns:[jn(241.66,246.31,-101.98,-94.48),jn(252.03,257.07,-102.72,-101.78),jn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],furniture:[{kind:"bed",x:253.94,z:-109.89,w:3.34,d:2.55},{kind:"dinner",x:249.44,z:-109.51,w:1.55,d:.88},{kind:"mirror",x:243.1,z:-110.61,w:1.56,d:.62},{kind:"chest",x:244.52,z:-105.2,w:1.43,d:.69},{kind:"cabinet",x:256.08,z:-106.17,w:.63,d:1.3}],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u0414\u0432\u043E\u0440 \u0443 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[Hn("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),Hn("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),Hn("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),Hn("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),Hn("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),Hn("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),Hn("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),Hn("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),Hn("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),Hn("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),Hn("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",249.34,-104.05,"z",1),Hn("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),Hn("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...jo,[244.7,-95.12],[249.34,-99.7],[249.34,-104.05],[249.34,-106.5]]});function Cl(i,t){let e=rs;if(e.arms.some(r=>He(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.room,s=e.court;return He(n,i,t)?t>n.z1-.29&&Math.abs(i-e.threshold)>1.05||t<n.z0+.25||i<n.x0+.24||i>n.x1-.27||e.furniture.some(r=>Math.abs(i-r.x)<r.w/2+.11&&Math.abs(t-r.z)<r.d/2+.12)?null:{id:"shinRoom",surface:"stone"}:He(s,i,t)?t<s.z0+.3&&Math.abs(i-e.threshold)>1.08||t>s.z1-.33&&Math.abs(i-244.7)>1.11||i<s.x0+.24||i>s.x1-.24&&Math.abs(t-Nr.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>He(r,i,t))?"grass":"stone"}:G1(i,t)}function Rl(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function _p(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var ta={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:hn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:hn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:on.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:We.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:We.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Fs.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[Ze.exits.east.x,0,Ze.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[hn.entries.toCourt.x,0,hn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[on.entry.x,0,on.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[We.entry.x,0,We.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[We.eastGate.x,0,We.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Fs.entry.x,0,Fs.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},H1=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,zu=hp;var yp=(i,t)=>is(i,t)+Ns(i,t);function Qo(i,t){return!!Cl(i,t)||!!Al(i,t)||!!wl(i,t)||!!bl(i,t)||!!Sl(i,t)||!!Ml(i,t)||!!vl(i,t)||!!zu(i,t)||ta.rooms.gallery.walkable.some(e=>H1(e,i,t))}function vp(i,t,e,n,s=()=>!0){return Qo(i+e,t)&&s(i+e,t)&&(i+=e),Qo(i,t+n)&&s(i,t+n)&&(t+=n),[i,t]}var W1=(i,t)=>t==="audience-ended"?i?.cabinet?.state?.audience?.phase==="released"||i?.cabinet?.state?.ended===!0:Array.isArray(i?.milestones)&&i.milestones.includes(t);function Mp(i,t){return i.connected!==!0?"unbuilt":i.requires.every(e=>W1(t,e))?"open":"story"}function Sp(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(t||o?.id==="cabinet"),requires:Object.freeze([...o?.requires??r])})}function bp(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,f=null;for(let p=1;p<=s.length;p++){let _=(s[p-1]+s[p])/2,w=p<s.length&&i.some(x=>a(_,d,x))&&!t.some(x=>a(_,d,x));w&&f===null&&(f=s[p-1]),!w&&f!==null&&(o.push({x0:f,x1:s[p-1],z0:l,z1:u}),f=null)}}return o}var wp={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function Ep(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<wp.z0||t>wp.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function X1(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var Ui=(i,t={})=>new bs({color:i,roughness:.84,...t});function Os(i,t,e,n){let s=new Ye;return s.setIndex(t),s.setAttribute("position",new re(i,3)),n&&s.setAttribute("color",new re(n,3)),s.computeVertexNormals(),new le(s,e)}function Tp(i={}){let t=new yn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new Qt(i.base??"#f4dec2"),c=new Qt(i.spots??"#e57432"),l=new Qt("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let _=0;_<e.length;_++)for(let w=0;w<o;w++){let[x,m,P]=e[_],y=w/o*Math.PI*2;n.push(x,Math.cos(y)*m,Math.sin(y)*P);let S=4;for(let[D,k,T,b]of u){let V=Math.atan2(Math.sin(y-k),Math.cos(y-k));S=Math.min(S,Math.hypot((x-D)/T,V/b)+Math.sin(y*7+x*51)*.066+Math.cos(y*4-x*28)*.06)}let B=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(x*193+Math.sin(y*7)*.49)*Math.sin(y*51+x*66);if(B.multiplyScalar(.98+.053*R),x>.19&&x<.25&&Math.cos(y)>.94&&B.lerp(l,.2),r.push(B.r,B.g,B.b),_){let D=(_-1)*o+w,k=(_-1)*o+(w+1)%o;s.push(D,D+o,k,k,D+o,k+o)}}let d=Os(n,s,Ui("#fff",{vertexColors:!0,side:Xe,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let f=Ui("#d6a177",{side:Xe,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new yn;p.position.x=-.37,p.add(Os([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],f)),t.add(p);for(let _ of[-1,1]){let w=Os([.14,-.024,_*.075,-.04,-.055,_*.11,-.16,-.042,_*.235,-.01,-.029,_*.191],[0,1,2,0,2,3],f);t.add(w);let x=new le(new mi(.016,10,7),Ui("#31211d",{roughness:.57}));x.position.set(.248,.038,_*.081),t.add(x)}return t.add(Os([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],f)),{fish:t,tail:p}}function Ap(i,t,e){let n=new yn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new Qt(e%2?"#3e623d":"#557747"),d=new Qt("#87a36e"),f=new Qt("#7d7250"),p=Math.PI*2-a*2;for(let _=0;_<=l;_++)for(let w=0;w<=c;w++){let x=_/l,m=t+a+p*w/c,P=i*x*(.973+Math.cos(w*.39)*.032+Math.sin(w*.11)*.02),y=.004+.012*x*x*Math.sin(w*.25)-.004*x;s.push(Math.cos(m)*P,y,Math.sin(m)*P);let S=u.clone().lerp(f,x**8*.27),B=Math.pow(Math.max(0,Math.cos(w*Math.PI/6+x*.47)),30)*(.4+x*.6);if(S.lerp(d,B*.27+Math.sin(w*.3+x*7)**2*.093),o.push(S.r,S.g,S.b),_&&w){let R=_*(c+1)+w,D=(_-1)*(c+1)+w;r.push(D-1,D,R-1,D,R,R-1)}}return n.add(Os(s,r,Ui("#fff",{vertexColors:!0,side:Xe,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function Cp(i="#d68698"){let t=new yn,e=new yn,n=Ui("#fff",{vertexColors:!0,side:Xe,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=Ui("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new le(new mi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),f=new le(new mi(.0037,7,5),s);f.scale.y=1.38,f.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(f)}let o=new Qt("#f6e5cb"),a=new Qt(i),c=new Qt("#e9b69f");for(let[l,u,d,f,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let _=[],w=[],x=[];for(let y=0;y<l;y++){let S=p+y/l*Math.PI*2+.046*Math.sin(y*2.3),B=_.length/3,R=Math.cos(S),D=Math.sin(S),k=1+.088*Math.sin(y*2.41);for(let T=0;T<=12;T++){let b=T/12,V=.025+u*b*k,Z=d*(.036+.964*Math.sin(Math.PI*b)**.73);for(let Y=0;Y<=6;Y++){let j=Y/6*2-1,lt=.017+f*b**1.18+j*j*.021*Math.sin(b*Math.PI)-.017*Math.pow(b,6);_.push(R*V-D*Z*j,lt,D*V+R*Z*j);let $=Math.exp(-j*j*62)*.07,ht=o.clone().lerp(c,(1-b)**3*.52).lerp(a,.06+.4*Math.pow(b,2.1)+Math.abs(j)**3*.25+$);if(x.push(ht.r,ht.g,ht.b),T&&Y){let tt=B+T*7+Y,ft=tt-7;w.push(ft-1,ft,tt-1,ft,tt,tt-1)}}}}e.add(Os(_,w,n,x))}return t.add(e),t}function q1(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new kn(n);o.colorSpace=Fe,o.minFilter=xi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,f],p)=>{let _=new le(new Un(d,f),new $n({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return _.position.set(l,e+.002,u),_.rotation.x=-Math.PI*.5,_.rotation.z=.13*(p-1.42),_.renderOrder=3,i.add(_),_});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function Rp(i,t,e,n,s,r,o){let a=new le(t(),Ui("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new le(t(),Ui("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function Ip(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;Rp(i,()=>new Un(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=q1(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,_,w,x],m)=>{let P=Ap(w,x,m);return P.position.set(p,o+.012,_),i.add(P),P}),u=Cp();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:f}=Tp();return i.add(d),p=>{let _=p===null,w=p??0,x=X1(w,_);d.position.set(x.x,x.y,x.z),d.rotation.y=x.yaw,f.rotation.y=_?.09:Math.sin(w*.0072)*.34,a(w,_);for(let m=0;m<l.length;m++)l[m].position.y=o+.013+(_?0:Math.sin(w*.0012+m)*.005);u.position.y=o+.026+(_?0:Math.sin(w*.00135+.7)*.006)}}function Ou(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;Rp(i,()=>{let R=l?new Ao(1,72):new Un(2,2);return R.scale(o,a,1),R},s,r,c,e,n);let p=l?Array.from({length:72},(R,D)=>[o*Math.cos(D*Math.PI/36),a*Math.sin(D*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],_=[],w=[];for(let[R,D]of p)_.push(s+R,c+.012,r+D,s+R,c-.477,r+D);for(let R=0;R<p.length;R++){let D=2*R,k=2*((R+1)%p.length);w.push(D,D+1,k,k,D+1,k+1)}let x=Os(_,w,Ui("#3c4642",{side:Xe,emissive:"#122326",emissiveIntensity:.31}));i.add(x);let m=[],P=[],y=[];for(let[R,D]of u.entries()){let[k,T,b,V]=D;for(let[Y,j]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[lt,$,ht]=j,tt=Ap(ht*b,1.3*(R+Y),R+Y);tt.position.set(s+k+lt*b,c+.012,r+T+$*b),i.add(tt),m.push(tt)}let Z=Cp(V);Z.scale.setScalar(b),Z.position.set(s+k,c+.035,r+T),i.add(Z),P.push(Z)}let S=new No(.91,1,44);for(let[R,D]of d.entries()){let k=Tp(R%2?{base:"#e4b466",spots:"#c75d38"}:{});k.fish.scale.setScalar(D[4]),i.add(k.fish);let T=new le(S,new $n({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:Xe}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,i.add(T),y.push({...k,lane:D,wake:T})}let B=!1;return(R,D=s,k=r)=>{if(B&&Math.hypot(D-s,k-r)>34)return;B=!0;let T=R===null,b=R??0;for(let[V,{fish:Z,tail:Y,wake:j,lane:lt}]of y.entries()){let[$,ht,tt,ft,bt,Gt,ie]=lt,jt=Gt+b*ie,it=Math.cos(jt),gt=Math.sin(jt);Z.position.set(s+$+tt*it,c-.133+Math.sin(jt*2)*.012,r+ht+ft*gt),Z.rotation.y=Math.atan2(-ft*it,-tt*gt),Y.rotation.y=T?.08:Math.sin(b*.0069+V*1.1)*.29;let Ft=(b*7e-4+V*.37)%1;j.position.x=Z.position.x,j.position.z=Z.position.z,j.scale.setScalar((.12+.22*Ft)*bt),j.material.opacity=(1-Ft)*.19}for(let[V,Z]of m.entries())Z.position.y=c+.013+(T?0:Math.sin(b*.0012+V)*.005);for(let[V,Z]of P.entries())Z.position.y=c+.035+(T?0:Math.sin(b*.00135+V*.7)*.006)}}var un=i=>document.getElementById(i),Ni=un("view"),yi=un("walk"),Bs=un("guide"),Wn=un("stick"),Bu=un("portal"),Pp=un("enter"),Il=matchMedia("(prefers-reduced-motion: reduce)").matches,an;try{an=new _l({canvas:Ni,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{un("unsupported").hidden=!1,un("controls").hidden=!0,un("help").hidden=!0,Wn.style.display="none"}if(an)try{Y1()}catch(i){un("unsupported").hidden=!1,un("controls").hidden=!0,un("help").hidden=!0,Wn.style.display="none",console.error(i)}function Y1(){let i=new wo;i.background=new Qt("#425064"),i.fog=new bo("#425064",.0265);let t=new gn(65,1,.065,70);t.rotation.order="YXZ",an.outputColorSpace=Fe,an.toneMapping=Lc,an.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(an.shadowMap.enabled=!0,an.shadowMap.type=wc);let n=()=>{let h=yi.clientWidth,g=yi.clientHeight;!h||!g||(t.aspect=h/g,t.fov=h<g?74:61,t.updateProjectionMatrix(),an.setPixelRatio(Math.min(devicePixelRatio,h<g?1.5:1.55)),an.setSize(h,g,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let g=document.createElement("canvas");g.width=g.height=256;let v=g.getContext("2d");if(h==="wood"){v.fillStyle="#98644d",v.fillRect(0,0,256,256);for(let I=0;I<520;I++){let C=s(I)*256,L=s(I+100)*256;v.strokeStyle=I%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",v.lineWidth=.25+s(I+65)*1.25,v.beginPath(),v.moveTo(C,L),v.bezierCurveTo(C-3,L+50,C+4,L+125,C-1,L+210),v.stroke()}for(let I=0;I<3800;I++)v.fillStyle=I%2?"#25140b0d":"#fff0c20c",v.fillRect(s(I+1e3)*256,s(I+1943)*256,s(I+19)*5+1,s(I+83)*2+1)}else if(h==="stone"){v.fillStyle="#8c8a83",v.fillRect(0,0,256,256);for(let I=0;I<7e3;I++){let C=s(I+583)*.1;v.fillStyle=I%2?"rgba(25,27,34,"+C+")":"rgba(255,235,204,"+C+")";let L=1+s(I+443)*5;v.fillRect(s(I+1e3)*256,s(I+1943)*256,L,L*.77)}for(let I=0;I<14;I++){let C=v.createRadialGradient(s(I+14)*256,s(I+21)*256,0,s(I+14)*256,s(I+21)*256,45);C.addColorStop(0,I%2?"#f7dab821":"#181f2a2a"),C.addColorStop(1,"#71666f00"),v.fillStyle=C,v.fillRect(0,0,256,256)}}else{let I=v.createRadialGradient(128,128,0,128,128,128);I.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),I.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),I.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),v.fillStyle=I,v.fillRect(0,0,256,256)}let E=new kn(g);return E.colorSpace=Fe,E.wrapS=E.wrapT=Jn,E.anisotropy=Math.min(5,an.capabilities.getMaxAnisotropy()),E}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Bo,d=0;yi.dataset.artCount="0";function f(){e&&(an.shadowMap.needsUpdate=!0),yi.dataset.artCount=String(++d)}function p(h,g,{bump:v=0,repeatX:E=1,repeatY:I=1}={}){return u.load("textures/"+h,C=>{C.colorSpace=Fe,C.wrapS=C.wrapT=Jn,C.repeat.set(E,I),C.anisotropy=Math.min(8,an.capabilities.getMaxAnisotropy());for(let L of g)L.map=C,v>0&&(L.bumpMap=C,L.bumpScale=v),L.needsUpdate=!0;f()},void 0,()=>{})}function _(){let h=document.createElement("canvas");h.width=128,h.height=256;let g=h.getContext("2d"),v=g.createRadialGradient(63,132,5,63,132,132);v.addColorStop(0,"#fff2cb"),v.addColorStop(.44,"#eec18b"),v.addColorStop(.78,"#b27650"),v.addColorStop(1,"#754027"),g.fillStyle=v,g.fillRect(0,0,128,256);for(let I=0;I<3900;I++)g.fillStyle=I%3?"#5e3a221d":"#fff4d818",g.fillRect(s(I+700)*128,s(I+21)*256,.6+s(I+38)*1.3,1+s(I+447)*5);let E=new kn(h);return E.colorSpace=Fe,E.wrapS=Jn,E}let w=document.createElement("canvas");w.width=1024,w.height=512;let x=w.getContext("2d"),m=x.createLinearGradient(0,0,0,512);for(let[h,g]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])m.addColorStop(h,g);x.fillStyle=m,x.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let g=s(h+518)*1024,v=165+s(h+701)*100,E=12+s(h+629)*84,I=x.createRadialGradient(0,0,0,0,0,1);I.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),I.addColorStop(1,"#51596400"),x.save(),x.translate(g,v),x.scale(E,3+s(h+859)*7),x.fillStyle=I,x.fillRect(-1,-1,2,2),x.restore()}let P=new kn(w);P.colorSpace=Fe,P.mapping=wr,i.background=P;let y=(h,g=null,v=.76,E=0,I={})=>new bs({color:h,map:g,roughness:v,metalness:E,...I}),S=y("#d6b3ab",o,.47),B=y("#e0b7a0",o,.54),R=y("#66504a",o,.57),D=y("#d7b092",o,.49),k=y("#58483b",o,.61),T=y("#91735b",o,.59),b=y("#427575",o,.73),V=y("#3d515e",o),Z=y("#748d6a",o,.75),Y=y("#cf9849",null,.51,.32),j=y("#5d513d",null,.44,.49),lt=y("#c4bcb0",a,.73),$=y("#9f9690",a,.74),ht=y("#8e7770",a,.89),tt=document.createElement("canvas");tt.width=tt.height=512;let ft=tt.getContext("2d");ft.fillStyle="#a5a29a",ft.fillRect(0,0,512,512),ft.globalAlpha=.34,ft.drawImage(a.image,0,0,512,512),ft.globalAlpha=1;for(let h=0;h<24;h++){let g=s(h+307)*512,v=s(h+408)*512,E=22+s(h+587)*65,I=ft.createRadialGradient(g,v,0,g,v,E);I.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),I.addColorStop(1,"#00000000"),ft.fillStyle=I,ft.fillRect(g-E,v-E,E*2,E*2)}for(let h=0;h<4;h++){let g=h*128,v=h%2?128:0;for(let E=-1;E<2;E++){let I=E*256+v,C=h*2+(E+2)%2+2e3;ft.fillStyle=s(C)>.5?"#d9d3c712":"#635f5816",ft.fillRect(I,g,256,128),ft.fillStyle="#46423b34",ft.fillRect(I,g,256,2),ft.fillRect(I,g,2,128),ft.fillStyle="#e7ded124",ft.fillRect(I,g+2,256,1),ft.fillRect(I+2,g,1,128)}}let bt=new kn(tt);bt.colorSpace=Fe,bt.wrapS=bt.wrapT=Jn,bt.anisotropy=Math.min(8,an.capabilities.getMaxAnisotropy());let Gt=y("#c6c1b6",bt,.94),ie=y("#bcb7aa",bt,.92),jt=[],it=[];function gt(h,g,v=Gt){let E=new Ye,I=[];for(let L=0;L<h.length;L+=3)I.push(h[L]/4.24,-h[L+2]/4.24);E.setIndex(g),E.setAttribute("position",new re(h,3)),E.setAttribute("uv",new re(I,2)),E.computeVertexNormals();let C=new le(E,v);C.receiveShadow=e,i.add(C)}function Ft(){let h=[],g=[];for(let v of bp(jt,it)){let E=h.length/3,I=.004;h.push(v.x0,I,v.z0,v.x0,I,v.z1,v.x1,I,v.z0,v.x1,I,v.z1),g.push(E,E+1,E+2,E+1,E+3,E+2)}gt(h,g)}function Et(h,g){let v=[],E=[];for(let C=0;C<=32;C++){let L=h.x0+(h.x1-h.x0)*C/32,N=(h.z0+h.z1)/2,z=g(L,N)+.032;if(v.push(L,z,h.z0,L,z,h.z1),C){let Q=C*2;E.push(Q-2,Q-1,Q,Q-1,Q+1,Q)}}gt(v,E,ie)}let Ot=y("#777878",a,.84),pe=y("#777d80",a,.86),$t=document.createElement("canvas");$t.width=$t.height=256;let me=$t.getContext("2d");me.fillStyle="#46533b",me.fillRect(0,0,256,256);for(let h=0;h<26;h++){let g=s(h+871)*256,v=s(h+187)*256,E=21+s(h+31)*26,I=me.createRadialGradient(g,v,0,g,v,E);I.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),I.addColorStop(1,"#0000"),me.fillStyle=I,me.fillRect(g-E,v-E,E*2,E*2)}for(let h=0;h<3600;h++){let g=s(h+100)*256,v=s(h+1387)*256;me.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],me.lineWidth=.6+s(h+57)*.8,me.beginPath(),me.moveTo(g,v),me.lineTo(g+s(h+11)*3-1.6,v+s(h+576)*3.9),me.stroke()}let Ae=new kn($t);Ae.colorSpace=Fe,Ae.wrapS=Ae.wrapT=Jn,Ae.repeat.set(3.1,2.4),Ae.anisotropy=Math.min(5,an.capabilities.getMaxAnisotropy());let se=y("#aab78e",Ae,1),G=_(),qe=y("#b9a184",G,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:G}),xe=y("#e9c78e",G,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:G}),ge=y("#f3d9b8",null,.52,.09),zt=y("#f4d0a6",null,.62,.08),te=y("#e5b97c",null,.53,.13);p("lacquer.webp",[S,B,D],{bump:.02}),p("stone.webp",[lt,$],{bump:.019}),p("plaster.webp",[ht],{bump:.014}),p("filigree.webp",[ge,te,zt],{bump:.01});let qt=y("#843a2b",null,.88),ee=y("#813d42",o,.88),he=y("#af8852",null,.62,.18),U=y("#343e46",null,.83),M=y("#6e6445",null,.79),q=new ji(1,1,1),rt=new Tn(1,1,1,16),ct=new mi(1,16,10),nt=new Un(1,1),Bt=new Tn(.226,.315,1,6),xt=new Tn(.245,.224,1,6),Nt=new Tn(.208,.177,.455,6),kt=[],ut=[],Pt=[],Kt=[],Jt=[];function ot(h,g,v,E,I,C,L,N=0,z=q,Q=0,at=0){kt.push({x:h,y:g,z:v,w:E,h:I,d:C,m:L,rot:N,g:z,rx:Q,rz:at})}function F(...h){ot(...h)}function O(h,g,v,E,I,C,L="y"){ot(h,g,v,E,I,E,C,0,rt,L==="z"?Math.PI/2:0,L==="x"?Math.PI/2:0)}function yt(h,g,v){let[E,I,C]=h;return[E+Math.cos(C)*g+Math.sin(C)*v,I-Math.sin(C)*g+Math.cos(C)*v]}function et(h,g,v,E,I,C,L,N,z=0){let[Q,at]=yt(h,g,E);F(Q,v,at,I,C,L,N,h[2]+z)}function Ut(h,g,v,E,I,C,L=0){let N=new le(new zo(E,I,5,20),C);return N.position.set(h,g,v),N.rotation.y=L,i.add(N),N}function dt(h,g,v,E,I,C=!1,L=1,N=0){let z=new $n({map:I,transparent:!0,opacity:C?.37:.56,color:C?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...C?{blending:br}:{}}),Q=new le(nt,z);Q.position.set(h,g,v),Q.rotation.x=-Math.PI/2,Q.rotation.z=N,Q.scale.set(E*L,E,1),Q.renderOrder=C?2:1,i.add(Q)}function st(h,g,v=4.03){F(h,.119,g,.66,.23,.66,$),F(h,.255,g,.57,.1,.57,lt),O(h,.385,g,.268,.17,j),O(h,2.1,g,.223,3.54,S),O(h,3.78,g,.238,.14,D),F(h,3.98,g,.67,.26,.67,B);for(let[E,I,C]of[[.78,4.12,b],[.63,4.23,Z],[.87,4.32,R]])F(h,I,g,E,.12,E,C);dt(h,.014,g,1.42,l),O(h,.422,g,.252,.04,Y),O(h,3.719,g,.253,.034,Y);for(let E of[.552,3.64]){let I=new le(new Tn(.226,.226,.143,23,1,!0),ge);I.position.set(h,E,g),i.add(I)}}function Tt(h,g,v,E,I=!0){let C=Math.min(.072,g*.092,v*.095),L=C*.72;I&&et(h,0,E+v/2,.055,g,v,.05,qe);for(let z of[E,E+v])et(h,0,z,0,g+C,.072,.097,R),et(h,0,z,-.054,g-C,.012,.014,te);for(let z of[-1,1])et(h,z*g*.5,E+v*.5,0,C,v,.096,D),et(h,z*g*.5,E+v*.5,-.053,C*.19,v-.07,.014,te);let N=g>1.75?7:g>1.04?5:3;for(let z=1;z<=N;z++){let Q=g*(z/(N+1)-.5);et(h,Q,E+v*.5,0,L*.58,v-.066,.059,D)}for(let z of[.205,.795])et(h,0,E+v*z,-.013,g-C,L*.7,.091,R)}function Vt(h,g,v){let I=v*.77;O(h,3.88,g,.015,.55,j),ot(h,3.14+.3,g,1,.125,1,R,.26,Bt),ot(h,3.14-.265,g,.91,.086,.91,R,.26,xt);let C=new le(Nt,xe.clone());C.position.set(h,3.14,g),C.rotation.y=.26,i.add(C),ut.push([C,I]),ot(h,3.14+.215,g,1.02,.049,1.02,he,.26,xt),ot(h,3.14-.224,g,.87,.037,.87,he,.26,xt);for(let N=0;N<6;N++){let z=N*Math.PI/3+.26;O(h+Math.sin(z)*.214,3.14,g+Math.cos(z)*.214,.014,.47,D)}O(h,3.14+.39,g,.065,.09,he),O(h,3.14-.34,g,.052,.09,he),O(h,3.14-.43,g,.034,.14,qt),O(h,3.14-.545,g,.031,.13,ee),O(h,3.14-.625,g,.023,.079,he);let L=new le(new Un(1.09,1.09),new $n({map:c,transparent:!0,opacity:.27,blending:br,depthWrite:!1}));L.position.set(h,3.14,g),i.add(L),ut.push([L,I,!0]),dt(h-.12,.022,g,3.72,c,!0,.86)}function be(h,g,v,E=!1){for(let[I,C,L]of[[3.89,.13,Y],[4.01,.26,R],[4.17,.102,b],[4.26,.085,Z],[4.39,.2,S]])F(h,I,g,E?v:C,.1,E?C:v,L);for(let I of[-1,1]){let C=I*.137;F(h+(E?0:C),4.082,g+(E?C:0),E?v-.16:.035,.194,E?.035:v-.16,ge),F(h+(E?0:C*1.12),4.225,g+(E?C*1.12:0),E?v-.16:.022,.048,E?.022:v-.16,te)}}function ve(h,g={}){let{outer:v=!1}=g,E=Sp(h,g,Ul(h[0],h[1])),I=v?S:D;for(let C of[-1,1])et(h,C*1.41,1.77,0,.2,3.54,.34,I),et(h,C*1.41,.2,0,.37,.31,.39,$);et(h,0,3.38,0,3.03,.22,.41,I),et(h,0,3.54,0,3.26,.145,.49,Y),et(h,0,3.71,0,3.3,.155,.48,b),et(h,0,.065,0,2.64,.12,.43,T),Pl(h,E)}F(0,-.17,-2.61,4.52,.27,24.76,Ot),F(5.22,-.171,-12.95,10.48,.27,4.57,Ot),jt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),F(-2.27,.005,-2.64,.13,.025,24.5,pe),F(2.27,.005,-.59,.13,.025,20.56,pe),F(4.1,.005,-15.19,12.76,.025,.13,pe),F(6.34,.005,-10.71,8.2,.025,.13,pe);let cn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of cn)st(-2.2,h),h>=-9.08&&st(2.2,h);st(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])st(h,-15.18),h>2.2&&st(h,-10.73);for(let h=0;h<cn.length-1;h++){let g=(cn[h]+cn[h+1])/2,v=cn[h]-cn[h+1];if(F(-2.32,1.88,g,.19,3.7,v,ht),F(-2.31,4.082,g,.2,.727,v,R),F(-2.19,.47,g,.11,.73,v-.19,S),F(-2.15,.85,g,.13,.1,v-.28,D),Tt([-2.16,g,-Math.PI/2],v-.62,1.88,1.04,!0),F(-2.086,3.112,g,.077,.32,v-.37,ge),F(-2.082,3.289,g,.067,.039,v-.34,Y),dt(-.65,.018,g+.035,3.1,c,!0,1.06,.08),be(-2.16,g,v),g>-10.4){be(2.16,g,v),F(2.21,.5,g,.22,.11,v-.3,D),F(2.21,.14,g,.22,.12,v-.28,$);for(let E=-2;E<=2;E++)F(2.21,.34,g+E*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let g=h<-14?2.16:2.28,v=10.14;for(let E=0;E<3;E++){let I=g+(v-g)*E/3,C=g+(v-g)*(E+1)/3,L=(I+C)/2,N=C-I;if(be(L,h,N,!0),h<-14)F(L,1.9,h,N,3.72,.17,ht),F(L,.44,h,N-.2,.72,.15,S),Tt([L,h+.17,Math.PI],N-.58,1.78,1.04,!0);else{F(L,.51,h,N-.24,.12,.24,D),F(L,.12,h,N-.27,.12,.22,$);for(let z=-2;z<=2;z++)F(L+z*.43,.33,h,.083,.32,.083,R)}}}F(0,1.84,-15.22,4.51,3.68,.22,ht),Tt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),F(0,4.054,-15.16,4.51,.79,.18,R),F(0,3.814,-15.03,4.22,.216,.104,ge),F(0,3.971,-14.99,4.43,.04,.06,Y);for(let h of[-1,1])F(h*1.8,1.67,9.47,.94,3.34,.2,S),F(h*1.43,1.65,10.1,.19,3.3,1.34,D);F(0,3.9,9.47,4.51,1.46,.2,R),F(0,-.074,10.16,2.88,.15,1.52,Ot),F(0,3.33,10.16,2.88,.17,1.52,D),F(0,1.64,10.94,2.89,3.31,.16,R),Tt([0,10.79,0],2.42,1.78,1.03,!0);let dn=[],ks=new Map,Vs=y("#474954",o,.88),Cn=y("#4b2824",o,.79),Gs=y("#534a41",null,.59,.16),Fr=y("#a7836f",null,.91),Hs=y("#846650",null,.91),os=y("#261d1e",null,.93),zr=new Tn(.91,.7,1,7),Ws=new Tn(.79,1,1,9),Or=new Set;function ea(h,g){let[v,E]=yt(h,g*1.93,h[3]*.71),I=[v,E,h[2]+(h[3]<0?Math.PI:0)],C=(N,z,Q,at,mt,Lt,Mt)=>et(I,N,z,Q,at,mt,Lt,Mt),L=(N,z,Q,at,mt,Lt,Mt,Zt=ct,Ct=0,wt=0)=>{let[ce,Ie]=yt(I,N,Q);ot(ce,z,Ie,at,mt,Lt,Mt,I[2],Zt,Ct,wt)};for(let N of[-1,1])C(N*.105,.042,.032,.136,.075,.237,j),L(N*.105,.114,.055,.076,.092,.139,Vs),L(N*.108,.199,-.026,.061,.14,.066,j);C(-.117,.295,0,.123,.064,.148,he),C(.117,.295,0,.123,.064,.148,he),L(0,.64,-.006,.288,.68,.193,Vs,zr),L(0,1.08,-.012,.33,.52,.201,Cn,zr);for(let N=0;N<6;N++)for(let z of[-.178,.175]){let Q=.891+N*.068,at=.266+.012*N;C(0,Q,z,at,.049,.044,N%2?Gs:Cn);for(let mt of[-1,1])C(mt*at*.34,Q,z+Math.sign(z)*.027,.023,.024,.016,he)}for(let N of[-1,1])L(N*.192,1.25,-.004,.113,.139,.151,Cn),L(N*.216,1.254,.064,.088,.072,.089,Gs),L(N*.202,1.025,.06,.094,.212,.086,Vs,ct,0,N*.26),L(N*.109,.848,.178,.043,.066,.059,Fr);C(0,.871,.035,.347,.091,.315,Cn),C(0,.876,.199,.092,.057,.032,he),L(0,1.357,.004,.064,.074,.061,Hs),L(0,1.515,.03,.106,.133,.105,Fr),L(0,1.48,.112,.032,.049,.036,Hs);for(let N of[-1,1])L(N*.107,1.512,.031,.023,.037,.026,Hs),C(N*.041,1.537,.126,.026,.008,.013,os);return L(0,1.616,.023,.116,.112,.114,os),L(0,1.658,.025,.129,.125,.125,Cn,Ws),C(0,1.611,.042,.26,.034,.251,j),L(0,1.733,.024,.047,.065,.044,Cn),C(0,1.65,.145,.041,.046,.017,he),[v,E]}function Pl(h,g){if(Or.has(g.id))return;Or.add(g.id);let v=new yn,E=[],I=[],C=[];v.position.set(g.x,0,g.z),v.rotation.y=h[2];let L=(N,z,Q,at,mt,Lt,Mt,Zt)=>{let Ct=new nn;Ct.position.set(z,Q,at),Ct.scale.set(mt,Lt,Mt),N.add(Ct);let wt=ks.get(Zt);wt||(wt={mat:Zt,parts:[],mesh:null},ks.set(Zt,wt));let ce={node:Ct,batch:wt,i:wt.parts.length};wt.parts.push(ce),C.push(ce)};for(let N of[-1,1]){let z=new yn;z.position.x=N*1.28,v.add(z),E.push({pivot:z,side:N});let Q=-N*.64;L(z,Q,1.657,0,1.267,2.994,.119,S);for(let at of[-1,1]){let mt=at*.068;L(z,Q,1,mt,1.046,1.015,.026,D),L(z,Q,2.43,mt,1.046,1.007,.026,D);for(let Lt of[1.5,1.69,2.92])L(z,Q,Lt,mt,1.206,.047,.081,R);for(let Lt of[-1,1])L(z,Q+Lt*.503,2.43,mt,.031,1.02,.051,te),L(z,Q+Lt*.491,1,mt,.025,.99,.047,T);for(let Lt of[-.31,0,.31])L(z,Q+Lt,2.43,mt,.031,.896,.051,R);L(z,-N*1.03,1.387,mt,.126,.163,.052,he),L(z,-N*1.036,1.347,at*.107,.059,.071,.047,j)}}if(g.guardSide)for(let N of g.pair?[-1,1]:[1])I.push(ea([...h,g.guardSide],N));v.updateMatrixWorld(!0),dn.push({gate:g,group:v,parts:C,angle:h[2],hinges:E,guards:I,open:0,waiting:!1,swing:1,access:"unbuilt"})}function Ll(){for(let h of ks.values()){let g=new xr(q,h.mat,h.parts.length);for(let v of h.parts)g.setMatrixAt(v.i,v.node.matrixWorld);g.receiveShadow=e,g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.boundingSphere.radius+=1.55,h.mesh=g,i.add(g)}}function Dl(h){for(let{pivot:g,side:v}of h.hinges)g.rotation.y=v*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:g,batch:v,i:E}of h.parts)v.mesh.setMatrixAt(E,g.matrixWorld),v.mesh.instanceMatrix.needsUpdate=!0}function Ul(h,g){return rs.gates.find(v=>Math.hypot(h-v.x,g-v.z)<.15)}function na(h,g,v,E=!1){for(let I of dn){let C=Rl(h,g,I.gate,I.waiting),L=I.access==="open"&&(C.near||!C.clear&&I.open>.55);if(L&&!I.waiting&&I.open<.02){let z=(h-I.gate.x)*Math.sin(I.angle)+(g-I.gate.z)*Math.cos(I.angle);I.swing=I.gate.id==="cabinet"||z<=0?1:-1}I.waiting=L;let N=_p(I.open,L,v,Il||E);I.open!==N&&(I.open=N,Dl(I))}}function Nl(h,g){return dn.every(v=>{let E=v.gate,I=Rl(h,g,E);return(E.id==="cross"||E.id==="screen")&&Math.abs(I.along)<.19&&Math.abs(I.cross)>1.23&&Math.abs(I.cross)<rs.w+.06?!1:(v.access==="open"&&v.open>=.78||I.clear)&&v.guards.every(([L,N])=>Math.hypot(h-L,g-N)>.27)})}ve([0,9.3,0]),ve([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])Vt(-.1,h,h+8);Vt(4.3,-12.95,6),Vt(8.35,-12.95,7);let A=y("#625e57",o,.86),X=y("#536a69",o,.86);function J(h,g,v,E,I,C=!1){if(E<.33||I<.44)return;let L=(z,Q,at,mt,Lt,Mt,Zt=0)=>F(h+(C?Q:z),v+Zt,g+(C?z:Q),C?Lt:mt,at,C?mt:Lt,Mt);L(0,0,.048,I*.64,E,A);for(let z of[-1,1])L(z*I*.33,0,.071,.085,E,X,-.014),L(z*I*.371,0,.094,.035,E,te,-.022);let N=Math.max(1,Math.floor(E/2.8));for(let z=0;z<N;z++){let Q=(z+.5)*E/N-E*.5;L(0,Q,.088,I*.71,.175,R,-.017),L(0,Q,.096,I*.59,.047,X,-.021)}}F(0,4.56,-2.66,4.7,.26,24.8,R),F(6.26,4.56,-12.95,8.1,.26,4.6,R),J(0,-2.57,4.404,23.72,4.4),J(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let g=9.18-.714*h;F(0,4.35,g,4.66,.136,.105,h%4===0?b:T),h%4===0&&F(0,4.22,g,4.68,.07,.25,R)}for(let h=0;h<12;h++){let g=2.24+h*.707;F(g,4.35,-12.95,.1,.133,4.64,h%4===0?b:T),h%4===0&&F(g,4.24,-12.95,.19,.09,4.56,R)}let K=y("#737d81",a);p("stone.webp",[K],{bump:.012,repeatX:8,repeatY:8}),F(6.8,-.52,3.6,8.9,.61,20.5,K),F(6.77,-.534,-8.7,8.91,.54,4.35,K);let W=y("#aeaa9b",a,.61),pt=y("#686c6c",a,.8),_t=document.createElement("canvas");_t.width=256,_t.height=128;let At=_t.getContext("2d"),Rt=At.createLinearGradient(0,0,256,128);Rt.addColorStop(0,"#1c3032"),Rt.addColorStop(.52,"#304448"),Rt.addColorStop(1,"#243c40"),At.fillStyle=Rt,At.fillRect(0,0,256,128);for(let h=0;h<320;h++){let g=s(h+4)*256,v=s(h+25)*128,E=6+s(h+378)*26;At.strokeStyle=h%4?"#99bbc115":"#e7d4a924",At.lineWidth=.25+s(h+51)*.65,At.beginPath(),At.moveTo(g,v),At.quadraticCurveTo(g+E*.6,v+1.6,g+E,v-.47),At.stroke()}let Ht=new kn(_t);Ht.colorSpace=Fe,Ht.wrapS=Ht.wrapT=Jn,Ht.repeat.set(2.2,1.8);let Xt=(h,g,v,E)=>F((h.x0+h.x1)*.5,g,(h.z0+h.z1)*.5,h.x1-h.x0,v,h.z1-h.z0,E),vt=Ze.bounds,Dt=Ze.pool,_e={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{..._e,x1:Dt.x0},{..._e,x0:Dt.x1},{x0:Dt.x0,x1:Dt.x1,z0:_e.z0,z1:Dt.z0},{x0:Dt.x0,x1:Dt.x1,z0:Dt.z1,z1:_e.z1}])Xt(h,-.34,.34,K);jt.push(vt),it.push(Dt,...Ze.lawns);for(let h of Ze.lawns)Xt(h,-.045,.106,se);let Oe=Ip(i,Dt,Ht,{lit:e}),ye=y("#c0b9ab",a,.77),oe=y("#928773",a,.83),Yt=y("#a1865f",a,.71,.13),en=y("#8b7c65",a,.89),we=new Tn(.093,.099,1,16),Fn=new mi(1,8,6);function Fi(h,g,v,E){ot(h,g,v,.99,.029,.99,en,0,we,Math.PI/2),ot(h,g,v+E*.021,.027,.03,.023,Yt,0,ct);for(let I=0;I<5;I++){let C=I*Math.PI*2/5;ot(h+Math.cos(C)*.045,g+Math.sin(C)*.045,v+E*.022,.028,.015,.016,Yt,0,Fn,0,C)}}let wn=new Tn(.071,.109,1,6),as=new Tn(.087,.054,1,8);function Ee(h,g,v,E,{bridge:I=!1,height:C=.43,finish:L=()=>0}={}){let N=v-h,z=E-g,Q=Math.hypot(N,z);if(Q<.075)return;let at=-Math.atan2(z,N),mt=N/Q,Lt=z/Q,Mt=I?.5:.65,Zt=Math.max(1,Math.round(Q/Mt)),Ct=Q/Zt,wt=(C-.119)/.311,ce=Ie=>.119+(Ie-.119)*wt;for(let Ie=0;Ie<Zt;Ie++){let Ve=(Ie+.5)*Ct,je=h+Ve*mt,Qe=g+Ve*Lt,ei=L(je,Qe),ch=I?Math.atan2(L(je+.015,Qe)-L(je-.015,Qe),.03):0;ot(je,ei+C,Qe,Ct+(I?.012:.003),.101,.129,ye,at,q,0,ch),ot(je,ei+C-.067,Qe,Ct-.009,.035,.109,oe,at,q,0,ch),ot(je,ei+.119,Qe,Ct-.011,.059,.139,W,at,q,0,ch);for(let im of[-1,1]){let hd=Ve+im*Ct*.24,va=h+hd*mt,Ma=g+hd*Lt,lh=L(va,Ma);ot(va,lh+ce(.204),Ma,.98,.131*wt,.98,ye,at,wn),ot(va,lh+ce(.284),Ma,1,.088*wt,1,oe,at,as),F(va,lh+ce(.352),Ma,.111,.075*wt,.111,W,at)}}for(let Ie of[0,Q]){let Ve=h+Ie*mt,je=g+Ie*Lt,Qe=L(Ve,je);F(Ve,Qe+.096,je,.24,.14,.24,W,at),F(Ve,Qe+C*.56,je,.183,C*.76,.183,ye,at),F(Ve,Qe+C+.032,je,.235,.079,.235,oe,at),ot(Ve,Qe+C+.113,je,.106,.074,.106,ye,at,ct)}}let Me=Ze.bridges[0],Je=(Me.z0+Me.z1)/2,fn=Me.z1-Me.z0;for(let h of[Dt.x0,Dt.x1]){let g=(Dt.z0+Dt.z1)/2,v=Dt.z1-Dt.z0,E=h===Dt.x0?.062:-.062;F(h,-.258,g,.29,.61,v+.13,pt),F(h,.056,g,.291,.113,v+.18,W),F(h,.118,g,.326,.047,v+.18,oe);for(let[I,C]of[[Dt.z0+.2,Me.z0-.43],[Me.z1+.39,-10.51],[-9.21,Dt.z1-.21]])Ee(h+E,I,h+E,C)}for(let h of[Dt.z0,Dt.z1]){let g=(Dt.x0+Dt.x1)*.5,v=Dt.x1-Dt.x0,E=h===Dt.z0?.073:-.073;F(g,-.258,h,v,.6,.24,pt),F(g,.057,h,v-.19,.112,.29,W),F(g,.116,h,v-.23,.047,.31,oe),Ee(Dt.x0+.24,h+E,Dt.x1-.24,h+E)}Et(Me,is);let pn=21,zi=(Me.x1-Me.x0)/pn;for(let h=0;h<pn;h++){let g=Me.x0+(h+.5)*zi,v=is(g,Je),E=Math.atan2(is(g+.01,Je)-is(g-.01,Je),.02);ot(g,v-.209,Je,zi+.022,.362,fn+.3,pt,0,q,0,E);for(let I of[Me.z0-.155,Me.z1+.155])ot(g,v-.062,I,zi-.013,.173,.129,h%4?W:ye,0,q,0,E),ot(g,v+.028,I,zi+.004,.044,.159,oe,0,q,0,E),h%3===1&&Fi(g,v-.033,I+(I>Je?.071:-.071),I>Je?1:-1)}for(let h of[Me.z0-.106,Me.z1+.106]){let g=E=>is(E,Je),v=[Me.x0+.05,Me.x0+1.5,(Me.x0+Me.x1)*.5,Me.x1-1.5,Me.x1-.05];Ee(v[0],h,v.at(-1),h,{bridge:!0,height:.69,finish:g});for(let E of v.slice(1,-1)){let I=g(E);F(E,I+.379,h,.162,.757,.206,ye),F(E,I+.749,h,.224,.098,.253,oe),ot(E,I+.831,h,.122,.109,.122,ye,0,ct)}}function ke(h,g,v,E){F(h,-.05,g,v+.6,.42,E+.75,$),F(h,1.53,g,v,2.7,E,ht);let I=g+E/2+.065;for(let L=-Math.floor(v/2);L<=Math.floor(v/2);L+=2)F(h+L,1.43,I,.15,2.63,.18,S),Tt([h+L+.82,I,Math.PI],1.28,1.71,.76,!0);let C=Math.atan2(1.06,E/2);for(let L of[-1,1])ot(h,3.34,g+L*E*.26,v+.85,.16,Math.hypot(E/2,1.06)+.65,U,0,q,L*C),F(h,2.83,g+L*(E/2+.35),v+.94,.16,.17,M);F(h,3.91,g,v+.46,.17,.15,M)}let ia=document.createElement("canvas");ia.width=512,ia.height=128;let Xn=ia.getContext("2d");Xn.fillStyle="#938e80",Xn.fillRect(0,0,512,128),Xn.globalAlpha=.38,Xn.drawImage(a.image,0,0,512,128),Xn.globalAlpha=1;for(let h=0;h<2;h++){let g=h*64,v=h*64;for(let E=-1;E<4;E++){let I=E*128+v;Xn.fillStyle=E%3?"#615b5015":"#e0d7b921",Xn.fillRect(I,g,128,64),Xn.fillStyle="#504b413e",Xn.fillRect(I,g,128,2),Xn.fillRect(I,g,2,64),Xn.fillStyle="#d5cec01f",Xn.fillRect(I+2,g,1,64)}}let Br=new kn(ia);Br.colorSpace=Fe,Br.wrapS=Br.wrapT=Jn,Br.anisotropy=Math.min(8,an.capabilities.getMaxAnisotropy());let Lp=y("#ada99e",Br,.94,0,{side:Xe}),sa=[],ku=[],Vu=[];function Dp(h,g,v,E){for(let I of[-1,1]){let C=I*.218,L=.035,N=.375,z=v*.5,Q=sa.length/3,at=E?h-z:g-z,mt=at+v;E?sa.push(at,L,g+C,mt,L,g+C,at,N,g+C,mt,N,g+C):sa.push(h+C,L,at,h+C,L,mt,h+C,N,at,h+C,N,mt),ku.push(at/2.86,0,mt/2.86,0,at/2.86,1,mt/2.86,1),Vu.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3)}}function Up(){let h=new Ye;h.setIndex(Vu),h.setAttribute("position",new re(sa,3)),h.setAttribute("uv",new re(ku,2)),h.computeVertexNormals();let g=new le(h,Lp);g.receiveShadow=e,i.add(g)}function Gu(h,g,v,E){if(v<.08)return;let I=(L,N,z,Q,at,mt)=>F(h+(E?L:0),N,g+(E?0:L),E?z:at,Q,E?at:z,mt);I(0,.202,v,.4,.408,$),Dp(h,g,v,E),I(0,.415,v,.087,.445,W),I(0,2.38,v,.051,.365,D),I(0,2.528,v+.035,.073,.485,T);for(let L of[-1,1])F(h+(E?0:L*.255),2.581,g+(E?L*.255:0),E?v+.04:.14,.07,E?.14:v+.04,M);let C=Math.floor(v/3.25);for(let L=1;L<=C;L++)I((L/(C+1)-.5)*v,.21,.115,.38,.451,W)}function De(h,g,v){let E=(g+v)/2,I=v-g;F(h,1.18,E,.29,2.52,I,ht),Gu(h,E,I,!1),F(h,2.52,E,.53,.17,I+.12,U),F(h-.13,2.43,E,.17,.061,I+.1,M)}function Re(h,g,v){let E=(g+v)/2,I=v-g;F(E,1.18,h,I,2.52,.29,ht),Gu(E,h,I,!0),F(E,2.52,h,I+.12,.17,.53,U),F(E,2.42,h+.13,I+.1,.058,.17,M)}let kr=Ze.exits.east,Xs=Ze.exits.south,Vr=Ze.exits.north;De(vt.x1+.3,vt.z0,kr.z-1.42),De(vt.x1+.3,kr.z+1.42,vt.z1),Re(vt.z1-.24,vt.x0,Xs.x-1.42),Re(vt.z1-.24,Xs.x+1.42,vt.x1+.34),Re(vt.z0-.23,vt.x0,Vr.x-1.42),Re(vt.z0-.23,Vr.x+1.42,vt.x1+.34),De(vt.x0+.225,vt.z0,-14.91),De(vt.x0+.225,-10.97,vt.z1);function $e(h,g,v,E=!1,I={}){let C=[h,g,v];ve(C,{outer:!0,open:E,...I});let L=Math.cos(v),N=-Math.sin(v);for(let z of[-1,1])st(h+z*1.76*L,g+z*1.76*N,4.03);for(let z=-2;z<=2;z++){let Q=z*.22;et(C,0,4.512-Math.abs(z)*.123,Q,4.31+Math.abs(z)*.14,.122,.277,U)}et(C,0,4.67,0,4.48,.082,.15,M),et(C,0,4.09,0,4.1,.15,.916,b)}$e(vt.x1+.26,kr.z,Math.PI/2,!0),$e(Xs.x,vt.z1-.17,0,Xs.open,{id:"yardSouth",label:Xs.label}),$e(Vr.x,vt.z0-.16,Math.PI,Vr.open,{id:"yardNorth",label:Vr.label});let vi=[vt.x1+.26,kr.z,Math.PI/2],ra=y("#a78350",null,.61,.29),Np=y("#4e382c",o,.69);et(vi,0,3.98,-.53,2.038,.78,.145,Np),et(vi,0,3.982,-.61,1.77,.753,.032,zt);for(let h of[3.59,4.37])et(vi,0,h,-.608,2.11,.039,.096,ra);for(let h of[-1,1]){let g=h*1.196;et(vi,g,3.945,-.57,.246,.63,.089,S),et(vi,g,4.31,-.567,.332,.07,.155,ra),et(vi,h*1.56,4.22,-.427,.294,.13,.28,b),et(vi,h*1.56,4.13,-.431,.225,.06,.237,ra),et(vi,h*1.57,3.65,-.396,.401,.12,.27,D)}for(let h=0;h<12;h++){let g=(h-5.5)*.291;et(vi,g,4.315,-.654,.093,.083,.05,[b,ra,T][h%3])}let Fl=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,g,v]of e?Fl:[Fl[0],Fl[3]]){let E=new Vo("#ffbb78",v,5.6,2);E.position.set(h,1.71,g),i.add(E),dt(h+.38,.012,g,1.24,l,!1,.73,.11)}let Fp=new Qi(1,1),zp=y("#4e5441",a,.99),Op=y("#5c584c",a,.96);for(let h of Ze.trees){for(let g=0;g<7;g++){let v=g*2.399+h.variant*.58,E=.14+s(g+h.variant*27)*.11,I=h.x+Math.cos(v)*E,C=h.z+Math.sin(v)*E;ot(I,.038,C,.093+s(g+19)*.043,.071+s(g+10)*.055,.084,g%3?Op:zp,v,Fp,.16,.22)}dt(h.x,.019,h.z,2.14,l,!1,.67,.34)}function Oi(h,g){F(h,.076,g,.39,.14,.38,$),F(h,.19,g,.36,.15,.35,W),F(h,.29,g,.28,.1,.27,$),O(h,.79,g,.092,1.11,R),O(h,.362,g,.115,.097,he),O(h,1.276,g,.121,.092,D),O(h,1.324,g,.15,.063,he),ot(h,1.354,g,.86,.075,.86,R,.26,xt),ot(h,1.555,g,.85,.82,.85,xe,.26,Nt);for(let v=0;v<6;v++){let E=v*Math.PI/3+.26;O(h+Math.sin(E)*.178,1.56,g+Math.cos(E)*.178,.012,.38,R)}ot(h,1.777,g,.96,.092,.96,he,.26,xt),ot(h,1.854,g,1.1,.139,1.1,U,.26,Bt),O(h,1.961,g,.051,.075,he),dt(h,.028,g,3.63,c,!0,.77)}for(let[h,g]of Ze.posts)Oi(h,g);let En=hn.bounds,zl=En.x1+.19,Ol=En.z0-.18,Bl=En.z1+.18;function Rn(h,g,v,E,I=!1){let C=g===E,L=C?v-h:E-g,N=(h+v)*.5,z=(g+E)*.5;F(N,1.9,z,C?L:.185,3.8,C?.185:L,ht),F(N,.49,z,C?L:.214,.78,C?.214:L,R),F(N,.91,z,C?L:.227,.084,C?.227:L,D);let Q=Math.max(1,Math.floor(L/1.13));if(L>.39)for(let at=0;at<Q;at++)for(let mt of[-.118,.118]){let Lt=((at+.5)/Q-.5)*L,Mt=L/Q-.091;F(N+(C?Lt:mt),.47,z+(C?mt:Lt),C?Mt:.043,.47,C?.043:Mt,D),F(N+(C?Lt:mt*1.22),.47,z+(C?mt*1.22:Lt),C?Mt-.068:.018,.36,C?.018:Mt-.068,R)}for(let at of[3.51,3.65,3.87])F(N,at,z,C?L:.22,.075,C?.22:L,at===3.65?ge:D);if(!I)for(let[at,mt]of[[.23,1],[.77,-1]]){let Lt=C?h+L*at:h,Mt=C?g:g+L*at,Zt=Math.min(1.05,L*.36);F(Lt,2.035,Mt,C?Zt:.226,1.35,C?.226:Zt,R);let Ct=C?[Lt,Mt+.173,Math.PI]:[Lt+.173,Mt,-Math.PI/2],wt=C?[Lt,Mt-.173,0]:[Lt-.173,Mt,Math.PI/2];Tt(Ct,Zt-.11,1.29,1.39,!0),Tt(wt,Zt-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Rn(...h);function cs(h,g,v,E){let I=N=>Array.from(new Set(h.flatMap(z=>[z[N+"0"],z[N+"1"]]))).sort((z,Q)=>z-Q),C=I("x"),L=I("z");for(let N=1;N<C.length;N++)for(let z=1;z<L.length;z++){let[Q,at,mt,Lt]=[C[N-1],C[N],L[z-1],L[z]],Mt=(Q+at)*.5,Zt=(mt+Lt)*.5;h.some(Ct=>He(Ct,Mt,Zt))&&Xt({x0:Q,x1:at,z0:mt,z1:Lt},g,v,E)}}let Hu=hn.approach.slice(0,4);jt.push(...hn.approach),cs(Hu,4.14,.28,R),J(37.22,-12.95,4.017,4.77,2.45,!0),J(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let g=0;g<8;g++){let v=34.55+(h+.5)*1.01,E=-19.12+(g+.5)*1;if(!Hu.some(C=>He(C,v,E)))continue;F(v,4,E,1.02,.105,.17,(g+h)%4===0?S:T)}for(let[h,g,v]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])Vt(h,g,v);jt.push(En),it.push(...hn.lawns);for(let h of hn.lawns)Xt(h,-.045,.106,se);De(En.x0-.16,En.z0,-18.8),De(En.x0-.16,-16.08,En.z1),$e(En.x0-.13,hn.entries.toCourt.z,Math.PI/2,!0);let Gr=hn.exits.east,Hr=hn.exits.north,Wr=hn.exits.south;De(zl,En.z0,Gr.z-1.42),De(zl,Gr.z+1.42,En.z1),Re(Ol,En.x0,Hr.x-1.42),Re(Ol,Hr.x+1.42,En.x1+.19),Re(Bl,En.x0,Wr.x-1.42),Re(Bl,Wr.x+1.42,En.x1+.19),$e(zl,Gr.z,Math.PI/2,Gr.open),$e(Hr.x,Ol,Math.PI,Hr.open,{id:"residenceNorth",label:Hr.label}),$e(Wr.x,Bl,0,Wr.open,{id:"residenceSouth",label:Wr.label}),ke(47.22,-28.54,8.63,3.71),ke(60.35,-4.75,6.65,3.66);for(let[h,g]of hn.posts)Oi(h,g);let zn=on.bounds,qs=on.northGate,Xr=on.eastGate,kl=zn.z0-.18,Vl=zn.z1+.18,Gl=zn.x1+.18,Hl=zn.x0-.15,qr=54.34,Wu=52.92,Xu=55.76;jt.push(...on.approach),cs(on.approach,4.18,.24,R),J(qr,-28.05,4.061,5.27,2.67);for(let h of[Wu,Xu])Rn(h,-31,h,-24.83);for(let h=0;h<6;h++){let g=-30.61+h*1.03;F(qr,4.03,g,2.91,.132,.179,h%2?T:b)}Vt(qr,-28.16,18),jt.push(zn),it.push(...on.lawns);for(let h of on.lawns)Xt(h,-.045,.106,se);Re(Vl,zn.x0,Wu),Re(Vl,Xu,zn.x1),$e(qr,Vl,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Re(kl,zn.x0,qs.x-1.42),Re(kl,qs.x+1.42,zn.x1),De(Gl,zn.z0,Xr.z-1.42),De(Gl,Xr.z+1.42,zn.z1),$e(qs.x,kl,Math.PI,qs.open,{id:"northCourtNorth",label:qs.label}),$e(Gl,Xr.z,Math.PI/2,Xr.open,{id:"northCourtEast",label:Xr.label});let Yr=on.westGate;De(Hl,zn.z0,Yr.z-1.42),De(Hl,Yr.z+1.42,zn.z1),$e(Hl,Yr.z,-Math.PI/2,Yr.open,{id:"northCourtWest",label:Yr.label});for(let h=0;h<on.arcade.length;h++){let g=on.arcade[h];if(st(46.1,g,3.81),st(47.24,g,3.81),on.arcade[h+1]-g<2.1){let v=g+.98;be(46.14,v,1.96),F(46.64,4.35,v,1.73,.27,2,R),F(46.64,4.52,v,2.06,.17,2.05,U)}}ke(47.47,-47.33,8.95,3.92),ke(60.49,-48.16,8.48,3.89);for(let[h,g]of on.posts)Oi(h,g);let Ne=We.bounds,Ke=We.pond,Ys=We.northGate,ls=We.eastGate,oa=We.entry.x,qu=52.88,Yu=55.8;jt.push(...We.approach),cs(We.approach,4.23,.23,R),J(oa,-48.46,4.114,6.37,2.63);for(let h of[qu,Yu])Rn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let g=-50.94+h*1.03;F(oa,4.07,g,2.87,.135,.178,h%3?T:b)}Vt(oa,-48.23,21),Re(Ne.z1+.15,Ne.x0,qu),Re(Ne.z1+.15,Yu,Ne.x1),$e(oa,Ne.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Re(Ne.z0-.18,Ne.x0,Ys.x-1.42),Re(Ne.z0-.18,Ys.x+1.42,Ne.x1+.19),De(Ne.x1+.18,Ne.z0,ls.z-1.42),De(Ne.x1+.18,ls.z+1.42,Ne.z1),De(Ne.x0-.16,Ne.z0,Ne.z1),$e(Ys.x,Ne.z0-.18,Math.PI,Ys.open,{id:"gardenNorth",label:Ys.label}),$e(Ne.x1+.18,ls.z,Math.PI/2,ls.open,{id:"gardenEast",label:ls.label});let hs=new vr;hs.moveTo(Ne.x0,-Ne.z0),hs.lineTo(Ne.x1,-Ne.z0),hs.lineTo(Ne.x1,-Ne.z1),hs.lineTo(Ne.x0,-Ne.z1),hs.closePath();let Zu=new Ms;Zu.absellipse(Ke.x,-Ke.z,Ke.rx+.08,Ke.rz+.08,0,Math.PI*2,!0),hs.holes.push(Zu);let Ju=new Fo(hs,42),aa=Ju.attributes.uv;for(let h=0;h<aa.count;h++)aa.setXY(h,aa.getX(h)*.12,aa.getY(h)*.12);let ca=new le(Ju,se);ca.rotation.x=-Math.PI*.5,ca.position.y=.008,ca.receiveShadow=e,i.add(ca);let Bp=Ou(i,{x:Ke.x,z:Ke.z,rx:Ke.rx+.045,rz:Ke.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},Ht,{lit:e}),kp=new Qi(1,1);for(let[h,g,v]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let E=Ke.x+Math.cos(h)*(Ke.rx-.22),I=Ke.z+Math.sin(h)*(Ke.rz-.27);ot(E,v*.27-.077,I,g,v*.68,g*.81,h>2&&h<3?$:W,h,kp,.12,.34)}for(let h=0;h<56;h++){let g=h/56*Math.PI*2,v=(h+1)/56*Math.PI*2,E=Ke.x+Math.cos(g)*(Ke.rx+.105),I=Ke.x+Math.cos(v)*(Ke.rx+.105),C=Ke.z+Math.sin(g)*(Ke.rz+.105),L=Ke.z+Math.sin(v)*(Ke.rz+.105),N=Math.hypot(I-E,L-C),z=-Math.atan2(L-C,I-E),Q=(E+I)*.5,at=(C+L)*.5;F(Q,-.163,at,N+.02,.25,.174,$,z),F(Q,-.029,at,N+.009,.132,.197,h%5===0?$:W,z),F(Q,.043,at,N+.004,.031,.15,ye,z)}let Vp=y("#c0bcab",bt,.94,0,{side:Xe});function $u(h){for(let g of h.paths){let v=[],E=[],I=[];for(let N=0;N<g.length;N++){let[z,Q]=g[N],[at,mt]=g[Math.max(0,N-1)],[Lt,Mt]=g[Math.min(g.length-1,N+1)],Zt=Math.hypot(Lt-at,Mt-mt),Ct=h.pathHalfWidth;for(let wt of[-1,1]){let ce=z+(Mt-mt)/Zt*Ct*wt,Ie=Q-(Lt-at)/Zt*Ct*wt;v.push(ce,.026,Ie),E.push(ce/4.24,-Ie/4.24)}if(N>0){let wt=N*2;I.push(wt-2,wt-1,wt,wt,wt-1,wt+1)}}let C=new Ye;C.setIndex(I),C.setAttribute("position",new re(v,3)),C.setAttribute("uv",new re(E,2)),C.computeVertexNormals();let L=new le(C,Vp);L.receiveShadow=e,i.add(L)}}$u(We);let Wl=We.pavilion,Xl=Wl.x,ql=Wl.z,Bi=(h,g,v,E,I)=>{let C=new le(new Tn(g,v,E,6),I);C.rotation.y=Math.PI/6,C.position.set(Xl,h,ql),C.castShadow=e,C.receiveShadow=e,i.add(C)};Bi(-.04,2.38,2.41,.1,W),Bi(.01,2.35,2.39,.06,$);for(let[h,g]of Wl.columns)st(h,g);Bi(4.24,2.61,2.62,.16,ge),Bi(4.38,2.86,2.89,.12,M),Bi(4.55,2.98,3.12,.213,U),Bi(4.89,2.35,2.98,.49,U),Bi(5.34,1.08,2.36,.41,U),Bi(5.62,.4,1.08,.22,M),O(Xl,5.88,ql,.115,.39,Y),Vt(Xl,ql,26);for(let[h,g]of We.lamps)Oi(h,g);let Yl=new Qi(1,1);for(let[h,g]of We.rocks.entries())ot(g.x,g.h*.34,g.z,g.r,g.h*.67,g.r*.77,h%2?$:W,h*.86,Yl,.19,.28);ke(48.05,-75.25,8.8,4),ke(60.16,-75.14,8.9,3.85);let mn=Nn.bounds,Gp=Nn.approach,Te=Nn.water,qn=Nn.bridge,Zs=mn.x0-.16,us=mn.x1+.18,Zr=ls.z;jt.push(Gp);for(let h of[Zr-1.41,Zr+1.41])Re(h,ls.x,Zs);De(Zs,mn.z0,Zr-1.42),De(Zs,Zr+1.42,mn.z1),$e(Zs,Zr,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Re(mn.z0-.16,Zs,us),Re(mn.z1+.16,Zs,us);let Qn=Nn.eastGate;De(us,mn.z0,Qn.z-1.42),De(us,Qn.z+1.42,mn.z1);let la=(h,g,v,E)=>F((h+g)/2,-.019,(v+E)/2,g-h,.052,E-v,se);la(mn.x0,Te.x0,mn.z0,mn.z1),la(Te.x1,mn.x1,mn.z0,mn.z1),la(Te.x0,Te.x1,mn.z0,Te.z0),la(Te.x0,Te.x1,Te.z1,mn.z1);let Hp=Ou(i,{x:(Te.x0+Te.x1)*.5,z:(Te.z0+Te.z1)*.5,rx:(Te.x1-Te.x0)*.5,rz:(Te.z1-Te.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},Ht,{lit:e});for(let h of[Te.x0,Te.x1])for(let[g,v]of[[Te.z0,qn.z0],[qn.z1,Te.z1]]){let E=Math.ceil((v-g)/.76),I=(v-g)/E,C=h===Te.x0?1:-1;for(let N=0;N<E;N++){let z=g+(N+.5)*I;F(h,-.137,z,.22,.21,I+.005,$),F(h+C*.025,-.03,z,.215,.164,I-.013,N%4?W:$),F(h+C*.025,.06,z,.235,.034,I-.006,ye)}let L=h+C*.09;Ee(L,g+.23,L,g+Math.min(1.63,(v-g)*.41),{height:.38}),Ee(L,v-Math.min(1.74,(v-g)*.42),L,v-.24,{height:.38})}for(let h of[Te.z0,Te.z1]){let g=(Te.x0+Te.x1)*.5;F(g,-.048,h,Te.x1-Te.x0,.22,.22,W),F(g,.064,h,Te.x1-Te.x0+.1,.035,.23,ye),Ee(Te.x0+.13,h,Te.x1-.13,h,{height:.38})}$u(Nn),Et(qn,Ns);let ha=(qn.z0+qn.z1)/2,Wp=qn.z1-qn.z0,Zl=18,Jl=(qn.x1-qn.x0)/Zl;for(let h=0;h<Zl;h++){let g=qn.x0+(h+.5)*Jl,v=Ns(g,ha),E=Math.atan2(Ns(g+.01,ha)-Ns(g-.01,ha),.02);F(g,v-.18,ha,Jl+.016,.31,Wp+.21,$,0,q,0,E);for(let I of[qn.z0-.077,qn.z1+.077])F(g,v+.27,I,Jl+.012,.113,.126,W,0,q,0,E),(h%4===0||h===Zl-1)&&F(g,v+.143,I,.123,.36,.15,$)}for(let[h,g]of Nn.lamps)Oi(h,g);for(let[h,g]of Nn.rocks.entries())ot(g.x,g.h*.39,g.z,g.r,g.h*.71,g.r*.85,h%2?$:W,h*.86,Yl,.19,.28);let In=Fs,Wt=In.frame;$e(us,Qn.z,Math.PI/2,Qn.open,{id:"eastGardenEast",label:Qn.label}),jt.push(...In.arms);let Xp=[{x0:Qn.x-.14,x1:Wt.west+.02,z0:Wt.neckNorth-.18,z1:Wt.neckSouth+.2},{x0:Wt.west-.18,x1:Wt.east+.2,z0:Wt.north-.14,z1:Wt.south+.17}];cs(Xp,4.52,.23,R),Rn(Qn.x,Wt.neckNorth,Wt.west,Wt.neckNorth),Rn(Qn.x,Wt.neckSouth,Wt.west,Wt.neckSouth),Re(Wt.south,Wt.west,Wt.east),De(Wt.east,Wt.north,Wt.south);let ua=Wt.south-Wt.north,da=(Wt.north+Wt.south)/2;F(Wt.east,3.54,da,.265,1.96,ua,ht),F(Wt.east-.155,3.94,da,.128,.21,ua,R),F(Wt.east-.18,3.86,da,.07,.042,ua,te),F(Wt.east-.16,2.77,da,.08,.102,ua,D);for(let h=0;h<In.bays.length;h++){let g=In.bays[h];st(Wt.west,g),h&&be(Wt.west,(g+In.bays[h-1])/2,g-In.bays[h-1]);let v=[Wt.east-.14,g,Math.PI/2];et(v,0,1.52,.143,1.72,1.79,.154,R),Tt(v,1.58,1.27,1.03,!0)}let fa=Wt.west+.03,qp=[[Wt.north,Wt.neckNorth],[Wt.neckSouth,Wt.south]];for(let[h,g]of qp){if(g-h<.25)continue;let v=(h+g)*.5,E=g-h;F(fa,.143,v,.38,.28,E,$),F(fa,.8,v,.225,.129,E,D),F(fa,.34,v,.19,.09,E,R);let I=Math.floor(E/.47);for(let C=0;C<I;C++)F(fa,.57,h+(C+.5)*E/I,.1,.46,.104,C%5===0?S:D)}for(let h=0;h<15;h++){let g=Wt.north+.54+h*1.22;F(Wt.center,4.21,g,3.54,.15,.143,h%3?T:b)}for(let[h,g]of In.lanterns.entries())Vt(Wt.center,g,31+h);Vt(91.37,Qn.z,30);let $l=Wt.south-Wt.north+.52,pa=(Wt.north+Wt.south)/2;for(let h of[-1,1]){let g=Wt.center+h*1.03;ot(g,4.91,pa,2.24,.19,$l,U,0,q,0,-h*.345),F(Wt.center+h*2.087,4.57,pa,.108,.13,$l+.07,M),F(91.91,4.64,Qn.z+h*1.72,4.95,.15,.16,U)}F(Wt.center,5.25,pa,.198,.16,$l+.2,M),J(Wt.center,pa,4.343,Wt.south-Wt.north-.49,Wt.east-Wt.west-.19),Re(Wt.north,Wt.west-.05,In.end.x-1.42),Re(Wt.north,In.end.x+1.42,Wt.east+.05),$e(In.end.x,In.end.z,Math.PI,In.end.open,{id:"sideGalleryNorth",label:In.end.label}),F(92.1,-.07,-74.7,5.32,.14,14.95,se),De(us,Wt.north,mn.z0-.16),Re(Wt.north,us,Wt.west-.04),ke(106.6,-86.86,7.4,4.1);function ma(h,g,{room:v=!1,id:E,label:I}={}){for(let[C,L,N,z,Q]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let at=g.filter(Mt=>Mt.side===C).sort((Mt,Zt)=>Mt.axis-Zt.axis),mt=(Mt,Zt)=>{if(!(Zt-Mt<.025))if(v){Q==="z"?Rn(Mt,L,Zt,L):Rn(L,Mt,L,Zt);let Ct=Q==="z",wt=(Mt+Zt)*.5;F(Ct?wt:L,3.98,Ct?L:wt,Ct?Zt-Mt:.204,.4,Ct?.204:Zt-Mt,R),F(Ct?wt:L,4.11,Ct?L:wt,Ct?Zt-Mt:.234,.046,Ct?.234:Zt-Mt,te)}else Q==="z"?Re(L,Mt,Zt):De(L,Mt,Zt)},Lt=N;for(let Mt of at){mt(Lt,Math.max(N,Mt.axis-1.42)),Lt=Mt.axis+1.42;let Zt=Q==="z"?Mt.axis:L,Ct=Q==="z"?L:Mt.axis,wt=C==="n"?Math.PI:C==="s"?0:C==="e"?Math.PI/2:-Math.PI/2;Mt.skip||$e(Zt,Ct,wt,Mt.open,{id:v?E:E&&`${E}:${C}:${Mt.axis}`,label:Mt.label||I,requires:Mt.requires})}mt(Lt,z)}}function Ku(h){jt.push(...h.arms),cs(h.arms,4.32,.22,R);let g=[...new Set(h.arms.flatMap(N=>[N.x0,N.x1]))].sort((N,z)=>N-z),v=[...new Set(h.arms.flatMap(N=>[N.z0,N.z1]))].sort((N,z)=>N-z),E=(N,z)=>h.arms.some(Q=>N>Q.x0&&N<Q.x1&&z>Q.z0&&z<Q.z1),I=(N,z,Q)=>[0,h.line.length-1].some(at=>{let[mt,Lt]=h.line[at],[Mt,Zt]=h.line[at?at-1:1];return Q==="z"?Mt===mt&&Math.abs(z-Lt)<.6&&Math.abs(N-mt)<=h.w:Zt===Lt&&Math.abs(N-mt)<.6&&Math.abs(z-Lt)<=h.w}),C=(N,z,Q)=>{if(I((z+Q)/2,N,"z"))return;let at=Math.ceil((Q-z)/4.3);for(let mt=0;mt<at;mt++)Rn(z+(Q-z)*mt/at,N,z+(Q-z)*(mt+1)/at,N)},L=(N,z,Q)=>{if(I(N,(z+Q)/2,"x"))return;let at=Math.ceil((Q-z)/4.3);for(let mt=0;mt<at;mt++)Rn(N,z+(Q-z)*mt/at,N,z+(Q-z)*(mt+1)/at)};for(let N of g)for(let z=1;z<v.length;z++){let Q=v[z-1],at=v[z],mt=(Q+at)/2;E(N-.008,mt)!==E(N+.008,mt)&&L(N,Q,at)}for(let N of v)for(let z=1;z<g.length;z++){let Q=g[z-1],at=g[z],mt=(Q+at)/2;E(mt,N-.008)!==E(mt,N+.008)&&C(N,Q,at)}for(let N=1;N<h.line.length;N++){let[z,Q]=h.line[N-1],[at,mt]=h.line[N],Lt=Math.hypot(z-at,Q-mt),Mt=Math.max(1,Math.floor(Lt/1.3));for(let Ct=0;Ct<Mt;Ct++){let wt=(Ct+.5)/Mt,ce=z+(at-z)*wt,Ie=Q+(mt-Q)*wt;F(ce,4.14,Ie,z===at?h.w*2+.12:.17,.14,z===at?.17:h.w*2+.12,Ct%3===0?b:T)}Lt>1.4&&J((z+at)/2,(Q+mt)/2,4.192,Lt-.39,h.w*2-.21,z!==at);let Zt=Math.max(1,Math.floor(Lt/5.6));for(let Ct=0;Ct<Zt;Ct++){let wt=(Ct+.5)/Zt;Vt(z+(at-z)*wt,Q+(mt-Q)*wt,40+N+Ct)}}}let ju=y("#53624f",o,.83),Kl=y("#765354",o,.87),Yp=y("#aa865f",o,.91);function jl(h){let{x:g,z:v,w:E,d:I,kind:C}=h;if(C==="bookWall"){F(g,1.05,v,E,1.98,.081,R);for(let L of[-1,0,1])F(g+L*(E*.5-.056),1.01,v,.114,2,I+.06,D);for(let L of[.21,.59,1,1.43,1.89])if(F(g,L,v,E,.071,I+.16,D),L<1.6)for(let N=0;N<11;N++){let z=g-E*.435+N*E*.086,Q=.165+N*7%5*.021;F(z,L+.04+Q*.5,v+I*.13,.16+N%4*.025,Q,I*.7,[qe,Z,D,b][(N+Math.round(L*8))%4])}}else if(C==="rack"){F(g,1.08,v,E,.16,I,R),F(g,2.01,v,E+.12,.14,I+.1,D);for(let L of[-1,1])F(g,1.02,v+L*(I-.11)*.5,E,2.03,.12,R);for(let L of[.23,.61,1.05,1.51])F(g,L,v,E,.072,I,D);for(let L=0;L<8;L++){let N=v-I*.36+L*I*.103;F(g,.84+L%2*.025,N,E*.68,.32,.115,[qe,b,D][L%3]),F(g,1.27+L%3*.035,N,E*.6,.29,.135,[qe,Z,D][L%3])}}else if(C==="chest")F(g,.33,v,E,.64,I,R),F(g,.68,v,E+.07,.11,I+.07,D),F(g,.41,v+I*.52,E*.16,.12,.038,Y);else if(C==="bed"){F(g,.23,v,E,.39,I,R),F(g,.46,v,E-.19,.2,I-.17,ju),F(g-.55,.6,v+.03,E*.64,.12,I*.83,Kl);for(let L of[-1,1])for(let N of[-1,1])F(g+L*(E*.5-.07),1.25,v+N*(I*.5-.07),.13,2.5,.13,D);F(g,2.49,v,E+.13,.14,I+.13,D),F(g-E*.46,1.49,v,.08,1.81,I-.02,qt)}else if(C==="screen"){F(g,.12,v,E+.2,.19,I+.23,R),F(g,1.06,v,E,1.65,I,D);for(let L=-1;L<=1;L++)Tt([g+L*E/3,v+I*.55,Math.PI],E/3-.17,1.25,.44,!0)}else{let L=C==="bench"?.46:.76;F(g,L,v,E+.065,.12,I+.065,D);for(let N of[-1,1])for(let z of[-1,1])F(g+N*E*.37,L*.48,v+z*I*.34,.13,L*.98,.13,R);C==="table"&&(F(g+.37,L+.086,v+.04,.73,.041,.33,qe),F(g-.67,L+.095,v-.053,.26,.115,.23,j))}}function Zp(h){let g=h.bounds,v=(g.x0+g.x1)/2,E=(g.z0+g.z1)/2,I=g.x1-g.x0,C=g.z1-g.z0;ma(g,[h.door],{room:!0,id:h.id,label:h.label}),F(v,4.28,E,I+.66,.28,C+.51,R),F(v,4.41,E,I+.98,.16,C+.83,b);for(let L of[-1,1]){let N=(C+1.16)*.5;ot(v,4.93,E+L*N*.48,I+1.36,.19,N+.24,U,0,q,L*.26,0),F(v,4.56,E+L*(N+.08),I+1.44,.14,.12,M)}F(v,5.29,E,I+1.53,.145,.16,M),J(v,E,4.123,I-.57,C-.4,!0);for(let L=g.x0+.95;L<g.x1-.4;L+=1.36)F(L,4.03,E,.145,.15,C+.3,T);for(let L of[v-I*.23,v+I*.23])Vt(L,E,Math.round(L)%31);if(h.style!=="guard"){let L=h.style==="private"||h.style==="reading"?ju:Kl;F(v,.004,E,I*.53,.032,C*.54,Yp),F(v,.018,E,I*.53-.2,.022,C*.54-.2,L)}for(let L of h.furniture)jl(L)}for(let h of Tl.links)Ku(h);for(let h of Tl.courts){let g=h.bounds;jt.push(g),it.push(...h.lawns);for(let v of h.lawns)Xt(v,-.045,.106,se);ma(g,h.gates,{id:h.id});for(let[v,E]of h.lamps)Oi(v,E);for(let v of h.rooms)Zp(v)}let Ce=rs,Ql=y("#564739",a,.91),Jp=y("#6d554b",o,.83);function $p(){jt.push(...Ce.arms),cs(Ce.arms,4.33,.231,R);let h=[];for(let C of Ce.arms)h.push({x0:C.x0-11.1,x1:C.x1+11.1,z0:C.z0-9.4,z1:C.z1+9.4});cs(h,-.188,.164,Ql),Re(-30.63,120.4,232.3),Re(-10.35,120.4,234),De(234,-81.4,-30.6),De(255.12,-80.4,-30.4),De(120.41,-29.6,-24.8),Re(-41.12,97.32,114.3),ke(132.03,-33.95,9.12,4.85),ke(154.7,-34.86,12.5,5.1),ke(187.14,-34.7,11.8,5),ke(218.83,-7.42,12.1,4.9),ke(260.96,-58.63,9.5,4.9),ke(228.4,-69.3,10.3,5.5);let g=[...new Set(Ce.arms.flatMap(C=>[C.x0,C.x1]))].sort((C,L)=>C-L),v=[...new Set(Ce.arms.flatMap(C=>[C.z0,C.z1]))].sort((C,L)=>C-L),E=(C,L)=>Ce.arms.some(N=>C>N.x0&&C<N.x1&&L>N.z0&&L<N.z1);function I(C,L,N,z){let Q=L-C,at=(C+L)*.5;if(Q<.015||!z&&Math.abs(N-Ce.line[0][0])<.52&&Math.abs(at-Ce.line[0][1])<=Ce.w||z&&Math.abs(N-Ce.line.at(-1)[1])<.62&&Math.abs(at-Ce.line.at(-1)[0])<=Ce.w)return;F(z?at:N,.68,z?N:at,z?Q:.2,1.37,z?.2:Q,ht),F(z?at:N,.158,z?N:at,z?Q:.3,.3,z?.3:Q,Ql),F(z?at:N,1.376,z?N:at,z?Q:.33,.12,z?.33:Q,ye);let mt=Math.max(1,Math.ceil(Q/3.62)),Lt=Q/mt;for(let Mt=0;Mt<mt;Mt++){let Zt=C+(Mt+.5)*Lt,Ct=z?Zt:N,wt=z?N:Zt;F(Ct,.21,wt,.34,.34,.35,W),O(Ct,2.07,wt,.132,3.54,S),F(Ct,3.96,wt,.47,.23,.47,Jp),F(Ct,4.103,wt,.53,.105,.52,b)}F(z?at:N,4.09,z?N:at,z?Q:.24,.23,z?.24:Q,D),F(z?at:N,4.263,z?N:at,z?Q+.07:.52,.112,z?.52:Q+.07,U)}for(let C of g)for(let L=1;L<v.length;L++){let N=v[L-1],z=v[L],Q=(N+z)*.5;E(C-.008,Q)!==E(C+.008,Q)&&I(N,z,C,!1)}for(let C of v)for(let L=1;L<g.length;L++){let N=g[L-1],z=g[L],Q=(N+z)*.5;E(Q,C-.008)!==E(Q,C+.008)&&I(N,z,C,!0)}for(let C=1;C<Ce.line.length;C++){let[L,N]=Ce.line[C-1],[z,Q]=Ce.line[C],at=Math.hypot(z-L,Q-N),mt=Math.max(1,Math.ceil(at/2.42));for(let Mt=0;Mt<mt;Mt++){let Zt=(Mt+.5)/mt,Ct=L+(z-L)*Zt,wt=N+(Q-N)*Zt;F(Ct,4.16,wt,L===z?Ce.w*2+.18:.128,.133,L===z?.128:Ce.w*2+.18,Mt%3?T:b)}let Lt=Math.max(1,Math.round(at/8.1));for(let Mt=0;Mt<Lt;Mt++){let Zt=(Mt+.5)/Lt;Vt(L+(z-L)*Zt,N+(Q-N)*Zt,60+C*7+Mt)}}for(let C of Ce.gates.filter(L=>L.id==="cross"||L.id==="screen")){C.axis==="x"?(De(C.x,C.z-Ce.w,C.z-1.42),De(C.x,C.z+1.42,C.z+Ce.w)):(Re(C.z,C.x-Ce.w,C.x-1.42),Re(C.z,C.x+1.42,C.x+Ce.w)),$e(C.x,C.z,C.axis==="x"?Math.PI/2:Math.PI,!0);let L=[C.x,C.z,C.axis==="x"?Math.PI/2:Math.PI];et(L,0,3.94,-.49,1.87,.3,.103,R),et(L,0,3.78,-.56,1.91,.039,.096,te)}}function Kp(){let h=Ce.court,g=Ce.room,v=Ce.threshold;jt.push(h,g),it.push(...Ce.lawns);for(let Ct of Ce.lawns)Xt(Ct,-.045,.106,se);ma(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:v,open:!0,skip:!0},{side:"e",axis:Nr.line[0][1],open:!0}]);for(let[Ct,wt]of Ce.posts)Oi(Ct,wt);let E=(g.z0+g.z1)/2,I=(g.x0+g.x1)/2,C=g.x1-g.x0,L=g.z1-g.z0,N=-110.57;Rn(g.x0,g.z0,g.x1,g.z0,!0),Rn(g.x0,g.z0,g.x0,g.z1,!0),Rn(g.x0,g.z1,v-1.42,g.z1,!0),Rn(v+1.42,g.z1,g.x1,g.z1,!0);for(let[Ct,wt]of[[g.z0,N-.58],[N+.58,g.z1]])Rn(g.x1,Ct,g.x1,wt,!0);F(g.x1,.63,N,.229,1.26,1.16,ht),F(g.x1,3.266,N,.214,1.068,1.16,ht),F(g.x1-.12,1.26,N,.33,.13,1.29,W),Tt([g.x1-.118,N,Math.PI/2],1.13,1.44,1.32,!0);for(let Ct of[g.z0,g.z1])F(I,3.994,Ct,C,.426,.203,R),F(I,4.11,Ct,C,.044,.247,T);for(let Ct of[g.x0,g.x1])F(Ct,3.994,E,.204,.426,L,R),F(Ct,4.11,E,.243,.044,L,T);F(I,4.29,E,C+.52,.3,L+.51,R),J(I,E,4.12,C-.66,L-.39,!0);for(let Ct of[-1,1])ot(I,4.88,E+Ct*L*.26,C+.98,.2,L*.54+.5,U,0,q,Ct*.27,0);F(I,5.25,E,C+1.04,.16,.17,M),$e(v,Ce.gates.find(Ct=>Ct.id==="shinRoom").z,0,!0),Vt(v,-108.22,53);let z=y("#8f7a68",o,.88),Q=y("#bcb0a0",null,.92,0,{transparent:!0,opacity:.32,depthWrite:!1,side:Xe}),at=y("#d6d3bc",null,.53,.03),mt=y("#ebe1c5",null,.85),Lt=y("#825742",null,.91),Mt=y("#705b46",null,.6),Zt=y("#9da497",null,.61,.27);for(let Ct of Ce.furniture){let{x:wt,z:ce,w:Ie,d:Ve}=Ct;if(Ct.kind==="bed"){F(wt,.21,ce,Ie,.4,Ve,R),F(wt,.45,ce,Ie-.19,.18,Ve-.16,z),F(wt-.45,.557,ce+.05,Ie*.63,.075,Ve*.88,Kl);for(let Qe of[-1,1])for(let ei of[-1,1])F(wt+Qe*(Ie*.5-.06),1.2,ce+ei*(Ve*.5-.057),.112,2.4,.113,D);F(wt,2.41,ce,Ie+.14,.13,Ve+.13,D);let je=new le(new Un(Ie-.12,1.81),Q);je.position.set(wt,1.46,ce-Ve*.48),i.add(je);for(let Qe of[-1,1]){let ei=new le(new Un(Ve*.94,1.81),Q);ei.position.set(wt+Qe*Ie*.49,1.46,ce),ei.rotation.y=Math.PI/2,i.add(ei)}}else if(Ct.kind==="mirror")F(wt,.43,ce,Ie,.78,Ve,R),F(wt,.86,ce,Ie+.07,.096,Ve+.06,D),ot(wt,1.303,ce-.08,.37,.398,.039,he,0,ct),ot(wt,1.303,ce-.053,.312,.335,.04,Zt,0,ct),F(wt+.47,.968,ce+.045,.29,.135,.271,D),F(wt-.51,.966,ce+.12,.18,.124,.177,at);else if(Ct.kind==="dinner"){F(wt,.72,ce,Ie,.105,Ve,D);for(let je of[-1,1])for(let Qe of[-1,1])F(wt+je*Ie*.383,.37,ce+Qe*Ve*.386,.111,.68,.111,R);for(let[je,Qe,ei]of[[-.4,0,mt],[.1,-.08,Lt],[.414,.135,mt]])ot(wt+je,.807,ce+Qe,.18,.073,.18,at,0,xt),ot(wt+je,.848,ce+Qe,.112,.046,.114,ei,0,ct);O(wt+.571,.86,ce-.24,.075,.132,Mt),ot(wt+.571,.964,ce-.24,.09,.056,.09,at,0,ct)}else F(wt,.34,ce,Ie,.63,Ve,R),F(wt,.67,ce,Ie+.047,.1,Ve+.046,D),F(wt,.4,ce+Ve*.52,.112,.083,.035,he)}}function jp(){let h=Nr,g=h.bounds,[v]=h.line.at(-1);Ku(h),jt.push(g),it.push(...h.lawns),ma(g,[{side:"s",axis:v,open:!0},{side:"e",axis:h.closedEast.z,open:!1,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"}],{id:"waitingCourt"});for(let C of h.lawns)Xt(C,-.045,.106,se);for(let[C,L]of h.lamps)Oi(C,L);for(let[C,L]of h.pillars)st(C,L,3.54);let E=h.hall;jt.push({x0:E.x-E.w/2,x1:E.x+E.w/2,z0:E.z-E.d/2,z1:E.z+E.d/2});for(let C of[-1,1]){let L=E.z+C*E.d*.47;be(E.x,L,E.w,!0),F(E.x,3.82,L,E.w+.32,.13,.2,ge),F(E.x,3.93,L,E.w+.45,.094,.24,b),ot(E.x,4.52,E.z+C*E.d*.245,E.w+.82,.154,E.d*.525,U,0,q,C*.275,0),F(E.x,4.1,E.z+C*E.d*.515,E.w+.96,.102,.164,M)}F(E.x,4.99,E.z,E.w+1,.157,.184,M),F(E.x,4.16,E.z,E.w,.183,E.d,R),J(E.x,E.z,4.014,E.w-.34,E.d-.26,!0);for(let[C,L]of[[266.04,-128.88],[274.19,-128.88]])Vt(C,L,Math.round(C));for(let C of h.benches)jl({...C,kind:"bench"});jl({...h.screen,kind:"screen"});for(let[C,L,N,z]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])ot(C,z*.24,L,N,z*.61,N*.74,W,.72,Yl,.18,.24);ke(295.91,-125.7,7.88,4.59),ke(295.88,-141.07,8.48,4.83),ke(265.61,-140.97,7.68,3.89),Xt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Ql)}$p(),Kp(),jp(),Ft(),Up();let th=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>y(h,null,1)),Qp=new Qi(1,1),Qu=k.clone();function Jr(h,g,v){Pt.push([h,g,v]),O(h,1.2,g,.115,2.64,Qu);for(let E=0;E<6;E++){let I=E*2.39+v,C=h+Math.cos(I)*(.75+.43*s(E+10)),L=g+Math.sin(I)*(.59+.45*s(E+117)),N=2.42+s(E+1)*1.25,z=new H(h,1.66+s(E+35)*.7,g),Q=new H(C,N,L),at=Q.clone().sub(z),mt=new le(rt,k);mt.position.copy(z.clone().addScaledVector(at,.5)),mt.scale.set(.047,at.length(),.047),mt.quaternion.setFromUnitVectors(new H(0,1,0),at.normalize()),i.add(mt),Kt.push(mt);for(let Lt=0;Lt<20;Lt++){let Mt=Lt*2.39,Zt=.22+s(Lt+E*37+v*9)*.58,Ct=C+Math.sin(Mt)*Zt,wt=L+Math.cos(Mt)*Zt,ce=N+s(Lt+72+E*59)*.62-.29;ot(Ct,ce,wt,.22+s(Lt+52)*.28,.16+s(Lt+73)*.2,.26+s(Lt+624)*.16,th[(v+E+Lt)%th.length],Mt,Qp)}}}Jr(92.11,-73.72,1),Jr(92.04,-79.24,2),Jr(5.54,4.9,0),Jr(5.67,-3,1);for(let h of[...Ze.trees,...hn.trees,...on.trees,...We.trees,...Nn.trees,...Tl.courts.flatMap(g=>g.trees),...rs.trees,...Nr.trees])Jr(h.x,h.z,h.variant);for(let[h,g]of[[5.49,-3],[5.54,4.9]])F(h,-.11,g,1.88,.18,1.63,$),F(h,-.016,g,1.6,.07,1.35,Z);i.add(new ko("#b8bfd5","#755641",1.21),new Ho("#c4aa8d",.25));let Mi=new Ts("#a3bedf",1.08);if(Mi.position.set(5,12,2),Mi.target.position.set(0,0,-3),i.add(Mi,Mi.target),e){Mi.castShadow=!0;let h=Mi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Mi.shadow.mapSize.set(1024,1024),Mi.shadow.bias=-15e-5,Mi.shadow.normalBias=.026,an.shadowMap.autoUpdate=!1,an.shadowMap.needsUpdate=!0}let td=new Ts("#ffc284",1.06);td.position.set(-5,5,9),i.add(td);let ed=new Ts("#ffad62",.53);ed.position.set(1,2,-14),i.add(ed);let ga=new Map;for(let h of kt){let g=h.g.id+"-"+h.m.id;ga.has(g)||ga.set(g,[]),ga.get(g).push(h)}let $r=new nn;for(let h of ga.values()){let g=new xr(h[0].g,h[0].m,h.length);h.forEach((v,E)=>{$r.position.set(v.x,v.y,v.z),$r.rotation.set(v.rx,v.rot,v.rz),$r.scale.set(v.w,v.h,v.d),$r.updateMatrix(),g.setMatrixAt(E,$r.matrix)}),g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),i.add(g),e&&(g.castShadow=g.material!==K&&g.material!==Ot,g.receiveShadow=!0),(th.includes(g.material)||g.material===Qu)&&Jt.push(g)}let nd=[];u.load("textures/pine.webp",h=>{h.colorSpace=Fe,h.anisotropy=Math.min(5,an.capabilities.getMaxAnisotropy());let g=new $n({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:Xe,toneMapped:!1});for(let[v,E,I]of Pt){let C=3.63+I%3*.22,L=h.image.width/h.image.height,N=new le(nt,g);N.position.set(v,C*.5-.045,E),N.scale.set(C*L*(I%2?-1:1),C,1),i.add(N),nd.push(N)}for(let v of[...Jt,...Kt])v.visible=!1;f()},void 0,()=>{}),Ll(),i.updateMatrixWorld(!0);let{x:ue,z:de,yaw:Yn}=ta.route.spawn,Kr=-.037,jr=0,Qr=0,to=0,hi=null,Js=null,eh=!1,id=0,eo=window.PTASHKA_PROGRESS,nh=new URLSearchParams(location.search),ih=eo?.read();if(nh.get("from")!=="cabinet"&&(nh.get("resume")==="1"||ih?.active==="walk")){let h=ih?.walk,g=h&&(Qo(h.x,h.z)?h:Ep(h.x,h.z,Dt));g&&Qo(g.x,g.z)&&(ue=g.x,de=g.z,Yn=h.yaw,Kr=Math.max(-.62,Math.min(.59,h.pitch)))}let xa=!1,_a=0,sd="";function $s(h=!1){let g={x:+ue.toFixed(5),z:+de.toFixed(5),yaw:+Math.atan2(Math.sin(Yn),Math.cos(Yn)).toFixed(5),pitch:+Kr.toFixed(5),label:un("place").textContent},v=JSON.stringify(g);!h&&(!xa||sd===v)||eo?.save("walk",g,{claim:h})&&(sd=v,xa=!0)}function sh(h){for(let g of dn)g.access=Mp(g.gate,h)}sh(ih),addEventListener("storage",h=>{(h.key===eo?.key||h.key===null)&&sh(eo?.read())}),addEventListener("pageshow",()=>sh(eo?.read())),na(ue,de,0,!0),yi.dataset.doorLayout=JSON.stringify(dn.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let tm=1.67,ti=new Set,rh=new It,ki=new It,Ks=new It,rd=new It,oh=()=>un("controls").classList.add("faded"),em=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function od(){eh&&($s(),location.assign(ta.portals.cabinetDoor.href))}addEventListener("pagehide",()=>$s()),addEventListener("keydown",h=>{Bs.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&od(),em.includes(h.code)&&(h.preventDefault(),ti.add(h.code),oh()))}),addEventListener("keyup",h=>ti.delete(h.code));let ya=()=>{ti.clear(),Ks.set(0,0),hi=null,Js=null,jr=Qr=0,Wn.style.setProperty("--jx","0px"),Wn.style.setProperty("--jy","0px"),Ni.classList.remove("grabbing")};addEventListener("blur",()=>{$s(),ya()}),document.addEventListener("visibilitychange",()=>{to=0,document.hidden&&($s(),ya())}),Ni.addEventListener("pointerdown",h=>{h.button!==0||hi||(hi={id:h.pointerId,x:h.clientX,y:h.clientY},Ni.setPointerCapture(h.pointerId),Ni.classList.add("grabbing"),oh())}),Ni.addEventListener("pointermove",h=>{hi?.id===h.pointerId&&(Yn-=(h.clientX-hi.x)*.0046,Kr=Math.max(-.62,Math.min(.59,Kr-(h.clientY-hi.y)*.00385)),hi.x=h.clientX,hi.y=h.clientY)});let nm=h=>{hi?.id===h.pointerId&&(hi=null,Ni.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])Ni.addEventListener(h,nm);function ad(h){let g=Wn.getBoundingClientRect(),v=g.width*.335,E=(h.clientX-(g.left+g.width*.5))/v,I=(h.clientY-(g.top+g.height*.5))/v,C=Math.hypot(E,I);C>1&&(E/=C,I/=C);let L=.13,N=Math.min(1,C);if(N<L)jr=Qr=0;else{let z=(N-L)/(N*(1-L));jr=E*z,Qr=I*z}Wn.style.setProperty("--jx",E*v+"px"),Wn.style.setProperty("--jy",I*v+"px")}Wn.addEventListener("pointerdown",h=>{Js===null&&(Js=h.pointerId,Wn.setPointerCapture(h.pointerId),ad(h),oh())}),Wn.addEventListener("pointermove",h=>{Js===h.pointerId&&ad(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])Wn.addEventListener(h,g=>{Js===g.pointerId&&(Js=null,jr=Qr=0,Wn.style.setProperty("--jx","0px"),Wn.style.setProperty("--jy","0px"))});Pp.onclick=od,un("help").onclick=()=>{ya(),Bs.showModal()},un("close").onclick=()=>Bs.close(),Bs.addEventListener("click",h=>{h.target===Bs&&Bs.close()});let ah="";function cd(){let h=ta.portals.cabinetDoor;eh=Math.hypot(ue-h.at[0],de-h.at[2])<2.1&&(Math.cos(Yn)<-.22||de>8.38);let v=Cl(ue,de)||Al(ue,de)||(ue>89.21?wl(ue,de):null)||(ue>64.38?bl(ue,de):null)||(de<-44.28?Sl(ue,de):null)||(de<-24.62?Ml(ue,de):null)||(ue>34.54?vl(ue,de):null),E=v||(ue>10.23?zu(ue,de):null),I=rs.labels[v?.id]||Fu[v?.id]?v.id:v?.id==="sideGallery"?"sideGallery":v?.id==="eastGardenPassage"?"eastGardenPassage":v?.id==="eastGarden"?v.surface==="bridge"?"eastGardenBridge":"eastGarden":v?.id==="gardenPassage"?"gardenPassage":v?.id==="gardenPavilion"?"gardenPavilion":v?.id==="garden"?"garden":v?.id==="northPassage"?"northPassage":v?.id==="privateCourt"?"privateCourt":v?.id==="eastPassage"?"eastPassage":v?.id==="residence"?"residence":E?.surface==="bridge"?"bridge":E?.surface==="grass"?"lawn":E?"courtyard":ue>8.04?"gate":ue>1.92||de<-10.9?"turn":de>6.1?"cabinet":"gallery";ah!==I&&(ah=I,un("place").textContent={...rs.labels,...Fu,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[ah]),Pp.hidden=!eh;let C=dn.filter(N=>N.access==="open"?Rl(ue,de,N.gate,N.waiting).near:Math.hypot(ue-N.gate.x,de-N.gate.z)<2.1).sort((N,z)=>Math.hypot(ue-N.gate.x,de-N.gate.z)-Math.hypot(ue-z.gate.x,de-z.gate.z))[0],L=C?C.gate.label+(C.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":C.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":C.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):I==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":I==="courtyard"&&ue>33.37&&Math.abs(de-kr.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":I==="privateCourt"&&de<-43&&Math.abs(ue-qs.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":I==="garden"&&de<-70.3&&Math.abs(ue-Ys.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":I==="eastGarden"&&ue>88.1&&Math.abs(de-Qn.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":I==="sideGallery"&&de<In.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":I==="residence"&&de<-23.45&&Math.abs(ue-qr)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":I==="residence"&&ue>60.1&&Math.abs(de-Gr.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":I==="courtyard"&&de>-5.68&&Math.abs(ue-Xs.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";yi.dataset.surface=E?.surface||"stone",yi.dataset.district=I==="eastGardenBridge"?I:v?.id||"",yi.dataset.routeDoors=JSON.stringify(dn.map(N=>[N.gate.id,+N.open.toFixed(3),N.guards.length,N.access])),L!==Bu.textContent&&(Bu.textContent=L,Bu.hidden=!L)}function ld(h){if(requestAnimationFrame(ld),document.hidden){to=0;return}let g=to?Math.min((h-to)/1e3,.12):0;if(to=h,!Bs.open){Yn+=(Number(ti.has("ArrowLeft"))-Number(ti.has("ArrowRight")))*g*1.68;let E=Number(ti.has("KeyW")||ti.has("ArrowUp"))-Number(ti.has("KeyS")||ti.has("ArrowDown"))-Qr,I=Number(ti.has("KeyD"))-Number(ti.has("KeyA"))+jr;ki.set(I,E),ki.lengthSq()>1&&ki.normalize(),rh.set(-Math.sin(Yn),-Math.cos(Yn)),rd.set(rh.x*ki.y+Math.cos(Yn)*ki.x,rh.y*ki.y-Math.sin(Yn)*ki.x).multiplyScalar(3),na(ue,de,g);let C=Math.max(1,Math.ceil(g/.016)),L=g/C,N=1-Math.exp(-L/(ki.lengthSq()>.001?.085:.05));for(let z=0;z<C;z++){Ks.lerp(rd,N),Ks.lengthSq()<2e-5&&Ks.set(0,0);let[Q,at]=vp(ue,de,Ks.x*L,Ks.y*L,Nl);ue=Q,de=at}if(t.position.set(ue,tm+yp(ue,de),de),t.rotation.set(Kr,Yn,0,"YXZ"),h>id)if(id=h+90,cd(),yi.dataset.position=[ue,de,Yn].map(z=>z.toFixed(3)).join(","),yi.dataset.eyeHeight=t.position.y.toFixed(3),!xa&&_a===0){if($s(!0),_a=h+800,xa&&nh.get("from")==="cabinet"){let z=new URL(location.href);z.searchParams.delete("from"),history.replaceState(null,"",z)}}else h>=_a&&(_a=h+800,$s())}for(let E of nd)E.rotation.y=Math.atan2(t.position.x-E.position.x,t.position.z-E.position.z);for(let[E,I,C]of ut){let L=Il?0:Math.sin(h*.0029+I)*.01+Math.sin(h*.0057+I)*.005;C?(E.quaternion.copy(t.quaternion),E.material.opacity=.24+L):E.material.emissiveIntensity=1.75+L}let v=Il?null:h;Oe(v),Bp(v,ue,de),Hp(v,ue,de),Il||(Ht.offset.x=h*7e-6%1,Ht.offset.y=h*11e-6%1),an.render(i,t)}Ni.addEventListener("webglcontextlost",h=>{h.preventDefault(),ya(),un("unsupported").hidden=!1},{once:!0}),cd(),requestAnimationFrame(ld)}})();
