(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _c="177";var Dd=0,Gh=1,Ud=2;var Hh=1,yc=2,gi=3,Ci=0,Cn=1,Qe=2,Pi=0,gs=1,xr=2,Wh=3,Xh=4,Nd=5,Zi=100,Fd=101,Od=102,zd=103,Bd=104,kd=200,Vd=201,Gd=202,Hd=203,ka=204,Va=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,Jd=211,$d=212,Kd=213,jd=214,vc=0,Mc=1,Sc=2,xs=3,bc=4,wc=5,Ec=6,Tc=7,qh=0,Qd=1,tf=2,Li=0,ef=1,nf=2,sf=3,Ac=4,rf=5,of=6,af=7;var Yh=300,As=301,Cs=302,_r=303,Cc=304,Do=306,Zn=1e3,Yi=1001,Ga=1002,Dn=1003,cf=1004;var Uo=1005;var ei=1006,Rc=1007;var xi=1008;var ri=1009,Zh=1010,Jh=1011,yr=1012,Ic=1013,ts=1014,oi=1015,vr=1016,Pc=1017,Lc=1018,Mr=1020,$h=35902,Kh=1021,jh=1022,Jn=1023,cr=1026,Sr=1027,Dc=1028,Uc=1029,Qh=1030,Nc=1031;var Fc=1033,No=33776,Fo=33777,Oo=33778,zo=33779,Oc=35840,zc=35841,Bc=35842,kc=35843,Vc=36196,Gc=37492,Hc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Jc=37813,$c=37814,Kc=37815,jc=37816,Qc=37817,tl=37818,el=37819,nl=37820,il=37821,Bo=36492,sl=36494,rl=36495,tu=36283,ol=36284,al=36285,cl=36286;var no=2300,Ha=2301,Ba=2302,Ih=2400,Ph=2401,Lh=2402;var lf=3200,hf=3201;var eu=0,uf=1,Di="",Oe="srgb",_s="srgb-linear",io="linear",Ie="srgb";var ms=7680;var Dh=519,df=512,ff=513,pf=514,nu=515,mf=516,gf=517,xf=518,_f=519,Uh=35044;var iu="300 es",di=2e3,so=2001;var Ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nh=Math.PI/180,Wa=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Xp(i,t){return(i%t+t)%t}function ih(i,t,e){return(1-e)*i+e*t}function Xr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ii=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=S;return}if(d!==S||c!==f||l!==p||u!==_){let g=1-a,m=c*f+l*p+u*_+d*S,R=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let B=Math.sqrt(y),P=Math.atan2(B,m*R);g=Math.sin(g*P)/B,a=Math.sin(a*P)/B}let v=a*R;if(c=c*g+f*v,l=l*g+p*v,u=u*g+_*v,d=d*g+S*v,g===1-a){let B=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=B,l*=B,u*=B,d*=B}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+u*d+c*p-l*f,t[e+1]=c*_+u*f+l*d-a*p,t[e+2]=l*_+u*p+a*f-c*d,t[e+3]=u*_-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"YXZ":this._x=f*u*d+l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"ZXY":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d-f*p*_;break;case"ZYX":this._x=f*u*d-l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d+f*p*_;break;case"YZX":this._x=f*u*d+l*p*_,this._y=l*p*d+f*u*_,this._z=l*u*_-f*p*d,this._w=l*u*d-f*p*_;break;case"XZY":this._x=f*u*d-l*p*_,this._y=l*p*d-f*u*_,this._z=l*u*_+f*p*d,this._w=l*u*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sh=new H,od=new Ii,ee=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],_=n[8],S=s[0],g=s[3],m=s[6],R=s[1],y=s[4],v=s[7],B=s[2],P=s[5],L=s[8];return r[0]=o*S+a*R+c*B,r[3]=o*g+a*y+c*P,r[6]=o*m+a*v+c*L,r[1]=l*S+u*R+d*B,r[4]=l*g+u*y+d*P,r[7]=l*m+u*v+d*L,r[2]=f*S+p*R+_*B,r[5]=f*g+p*y+_*P,r[8]=f*m+p*v+_*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,f=a*c-u*r,p=l*r-o*c,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=d*S,t[1]=(s*l-u*n)*S,t[2]=(a*n-s*o)*S,t[3]=f*S,t[4]=(u*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=p*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rh.makeScale(t,e)),this}rotate(t){return this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rh=new ee;function su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=lr("canvas");return i.style.display="block",i}var ad={};function ys(i){i in ad||(ad[i]=!0,console.warn(i))}function vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Mf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var cd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qp(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?io:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:t,whitePoint:n,transfer:io,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:cd,fromXYZ:ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}var ve=qp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ys===void 0&&(Ys=lr("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yp=0,hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,ah=new H,yn=class i extends Ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=ei,o=xi,a=Jn,c=ri,l=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=br(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Yh;yn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],_=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+S)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(p+1)/2,B=(m+1)/2,P=(u+f)/4,L=(d+S)/4,V=(_+g)/4;return y>v&&y>B?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=P/n,r=L/n):v>B?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=P/s,r=V/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=L/r,s=V/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-_)*(g-_)+(d-S)*(d-S)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(d-S)/R,this.z=(f-u)/R,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qa=class extends Ri{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new yn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ro=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),_a.subVectors(this.max,qr),Zs.subVectors(t.a,qr),Js.subVectors(t.b,qr),$s.subVectors(t.c,qr),ki.subVectors(Js,Zs),Vi.subVectors($s,Js),us.subVectors(Zs,$s);let e=[0,-ki.z,ki.y,0,-Vi.z,Vi.y,0,-us.z,us.y,ki.z,0,-ki.x,Vi.z,0,-Vi.x,us.z,0,-us.x,-ki.y,ki.x,0,-Vi.y,Vi.x,0,-us.y,us.x,0];return!ch(e,Zs,Js,$s,_a)||(e=[1,0,0,0,1,0,0,0,1],!ch(e,Zs,Js,$s,_a))?!1:(ya.crossVectors(ki,Vi),e=[ya.x,ya.y,ya.z],ch(e,Zs,Js,$s,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new H,new H,new H,new H,new H,new H,new H,new H],jn=new H,xa=new pi,Zs=new H,Js=new H,$s=new H,ki=new H,Vi=new H,us=new H,qr=new H,_a=new H,ya=new H,ds=new H;function ch(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),l=e.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Jp=new pi,Yr=new H,lh=new H,Ji=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(lh)),this.expandByPoint(Yr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bi=new H,hh=new H,va=new H,Gi=new H,uh=new H,Ma=new H,dh=new H,Za=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=Gi.dot(this.direction),c=-Gi.dot(va),l=Gi.lengthSq(),u=Math.abs(1-o*o),d,f,p,_;if(u>0)if(d=o*c-a,f=o*a-c,_=r*u,d>=0)if(f>=-_)if(f<=_){let S=1/u;d*=S,f*=S,p=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hh).addScaledVector(va,f),p}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){uh.subVectors(e,t),Ma.subVectors(n,t),dh.crossVectors(uh,Ma);let o=this.direction.dot(dh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let c=a*this.direction.dot(Ma.crossVectors(Gi,Ma));if(c<0)return null;let l=a*this.direction.dot(uh.cross(Gi));if(l<0||c+l>o)return null;let u=-a*Gi.dot(dh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,f,p,_,S,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,S,g)}set(t,e,n,s,r,o,a,c,l,u,d,f,p,_,S,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=_,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*d,_=a*u,S=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+_*l,e[5]=f-S*l,e[9]=-a*c,e[2]=S-f*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,_=l*u,S=l*d;e[0]=f+S*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=S+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,_=l*u,S=l*d;e[0]=f-S*a,e[4]=-o*d,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=S-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,p=o*d,_=a*u,S=a*d;e[0]=c*u,e[4]=_*l-p,e[8]=f*l+S,e[1]=c*d,e[5]=S*l+f,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,_=a*c,S=a*l;e[0]=c*u,e[4]=S-f*d,e[8]=_*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+_,e[10]=f-S*d}else if(t.order==="XZY"){let f=o*c,p=o*l,_=a*c,S=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=f*d+S,e[5]=o*u,e[9]=p*d-_,e[2]=_*d-p,e[6]=a*u,e[10]=S*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Kp)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Hi.crossVectors(n,zn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Hi.crossVectors(n,zn)),Hi.normalize(),Sa.crossVectors(zn,Hi),s[0]=Hi.x,s[4]=Sa.x,s[8]=zn.x,s[1]=Hi.y,s[5]=Sa.y,s[9]=zn.y,s[2]=Hi.z,s[6]=Sa.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],_=n[2],S=n[6],g=n[10],m=n[14],R=n[3],y=n[7],v=n[11],B=n[15],P=s[0],L=s[4],V=s[8],T=s[12],w=s[1],G=s[5],Z=s[9],Y=s[13],Q=s[2],ht=s[6],K=s[10],dt=s[14],tt=s[3],mt=s[7],Et=s[11],Wt=s[15];return r[0]=o*P+a*w+c*Q+l*tt,r[4]=o*L+a*G+c*ht+l*mt,r[8]=o*V+a*Z+c*K+l*Et,r[12]=o*T+a*Y+c*dt+l*Wt,r[1]=u*P+d*w+f*Q+p*tt,r[5]=u*L+d*G+f*ht+p*mt,r[9]=u*V+d*Z+f*K+p*Et,r[13]=u*T+d*Y+f*dt+p*Wt,r[2]=_*P+S*w+g*Q+m*tt,r[6]=_*L+S*G+g*ht+m*mt,r[10]=_*V+S*Z+g*K+m*Et,r[14]=_*T+S*Y+g*dt+m*Wt,r[3]=R*P+y*w+v*Q+B*tt,r[7]=R*L+y*G+v*ht+B*mt,r[11]=R*V+y*Z+v*K+B*Et,r[15]=R*T+y*Y+v*dt+B*Wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],p=t[14],_=t[3],S=t[7],g=t[11],m=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*p-n*c*p)+S*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+g*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+m*(-s*a*u-e*c*d+e*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],_=t[12],S=t[13],g=t[14],m=t[15],R=d*g*l-S*f*l+S*c*p-a*g*p-d*c*m+a*f*m,y=_*f*l-u*g*l-_*c*p+o*g*p+u*c*m-o*f*m,v=u*S*l-_*d*l+_*a*p-o*S*p-u*a*m+o*d*m,B=_*d*c-u*S*c-_*a*f+o*S*f+u*a*g-o*d*g,P=e*R+n*y+s*v+r*B;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=R*L,t[1]=(S*f*r-d*g*r-S*s*p+n*g*p+d*s*m-n*f*m)*L,t[2]=(a*g*r-S*c*r+S*s*l-n*g*l-a*s*m+n*c*m)*L,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*p-n*c*p)*L,t[4]=y*L,t[5]=(u*g*r-_*f*r+_*s*p-e*g*p-u*s*m+e*f*m)*L,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*m-e*c*m)*L,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*p+e*c*p)*L,t[8]=v*L,t[9]=(_*d*r-u*S*r-_*n*p+e*S*p+u*n*m-e*d*m)*L,t[10]=(o*S*r-_*a*r+_*n*l-e*S*l-o*n*m+e*a*m)*L,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*p-e*a*p)*L,t[12]=B*L,t[13]=(u*S*s-_*d*s+_*n*f-e*S*f-u*n*g+e*d*g)*L,t[14]=(_*a*s-o*S*s-_*n*c+e*S*c+o*n*g-e*a*g)*L,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*f+e*a*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,f=r*l,p=r*u,_=r*d,S=o*u,g=o*d,m=a*d,R=c*l,y=c*u,v=c*d,B=n.x,P=n.y,L=n.z;return s[0]=(1-(S+m))*B,s[1]=(p+v)*B,s[2]=(_-y)*B,s[3]=0,s[4]=(p-v)*P,s[5]=(1-(f+m))*P,s[6]=(g+R)*P,s[7]=0,s[8]=(_+y)*L,s[9]=(g-R)*L,s[10]=(1-(f+S))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),a=Ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let l=1/r,u=1/o,d=1/a;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,e.setFromRotationMatrix(Qn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=di){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(a===di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===so)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),f=(e+t)*l,p=(n+s)*u,_,S;if(a===di)_=(o+r)*d,S=-2*d;else if(a===so)_=r*d,S=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ks=new H,Qn=new De,$p=new H(0,0,0),Kp=new H(1,1,1),Hi=new H,Sa=new H,zn=new H,hd=new De,ud=new Ii,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jp=0,dd=new H,js=new Ii,wi=new De,ba=new H,Zr=new H,Qp=new H,tm=new Ii,fd=new H(1,0,0),pd=new H(0,1,0),md=new H(0,0,1),gd={type:"added"},em={type:"removed"},Qs={type:"childadded",child:null},fh={type:"childremoved",child:null},ln=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ni,n=new Ii,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ee}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(fd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return dd.copy(t).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Zr,ba,this.up):wi.lookAt(ba,Zr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(wi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new H(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new H,Ei=new H,ph=new H,Ti=new H,tr=new H,er=new H,xd=new H,mh=new H,gh=new H,xh=new H,_h=new Re,yh=new Re,vh=new Re,qi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ei.subVectors(n,e),ph.subVectors(t,e);let o=ti.dot(ti),a=ti.dot(Ei),c=ti.dot(ph),l=Ei.dot(Ei),u=Ei.dot(ph),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ti.x),c.addScaledVector(o,Ti.y),c.addScaledVector(a,Ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _h.setScalar(0),yh.setScalar(0),vh.setScalar(0),_h.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,n),vh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_h,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(vh,r.z),o}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ei.subVectors(t,e),ti.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ti.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;tr.subVectors(s,n),er.subVectors(r,n),mh.subVectors(t,n);let c=tr.dot(mh),l=er.dot(mh);if(c<=0&&l<=0)return e.copy(n);gh.subVectors(t,s);let u=tr.dot(gh),d=er.dot(gh);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(tr,o);xh.subVectors(t,r);let p=tr.dot(xh),_=er.dot(xh);if(_>=0&&p<=_)return e.copy(r);let S=p*l-c*_;if(S<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(er,a);let g=u*_-p*d;if(g<=0&&d-u>=0&&p-_>=0)return xd.subVectors(r,s),a=(d-u)/(d-u+(p-_)),e.copy(s).addScaledVector(xd,a);let m=1/(g+S+f);return o=S*m,a=f*m,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},wa={h:0,s:0,l:0};function Mh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Xp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mh(o,r,t+1/3),this.g=Mh(o,r,t),this.b=Mh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return ve.workingToColorSpace(xn.copy(this),t),Math.round(he(xn.r*255,0,255))*65536+Math.round(he(xn.g*255,0,255))*256+Math.round(he(xn.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Oe){ve.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(wa);let n=ih(Wi.h,wa.h,e),s=ih(Wi.s,wa.s,e),r=ih(Wi.l,wa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new $t;$t.NAMES=bf;var nm=0,$i=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=br(),this.name="",this.type="Material",this.blending=gs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Va,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ke=new H,Ea=new Ct,im=0,Ln=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uh&&(t.usage=this.usage),t}};var ao=class extends Ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var co=class extends Ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},sm=0,Yn=new De,Sh=new ln,nr=new H,Bn=new pi,Jr=new pi,cn=new H,je=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(su(t)?co:ao)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Bn.min,Jr.min),Bn.expandByPoint(cn),cn.addVectors(Bn.max,Jr.max),Bn.expandByPoint(cn)):(Bn.expandByPoint(Jr.min),Bn.expandByPoint(Jr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)cn.fromBufferAttribute(a,l),c&&(nr.fromBufferAttribute(t,l),cn.add(nr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let V=0;V<n.count;V++)a[V]=new H,c[V]=new H;let l=new H,u=new H,d=new H,f=new Ct,p=new Ct,_=new Ct,S=new H,g=new H;function m(V,T,w){l.fromBufferAttribute(n,V),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,w),f.fromBufferAttribute(r,V),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,w),u.sub(l),d.sub(l),p.sub(f),_.sub(f);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(G),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(G),a[V].add(S),a[T].add(S),a[w].add(S),c[V].add(g),c[T].add(g),c[w].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let V=0,T=R.length;V<T;++V){let w=R[V],G=w.start,Z=w.count;for(let Y=G,Q=G+Z;Y<Q;Y+=3)m(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let y=new H,v=new H,B=new H,P=new H;function L(V){B.fromBufferAttribute(s,V),P.copy(B);let T=a[V];y.copy(T),y.sub(B.multiplyScalar(B.dot(T))).normalize(),v.crossVectors(P,T);let G=v.dot(c[V])<0?-1:1;o.setXYZW(V,y.x,y.y,y.z,G)}for(let V=0,T=R.length;V<T;++V){let w=R[V],G=w.start,Z=w.count;for(let Y=G,Q=G+Z;Y<Q;Y+=3)L(t.getX(Y+0)),L(t.getX(Y+1)),L(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,u=new H,d=new H;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),S=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),p=0,_=0;for(let S=0,g=c.length;S<g;S++){a.isInterleavedBufferAttribute?p=c[S]*a.data.stride+a.offset:p=c[S]*u;for(let m=0;m<u;m++)f[_++]=l[p++]}return new Ln(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_d=new De,fs=new Za,Ta=new Ji,yd=new H,Aa=new H,Ca=new H,Ra=new H,bh=new H,Ia=new H,vd=new H,Pa=new H,ie=class extends ln{constructor(t=new je,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(bh.fromBufferAttribute(d,t),o?Ia.addScaledVector(bh,u):Ia.addScaledVector(bh.sub(e),u))}e.add(Ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(Ta.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ta,yd)===null||fs.origin.distanceToSquared(yd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),fs.copy(t.ray).applyMatrix4(_d),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let g=f[_],m=o[g.materialIndex],R=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=R,B=y;v<B;v+=3){let P=a.getX(v),L=a.getX(v+1),V=a.getX(v+2);s=La(this,m,t,n,l,u,d,P,L,V),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let g=_,m=S;g<m;g+=3){let R=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=La(this,o,t,n,l,u,d,R,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){let g=f[_],m=o[g.materialIndex],R=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=R,B=y;v<B;v+=3){let P=v,L=v+1,V=v+2;s=La(this,m,t,n,l,u,d,P,L,V),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let g=_,m=S;g<m;g+=3){let R=g,y=g+1,v=g+2;s=La(this,o,t,n,l,u,d,R,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function rm(i,t,e,n,s,r,o,a){let c;if(t.side===Cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pa);return l<e.near||l>e.far?null:{distance:l,point:Pa.clone(),object:i}}function La(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Aa),i.getVertexPosition(c,Ca),i.getVertexPosition(l,Ra);let u=rm(i,t,e,n,Aa,Ca,Ra,vd);if(u){let d=new H;qi.getBarycoord(vd,Aa,Ca,Ra,d),s&&(u.uv=qi.getInterpolatedAttribute(s,a,c,l,d,new Ct)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,c,l,d,new Ct)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,c,l,d,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};qi.getNormal(Aa,Ca,Ra,f.normal),u.face=f,u.barycoord=d}return u}var Ki=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function _(S,g,m,R,y,v,B,P,L,V,T){let w=v/L,G=B/V,Z=v/2,Y=B/2,Q=P/2,ht=L+1,K=V+1,dt=0,tt=0,mt=new H;for(let Et=0;Et<K;Et++){let Wt=Et*G-Y;for(let re=0;re<ht;re++){let jt=re*w-Z;mt[S]=jt*R,mt[g]=Wt*y,mt[m]=Q,l.push(mt.x,mt.y,mt.z),mt[S]=0,mt[g]=0,mt[m]=P>0?1:-1,u.push(mt.x,mt.y,mt.z),d.push(re/L),d.push(1-Et/V),dt+=1}}for(let Et=0;Et<V;Et++)for(let Wt=0;Wt<L;Wt++){let re=f+Wt+ht*Et,jt=f+Wt+ht*(Et+1),st=f+(Wt+1)+ht*(Et+1),gt=f+(Wt+1)+ht*Et;c.push(re,jt,gt),c.push(jt,st,gt),tt+=6}a.addGroup(p,tt,T),p+=tt,f+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function om(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var wf={clone:Rs,merge:vn},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lo=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new H,Md=new Ct,Sd=new Ct,pn=class extends lo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Md,Sd),e.subVectors(Sd,Md)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ir=-90,sr=1,Ja=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new pn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new pn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new pn(ir,sr,t,e);a.layers=this.layers,this.add(a);let c=new pn(ir,sr,t,e);c.layers=this.layers,this.add(c);let l=new pn(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ho=class extends yn{constructor(t=[],e=As,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$a=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Pi});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===xi&&(e.minFilter=ei),new Ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_n=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),m=this._getHandJoint(l,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fo=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ka=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Dn,u=Dn,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends Ln{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new De,bd=new De,Da=[],wd=new pi,hm=new De,$r=new ie,Kr=new Ji,mo=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),wd.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Kr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rr),bd.multiplyMatrices(n,rr),$r.matrixWorld=bd,$r.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let c=Da[o];c.instanceId=r,c.object=this,e.push(c)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Dc,oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wh=new H,um=new H,dm=new ee,ui=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wh.subVectors(n,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||dm.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Ji,Ua=new H,dr=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],S=s[10],g=s[11],m=s[12],R=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,g-p,v-m).normalize(),n[1].setComponents(c+r,f+l,g+p,v+m).normalize(),n[2].setComponents(c+o,f+u,g+_,v+R).normalize(),n[3].setComponents(c-o,f-u,g-_,v-R).normalize(),n[4].setComponents(c-a,f-d,g-S,v-y).normalize(),e===di)n[5].setComponents(c+a,f+d,g+S,v+y).normalize();else if(e===so)n[5].setComponents(a,d,S,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kn=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},go=class extends yn{constructor(t,e,n=ts,s,r,o,a=Dn,c=Dn,l,u=cr,d=1){if(u!==cr&&u!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var xo=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,u=new Ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],p=[],_=0,S=[],g=n/2,m=0;R(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(p,2));function R(){let v=new H,B=new H,P=0,L=(e-t)/n;for(let V=0;V<=r;V++){let T=[],w=V/r,G=w*(e-t)+t;for(let Z=0;Z<=s;Z++){let Y=Z/s,Q=Y*c+a,ht=Math.sin(Q),K=Math.cos(Q);B.x=G*ht,B.y=-w*n+g,B.z=G*K,d.push(B.x,B.y,B.z),v.set(ht,L,K).normalize(),f.push(v.x,v.y,v.z),p.push(Y,1-w),T.push(_++)}S.push(T)}for(let V=0;V<s;V++)for(let T=0;T<r;T++){let w=S[T][V],G=S[T+1][V],Z=S[T+1][V+1],Y=S[T][V+1];(t>0||T!==0)&&(u.push(w,G,Y),P+=3),(e>0||T!==r-1)&&(u.push(G,Z,Y),P+=3)}l.addGroup(m,P,0),m+=P}function y(v){let B=_,P=new Ct,L=new H,V=0,T=v===!0?t:e,w=v===!0?1:-1;for(let Z=1;Z<=s;Z++)d.push(0,g*w,0),f.push(0,w,0),p.push(.5,.5),_++;let G=_;for(let Z=0;Z<=s;Z++){let Q=Z/s*c+a,ht=Math.cos(Q),K=Math.sin(Q);L.x=T*K,L.y=g*w,L.z=T*ht,d.push(L.x,L.y,L.z),f.push(0,w,0),P.x=ht*.5+.5,P.y=K*.5*w+.5,p.push(P.x,P.y),_++}for(let Z=0;Z<s;Z++){let Y=B+Z,Q=G+Z;v===!0?u.push(Q,Q+1,Y):u.push(Q+1,Q,Y),V+=3}l.addGroup(m,V,v===!0?1:2),m+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ja=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(R){let y=new H,v=new H,B=new H;for(let P=0;P<e.length;P+=3)p(e[P+0],y),p(e[P+1],v),p(e[P+2],B),c(y,v,B,R)}function c(R,y,v,B){let P=B+1,L=[];for(let V=0;V<=P;V++){L[V]=[];let T=R.clone().lerp(v,V/P),w=y.clone().lerp(v,V/P),G=P-V;for(let Z=0;Z<=G;Z++)Z===0&&V===P?L[V][Z]=T:L[V][Z]=T.clone().lerp(w,Z/G)}for(let V=0;V<P;V++)for(let T=0;T<2*(P-V)-1;T++){let w=Math.floor(T/2);T%2===0?(f(L[V][w+1]),f(L[V+1][w]),f(L[V][w])):(f(L[V][w+1]),f(L[V+1][w+1]),f(L[V+1][w]))}}function l(R){let y=new H;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(R),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let R=new H;for(let y=0;y<r.length;y+=3){R.x=r[y+0],R.y=r[y+1],R.z=r[y+2];let v=g(R)/2/Math.PI+.5,B=m(R)/Math.PI+.5;o.push(v,1-B)}_(),d()}function d(){for(let R=0;R<o.length;R+=6){let y=o[R+0],v=o[R+2],B=o[R+4],P=Math.max(y,v,B),L=Math.min(y,v,B);P>.9&&L<.1&&(y<.2&&(o[R+0]+=1),v<.2&&(o[R+2]+=1),B<.2&&(o[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function p(R,y){let v=R*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){let R=new H,y=new H,v=new H,B=new H,P=new Ct,L=new Ct,V=new Ct;for(let T=0,w=0;T<r.length;T+=9,w+=6){R.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),v.set(r[T+6],r[T+7],r[T+8]),P.set(o[w+0],o[w+1]),L.set(o[w+2],o[w+3]),V.set(o[w+4],o[w+5]),B.copy(R).add(y).add(v).divideScalar(3);let G=g(B);S(P,w+0,R,G),S(L,w+2,y,G),S(V,w+4,v,G)}}function S(R,y,v,B){B<0&&R.x===1&&(o[y]=R.x-1),v.x===0&&v.z===0&&(o[y]=B/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function m(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ct:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new De;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fr=class extends Vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*d+this.aX,l=f*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,p*=u,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Na=new H,Eh=new ou,Th=new ou,Ah=new ou,tc=class extends Vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);S<1e-4&&(S=1),_<1e-4&&(_=S),g<1e-4&&(g=S),Eh.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,_,S,g),Th.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,_,S,g),Ah.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,_,S,g)}else this.curveType==="catmullrom"&&(Eh.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Th.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Ah.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Eh.calc(c),Th.calc(c),Ah.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ed(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function fm(i,t){let e=1-i;return e*e*t}function pm(i,t){return 2*(1-i)*i*t}function mm(i,t){return i*i*t}function to(i,t,e,n){return fm(i,t)+pm(i,e)+mm(i,n)}function gm(i,t){let e=1-i;return e*e*e*t}function xm(i,t){let e=1-i;return 3*e*e*i*t}function _m(i,t){return 3*(1-i)*i*i*t}function ym(i,t){return i*i*i*t}function eo(i,t,e,n,s){return gm(i,t)+xm(i,e)+_m(i,n)+ym(i,s)}var _o=class extends Vn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ec=class extends Vn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y),eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Vn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nc=class extends Vn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Vn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends Vn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y),to(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ed(a,c.x,l.x,u.x,d.x),Ed(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Td=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:tc,CubicBezierCurve:_o,CubicBezierCurve3:ec,EllipseCurve:fr,LineCurve:yo,LineCurve3:nc,QuadraticBezierCurve:vo,QuadraticBezierCurve3:ic,SplineCurve:Mo}),sc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Td[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Td[s.type]().fromJSON(s))}return this}},vs=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yo(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _o(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new fr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pr=class extends vs{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vs().fromJSON(s))}return this}};function vm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ef(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Em(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let f=e;f<s;f+=e){let p=i[f],_=i[f+1];p<a&&(a=p),_<c&&(c=_),p>u&&(u=p),_>d&&(d=_)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return So(r,o,e,a,c,l,0),o}function Ef(i,t,e,n,s){let r;if(s===Fm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ad(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ad(o/n|0,i[o],i[o+1],r);return r&&mr(r,r.next)&&(wo(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||Ge(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function So(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Im(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Sm(i,n,s,r):Mm(i)){t.push(c.i,i.i,l.i),wo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=bm(Ms(i),t),So(i,t,e,n,s,r,2)):o===2&&wm(i,t,e,n,s,r):So(Ms(i),t,e,n,s,r,1);break}}}function Mm(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=f&&_.y>=d&&_.y<=p&&Qr(s,a,r,c,o,l,_.x,_.y)&&Ge(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Sm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ge(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,p=Math.min(a,c,l),_=Math.min(u,d,f),S=Math.max(a,c,l),g=Math.max(u,d,f),m=Nh(p,_,t,e,n),R=Nh(S,g,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=m&&v&&v.z<=R;){if(y.x>=p&&y.x<=S&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Qr(a,u,c,d,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=S&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Qr(a,u,c,d,l,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=S&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Qr(a,u,c,d,l,f,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=R;){if(v.x>=p&&v.x<=S&&v.y>=_&&v.y<=g&&v!==s&&v!==o&&Qr(a,u,c,d,l,f,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function bm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&Af(n,e,e.next,s)&&bo(n,s)&&bo(s,n)&&(t.push(n.i,e.i,s.i),wo(e),wo(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function wm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dm(o,a)){let c=Cf(o,a);o=Ms(o,o.next),c=Ms(c,c.next),So(o,t,e,n,s,r,0),So(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Em(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Ef(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Lm(l))}s.sort(Tm);for(let r=0;r<s.length;r++)e=Am(s[r],e);return e}function Tm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Am(i,t){let e=Cm(i,t);if(!e)return t;let n=Cf(e,i);return Ms(n,n.next),Ms(e,e.next)}function Cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Tf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);bo(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Rm(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Rm(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Im(i,t,e,n){let s=i;do s.z===0&&(s.z=Nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pm(s)}function Pm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Tf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Tf(i,t,e,n,s,r,o,a)}function Dm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Um(i,t)&&(bo(i,t)&&bo(t,i)&&Nm(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||mr(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function Af(i,t,e,n){let s=Oa(Ge(i,t,e)),r=Oa(Ge(i,t,n)),o=Oa(Ge(e,n,i)),a=Oa(Ge(e,n,t));return!!(s!==r&&o!==a||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||o===0&&Fa(e,i,n)||a===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function Um(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function bo(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Nm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cf(i,t){let e=Fh(i.i,i.x,i.y),n=Fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ad(i,t,e,n){let s=Fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oh=class{static triangulate(t,e,n=2){return vm(t,e,n)}},ar=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Cd(t),Rd(n,t);let o=t.length;e.forEach(Cd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Rd(n,e[c]);let a=Oh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ss=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var An=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,f=e/c,p=[],_=[],S=[],g=[];for(let m=0;m<u;m++){let R=m*f-o;for(let y=0;y<l;y++){let v=y*d-r;_.push(v,-R,0),S.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let R=0;R<a;R++){let y=R+l*m,v=R+l*(m+1),B=R+1+l*(m+1),P=R+1+l*m;p.push(y,v,P),p.push(v,B,P)}this.setIndex(p),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(S,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Eo=class i extends je{constructor(t=new pr([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ae(s,3)),this.setAttribute("normal",new ae(r,3)),this.setAttribute("uv",new ae(o,2));function l(u){let d=s.length/3,f=u.extractPoints(e),p=f.shape,_=f.holes;ar.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=_.length;g<m;g++){let R=_[g];ar.isClockWise(R)===!0&&(_[g]=R.reverse())}let S=ar.triangulateShape(p,_);for(let g=0,m=_.length;g<m;g++){let R=_[g];p=p.concat(R)}for(let g=0,m=p.length;g<m;g++){let R=p[g];s.push(R.x,R.y,0),r.push(0,0,1),o.push(R.x,R.y)}for(let g=0,m=S.length;g<m;g++){let R=S[g],y=R[0]+d,v=R[1]+d,B=R[2]+d;n.push(y,v,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Om(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Om(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var mi=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new H,f=new H,p=[],_=[],S=[],g=[];for(let m=0;m<=n;m++){let R=[],y=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let B=0;B<=e;B++){let P=B/e;d.x=-t*Math.cos(s+P*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+P*r)*Math.sin(o+y*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),S.push(f.x,f.y,f.z),g.push(P+v,1-y),R.push(l++)}u.push(R)}for(let m=0;m<n;m++)for(let R=0;R<e;R++){let y=u[m][R+1],v=u[m][R],B=u[m+1][R],P=u[m+1][R+1];(m!==0||o>0)&&p.push(y,v,P),(m!==n-1||c<Math.PI)&&p.push(v,B,P)}this.setIndex(p),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(S,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var To=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new H,d=new H,f=new H;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let S=_/s*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(S),d.y=(t+e*Math.cos(g))*Math.sin(S),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let S=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,R=(s+1)*p+_;o.push(S,g,R),o.push(g,m,R)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var bs=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rc=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oc=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,c=2*n-e;break;case Lh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),S=_*_,g=S*_,m=-f*g+2*f*S-f*_,R=(1+f)*g+(-1.5-2*f)*S+(-.5+f)*_+1,y=(-1-p)*g+(1.5+p)*S+.5*_,v=p*g-p*S;for(let B=0;B!==a;++B)r[B]=m*o[u+B]+R*o[l+B]+y*o[c+B]+v*o[d+B];return r}},cc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},lc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case no:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&zm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let S=e[d+_];if(S!==e[f+_]||S!==e[p+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=Ha;var ji=class extends Gn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=no;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="color";var uc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="number";var dc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ao=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=no;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Gn{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="vector";var zh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],_=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null}}},Rf=new pc,gr=class{constructor(t){this.manager=t!==void 0?t:Rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var mc=class extends gr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=lr("img");function c(){u(),zh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Co=class extends gr{constructor(t){super(t)}load(t,e,n,s){let r=new yn,o=new mc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Es=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ro=class extends Es{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ch=new De,Id=new H,Pd=new H,gc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Id.setFromMatrixPosition(t.matrixWorld),e.position.copy(Id),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),Ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ld=new De,jr=new H,Rh=new H,Bh=class extends gc{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(jr),Rh.copy(n.position),Rh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Rh),n.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},Io=class extends Es{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Po=class extends lo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kh=class extends gc{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Es{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new kh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Lo=class extends Es{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var au="\\[\\]\\.:\\/",Bm=new RegExp("["+au+"]","g"),cu="[^"+au+"]",km="[^"+au.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",cu),Gm=/(WCOD+)?/.source.replace("WCOD",km),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Xm=new RegExp("^"+Vm+Gm+Hm+Wm+"$"),qm=["material","materials","bones","map"],Vh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Vh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);function lu(i,t,e,n){let s=Ym(n);switch(e){case Kh:return i*t;case Dc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Qh:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:case kc:return Math.max(i,16)*Math.max(t,8)/4;case Oc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bo:case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tu:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*8;case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case ri:case Zh:return{byteLength:1,components:1};case yr:case Jh:case vr:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case ts:case Ic:case oi:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zm(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],S=d[p];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,d[f]=S)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let S=d[p];i.bufferSubData(l,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`struct PhysicalMaterial {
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
}`,Z0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dg=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Jm,alphahash_pars_fragment:$m,alphamap_fragment:Km,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:o0,bsdfs:a0,iridescence_fragment:c0,bumpmap_pars_fragment:l0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:f0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:_0,cube_uv_reflection_fragment:y0,defaultnormal_vertex:v0,displacementmap_pars_vertex:M0,displacementmap_vertex:S0,emissivemap_fragment:b0,emissivemap_pars_fragment:w0,colorspace_fragment:E0,colorspace_pars_fragment:T0,envmap_fragment:A0,envmap_common_pars_fragment:C0,envmap_pars_fragment:R0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:V0,envmap_vertex:P0,fog_vertex:L0,fog_pars_vertex:D0,fog_fragment:U0,fog_pars_fragment:N0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:O0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:G0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:$0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:cg,morphnormal_vertex:lg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:wg,project_vertex:Eg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Dg,skinbase_vertex:Ug,skinning_pars_vertex:Ng,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:Vg,transmission_fragment:Gg,transmission_pars_fragment:Hg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:$g,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:tx,depth_frag:ex,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:cx,meshbasic_frag:lx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:Mx,points_vert:Sx,points_frag:bx,shadow_vert:wx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:Ax},St={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},_i={basic:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:vn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:vn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:vn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new $t(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:vn([St.points,St.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:vn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:vn([St.common,St.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:vn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:vn([St.sprite,St.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:vn([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:vn([St.lights,St.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};_i.physical={uniforms:vn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var ll={r:0,b:0,g:0},Is=new ni,Cx=new De;function Rx(i,t,e,n,s,r,o){let a=new $t(0),c=r===!0?0:1,l,u,d=null,f=0,p=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function S(y){let v=!1,B=_(y);B===null?m(a,c):B&&B.isColor&&(m(B,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let B=_(v);B&&(B.isCubeTexture||B.mapping===Do)?(u===void 0&&(u=new ie(new Ki(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Rs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,L,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Is.copy(v.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(Is)),u.material.toneMapped=ve.getTransfer(B.colorSpace)!==Ie,(d!==B||f!==B.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=B,f=B.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new ie(new An(2,2),new si({name:"BackgroundMaterial",uniforms:Rs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ve.getTransfer(B.colorSpace)!==Ie,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(d!==B||f!==B.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=B,f=B.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(ll,ru(i)),n.buffers.color.setClear(ll.r,ll.g,ll.b,v,o)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:S,addToRenderList:g,dispose:R}}function Ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(w,G,Z,Y,Q){let ht=!1,K=d(Y,Z,G);r!==K&&(r=K,l(r.object)),ht=p(w,Y,Z,Q),ht&&_(w,Y,Z,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,v(w,G,Z,Y),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,G,Z){let Y=Z.wireframe===!0,Q=n[w.id];Q===void 0&&(Q={},n[w.id]=Q);let ht=Q[G.id];ht===void 0&&(ht={},Q[G.id]=ht);let K=ht[Y];return K===void 0&&(K=f(c()),ht[Y]=K),K}function f(w){let G=[],Z=[],Y=[];for(let Q=0;Q<e;Q++)G[Q]=0,Z[Q]=0,Y[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:Z,attributeDivisors:Y,object:w,attributes:{},index:null}}function p(w,G,Z,Y){let Q=r.attributes,ht=G.attributes,K=0,dt=Z.getAttributes();for(let tt in dt)if(dt[tt].location>=0){let Et=Q[tt],Wt=ht[tt];if(Wt===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(Wt=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(Wt=w.instanceColor)),Et===void 0||Et.attribute!==Wt||Wt&&Et.data!==Wt.data)return!0;K++}return r.attributesNum!==K||r.index!==Y}function _(w,G,Z,Y){let Q={},ht=G.attributes,K=0,dt=Z.getAttributes();for(let tt in dt)if(dt[tt].location>=0){let Et=ht[tt];Et===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor));let Wt={};Wt.attribute=Et,Et&&Et.data&&(Wt.data=Et.data),Q[tt]=Wt,K++}r.attributes=Q,r.attributesNum=K,r.index=Y}function S(){let w=r.newAttributes;for(let G=0,Z=w.length;G<Z;G++)w[G]=0}function g(w){m(w,0)}function m(w,G){let Z=r.newAttributes,Y=r.enabledAttributes,Q=r.attributeDivisors;Z[w]=1,Y[w]===0&&(i.enableVertexAttribArray(w),Y[w]=1),Q[w]!==G&&(i.vertexAttribDivisor(w,G),Q[w]=G)}function R(){let w=r.newAttributes,G=r.enabledAttributes;for(let Z=0,Y=G.length;Z<Y;Z++)G[Z]!==w[Z]&&(i.disableVertexAttribArray(Z),G[Z]=0)}function y(w,G,Z,Y,Q,ht,K){K===!0?i.vertexAttribIPointer(w,G,Z,Q,ht):i.vertexAttribPointer(w,G,Z,Y,Q,ht)}function v(w,G,Z,Y){S();let Q=Y.attributes,ht=Z.getAttributes(),K=G.defaultAttributeValues;for(let dt in ht){let tt=ht[dt];if(tt.location>=0){let mt=Q[dt];if(mt===void 0&&(dt==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),dt==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor)),mt!==void 0){let Et=mt.normalized,Wt=mt.itemSize,re=t.get(mt);if(re===void 0)continue;let jt=re.buffer,st=re.type,gt=re.bytesPerElement,Vt=st===i.INT||st===i.UNSIGNED_INT||mt.gpuType===Ic;if(mt.isInterleavedBufferAttribute){let Tt=mt.data,Ft=Tt.stride,ue=mt.offset;if(Tt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<tt.locationSize;Zt++)m(tt.location+Zt,Tt.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Zt=0;Zt<tt.locationSize;Zt++)g(tt.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Zt=0;Zt<tt.locationSize;Zt++)y(tt.location+Zt,Wt/tt.locationSize,st,Et,Ft*gt,(ue+Wt/tt.locationSize*Zt)*gt,Vt)}else{if(mt.isInstancedBufferAttribute){for(let Tt=0;Tt<tt.locationSize;Tt++)m(tt.location+Tt,mt.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Tt=0;Tt<tt.locationSize;Tt++)g(tt.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Tt=0;Tt<tt.locationSize;Tt++)y(tt.location+Tt,Wt/tt.locationSize,st,Et,Wt*gt,Wt/tt.locationSize*Tt*gt,Vt)}}else if(K!==void 0){let Et=K[dt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(tt.location,Et);break;case 3:i.vertexAttrib3fv(tt.location,Et);break;case 4:i.vertexAttrib4fv(tt.location,Et);break;default:i.vertexAttrib1fv(tt.location,Et)}}}}R()}function B(){V();for(let w in n){let G=n[w];for(let Z in G){let Y=G[Z];for(let Q in Y)u(Y[Q].object),delete Y[Q];delete G[Z]}delete n[w]}}function P(w){if(n[w.id]===void 0)return;let G=n[w.id];for(let Z in G){let Y=G[Z];for(let Q in Y)u(Y[Q].object),delete Y[Q];delete G[Z]}delete n[w.id]}function L(w){for(let G in n){let Z=n[G];if(Z[w.id]===void 0)continue;let Y=Z[w.id];for(let Q in Y)u(Y[Q].object),delete Y[Q];delete Z[w.id]}}function V(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:V,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:S,enableAttribute:g,disableUnusedAttributes:R}}function Px(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let _=0;_<d;_++)p+=u[_];e.update(p,n,1)}function c(l,u,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let _=0;for(let S=0;S<d;S++)_+=u[S]*f[S];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Jn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let V=L===vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ri&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==oi&&!V)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:R,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:B,maxSamples:P}}function Dx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ui,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):l();else{let R=r?0:n,y=R*4,v=m.clippingState||null;c.value=v,v=u(_,f,y,p);for(let B=0;B!==y;++B)v[B]=e[B];m.clippingState=v,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,p,_){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,_!==!0||g===null){let m=p+S*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=p;y!==S;++y,v+=4)o.copy(d[y]).applyMatrix4(R,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function Ux(i){let t=new WeakMap;function e(o,a){return a===_r?o.mapping=As:a===Cc&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===_r||a===Cc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new $a(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=4,If=[.125,.215,.35,.446,.526,.582],Ds=20,hu=new Po,Pf=new $t,uu=null,du=0,fu=0,pu=!1,Ls=(1+Math.sqrt(5))/2,wr=1/Ls,Lf=[new H(-Ls,wr,0),new H(Ls,wr,0),new H(-wr,0,Ls),new H(wr,0,Ls),new H(0,Ls,-wr),new H(0,Ls,wr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Nx=new H,dl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nx}=r;uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uu,du,fu),this._renderer.xr.enabled=pu,t.scissorTest=!1,hl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:vr,format:Jn,colorSpace:_s,depthBuffer:!1},s=Df(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fx(r)),this._blurMaterial=Ox(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,hu)}_sceneToCubeUV(t,e,n,s,r){let c=new pn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Pf),d.toneMapping=Li,d.autoClear=!1;let _=new ii({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),S=new ie(new Ki,_),g=!1,m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,g=!0):(_.color.copy(Pf),g=!0);for(let R=0;R<6;R++){let y=R%3;y===0?(c.up.set(0,l[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[R],r.y,r.z)):y===1?(c.up.set(0,0,l[R]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[R],r.z)):(c.up.set(0,l[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[R]));let v=this._cubeSize;hl(s,y*v,R>2?v:0,v,v),d.setRenderTarget(s),g&&d.render(S,c),d.render(t,c)}S.geometry.dispose(),S.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===As||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;hl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,hu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lf[(s-r-1)%Lf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ie(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ds-1),S=r/_,g=isFinite(r)?1+Math.floor(u*S):Ds;g>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ds}`);let m=[],R=0;for(let L=0;L<Ds;++L){let V=L/S,T=Math.exp(-V*V/2);m.push(T),L===0?R+=T:L<g&&(R+=2*T)}for(let L=0;L<m.length;L++)m[L]=m[L]/R;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-n;let v=this._sizeLods[s],B=3*v*(s>y-Er?s-y+Er:0),P=4*(this._cubeSize-v);hl(e,B,P,3*v,2*v),c.setRenderTarget(e),c.render(d,hu)}};function Fx(i){let t=[],e=[],n=[],s=i,r=i-Er+1+If.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Er?c=If[o-i+Er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,_=6,S=3,g=2,m=1,R=new Float32Array(S*_*p),y=new Float32Array(g*_*p),v=new Float32Array(m*_*p);for(let P=0;P<p;P++){let L=P%3*2/3-1,V=P>2?0:-1,T=[L,V,0,L+2/3,V,0,L+2/3,V+1,0,L,V,0,L+2/3,V+1,0,L,V+1,0];R.set(T,S*_*P),y.set(f,g*_*P);let w=[P,P,P,P,P,P];v.set(w,m*_*P)}let B=new je;B.setAttribute("position",new Ln(R,S)),B.setAttribute("uv",new Ln(y,g)),B.setAttribute("faceIndex",new Ln(v,m)),t.push(B),s>Er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Df(i,t,e){let n=new fi(i,t,e);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ox(i,t,e){let n=new Float32Array(Ds),s=new H(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Uf(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Nf(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function zx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===_r||c===Cc,u=c===As||c===Cs;if(l||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new dl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new dl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kx(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(d){let f=[],p=d.index,_=d.attributes.position,S=0;if(p!==null){let R=p.array;S=p.version;for(let y=0,v=R.length;y<v;y+=3){let B=R[y+0],P=R[y+1],L=R[y+2];f.push(B,P,P,L,L,B)}}else if(_!==void 0){let R=_.array;S=_.version;for(let y=0,v=R.length/3-1;y<v;y+=3){let B=y+0,P=y+1,L=y+2;f.push(B,P,P,L,L,B)}}else return;let g=new(su(f)?co:ao)(f,1);g.version=S;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function u(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Vx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function u(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];e.update(g,n,1)}function d(f,p,_,S){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],S[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,S,0,_);let m=0;for(let R=0;R<_;R++)m+=p[R]*S[R];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Gx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hx(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let T=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),S===!0&&(y=3);let v=a.attributes.position.count*y,B=1;v>t.maxTextureSize&&(B=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let P=new Float32Array(v*B*4*d),L=new ro(P,v,B,d);L.type=oi,L.needsUpdate=!0;let V=y*4;for(let w=0;w<d;w++){let G=g[w],Z=m[w],Y=R[w],Q=v*B*4*w;for(let ht=0;ht<G.count;ht++){let K=ht*V;p===!0&&(s.fromBufferAttribute(G,ht),P[Q+K+0]=s.x,P[Q+K+1]=s.y,P[Q+K+2]=s.z,P[Q+K+3]=0),_===!0&&(s.fromBufferAttribute(Z,ht),P[Q+K+4]=s.x,P[Q+K+5]=s.y,P[Q+K+6]=s.z,P[Q+K+7]=0),S===!0&&(s.fromBufferAttribute(Y,ht),P[Q+K+8]=s.x,P[Q+K+9]=s.y,P[Q+K+10]=s.z,P[Q+K+11]=Y.itemSize===4?s.w:1)}}f={count:d,texture:L,size:new Ct(v,B)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var tp=new yn,Ff=new go(1,1),ep=new ro,np=new Ya,ip=new ho,Of=[],zf=[],Bf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function Jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),sn(e,n)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),sn(e,n)}}function Kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),sn(e,n)}}function jx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function o_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ff.compareFunction=nu,r=Ff):r=tp,e.setTexture2D(t||r,s)}function a_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||np,s)}function c_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ip,s)}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ep,s)}function h_(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return $x;case 35676:return Kx;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}function u_(i,t){i.uniform1fv(this.addr,t)}function d_(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function f_(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function p_(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function m_(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g_(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x_(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function __(i,t){i.uniform1iv(this.addr,t)}function y_(i,t){i.uniform2iv(this.addr,t)}function v_(i,t){i.uniform3iv(this.addr,t)}function M_(i,t){i.uniform4iv(this.addr,t)}function S_(i,t){i.uniform1uiv(this.addr,t)}function b_(i,t){i.uniform2uiv(this.addr,t)}function w_(i,t){i.uniform3uiv(this.addr,t)}function E_(i,t){i.uniform4uiv(this.addr,t)}function T_(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tp,r[o])}function A_(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||np,r[o])}function C_(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ip,r[o])}function R_(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ep,r[o])}function I_(i){switch(i){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return y_;case 35668:case 35672:return v_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return R_}}var gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h_(e.type)}},xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I_(e.type)}},_u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mu=/(\w+)(\])?(\[|\.)?/g;function Gf(i,t){i.seq.push(t),i.map[t.id]=t}function P_(i,t,e){let n=i.name,s=n.length;for(mu.lastIndex=0;;){let r=mu.exec(n),o=mu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Gf(e,l===void 0?new gu(a,i,t):new xu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new _u(a),Gf(e,d)),e=d}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L_=37297,D_=0;function U_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Wf=new ee;function N_(i){ve._getMatrix(Wf,ve.workingColorSpace,i);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U_(i.getShaderSource(t),o)}else return s}function F_(i,t){let e=N_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O_(i,t){let e;switch(t){case ef:e="Linear";break;case nf:e="Reinhard";break;case sf:e="Cineon";break;case Ac:e="ACESFilmic";break;case of:e="AgX";break;case af:e="Neutral";break;case rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ul=new H;function z_(){ve.getLuminanceCoefficients(ul);let i=ul.x.toFixed(4),t=ul.y.toFixed(4),e=ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function k_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ko(i){return i!==""}function qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(G_,W_)}var H_=new Map;function W_(i,t){let e=se[t];if(e===void 0){let n=H_.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yu(e)}var X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(i){return i.replace(X_,q_)}function q_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function Z_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Cs:t="ENVMAP_TYPE_CUBE";break;case Do:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function $_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tf:t="ENVMAP_BLENDING_ADD";break}return t}function K_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function j_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Y_(e),l=Z_(e),u=J_(e),d=$_(e),f=K_(e),p=B_(e),_=k_(r),S=s.createProgram(),g,m,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ko).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(g=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?se.tonemapping_pars_fragment:"",e.toneMapping!==Li?O_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,F_("linearToOutputTexel",e.outputColorSpace),z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=yu(o),o=qf(o,e),o=Yf(o,e),a=yu(a),a=qf(a,e),a=Yf(a,e),o=Zf(o),a=Zf(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=R+g+o,v=R+m+a,B=Hf(s,s.VERTEX_SHADER,y),P=Hf(s,s.FRAGMENT_SHADER,v);s.attachShader(S,B),s.attachShader(S,P),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function L(G){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(S).trim(),Y=s.getShaderInfoLog(B).trim(),Q=s.getShaderInfoLog(P).trim(),ht=!0,K=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ht=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,B,P);else{let dt=Xf(s,B,"vertex"),tt=Xf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+Z+`
`+dt+`
`+tt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Y===""||Q==="")&&(K=!1);K&&(G.diagnostics={runnable:ht,programLog:Z,vertexShader:{log:Y,prefix:g},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(B),s.deleteShader(P),V=new Tr(s,S),T=V_(s,S)}let V;this.getUniforms=function(){return V===void 0&&L(this),V};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,L_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D_++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=P,this}var Q_=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Mu(t),e.set(t,n)),n}},Mu=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function t1(i,t,e,n,s,r,o){let a=new oo,c=new vu,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,w,G,Z,Y){let Q=Z.fog,ht=Y.geometry,K=T.isMeshStandardMaterial?Z.environment:null,dt=(T.isMeshStandardMaterial?e:t).get(T.envMap||K),tt=dt&&dt.mapping===Do?dt.image.height:null,mt=_[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Et=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Wt=Et!==void 0?Et.length:0,re=0;ht.morphAttributes.position!==void 0&&(re=1),ht.morphAttributes.normal!==void 0&&(re=2),ht.morphAttributes.color!==void 0&&(re=3);let jt,st,gt,Vt;if(mt){let ye=_i[mt];jt=ye.vertexShader,st=ye.fragmentShader}else jt=T.vertexShader,st=T.fragmentShader,c.update(T),gt=c.getVertexShaderID(T),Vt=c.getFragmentShaderID(T);let Tt=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),ue=Y.isInstancedMesh===!0,Zt=Y.isBatchedMesh===!0,de=!!T.map,Ee=!!T.matcap,ne=!!dt,z=!!T.aoMap,We=!!T.lightMap,xe=!!T.bumpMap,fe=!!T.normalMap,Ut=!!T.displacementMap,Qt=!!T.emissiveMap,Xt=!!T.metalnessMap,te=!!T.roughnessMap,ce=T.anisotropy>0,D=T.clearcoat>0,M=T.dispersion>0,q=T.iridescence>0,rt=T.sheen>0,at=T.transmission>0,nt=ce&&!!T.anisotropyMap,Ot=D&&!!T.clearcoatMap,xt=D&&!!T.clearcoatNormalMap,Lt=D&&!!T.clearcoatRoughnessMap,zt=q&&!!T.iridescenceMap,ut=q&&!!T.iridescenceThicknessMap,Rt=rt&&!!T.sheenColorMap,Jt=rt&&!!T.sheenRoughnessMap,qt=!!T.specularMap,ot=!!T.specularColorMap,F=!!T.specularIntensityMap,O=at&&!!T.transmissionMap,yt=at&&!!T.thicknessMap,et=!!T.gradientMap,It=!!T.alphaMap,ft=T.alphaTest>0,it=!!T.alphaHash,bt=!!T.extensions,Gt=Li;T.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let be={shaderID:mt,shaderType:T.type,shaderName:T.name,vertexShader:jt,fragmentShader:st,defines:T.defines,customVertexShaderID:gt,customFragmentShaderID:Vt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Zt,batchingColor:Zt&&Y._colorsTexture!==null,instancing:ue,instancingColor:ue&&Y.instanceColor!==null,instancingMorph:ue&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:_s,alphaToCoverage:!!T.alphaToCoverage,map:de,matcap:Ee,envMap:ne,envMapMode:ne&&dt.mapping,envMapCubeUVHeight:tt,aoMap:z,lightMap:We,bumpMap:xe,normalMap:fe,displacementMap:f&&Ut,emissiveMap:Qt,normalMapObjectSpace:fe&&T.normalMapType===uf,normalMapTangentSpace:fe&&T.normalMapType===eu,metalnessMap:Xt,roughnessMap:te,anisotropy:ce,anisotropyMap:nt,clearcoat:D,clearcoatMap:Ot,clearcoatNormalMap:xt,clearcoatRoughnessMap:Lt,dispersion:M,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:ut,sheen:rt,sheenColorMap:Rt,sheenRoughnessMap:Jt,specularMap:qt,specularColorMap:ot,specularIntensityMap:F,transmission:at,transmissionMap:O,thicknessMap:yt,gradientMap:et,opaque:T.transparent===!1&&T.blending===gs&&T.alphaToCoverage===!1,alphaMap:It,alphaTest:ft,alphaHash:it,combine:T.combine,mapUv:de&&S(T.map.channel),aoMapUv:z&&S(T.aoMap.channel),lightMapUv:We&&S(T.lightMap.channel),bumpMapUv:xe&&S(T.bumpMap.channel),normalMapUv:fe&&S(T.normalMap.channel),displacementMapUv:Ut&&S(T.displacementMap.channel),emissiveMapUv:Qt&&S(T.emissiveMap.channel),metalnessMapUv:Xt&&S(T.metalnessMap.channel),roughnessMapUv:te&&S(T.roughnessMap.channel),anisotropyMapUv:nt&&S(T.anisotropyMap.channel),clearcoatMapUv:Ot&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:xt&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&S(T.sheenRoughnessMap.channel),specularMapUv:qt&&S(T.specularMap.channel),specularColorMapUv:ot&&S(T.specularColorMap.channel),specularIntensityMapUv:F&&S(T.specularIntensityMap.channel),transmissionMapUv:O&&S(T.transmissionMap.channel),thicknessMapUv:yt&&S(T.thicknessMap.channel),alphaMapUv:It&&S(T.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(fe||ce),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ht.attributes.uv&&(de||It),fog:!!Q,useFog:T.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ft,skinning:Y.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:re,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:de&&T.map.isVideoTexture===!0&&ve.getTransfer(T.map.colorSpace)===Ie,decodeVideoTextureEmissive:Qt&&T.emissiveMap.isVideoTexture===!0&&ve.getTransfer(T.emissiveMap.colorSpace)===Ie,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qe,flipSided:T.side===Cn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:bt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&T.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let G in T.defines)w.push(G),w.push(T.defines[G]);return T.isRawShaderMaterial===!1&&(R(w,T),y(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function R(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function y(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function v(T){let w=_[T.type],G;if(w){let Z=_i[w];G=wf.clone(Z.uniforms)}else G=T.uniforms;return G}function B(T,w){let G;for(let Z=0,Y=u.length;Z<Y;Z++){let Q=u[Z];if(Q.cacheKey===w){G=Q,++G.usedTimes;break}}return G===void 0&&(G=new j_(i,w,T,r),u.push(G)),G}function P(T){if(--T.usedTimes===0){let w=u.indexOf(T);u[w]=u[u.length-1],u.pop(),T.destroy()}}function L(T){c.remove(T)}function V(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:B,releaseProgram:P,releaseShaderCache:L,programs:u,dispose:V}}function e1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,_,S,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:S,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=d.renderOrder,m.z=S,m.group=g),t++,m}function a(d,f,p,_,S,g){let m=o(d,f,p,_,S,g);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(d,f,p,_,S,g){let m=o(d,f,p,_,S,g);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,f){e.length>1&&e.sort(d||n1),n.length>1&&n.sort(f||$f),s.length>1&&s.sort(f||$f)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function i1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Kf,i.set(n,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new $t};break;case"SpotLight":e={position:new H,direction:new H,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function r1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o1=0;function a1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c1(i){let t=new s1,e=r1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new De,o=new De;function a(l){let u=0,d=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,_=0,S=0,g=0,m=0,R=0,y=0,v=0,B=0,P=0,L=0;l.sort(a1);for(let T=0,w=l.length;T<w;T++){let G=l[T],Z=G.color,Y=G.intensity,Q=G.distance,ht=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)u+=Z.r*Y,d+=Z.g*Y,f+=Z.b*Y;else if(G.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(G.sh.coefficients[K],Y);L++}else if(G.isDirectionalLight){let K=t.get(G);if(K.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let dt=G.shadow,tt=e.get(G);tt.shadowIntensity=dt.intensity,tt.shadowBias=dt.bias,tt.shadowNormalBias=dt.normalBias,tt.shadowRadius=dt.radius,tt.shadowMapSize=dt.mapSize,n.directionalShadow[p]=tt,n.directionalShadowMap[p]=ht,n.directionalShadowMatrix[p]=G.shadow.matrix,R++}n.directional[p]=K,p++}else if(G.isSpotLight){let K=t.get(G);K.position.setFromMatrixPosition(G.matrixWorld),K.color.copy(Z).multiplyScalar(Y),K.distance=Q,K.coneCos=Math.cos(G.angle),K.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),K.decay=G.decay,n.spot[S]=K;let dt=G.shadow;if(G.map&&(n.spotLightMap[B]=G.map,B++,dt.updateMatrices(G),G.castShadow&&P++),n.spotLightMatrix[S]=dt.matrix,G.castShadow){let tt=e.get(G);tt.shadowIntensity=dt.intensity,tt.shadowBias=dt.bias,tt.shadowNormalBias=dt.normalBias,tt.shadowRadius=dt.radius,tt.shadowMapSize=dt.mapSize,n.spotShadow[S]=tt,n.spotShadowMap[S]=ht,v++}S++}else if(G.isRectAreaLight){let K=t.get(G);K.color.copy(Z).multiplyScalar(Y),K.halfWidth.set(G.width*.5,0,0),K.halfHeight.set(0,G.height*.5,0),n.rectArea[g]=K,g++}else if(G.isPointLight){let K=t.get(G);if(K.color.copy(G.color).multiplyScalar(G.intensity),K.distance=G.distance,K.decay=G.decay,G.castShadow){let dt=G.shadow,tt=e.get(G);tt.shadowIntensity=dt.intensity,tt.shadowBias=dt.bias,tt.shadowNormalBias=dt.normalBias,tt.shadowRadius=dt.radius,tt.shadowMapSize=dt.mapSize,tt.shadowCameraNear=dt.camera.near,tt.shadowCameraFar=dt.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=ht,n.pointShadowMatrix[_]=G.shadow.matrix,y++}n.point[_]=K,_++}else if(G.isHemisphereLight){let K=t.get(G);K.skyColor.copy(G.color).multiplyScalar(Y),K.groundColor.copy(G.groundColor).multiplyScalar(Y),n.hemi[m]=K,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let V=n.hash;(V.directionalLength!==p||V.pointLength!==_||V.spotLength!==S||V.rectAreaLength!==g||V.hemiLength!==m||V.numDirectionalShadows!==R||V.numPointShadows!==y||V.numSpotShadows!==v||V.numSpotMaps!==B||V.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+B-P,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,V.directionalLength=p,V.pointLength=_,V.spotLength=S,V.rectAreaLength=g,V.hemiLength=m,V.numDirectionalShadows=R,V.numPointShadows=y,V.numSpotShadows=v,V.numSpotMaps=B,V.numLightProbes=L,n.version=o1++)}function c(l,u){let d=0,f=0,p=0,_=0,S=0,g=u.matrixWorldInverse;for(let m=0,R=l.length;m<R;m++){let y=l[m];if(y.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=n.hemi[S];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),S++}}}return{setup:a,setupView:c,state:n}}function jf(i){let t=new c1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jf(i),t.set(s,[a])):r>=o.length?(a=new jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function d1(i,t,e){let n=new dr,s=new Ct,r=new Ct,o=new Re,a=new rc({depthPacking:hf}),c=new oc,l={},u=e.maxTextureSize,d={[Ci]:Cn,[Cn]:Ci,[Qe]:Qe},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:h1,fragmentShader:u1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new je;_.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ie(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hh;let m=this.type;this.render=function(P,L,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let T=i.getRenderTarget(),w=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(Pi),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let Y=m!==gi&&this.type===gi,Q=m===gi&&this.type!==gi;for(let ht=0,K=P.length;ht<K;ht++){let dt=P[ht],tt=dt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let mt=tt.getFrameExtents();if(s.multiply(mt),r.copy(tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/mt.x),s.x=r.x*mt.x,tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/mt.y),s.y=r.y*mt.y,tt.mapSize.y=r.y)),tt.map===null||Y===!0||Q===!0){let Wt=this.type!==gi?{minFilter:Dn,magFilter:Dn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new fi(s.x,s.y,Wt),tt.map.texture.name=dt.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();let Et=tt.getViewportCount();for(let Wt=0;Wt<Et;Wt++){let re=tt.getViewport(Wt);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),Z.viewport(o),tt.updateMatrices(dt,Wt),n=tt.getFrustum(),v(L,V,tt.camera,dt,this.type)}tt.isPointLightShadow!==!0&&this.type===gi&&R(tt,V),tt.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,w,G)};function R(P,L){let V=t.update(S);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,V,f,S,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,V,p,S,null)}function y(P,L,V,T){let w=null,G=V.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)w=G;else if(w=V.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let Z=w.uuid,Y=L.uuid,Q=l[Z];Q===void 0&&(Q={},l[Z]=Q);let ht=Q[Y];ht===void 0&&(ht=w.clone(),Q[Y]=ht,L.addEventListener("dispose",B)),w=ht}if(w.visible=L.visible,w.wireframe=L.wireframe,T===gi?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:d[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,V.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Z=i.properties.get(w);Z.light=V}return w}function v(P,L,V,T,w){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===gi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,P.matrixWorld);let Y=t.update(P),Q=P.material;if(Array.isArray(Q)){let ht=Y.groups;for(let K=0,dt=ht.length;K<dt;K++){let tt=ht[K],mt=Q[tt.materialIndex];if(mt&&mt.visible){let Et=y(P,mt,T,w);P.onBeforeShadow(i,P,L,V,Y,Et,tt),i.renderBufferDirect(V,null,Y,Et,P,tt),P.onAfterShadow(i,P,L,V,Y,Et,tt)}}}else if(Q.visible){let ht=y(P,Q,T,w);P.onBeforeShadow(i,P,L,V,Y,ht,null),i.renderBufferDirect(V,null,Y,ht,P,null),P.onAfterShadow(i,P,L,V,Y,ht,null)}}let Z=P.children;for(let Y=0,Q=Z.length;Y<Q;Y++)v(Z[Y],L,V,T,w)}function B(P){P.target.removeEventListener("dispose",B);for(let V in l){let T=l[V],w=P.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}var f1={[vc]:Mc,[Sc]:Ec,[bc]:Tc,[xs]:wc,[Mc]:vc,[Ec]:Sc,[Tc]:bc,[wc]:xs};function p1(i,t){function e(){let O=!1,yt=new Re,et=null,It=new Re(0,0,0,0);return{setMask:function(ft){et!==ft&&!O&&(i.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){O=ft},setClear:function(ft,it,bt,Gt,be){be===!0&&(ft*=Gt,it*=Gt,bt*=Gt),yt.set(ft,it,bt,Gt),It.equals(yt)===!1&&(i.clearColor(ft,it,bt,Gt),It.copy(yt))},reset:function(){O=!1,et=null,It.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,et=null,It=null,ft=null;return{setReversed:function(it){if(yt!==it){let bt=t.get("EXT_clip_control");it?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),yt=it;let Gt=ft;ft=null,this.setClear(Gt)}},getReversed:function(){return yt},setTest:function(it){it?Tt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(it){et!==it&&!O&&(i.depthMask(it),et=it)},setFunc:function(it){if(yt&&(it=f1[it]),It!==it){switch(it){case vc:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case bc:i.depthFunc(i.EQUAL);break;case wc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=it}},setLocked:function(it){O=it},setClear:function(it){ft!==it&&(yt&&(it=1-it),i.clearDepth(it),ft=it)},reset:function(){O=!1,et=null,It=null,ft=null,yt=!1}}}function s(){let O=!1,yt=null,et=null,It=null,ft=null,it=null,bt=null,Gt=null,be=null;return{setTest:function(ye){O||(ye?Tt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ye){yt!==ye&&!O&&(i.stencilMask(ye),yt=ye)},setFunc:function(ye,an,bn){(et!==ye||It!==an||ft!==bn)&&(i.stencilFunc(ye,an,bn),et=ye,It=an,ft=bn)},setOp:function(ye,an,bn){(it!==ye||bt!==an||Gt!==bn)&&(i.stencilOp(ye,an,bn),it=ye,bt=an,Gt=bn)},setLocked:function(ye){O=ye},setClear:function(ye){be!==ye&&(i.clearStencil(ye),be=ye)},reset:function(){O=!1,yt=null,et=null,It=null,ft=null,it=null,bt=null,Gt=null,be=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],_=null,S=!1,g=null,m=null,R=null,y=null,v=null,B=null,P=null,L=new $t(0,0,0),V=0,T=!1,w=null,G=null,Z=null,Y=null,Q=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,dt=0,tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),K=dt>=1):tt.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),K=dt>=2);let mt=null,Et={},Wt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),jt=new Re().fromArray(Wt),st=new Re().fromArray(re);function gt(O,yt,et,It){let ft=new Uint8Array(4),it=i.createTexture();i.bindTexture(O,it),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<et;bt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(yt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return it}let Vt={};Vt[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(xs),xe(!1),fe(Gh),Tt(i.CULL_FACE),z(Pi);function Tt(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ft(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ue(O,yt){return d[O]!==yt?(i.bindFramebuffer(O,yt),d[O]=yt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Zt(O,yt){let et=p,It=!1;if(O){et=f.get(yt),et===void 0&&(et=[],f.set(yt,et));let ft=O.textures;if(et.length!==ft.length||et[0]!==i.COLOR_ATTACHMENT0){for(let it=0,bt=ft.length;it<bt;it++)et[it]=i.COLOR_ATTACHMENT0+it;et.length=ft.length,It=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,It=!0);It&&i.drawBuffers(et)}function de(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Ee={[Zi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};Ee[zd]=i.MIN,Ee[Bd]=i.MAX;let ne={[kd]:i.ZERO,[Vd]:i.ONE,[Gd]:i.SRC_COLOR,[ka]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Va]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(O,yt,et,It,ft,it,bt,Gt,be,ye){if(O===Pi){S===!0&&(Ft(i.BLEND),S=!1);return}if(S===!1&&(Tt(i.BLEND),S=!0),O!==Nd){if(O!==g||ye!==T){if((m!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),m=Zi,v=Zi),ye)switch(O){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}R=null,y=null,B=null,P=null,L.set(0,0,0),V=0,g=O,T=ye}return}ft=ft||yt,it=it||et,bt=bt||It,(yt!==m||ft!==v)&&(i.blendEquationSeparate(Ee[yt],Ee[ft]),m=yt,v=ft),(et!==R||It!==y||it!==B||bt!==P)&&(i.blendFuncSeparate(ne[et],ne[It],ne[it],ne[bt]),R=et,y=It,B=it,P=bt),(Gt.equals(L)===!1||be!==V)&&(i.blendColor(Gt.r,Gt.g,Gt.b,be),L.copy(Gt),V=be),g=O,T=!1}function We(O,yt){O.side===Qe?Ft(i.CULL_FACE):Tt(i.CULL_FACE);let et=O.side===Cn;yt&&(et=!et),xe(et),O.blending===gs&&O.transparent===!1?z(Pi):z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let It=O.stencilWrite;a.setTest(It),It&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Qt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function fe(O){O!==Dd?(Tt(i.CULL_FACE),O!==G&&(O===Gh?i.cullFace(i.BACK):O===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),G=O}function Ut(O){O!==Z&&(K&&i.lineWidth(O),Z=O)}function Qt(O,yt,et){O?(Tt(i.POLYGON_OFFSET_FILL),(Y!==yt||Q!==et)&&(i.polygonOffset(yt,et),Y=yt,Q=et)):Ft(i.POLYGON_OFFSET_FILL)}function Xt(O){O?Tt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function te(O){O===void 0&&(O=i.TEXTURE0+ht-1),mt!==O&&(i.activeTexture(O),mt=O)}function ce(O,yt,et){et===void 0&&(mt===null?et=i.TEXTURE0+ht-1:et=mt);let It=Et[et];It===void 0&&(It={type:void 0,texture:void 0},Et[et]=It),(It.type!==O||It.texture!==yt)&&(mt!==et&&(i.activeTexture(et),mt=et),i.bindTexture(O,yt||Vt[O]),It.type=O,It.texture=yt)}function D(){let O=Et[mt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xt(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Lt(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(O){jt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),jt.copy(O))}function Jt(O){st.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),st.copy(O))}function qt(O,yt){let et=l.get(yt);et===void 0&&(et=new WeakMap,l.set(yt,et));let It=et.get(O);It===void 0&&(It=i.getUniformBlockIndex(yt,O.name),et.set(O,It))}function ot(O,yt){let It=l.get(yt).get(O);c.get(yt)!==It&&(i.uniformBlockBinding(yt,It,O.__bindingPointIndex),c.set(yt,It))}function F(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},mt=null,Et={},d={},f=new WeakMap,p=[],_=null,S=!1,g=null,m=null,R=null,y=null,v=null,B=null,P=null,L=new $t(0,0,0),V=0,T=!1,w=null,G=null,Z=null,Y=null,Q=null,jt.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Ft,bindFramebuffer:ue,drawBuffers:Zt,useProgram:de,setBlending:z,setMaterial:We,setFlipSided:xe,setCullFace:fe,setLineWidth:Ut,setPolygonOffset:Qt,setScissorTest:Xt,activeTexture:te,bindTexture:ce,unbindTexture:D,compressedTexImage2D:M,compressedTexImage3D:q,texImage2D:zt,texImage3D:ut,updateUBOMapping:qt,uniformBlockBinding:ot,texStorage2D:xt,texStorage3D:Lt,texSubImage2D:rt,texSubImage3D:at,compressedTexSubImage2D:nt,compressedTexSubImage3D:Ot,scissor:Rt,viewport:Jt,reset:F}}function m1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,M){return p?new OffscreenCanvas(D,M):lr("canvas")}function S(D,M,q){let rt=1,at=ce(D);if((at.width>q||at.height>q)&&(rt=q/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let nt=Math.floor(rt*at.width),Ot=Math.floor(rt*at.height);d===void 0&&(d=_(nt,Ot));let xt=M?_(nt,Ot):d;return xt.width=nt,xt.height=Ot,xt.getContext("2d").drawImage(D,0,0,nt,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Ot+")."),xt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,M,q,rt,at=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=M;if(M===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),M===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),M===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),M===i.RGBA){let Ot=at?io:ve.getTransfer(rt);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=Ot===Ie?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(D,M){let q;return D?M===null||M===ts||M===Mr?q=i.DEPTH24_STENCIL8:M===oi?q=i.DEPTH32F_STENCIL8:M===yr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ts||M===Mr?q=i.DEPTH_COMPONENT24:M===oi?q=i.DEPTH_COMPONENT32F:M===yr&&(q=i.DEPTH_COMPONENT16),q}function B(D,M){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dn&&D.minFilter!==ei?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function P(D){let M=D.target;M.removeEventListener("dispose",P),V(M),M.isVideoTexture&&u.delete(M)}function L(D){let M=D.target;M.removeEventListener("dispose",L),w(M)}function V(D){let M=n.get(D);if(M.__webglInit===void 0)return;let q=D.source,rt=f.get(q);if(rt){let at=rt[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&T(D),Object.keys(rt).length===0&&f.delete(q)}n.remove(D)}function T(D){let M=n.get(D);i.deleteTexture(M.__webglTexture);let q=D.source,rt=f.get(q);delete rt[M.__cacheKey],o.memory.textures--}function w(D){let M=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(M.__webglFramebuffer[rt]))for(let at=0;at<M.__webglFramebuffer[rt].length;at++)i.deleteFramebuffer(M.__webglFramebuffer[rt][at]);else i.deleteFramebuffer(M.__webglFramebuffer[rt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[rt])}else{if(Array.isArray(M.__webglFramebuffer))for(let rt=0;rt<M.__webglFramebuffer.length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[rt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let rt=0;rt<M.__webglColorRenderbuffer.length;rt++)M.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[rt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let q=D.textures;for(let rt=0,at=q.length;rt<at;rt++){let nt=n.get(q[rt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(q[rt])}n.remove(D)}let G=0;function Z(){G=0}function Y(){let D=G;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function Q(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function ht(D,M){let q=n.get(D);if(D.isVideoTexture&&Xt(D),D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){let rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(q,D,M);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function K(D,M){let q=n.get(D);if(D.version>0&&q.__version!==D.version){Vt(q,D,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function dt(D,M){let q=n.get(D);if(D.version>0&&q.__version!==D.version){Vt(q,D,M);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function tt(D,M){let q=n.get(D);if(D.version>0&&q.__version!==D.version){Tt(q,D,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let mt={[Zn]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},Et={[Dn]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Wt={[df]:i.NEVER,[_f]:i.ALWAYS,[ff]:i.LESS,[nu]:i.LEQUAL,[pf]:i.EQUAL,[xf]:i.GEQUAL,[mf]:i.GREATER,[gf]:i.NOTEQUAL};function re(D,M){if(M.type===oi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ei||M.magFilter===Rc||M.magFilter===Uo||M.magFilter===xi||M.minFilter===ei||M.minFilter===Rc||M.minFilter===Uo||M.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,mt[M.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,mt[M.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,mt[M.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Et[M.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Et[M.minFilter]),M.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Wt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Dn||M.minFilter!==Uo&&M.minFilter!==xi||M.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function jt(D,M){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",P));let rt=M.source,at=f.get(rt);at===void 0&&(at={},f.set(rt,at));let nt=Q(M);if(nt!==D.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[nt].usedTimes++;let Ot=at[D.__cacheKey];Ot!==void 0&&(at[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&T(M)),D.__cacheKey=nt,D.__webglTexture=at[nt].texture}return q}function st(D,M,q){return Math.floor(Math.floor(D/q)/M)}function gt(D,M,q,rt){let nt=D.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,rt,M.data);else{nt.sort((ut,Rt)=>ut.start-Rt.start);let Ot=0;for(let ut=1;ut<nt.length;ut++){let Rt=nt[Ot],Jt=nt[ut],qt=Rt.start+Rt.count,ot=st(Jt.start,M.width,4),F=st(Rt.start,M.width,4);Jt.start<=qt+1&&ot===F&&st(Jt.start+Jt.count-1,M.width,4)===ot?Rt.count=Math.max(Rt.count,Jt.start+Jt.count-Rt.start):(++Ot,nt[Ot]=Jt)}nt.length=Ot+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ut=0,Rt=nt.length;ut<Rt;ut++){let Jt=nt[ut],qt=Math.floor(Jt.start/4),ot=Math.ceil(Jt.count/4),F=qt%M.width,O=Math.floor(qt/M.width),yt=ot,et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,F),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,F,O,yt,et,q,rt,M.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function Vt(D,M,q){let rt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=i.TEXTURE_3D);let at=jt(D,M),nt=M.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+q);let Ot=n.get(nt);if(nt.version!==Ot.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let xt=ve.getPrimaries(ve.workingColorSpace),Lt=M.colorSpace===Di?null:ve.getPrimaries(M.colorSpace),zt=M.colorSpace===Di||xt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ut=S(M.image,!1,s.maxTextureSize);ut=te(M,ut);let Rt=r.convert(M.format,M.colorSpace),Jt=r.convert(M.type),qt=y(M.internalFormat,Rt,Jt,M.colorSpace,M.isVideoTexture);re(rt,M);let ot,F=M.mipmaps,O=M.isVideoTexture!==!0,yt=Ot.__version===void 0||at===!0,et=nt.dataReady,It=B(M,ut);if(M.isDepthTexture)qt=v(M.format===Sr,M.type),yt&&(O?e.texStorage2D(i.TEXTURE_2D,1,qt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,qt,ut.width,ut.height,0,Rt,Jt,null));else if(M.isDataTexture)if(F.length>0){O&&yt&&e.texStorage2D(i.TEXTURE_2D,It,qt,F[0].width,F[0].height);for(let ft=0,it=F.length;ft<it;ft++)ot=F[ft],O?et&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,Rt,Jt,ot.data):e.texImage2D(i.TEXTURE_2D,ft,qt,ot.width,ot.height,0,Rt,Jt,ot.data);M.generateMipmaps=!1}else O?(yt&&e.texStorage2D(i.TEXTURE_2D,It,qt,ut.width,ut.height),et&&gt(M,ut,Rt,Jt)):e.texImage2D(i.TEXTURE_2D,0,qt,ut.width,ut.height,0,Rt,Jt,ut.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,qt,F[0].width,F[0].height,ut.depth);for(let ft=0,it=F.length;ft<it;ft++)if(ot=F[ft],M.format!==Jn)if(Rt!==null)if(O){if(et)if(M.layerUpdates.size>0){let bt=lu(ot.width,ot.height,M.format,M.type);for(let Gt of M.layerUpdates){let be=ot.data.subarray(Gt*bt/ot.data.BYTES_PER_ELEMENT,(Gt+1)*bt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,Gt,ot.width,ot.height,1,Rt,be)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,ot.width,ot.height,ut.depth,Rt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,qt,ot.width,ot.height,ut.depth,0,ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,ot.width,ot.height,ut.depth,Rt,Jt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,qt,ot.width,ot.height,ut.depth,0,Rt,Jt,ot.data)}else{O&&yt&&e.texStorage2D(i.TEXTURE_2D,It,qt,F[0].width,F[0].height);for(let ft=0,it=F.length;ft<it;ft++)ot=F[ft],M.format!==Jn?Rt!==null?O?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,qt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?et&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,ot.width,ot.height,Rt,Jt,ot.data):e.texImage2D(i.TEXTURE_2D,ft,qt,ot.width,ot.height,0,Rt,Jt,ot.data)}else if(M.isDataArrayTexture)if(O){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,qt,ut.width,ut.height,ut.depth),et)if(M.layerUpdates.size>0){let ft=lu(ut.width,ut.height,M.format,M.type);for(let it of M.layerUpdates){let bt=ut.data.subarray(it*ft/ut.data.BYTES_PER_ELEMENT,(it+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ut.width,ut.height,1,Rt,Jt,bt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Rt,Jt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,qt,ut.width,ut.height,ut.depth,0,Rt,Jt,ut.data);else if(M.isData3DTexture)O?(yt&&e.texStorage3D(i.TEXTURE_3D,It,qt,ut.width,ut.height,ut.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Rt,Jt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,qt,ut.width,ut.height,ut.depth,0,Rt,Jt,ut.data);else if(M.isFramebufferTexture){if(yt)if(O)e.texStorage2D(i.TEXTURE_2D,It,qt,ut.width,ut.height);else{let ft=ut.width,it=ut.height;for(let bt=0;bt<It;bt++)e.texImage2D(i.TEXTURE_2D,bt,qt,ft,it,0,Rt,Jt,null),ft>>=1,it>>=1}}else if(F.length>0){if(O&&yt){let ft=ce(F[0]);e.texStorage2D(i.TEXTURE_2D,It,qt,ft.width,ft.height)}for(let ft=0,it=F.length;ft<it;ft++)ot=F[ft],O?et&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,Rt,Jt,ot):e.texImage2D(i.TEXTURE_2D,ft,qt,Rt,Jt,ot);M.generateMipmaps=!1}else if(O){if(yt){let ft=ce(ut);e.texStorage2D(i.TEXTURE_2D,It,qt,ft.width,ft.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Jt,ut)}else e.texImage2D(i.TEXTURE_2D,0,qt,Rt,Jt,ut);g(M)&&m(rt),Ot.__version=nt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Tt(D,M,q){if(M.image.length!==6)return;let rt=jt(D,M),at=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let nt=n.get(at);if(at.version!==nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let Ot=ve.getPrimaries(ve.workingColorSpace),xt=M.colorSpace===Di?null:ve.getPrimaries(M.colorSpace),Lt=M.colorSpace===Di||Ot===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let zt=M.isCompressedTexture||M.image[0].isCompressedTexture,ut=M.image[0]&&M.image[0].isDataTexture,Rt=[];for(let it=0;it<6;it++)!zt&&!ut?Rt[it]=S(M.image[it],!0,s.maxCubemapSize):Rt[it]=ut?M.image[it].image:M.image[it],Rt[it]=te(M,Rt[it]);let Jt=Rt[0],qt=r.convert(M.format,M.colorSpace),ot=r.convert(M.type),F=y(M.internalFormat,qt,ot,M.colorSpace),O=M.isVideoTexture!==!0,yt=nt.__version===void 0||rt===!0,et=at.dataReady,It=B(M,Jt);re(i.TEXTURE_CUBE_MAP,M);let ft;if(zt){O&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,F,Jt.width,Jt.height);for(let it=0;it<6;it++){ft=Rt[it].mipmaps;for(let bt=0;bt<ft.length;bt++){let Gt=ft[bt];M.format!==Jn?qt!==null?O?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,Gt.width,Gt.height,qt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,F,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,Gt.width,Gt.height,qt,ot,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,F,Gt.width,Gt.height,0,qt,ot,Gt.data)}}}else{if(ft=M.mipmaps,O&&yt){ft.length>0&&It++;let it=ce(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,F,it.width,it.height)}for(let it=0;it<6;it++)if(ut){O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt[it].width,Rt[it].height,qt,ot,Rt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,F,Rt[it].width,Rt[it].height,0,qt,ot,Rt[it].data);for(let bt=0;bt<ft.length;bt++){let be=ft[bt].image[it].image;O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,be.width,be.height,qt,ot,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,F,be.width,be.height,0,qt,ot,be.data)}}else{O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,qt,ot,Rt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,F,qt,ot,Rt[it]);for(let bt=0;bt<ft.length;bt++){let Gt=ft[bt];O?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,qt,ot,Gt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,F,qt,ot,Gt.image[it])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),nt.__version=at.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Ft(D,M,q,rt,at,nt){let Ot=r.convert(q.format,q.colorSpace),xt=r.convert(q.type),Lt=y(q.internalFormat,Ot,xt,q.colorSpace),zt=n.get(M),ut=n.get(q);if(ut.__renderTarget=M,!zt.__hasExternalTextures){let Rt=Math.max(1,M.width>>nt),Jt=Math.max(1,M.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,Lt,Rt,Jt,M.depth,0,Ot,xt,null):e.texImage2D(at,nt,Lt,Rt,Jt,0,Ot,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Qt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,at,ut.__webglTexture,0,Ut(M)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,at,ut.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(D,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),M.depthBuffer){let rt=M.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,nt=v(M.stencilBuffer,at),Ot=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Ut(M);Qt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,nt,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,D)}else{let rt=M.textures;for(let at=0;at<rt.length;at++){let nt=rt[at],Ot=r.convert(nt.format,nt.colorSpace),xt=r.convert(nt.type),Lt=y(nt.internalFormat,Ot,xt,nt.colorSpace),zt=Ut(M);q&&Qt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Lt,M.width,M.height):Qt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(D,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(M.depthTexture);rt.__renderTarget=M,(!rt.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ht(M.depthTexture,0);let at=rt.__webglTexture,nt=Ut(M);if(M.depthTexture.format===cr)Qt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(M.depthTexture.format===Sr)Qt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function de(D){let M=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=rt}if(D.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let rt=D.texture.mipmaps;rt&&rt.length>0?Zt(M.__webglFramebuffer[0],D):Zt(M.__webglFramebuffer,D)}else if(q){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=i.createRenderbuffer(),ue(M.__webglDepthbuffer[rt],D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else{let rt=D.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ue(M.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(D,M,q){let rt=n.get(D);M!==void 0&&Ft(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&de(D)}function ne(D){let M=D.texture,q=n.get(D),rt=n.get(M);D.addEventListener("dispose",L);let at=D.textures,nt=D.isWebGLCubeRenderTarget===!0,Ot=at.length>1;if(Ot||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=M.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[xt]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)q.__webglFramebuffer[xt][Lt]=i.createFramebuffer()}else q.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let xt=0;xt<M.mipmaps.length;xt++)q.__webglFramebuffer[xt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let xt=0,Lt=at.length;xt<Lt;xt++){let zt=n.get(at[xt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Qt(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let xt=0;xt<at.length;xt++){let Lt=at[xt];q.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[xt]);let zt=r.convert(Lt.format,Lt.colorSpace),ut=r.convert(Lt.type),Rt=y(Lt.internalFormat,zt,ut,Lt.colorSpace,D.isXRRenderTarget===!0),Jt=Ut(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Rt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,q.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),re(i.TEXTURE_CUBE_MAP,M);for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)Ft(q.__webglFramebuffer[xt][Lt],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Lt);else Ft(q.__webglFramebuffer[xt],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let xt=0,Lt=at.length;xt<Lt;xt++){let zt=at[xt],ut=n.get(zt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),re(i.TEXTURE_2D,zt),Ft(q.__webglFramebuffer,D,zt,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),g(zt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(xt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),re(xt,M),M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)Ft(q.__webglFramebuffer[Lt],D,M,i.COLOR_ATTACHMENT0,xt,Lt);else Ft(q.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0,xt,0);g(M)&&m(xt),e.unbindTexture()}D.depthBuffer&&de(D)}function z(D){let M=D.textures;for(let q=0,rt=M.length;q<rt;q++){let at=M[q];if(g(at)){let nt=R(D),Ot=n.get(at).__webglTexture;e.bindTexture(nt,Ot),m(nt),e.unbindTexture()}}}let We=[],xe=[];function fe(D){if(D.samples>0){if(Qt(D)===!1){let M=D.textures,q=D.width,rt=D.height,at=i.COLOR_BUFFER_BIT,nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(D),xt=M.length>1;if(xt)for(let zt=0;zt<M.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);let Lt=D.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let zt=0;zt<M.length;zt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);let ut=n.get(M[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,at,i.NEAREST),c===!0&&(We.length=0,xe.length=0,We.push(i.COLOR_ATTACHMENT0+zt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(We.push(nt),xe.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let zt=0;zt<M.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[zt]);let ut=n.get(M[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let M=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ut(D){return Math.min(s.maxSamples,D.samples)}function Qt(D){let M=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Xt(D){let M=o.render.frame;u.get(D)!==M&&(u.set(D,M),D.update())}function te(D,M){let q=D.colorSpace,rt=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==_s&&q!==Di&&(ve.getTransfer(q)===Ie?(rt!==Jn||at!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}function ce(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=Z,this.setTexture2D=ht,this.setTexture2DArray=K,this.setTexture3D=dt,this.setTextureCube=tt,this.rebindTextures=Ee,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Qt}function g1(i,t){function e(n,s=Di){let r,o=ve.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===vr)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Jn)return i.RGBA;if(n===cr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Qh)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===No||n===Fo||n===Oo||n===zo)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===zc||n===Bc||n===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Gc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tu||n===ol||n===al||n===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Ri{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,_=null,S=new Su,g=e.getContextAttributes(),m=null,R=null,y=[],v=[],B=new Ct,P=null,L=new pn;L.viewport=new Re;let V=new pn;V.viewport=new Re;let T=[L,V],w=new xc,G=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let gt=y[st];return gt===void 0&&(gt=new ur,y[st]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(st){let gt=y[st];return gt===void 0&&(gt=new ur,y[st]=gt),gt.getGripSpace()},this.getHand=function(st){let gt=y[st];return gt===void 0&&(gt=new ur,y[st]=gt),gt.getHandSpace()};function Y(st){let gt=v.indexOf(st.inputSource);if(gt===-1)return;let Vt=y[gt];Vt!==void 0&&(Vt.update(st.inputSource,st.frame,l||o),Vt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ht);for(let st=0;st<y.length;st++){let gt=v[st];gt!==null&&(v[st]=null,y[st].disconnect(gt))}G=null,Z=null,S.reset(),t.setRenderTarget(m),p=null,f=null,d=null,s=null,R=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ht),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Tt=null,Ft=null;g.depth&&(Ft=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=g.stencil?Sr:cr,Tt=g.stencil?Mr:ts);let ue={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new fi(f.textureWidth,f.textureHeight,{format:Jn,type:ri,depthTexture:new go(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new fi(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ht(st){for(let gt=0;gt<st.removed.length;gt++){let Vt=st.removed[gt],Tt=v.indexOf(Vt);Tt>=0&&(v[Tt]=null,y[Tt].disconnect(Vt))}for(let gt=0;gt<st.added.length;gt++){let Vt=st.added[gt],Tt=v.indexOf(Vt);if(Tt===-1){for(let ue=0;ue<y.length;ue++)if(ue>=v.length){v.push(Vt),Tt=ue;break}else if(v[ue]===null){v[ue]=Vt,Tt=ue;break}if(Tt===-1)break}let Ft=y[Tt];Ft&&Ft.connect(Vt)}}let K=new H,dt=new H;function tt(st,gt,Vt){K.setFromMatrixPosition(gt.matrixWorld),dt.setFromMatrixPosition(Vt.matrixWorld);let Tt=K.distanceTo(dt),Ft=gt.projectionMatrix.elements,ue=Vt.projectionMatrix.elements,Zt=Ft[14]/(Ft[10]-1),de=Ft[14]/(Ft[10]+1),Ee=(Ft[9]+1)/Ft[5],ne=(Ft[9]-1)/Ft[5],z=(Ft[8]-1)/Ft[0],We=(ue[8]+1)/ue[0],xe=Zt*z,fe=Zt*We,Ut=Tt/(-z+We),Qt=Ut*-z;if(gt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Qt),st.translateZ(Ut),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Ft[10]===-1)st.projectionMatrix.copy(gt.projectionMatrix),st.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{let Xt=Zt+Ut,te=de+Ut,ce=xe-Qt,D=fe+(Tt-Qt),M=Ee*de/te*Xt,q=ne*de/te*Xt;st.projectionMatrix.makePerspective(ce,D,M,q,Xt,te),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function mt(st,gt){gt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(gt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let gt=st.near,Vt=st.far;S.texture!==null&&(S.depthNear>0&&(gt=S.depthNear),S.depthFar>0&&(Vt=S.depthFar)),w.near=V.near=L.near=gt,w.far=V.far=L.far=Vt,(G!==w.near||Z!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),G=w.near,Z=w.far),L.layers.mask=st.layers.mask|2,V.layers.mask=st.layers.mask|4,w.layers.mask=L.layers.mask|V.layers.mask;let Tt=st.parent,Ft=w.cameras;mt(w,Tt);for(let ue=0;ue<Ft.length;ue++)mt(Ft[ue],Tt);Ft.length===2?tt(w,L,V):w.projectionMatrix.copy(L.projectionMatrix),Et(st,w,Tt)};function Et(st,gt,Vt){Vt===null?st.matrix.copy(gt.matrixWorld):(st.matrix.copy(Vt.matrixWorld),st.matrix.invert(),st.matrix.multiply(gt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(gt.projectionMatrix),st.projectionMatrixInverse.copy(gt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Wa*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(st){c=st,f!==null&&(f.fixedFoveation=st),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=st)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Wt=null;function re(st,gt){if(u=gt.getViewerPose(l||o),_=gt,u!==null){let Vt=u.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let Tt=!1;Vt.length!==w.cameras.length&&(w.cameras.length=0,Tt=!0);for(let Zt=0;Zt<Vt.length;Zt++){let de=Vt[Zt],Ee=null;if(p!==null)Ee=p.getViewport(de);else{let z=d.getViewSubImage(f,de);Ee=z.viewport,Zt===0&&(t.setRenderTargetTextures(R,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(R))}let ne=T[Zt];ne===void 0&&(ne=new pn,ne.layers.enable(Zt),ne.viewport=new Re,T[Zt]=ne),ne.matrix.fromArray(de.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(de.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Zt===0&&(w.matrix.copy(ne.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Tt===!0&&w.cameras.push(ne)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Zt=d.getDepthInformation(Vt[0]);Zt&&Zt.isValid&&Zt.texture&&S.init(t,Zt,s.renderState)}}for(let Vt=0;Vt<y.length;Vt++){let Tt=v[Vt],Ft=y[Vt];Tt!==null&&Ft!==void 0&&Ft.update(Tt,gt,l||o)}Wt&&Wt(st,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let jt=new Qf;jt.setAnimationLoop(re),this.setAnimationLoop=function(st){Wt=st},this.dispose=function(){}}},Ps=new ni,y1=new De;function v1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ru(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,R,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,R,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let R=t.get(m),y=R.envMap,v=R.envMapRotation;y&&(g.envMap.value=y,Ps.copy(v),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(y1.makeRotationFromEuler(Ps)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,R,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*R,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,R){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let R=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,y){let v=y.program;n.uniformBlockBinding(R,v)}function l(R,y){let v=s[R.id];v===void 0&&(_(R),v=u(R),s[R.id]=v,R.addEventListener("dispose",g));let B=y.program;n.updateUBOMapping(R,B);let P=t.render.frame;r[R.id]!==P&&(f(R),r[R.id]=P)}function u(R){let y=d();R.__bindingPointIndex=y;let v=i.createBuffer(),B=R.__size,P=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,B,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function d(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){let y=s[R.id],v=R.uniforms,B=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,L=v.length;P<L;P++){let V=Array.isArray(v[P])?v[P]:[v[P]];for(let T=0,w=V.length;T<w;T++){let G=V[T];if(p(G,P,T,B)===!0){let Z=G.__offset,Y=Array.isArray(G.value)?G.value:[G.value],Q=0;for(let ht=0;ht<Y.length;ht++){let K=Y[ht],dt=S(K);typeof K=="number"||typeof K=="boolean"?(G.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,Z+Q,G.__data)):K.isMatrix3?(G.__data[0]=K.elements[0],G.__data[1]=K.elements[1],G.__data[2]=K.elements[2],G.__data[3]=0,G.__data[4]=K.elements[3],G.__data[5]=K.elements[4],G.__data[6]=K.elements[5],G.__data[7]=0,G.__data[8]=K.elements[6],G.__data[9]=K.elements[7],G.__data[10]=K.elements[8],G.__data[11]=0):(K.toArray(G.__data,Q),Q+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,y,v,B){let P=R.value,L=y+"_"+v;if(B[L]===void 0)return typeof P=="number"||typeof P=="boolean"?B[L]=P:B[L]=P.clone(),!0;{let V=B[L];if(typeof P=="number"||typeof P=="boolean"){if(V!==P)return B[L]=P,!0}else if(V.equals(P)===!1)return V.copy(P),!0}return!1}function _(R){let y=R.uniforms,v=0,B=16;for(let L=0,V=y.length;L<V;L++){let T=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,G=T.length;w<G;w++){let Z=T[w],Y=Array.isArray(Z.value)?Z.value:[Z.value];for(let Q=0,ht=Y.length;Q<ht;Q++){let K=Y[Q],dt=S(K),tt=v%B,mt=tt%dt.boundary,Et=tt+mt;v+=mt,Et!==0&&B-Et<dt.storage&&(v+=B-Et),Z.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=v,v+=dt.storage}}}let P=v%B;return P>0&&(v+=B-P),R.__size=v,R.__cache={},this}function S(R){let y={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(y.boundary=4,y.storage=4):R.isVector2?(y.boundary=8,y.storage=8):R.isVector3||R.isColor?(y.boundary=16,y.storage=12):R.isVector4?(y.boundary=16,y.storage=16):R.isMatrix3?(y.boundary=48,y.storage=48):R.isMatrix4?(y.boundary=64,y.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),y}function g(R){let y=R.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var fl=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),S=new Int32Array(4),g=null,m=null,R=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,B=!1;this._outputColorSpace=Oe;let P=0,L=0,V=null,T=-1,w=null,G=new Re,Z=new Re,Y=null,Q=new $t(0),ht=0,K=e.width,dt=e.height,tt=1,mt=null,Et=null,Wt=new Re(0,0,K,dt),re=new Re(0,0,K,dt),jt=!1,st=new dr,gt=!1,Vt=!1,Tt=new De,Ft=new De,ue=new H,Zt=new Re,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function ne(){return V===null?tt:1}let z=n;function We(E,W){return e.getContext(E,W)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",it,!1),z===null){let W="webgl2";if(z=We(W,E),z===null)throw We(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let xe,fe,Ut,Qt,Xt,te,ce,D,M,q,rt,at,nt,Ot,xt,Lt,zt,ut,Rt,Jt,qt,ot,F,O;function yt(){xe=new Bx(z),xe.init(),ot=new g1(z,xe),fe=new Lx(z,xe,t,ot),Ut=new p1(z,xe),fe.reverseDepthBuffer&&f&&Ut.buffers.depth.setReversed(!0),Qt=new Gx(z),Xt=new e1,te=new m1(z,xe,Ut,Xt,fe,ot,Qt),ce=new Ux(v),D=new zx(v),M=new Zm(z),F=new Ix(z,M),q=new kx(z,M,Qt,F),rt=new Wx(z,q,M,Qt),Rt=new Hx(z,fe,te),Lt=new Dx(Xt),at=new t1(v,ce,D,xe,fe,F,Lt),nt=new v1(v,Xt),Ot=new i1,xt=new l1(xe),ut=new Rx(v,ce,D,Ut,rt,p,c),zt=new d1(v,rt,fe),O=new M1(z,Qt,fe,Ut),Jt=new Px(z,xe,Qt),qt=new Vx(z,xe,Qt),Qt.programs=at.programs,v.capabilities=fe,v.extensions=xe,v.properties=Xt,v.renderLists=Ot,v.shadowMap=zt,v.state=Ut,v.info=Qt}yt();let et=new bu(v,z);this.xr=et,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E!==void 0&&(tt=E,this.setSize(K,dt,!1))},this.getSize=function(E){return E.set(K,dt)},this.setSize=function(E,W,J=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,dt=W,e.width=Math.floor(E*tt),e.height=Math.floor(W*tt),J===!0&&(e.style.width=E+"px",e.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(K*tt,dt*tt).floor()},this.setDrawingBufferSize=function(E,W,J){K=E,dt=W,tt=J,e.width=Math.floor(E*J),e.height=Math.floor(W*J),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(Wt)},this.setViewport=function(E,W,J,$){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,W,J,$),Ut.viewport(G.copy(Wt).multiplyScalar(tt).round())},this.getScissor=function(E){return E.copy(re)},this.setScissor=function(E,W,J,$){E.isVector4?re.set(E.x,E.y,E.z,E.w):re.set(E,W,J,$),Ut.scissor(Z.copy(re).multiplyScalar(tt).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){Ut.setScissorTest(jt=E)},this.setOpaqueSort=function(E){mt=E},this.setTransparentSort=function(E){Et=E},this.getClearColor=function(E){return E.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,J=!0){let $=0;if(E){let X=!1;if(V!==null){let pt=V.texture.format;X=pt===Fc||pt===Nc||pt===Uc}if(X){let pt=V.texture.type,_t=pt===ri||pt===ts||pt===yr||pt===Mr||pt===Pc||pt===Lc,Pt=ut.getClearColor(),wt=ut.getClearAlpha(),At=Pt.r,Mt=Pt.g,Bt=Pt.b;_t?(_[0]=At,_[1]=Mt,_[2]=Bt,_[3]=wt,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=At,S[1]=Mt,S[2]=Bt,S[3]=wt,z.clearBufferiv(z.COLOR,0,S))}else $|=z.COLOR_BUFFER_BIT}W&&($|=z.DEPTH_BUFFER_BIT),J&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",it,!1),ut.dispose(),Ot.dispose(),xt.dispose(),Xt.dispose(),ce.dispose(),D.dispose(),rt.dispose(),F.dispose(),O.dispose(),at.dispose(),et.dispose(),et.removeEventListener("sessionstart",Bs),et.removeEventListener("sessionend",yi),ci.stop()};function It(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let E=Qt.autoReset,W=zt.enabled,J=zt.autoUpdate,$=zt.needsUpdate,X=zt.type;yt(),Qt.autoReset=E,zt.enabled=W,zt.autoUpdate=J,zt.needsUpdate=$,zt.type=X}function it(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bt(E){let W=E.target;W.removeEventListener("dispose",bt),Gt(W)}function Gt(E){be(E),Xt.remove(E)}function be(E){let W=Xt.get(E).programs;W!==void 0&&(W.forEach(function(J){at.releaseProgram(J)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,J,$,X,pt){W===null&&(W=de);let _t=X.isMesh&&X.matrixWorld.determinant()<0,Pt=Tl(E,W,J,$,X);Ut.setMaterial($,_t);let wt=J.index,At=1;if($.wireframe===!0){if(wt=q.getWireframeAttribute(J),wt===void 0)return;At=2}let Mt=J.drawRange,Bt=J.attributes.position,le=Mt.start*At,oe=(Mt.start+Mt.count)*At;pt!==null&&(le=Math.max(le,pt.start*At),oe=Math.min(oe,(pt.start+pt.count)*At)),wt!==null?(le=Math.max(le,0),oe=Math.min(oe,wt.count)):Bt!=null&&(le=Math.max(le,0),oe=Math.min(oe,Bt.count));let we=oe-le;if(we<0||we===1/0)return;F.setup(X,$,Pt,J,wt);let Be,_e=Jt;if(wt!==null&&(Be=M.get(wt),_e=qt,_e.setIndex(Be)),X.isMesh)$.wireframe===!0?(Ut.setLineWidth($.wireframeLinewidth*ne()),_e.setMode(z.LINES)):_e.setMode(z.TRIANGLES);else if(X.isLine){let Yt=$.linewidth;Yt===void 0&&(Yt=1),Ut.setLineWidth(Yt*ne()),X.isLineSegments?_e.setMode(z.LINES):X.isLineLoop?_e.setMode(z.LINE_LOOP):_e.setMode(z.LINE_STRIP)}else X.isPoints?_e.setMode(z.POINTS):X.isSprite&&_e.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Yt=X._multiDrawStarts,en=X._multiDrawCounts,Me=X._multiDrawCount,Nn=wt?M.get(wt).bytesPerElement:1,Fi=Xt.get($).currentProgram.getUniforms();for(let dn=0;dn<Me;dn++)Fi.setValue(z,"_gl_DrawID",dn),_e.render(Yt[dn]/Nn,en[dn])}else if(X.isInstancedMesh)_e.renderInstances(le,we,X.count);else if(J.isInstancedBufferGeometry){let Yt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,en=Math.min(J.instanceCount,Yt);_e.renderInstances(le,we,en)}else _e.render(le,we)};function ye(E,W,J){E.transparent===!0&&E.side===Qe&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,os(E,W,J),E.side=Ci,E.needsUpdate=!0,os(E,W,J),E.side=Qe):os(E,W,J)}this.compile=function(E,W,J=null){J===null&&(J=E),m=xt.get(J),m.init(W),y.push(m),J.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),E!==J&&E.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let $=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let _t=0;_t<pt.length;_t++){let Pt=pt[_t];ye(Pt,J,X),$.add(Pt)}else ye(pt,J,X),$.add(pt)}),m=y.pop(),$},this.compileAsync=function(E,W,J=null){let $=this.compile(E,W,J);return new Promise(X=>{function pt(){if($.forEach(function(_t){Xt.get(_t).currentProgram.isReady()&&$.delete(_t)}),$.size===0){X(E);return}setTimeout(pt,10)}xe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let an=null;function bn(E){an&&an(E)}function Bs(){ci.stop()}function yi(){ci.start()}let ci=new Qf;ci.setAnimationLoop(bn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(E){an=E,et.setAnimationLoop(E),E===null?ci.stop():ci.start()},et.addEventListener("sessionstart",Bs),et.addEventListener("sessionend",yi),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,W,V),m=xt.get(E,y.length),m.init(W),y.push(m),Ft.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),st.setFromProjectionMatrix(Ft),Vt=this.localClippingEnabled,gt=Lt.init(this.clippingPlanes,Vt),g=Ot.get(E,R.length),g.init(),R.push(g),et.enabled===!0&&et.isPresenting===!0){let pt=v.xr.getDepthSensingMesh();pt!==null&&ks(pt,W,-1/0,v.sortObjects)}ks(E,W,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(mt,Et),Ee=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ee&&ut.addToRenderList(g,E),this.info.render.frame++,gt===!0&&Lt.beginShadows();let J=m.state.shadowsArray;zt.render(J,E,W),gt===!0&&Lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,X=g.transmissive;if(m.setupLights(),W.isArrayCamera){let pt=W.cameras;if(X.length>0)for(let _t=0,Pt=pt.length;_t<Pt;_t++){let wt=pt[_t];Pr($,X,E,wt)}Ee&&ut.render(E);for(let _t=0,Pt=pt.length;_t<Pt;_t++){let wt=pt[_t];Vs(g,E,wt,wt.viewport)}}else X.length>0&&Pr($,X,E,W),Ee&&ut.render(E),Vs(g,E,W);V!==null&&L===0&&(te.updateMultisampleRenderTarget(V),te.updateRenderTargetMipmap(V)),E.isScene===!0&&E.onAfterRender(v,E,W),F.resetDefaultState(),T=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],gt===!0&&Lt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function ks(E,W,J,$){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||st.intersectsSprite(E)){$&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let _t=rt.update(E),Pt=E.material;Pt.visible&&g.push(E,_t,Pt,J,Zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||st.intersectsObject(E))){let _t=rt.update(E),Pt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Zt.copy(_t.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Pt)){let wt=_t.groups;for(let At=0,Mt=wt.length;At<Mt;At++){let Bt=wt[At],le=Pt[Bt.materialIndex];le&&le.visible&&g.push(E,_t,le,J,Zt.z,Bt)}}else Pt.visible&&g.push(E,_t,Pt,J,Zt.z,null)}}let pt=E.children;for(let _t=0,Pt=pt.length;_t<Pt;_t++)ks(pt[_t],W,J,$)}function Vs(E,W,J,$){let X=E.opaque,pt=E.transmissive,_t=E.transparent;m.setupLightsView(J),gt===!0&&Lt.setGlobalState(v.clippingPlanes,J),$&&Ut.viewport(G.copy($)),X.length>0&&rs(X,W,J),pt.length>0&&rs(pt,W,J),_t.length>0&&rs(_t,W,J),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Pr(E,W,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new fi(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?vr:ri,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let pt=m.state.transmissionRenderTarget[$.id],_t=$.viewport||G;pt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Pt=v.getRenderTarget();v.setRenderTarget(pt),v.getClearColor(Q),ht=v.getClearAlpha(),ht<1&&v.setClearColor(16777215,.5),v.clear(),Ee&&ut.render(J);let wt=v.toneMapping;v.toneMapping=Li;let At=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),gt===!0&&Lt.setGlobalState(v.clippingPlanes,$),rs(E,J,$),te.updateMultisampleRenderTarget(pt),te.updateRenderTargetMipmap(pt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Bt=0,le=W.length;Bt<le;Bt++){let oe=W[Bt],we=oe.object,Be=oe.geometry,_e=oe.material,Yt=oe.group;if(_e.side===Qe&&we.layers.test($.layers)){let en=_e.side;_e.side=Cn,_e.needsUpdate=!0,Wo(we,J,$,Be,_e,Yt),_e.side=en,_e.needsUpdate=!0,Mt=!0}}Mt===!0&&(te.updateMultisampleRenderTarget(pt),te.updateRenderTargetMipmap(pt))}v.setRenderTarget(Pt),v.setClearColor(Q,ht),At!==void 0&&($.viewport=At),v.toneMapping=wt}function rs(E,W,J){let $=W.isScene===!0?W.overrideMaterial:null;for(let X=0,pt=E.length;X<pt;X++){let _t=E[X],Pt=_t.object,wt=_t.geometry,At=_t.group,Mt=_t.material;Mt.allowOverride===!0&&$!==null&&(Mt=$),Pt.layers.test(J.layers)&&Wo(Pt,W,J,wt,Mt,At)}}function Wo(E,W,J,$,X,pt){E.onBeforeRender(v,W,J,$,X,pt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(v,W,J,$,E,pt),X.transparent===!0&&X.side===Qe&&X.forceSinglePass===!1?(X.side=Cn,X.needsUpdate=!0,v.renderBufferDirect(J,W,$,X,E,pt),X.side=Ci,X.needsUpdate=!0,v.renderBufferDirect(J,W,$,X,E,pt),X.side=Qe):v.renderBufferDirect(J,W,$,X,E,pt),E.onAfterRender(v,W,J,$,X,pt)}function os(E,W,J){W.isScene!==!0&&(W=de);let $=Xt.get(E),X=m.state.lights,pt=m.state.shadowsArray,_t=X.state.version,Pt=at.getParameters(E,X.state,pt,W,J),wt=at.getProgramCacheKey(Pt),At=$.programs;$.environment=E.isMeshStandardMaterial?W.environment:null,$.fog=W.fog,$.envMap=(E.isMeshStandardMaterial?D:ce).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,At===void 0&&(E.addEventListener("dispose",bt),At=new Map,$.programs=At);let Mt=At.get(wt);if(Mt!==void 0){if($.currentProgram===Mt&&$.lightsStateVersion===_t)return qo(E,Pt),Mt}else Pt.uniforms=at.getUniforms(E),E.onBeforeCompile(Pt,v),Mt=at.acquireProgram(Pt,wt),At.set(wt,Mt),$.uniforms=Pt.uniforms;let Bt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=Lt.uniform),qo(E,Pt),$.needsLights=Al(E),$.lightsStateVersion=_t,$.needsLights&&(Bt.ambientLightColor.value=X.state.ambient,Bt.lightProbe.value=X.state.probe,Bt.directionalLights.value=X.state.directional,Bt.directionalLightShadows.value=X.state.directionalShadow,Bt.spotLights.value=X.state.spot,Bt.spotLightShadows.value=X.state.spotShadow,Bt.rectAreaLights.value=X.state.rectArea,Bt.ltc_1.value=X.state.rectAreaLTC1,Bt.ltc_2.value=X.state.rectAreaLTC2,Bt.pointLights.value=X.state.point,Bt.pointLightShadows.value=X.state.pointShadow,Bt.hemisphereLights.value=X.state.hemi,Bt.directionalShadowMap.value=X.state.directionalShadowMap,Bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Bt.spotShadowMap.value=X.state.spotShadowMap,Bt.spotLightMatrix.value=X.state.spotLightMatrix,Bt.spotLightMap.value=X.state.spotLightMap,Bt.pointShadowMap.value=X.state.pointShadowMap,Bt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=Mt,$.uniformsList=null,Mt}function Xo(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function qo(E,W){let J=Xt.get(E);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Tl(E,W,J,$,X){W.isScene!==!0&&(W=de),te.resetTextureUnits();let pt=W.fog,_t=$.isMeshStandardMaterial?W.environment:null,Pt=V===null?v.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:_s,wt=($.isMeshStandardMaterial?D:ce).get($.envMap||_t),At=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,oe=!!J.morphAttributes.color,we=Li;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(we=v.toneMapping);let Be=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,_e=Be!==void 0?Be.length:0,Yt=Xt.get($),en=m.state.lights;if(gt===!0&&(Vt===!0||E!==w)){let qe=E===w&&$.id===T;Lt.setState($,E,qe)}let Me=!1;$.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==en.state.version||Yt.outputColorSpace!==Pt||X.isBatchedMesh&&Yt.batching===!1||!X.isBatchedMesh&&Yt.batching===!0||X.isBatchedMesh&&Yt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Yt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Yt.instancing===!1||!X.isInstancedMesh&&Yt.instancing===!0||X.isSkinnedMesh&&Yt.skinning===!1||!X.isSkinnedMesh&&Yt.skinning===!0||X.isInstancedMesh&&Yt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Yt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Yt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Yt.instancingMorph===!1&&X.morphTexture!==null||Yt.envMap!==wt||$.fog===!0&&Yt.fog!==pt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Lt.numPlanes||Yt.numIntersection!==Lt.numIntersection)||Yt.vertexAlphas!==At||Yt.vertexTangents!==Mt||Yt.morphTargets!==Bt||Yt.morphNormals!==le||Yt.morphColors!==oe||Yt.toneMapping!==we||Yt.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Yt.__version=$.version);let Nn=Yt.currentProgram;Me===!0&&(Nn=os($,W,X));let Fi=!1,dn=!1,Ue=!1,Se=Nn.getUniforms(),Rn=Yt.uniforms;if(Ut.useProgram(Nn.program)&&(Fi=!0,dn=!0,Ue=!0),$.id!==T&&(T=$.id,dn=!0),Fi||w!==E){Ut.buffers.depth.getReversed()?(Tt.copy(E.projectionMatrix),Mf(Tt),Sf(Tt),Se.setValue(z,"projectionMatrix",Tt)):Se.setValue(z,"projectionMatrix",E.projectionMatrix),Se.setValue(z,"viewMatrix",E.matrixWorldInverse);let Pe=Se.map.cameraPosition;Pe!==void 0&&Pe.setValue(z,ue.setFromMatrixPosition(E.matrixWorld)),fe.logarithmicDepthBuffer&&Se.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Se.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,dn=!0,Ue=!0)}if(X.isSkinnedMesh){Se.setOptional(z,X,"bindMatrix"),Se.setOptional(z,X,"bindMatrixInverse");let qe=X.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Se.setValue(z,"boneTexture",qe.boneTexture,te))}X.isBatchedMesh&&(Se.setOptional(z,X,"batchingTexture"),Se.setValue(z,"batchingTexture",X._matricesTexture,te),Se.setOptional(z,X,"batchingIdTexture"),Se.setValue(z,"batchingIdTexture",X._indirectTexture,te),Se.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Se.setValue(z,"batchingColorTexture",X._colorsTexture,te));let wn=J.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Rt.update(X,J,Nn),(dn||Yt.receiveShadow!==X.receiveShadow)&&(Yt.receiveShadow=X.receiveShadow,Se.setValue(z,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Rn.envMap.value=wt,Rn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),dn&&(Se.setValue(z,"toneMappingExposure",v.toneMappingExposure),Yt.needsLights&&Yo(Rn,Ue),pt&&$.fog===!0&&nt.refreshFogUniforms(Rn,pt),nt.refreshMaterialUniforms(Rn,$,tt,dt,m.state.transmissionRenderTarget[E.id]),Tr.upload(z,Xo(Yt),Rn,te)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Tr.upload(z,Xo(Yt),Rn,te),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Se.setValue(z,"center",X.center),Se.setValue(z,"modelViewMatrix",X.modelViewMatrix),Se.setValue(z,"normalMatrix",X.normalMatrix),Se.setValue(z,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let qe=$.uniformsGroups;for(let Pe=0,Oi=qe.length;Pe<Oi;Pe++){let Ye=qe[Pe];O.update(Ye,Nn),O.bind(Ye,Nn)}}return Nn}function Yo(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function Al(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,W,J){let $=Xt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=W,Xt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){let J=Xt.get(E);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};let Cl=z.createFramebuffer();this.setRenderTarget=function(E,W=0,J=0){V=E,P=W,L=J;let $=!0,X=null,pt=!1,_t=!1;if(E){let wt=Xt.get(E);if(wt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(wt.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(wt.__hasExternalTextures)te.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(wt.__boundDepthTexture!==Bt){if(Bt!==null&&Xt.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Mt=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Mt[W])?X=Mt[W][J]:X=Mt[W],pt=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?X=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(Mt)?X=Mt[J]:X=Mt,G.copy(E.viewport),Z.copy(E.scissor),Y=E.scissorTest}else G.copy(Wt).multiplyScalar(tt).floor(),Z.copy(re).multiplyScalar(tt).floor(),Y=jt;if(J!==0&&(X=Cl),Ut.bindFramebuffer(z.FRAMEBUFFER,X)&&$&&Ut.drawBuffers(E,X),Ut.viewport(G),Ut.scissor(Z),Ut.setScissorTest(Y),pt){let wt=Xt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,wt.__webglTexture,J)}else if(_t){let wt=Xt.get(E.texture),At=W;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.__webglTexture,J,At)}else if(E!==null&&J!==0){let wt=Xt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,J)}T=-1},this.readRenderTargetPixels=function(E,W,J,$,X,pt,_t,Pt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){Ut.bindFramebuffer(z.FRAMEBUFFER,wt);try{let At=E.textures[Pt],Mt=At.format,Bt=At.type;if(!fe.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!fe.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-$&&J>=0&&J<=E.height-X&&(E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pt),z.readPixels(W,J,$,X,ot.convert(Mt),ot.convert(Bt),pt))}finally{let At=V!==null?Xt.get(V).__webglFramebuffer:null;Ut.bindFramebuffer(z.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(E,W,J,$,X,pt,_t,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(W>=0&&W<=E.width-$&&J>=0&&J<=E.height-X){Ut.bindFramebuffer(z.FRAMEBUFFER,wt);let At=E.textures[Pt],Mt=At.format,Bt=At.type;if(!fe.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!fe.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pt),z.readPixels(W,J,$,X,ot.convert(Mt),ot.convert(Bt),0);let oe=V!==null?Xt.get(V).__webglFramebuffer:null;Ut.bindFramebuffer(z.FRAMEBUFFER,oe);let we=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vf(z,we,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.deleteBuffer(le),z.deleteSync(we),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,J=0){let $=Math.pow(2,-J),X=Math.floor(E.image.width*$),pt=Math.floor(E.image.height*$),_t=W!==null?W.x:0,Pt=W!==null?W.y:0;te.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,_t,Pt,X,pt),Ut.unbindTexture()};let Zo=z.createFramebuffer(),Wn=z.createFramebuffer();this.copyTextureToTexture=function(E,W,J=null,$=null,X=0,pt=null){pt===null&&(X!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=X,X=0):pt=0);let _t,Pt,wt,At,Mt,Bt,le,oe,we,Be=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(J!==null)_t=J.max.x-J.min.x,Pt=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,At=J.min.x,Mt=J.min.y,Bt=J.isBox3?J.min.z:0;else{let wn=Math.pow(2,-X);_t=Math.floor(Be.width*wn),Pt=Math.floor(Be.height*wn),E.isDataArrayTexture?wt=Be.depth:E.isData3DTexture?wt=Math.floor(Be.depth*wn):wt=1,At=0,Mt=0,Bt=0}$!==null?(le=$.x,oe=$.y,we=$.z):(le=0,oe=0,we=0);let _e=ot.convert(W.format),Yt=ot.convert(W.type),en;W.isData3DTexture?(te.setTexture3D(W,0),en=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(te.setTexture2DArray(W,0),en=z.TEXTURE_2D_ARRAY):(te.setTexture2D(W,0),en=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let Me=z.getParameter(z.UNPACK_ROW_LENGTH),Nn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Fi=z.getParameter(z.UNPACK_SKIP_PIXELS),dn=z.getParameter(z.UNPACK_SKIP_ROWS),Ue=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,At),z.pixelStorei(z.UNPACK_SKIP_ROWS,Mt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Bt);let Se=E.isDataArrayTexture||E.isData3DTexture,Rn=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){let wn=Xt.get(E),qe=Xt.get(W),Pe=Xt.get(wn.__renderTarget),Oi=Xt.get(qe.__renderTarget);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,Pe.__webglFramebuffer),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Ye=0;Ye<wt;Ye++)Se&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,X,Bt+Ye),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(W).__webglTexture,pt,we+Ye)),z.blitFramebuffer(At,Mt,_t,Pt,le,oe,_t,Pt,z.DEPTH_BUFFER_BIT,z.NEAREST);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Xt.has(E)){let wn=Xt.get(E),qe=Xt.get(W);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,Zo),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,Wn);for(let Pe=0;Pe<wt;Pe++)Se?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wn.__webglTexture,X,Bt+Pe):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wn.__webglTexture,X),Rn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,pt,we+Pe):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qe.__webglTexture,pt),X!==0?z.blitFramebuffer(At,Mt,_t,Pt,le,oe,_t,Pt,z.COLOR_BUFFER_BIT,z.NEAREST):Rn?z.copyTexSubImage3D(en,pt,le,oe,we+Pe,At,Mt,_t,Pt):z.copyTexSubImage2D(en,pt,le,oe,At,Mt,_t,Pt);Ut.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(en,pt,le,oe,we,_t,Pt,wt,_e,Yt,Be.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(en,pt,le,oe,we,_t,Pt,wt,_e,Be.data):z.texSubImage3D(en,pt,le,oe,we,_t,Pt,wt,_e,Yt,Be):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,le,oe,_t,Pt,_e,Yt,Be.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,le,oe,Be.width,Be.height,_e,Be.data):z.texSubImage2D(z.TEXTURE_2D,pt,le,oe,_t,Pt,_e,Yt,Be);z.pixelStorei(z.UNPACK_ROW_LENGTH,Me),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Fi),z.pixelStorei(z.UNPACK_SKIP_ROWS,dn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ue),pt===0&&W.generateMipmaps&&z.generateMipmap(en),Ut.unbindTexture()},this.copyTextureToTexture3D=function(E,W,J=null,$=null,X=0){return ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,J,$,X)},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),Ut.unbindTexture()},this.resetState=function(){P=0,L=0,V=null,Ut.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Xe=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),tn=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,S1={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},sp={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function rp(i,t){if(!tn(Xe.bounds,i,t)&&!tn(sp,i,t)||i<10.58&&!tn(sp,i,t)||Xe.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||Xe.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=Xe.bridges.find(s=>tn(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(tn(S1,i,t))return null;let n=Xe.lawns.find(s=>tn(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function es(i,t){let e=Xe.bridges.find(s=>tn(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var hn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function ml(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=hn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var rn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function gl(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=rn;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Us={x:60.39,z:-61.95,r:1.88},He=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Us,columns:Array.from({length:6},(i,t)=>[Us.x+Math.cos(t*Math.PI/3+Math.PI/6)*Us.r,Us.z+Math.sin(t*Math.PI/3+Math.PI/6)*Us.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function Eu(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function xl(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=He;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-Us.x,t-Us.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>Eu(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var op=He.eastGate,Un=Object.freeze({approach:{x0:64.39,x1:68.35,z0:op.z-1.11,z1:op.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Cr=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function _l(i,t){let e=Un,n=e.bridge;if(!Cr(e.bounds,i,t))return Cr(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!Cr(e.approach,e.approach.x1,t))return null;if(Cr(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Cr({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>Eu(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Ns(i,t){let e=Un.bridge;if(!Cr(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var b1=Un.eastGate,lp=94.46,hp=97.42,Tu=-82.52,ap=-64.22,cp=(lp+hp)/2,Fs=Object.freeze({entry:b1,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Tu+.12,z1:ap-.12}],frame:{west:lp,east:hp,north:Tu,south:ap,center:cp,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:cp,z:Tu,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function yl(i,t){let e=Fs;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var ze=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Mn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),Sn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function ns(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let p=Math.sign(o-l);return ze(r-n,r+n,Math.min(l-p*u,o+p*d),Math.max(l-p*u,o+p*d))}let f=Math.sign(r-c);return ze(Math.min(c-f*u,r+f*d),Math.max(c-f*u,r+f*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var vl=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:ze(16.7,48.2,-.68,17.92),gates:[Mn("n",26.92),Mn("e",4.25),Mn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[ze(18.14,23.93,1.3,7.85),ze(35.35,45.55,1.12,3),ze(33.8,45.55,6.35,9.2)],trees:[Sn(20.3,5.08,1),Sn(38.57,2,2),Sn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:ze(19.2,31.72,10,16.62),door:Mn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:ze(36.03,45.51,11.02,16.53),door:Mn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:ze(9.84,40.02,-43.96,-25.34),gates:[Mn("s",18.25),Mn("e",-36.73),Mn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[ze(11.98,15.92,-32.95,-26.96),ze(21.05,28.42,-32.67,-27.14),ze(33,38.67,-34.51,-27.22),ze(27.5,35.86,-42.42,-38.76)],trees:[Sn(13.71,-29.3,3),Sn(26.45,-29.53,0),Sn(35.29,-31.32,2),Sn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:ze(11.53,25.24,-42.35,-34.62),door:Mn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:ze(68.22,93.49,-49.76,-11.72),gates:[Mn("w",-17.44),Mn("w",-36.73),Mn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[ze(70.14,76.37,-48.12,-39.42),ze(79.8,91.74,-47.62,-38.86),ze(69.53,72.19,-32.22,-22.05),ze(80.04,91.09,-18.96,-13.02)],trees:[Sn(72.57,-44.12,1),Sn(87.87,-43.83,0),Sn(70.69,-27.49,4),Sn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:ze(79.03,91.63,-29.82,-20.3),door:Mn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:ze(53.03,100.29,-94.76,-85.35),gates:[Mn("s",54.34),Mn("s",95.94),Mn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[ze(57.28,69.94,-93.47,-90.96),ze(79.25,92.89,-93.47,-90.96),ze(61.35,71.22,-88.16,-86.29),ze(78.81,91.72,-88.16,-86.29)],trees:[Sn(60.32,-92.05,4),Sn(67.59,-92.07,0),Sn(82.57,-92.06,2),Sn(90.03,-92.03,3),Sn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Au=[ns("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),ns("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),ns("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),ns("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),ns("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),ns("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),ns("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),ns("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Ml=Object.freeze({courts:vl,links:Au}),Cu=Object.fromEntries([...vl,...Au,...vl.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),up=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),w1=(i,t,e)=>i==="w"||i==="e"?e:t,dp=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(w1(i,e,n)-t.axis)<1.13;function Sl(i,t){for(let e of Au)if(e.arms.some(n=>tn(n,i,t)))return{id:e.id,surface:"stone"};for(let e of vl){let n=e.bounds;if(tn(n,i,t)){if(up(n,i,t,.32).some(s=>!e.gates.some(r=>dp(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(tn(ze(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!up(r,i,t,.21).every(a=>dp(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>tn(s,i,t))?"grass":"stone"}}}return null}var Rr=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Vo=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Os=2.16,E1=Vo.slice(1).map(([i,t],e)=>{let[n,s]=Vo[e],r=e===0?.34:Os,o=e===Vo.length-2?.34:Os;if(i===n){let c=Math.sign(t-s);return Rr(i-Os,i+Os,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return Rr(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-Os,t+Os)}),T1=Rr(240.13,258.53,-104.05,-91.35),A1=Rr(241.37,257.24,-112.24,-103.98),ai=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),is=Object.freeze({line:Vo,arms:E1,w:Os,court:T1,room:A1,threshold:249.34,lawns:[Rr(241.66,246.31,-101.98,-94.48),Rr(252.03,257.07,-102.72,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],furniture:[{kind:"bed",x:253.94,z:-109.89,w:3.34,d:2.55},{kind:"dinner",x:249.44,z:-109.51,w:1.55,d:.88},{kind:"mirror",x:243.1,z:-110.61,w:1.56,d:.62},{kind:"chest",x:244.52,z:-105.2,w:1.43,d:.69},{kind:"cabinet",x:256.08,z:-106.17,w:.63,d:1.3}],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u0414\u0432\u043E\u0440 \u0443 \u043F\u043E\u043A\u043E\u0435\u0432 \u0428\u0438\u043D \u0425\u0435",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"},gates:[ai("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ai("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ai("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ai("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ai("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ai("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ai("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ai("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ai("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ai("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ai("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",249.34,-104.05,"z",1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Vo,[244.7,-95.12],[249.34,-99.7],[249.34,-104.05],[249.34,-106.5]]});function bl(i,t){let e=is;if(e.arms.some(r=>tn(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.room,s=e.court;return tn(n,i,t)?t>n.z1-.29&&Math.abs(i-e.threshold)>1.05||t<n.z0+.25||i<n.x0+.24||i>n.x1-.27||e.furniture.some(r=>Math.abs(i-r.x)<r.w/2+.11&&Math.abs(t-r.z)<r.d/2+.12)?null:{id:"shinRoom",surface:"stone"}:tn(s,i,t)?t<s.z0+.3&&Math.abs(i-e.threshold)>1.08||t>s.z1-.33&&Math.abs(i-244.7)>1.11||i<s.x0+.24||i>s.x1-.24||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>tn(r,i,t))?"grass":"stone"}:null}function wl(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function fp(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var Ho={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:hn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:hn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:rn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:He.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:He.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Fs.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[Xe.exits.east.x,0,Xe.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[hn.entries.toCourt.x,0,hn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[rn.entry.x,0,rn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[He.entry.x,0,He.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[He.eastGate.x,0,He.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Fs.entry.x,0,Fs.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},C1=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,Ru=rp;var pp=(i,t)=>es(i,t)+Ns(i,t);function Go(i,t){return!!bl(i,t)||!!Sl(i,t)||!!yl(i,t)||!!_l(i,t)||!!xl(i,t)||!!gl(i,t)||!!ml(i,t)||!!Ru(i,t)||Ho.rooms.gallery.walkable.some(e=>C1(e,i,t))}function mp(i,t,e,n,s=()=>!0){return Go(i+e,t)&&s(i+e,t)&&(i+=e),Go(i,t+n)&&s(i,t+n)&&(t+=n),[i,t]}function gp(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,f=null;for(let p=1;p<=s.length;p++){let _=(s[p-1]+s[p])/2,S=p<s.length&&i.some(g=>a(_,d,g))&&!t.some(g=>a(_,d,g));S&&f===null&&(f=s[p-1]),!S&&f!==null&&(o.push({x0:f,x1:s[p-1],z0:l,z1:u}),f=null)}}return o}var xp={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function _p(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<xp.z0||t>xp.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function R1(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ss=(i,t={})=>new bs({color:i,roughness:.84,...t});function Ir(i,t,e,n){let s=new je;return s.setIndex(t),s.setAttribute("position",new ae(i,3)),n&&s.setAttribute("color",new ae(n,3)),s.computeVertexNormals(),new ie(s,e)}function I1(){let i=new _n,t=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],e=[],n=[],s=[],r=36,o=new $t("#f4dec2"),a=new $t("#e57432"),c=new $t("#7f301d"),l=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let p=0;p<t.length;p++)for(let _=0;_<r;_++){let[S,g,m]=t[p],R=_/r*Math.PI*2;e.push(S,Math.cos(R)*g,Math.sin(R)*m);let y=4;for(let[P,L,V,T]of l){let w=Math.atan2(Math.sin(R-L),Math.cos(R-L));y=Math.min(y,Math.hypot((S-P)/V,w/T)+Math.sin(R*7+S*51)*.066+Math.cos(R*4-S*28)*.06)}let v=o.clone().lerp(a,Math.max(0,Math.min(1,(1.05-y)*8))),B=Math.sin(S*193+Math.sin(R*7)*.49)*Math.sin(R*51+S*66);if(v.multiplyScalar(.98+.053*B),S>.19&&S<.25&&Math.cos(R)>.94&&v.lerp(c,.2),s.push(v.r,v.g,v.b),p){let P=(p-1)*r+_,L=(p-1)*r+(_+1)%r;n.push(P,P+r,L,L,P+r,L+r)}}let u=Ir(e,n,ss("#fff",{vertexColors:!0,side:Qe,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),s);i.add(u);let d=ss("#d6a177",{side:Qe,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),f=new _n;f.position.x=-.37,f.add(Ir([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],d)),i.add(f);for(let p of[-1,1]){let _=Ir([.14,-.024,p*.075,-.04,-.055,p*.11,-.16,-.042,p*.235,-.01,-.029,p*.191],[0,1,2,0,2,3],d);i.add(_);let S=new ie(new mi(.016,10,7),ss("#31211d",{roughness:.57}));S.position.set(.248,.038,p*.081),i.add(S)}return i.add(Ir([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],d)),{fish:i,tail:f}}function P1(i,t,e){let n=new _n,s=[],r=[],o=[],a=.21,c=60,l=10,u=new $t(e%2?"#3e623d":"#557747"),d=new $t("#87a36e"),f=new $t("#7d7250"),p=Math.PI*2-a*2;for(let _=0;_<=l;_++)for(let S=0;S<=c;S++){let g=_/l,m=t+a+p*S/c,R=i*g*(.973+Math.cos(S*.39)*.032+Math.sin(S*.11)*.02),y=.004+.012*g*g*Math.sin(S*.25)-.004*g;s.push(Math.cos(m)*R,y,Math.sin(m)*R);let v=u.clone().lerp(f,g**8*.27),B=Math.pow(Math.max(0,Math.cos(S*Math.PI/6+g*.47)),30)*(.4+g*.6);if(v.lerp(d,B*.27+Math.sin(S*.3+g*7)**2*.093),o.push(v.r,v.g,v.b),_&&S){let P=_*(c+1)+S,L=(_-1)*(c+1)+S;r.push(L-1,L,P-1,L,P,P-1)}}return n.add(Ir(s,r,ss("#fff",{vertexColors:!0,side:Qe,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function L1(){let i=new _n,t=new _n,e=ss("#fff",{vertexColors:!0,side:Qe,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),n=ss("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),s=new ie(new mi(.032,17,10),n);s.scale.y=.48,s.position.y=.053,t.add(s);for(let c=0;c<21;c++){let l=c*2.39996,u=.018+.009*(c%3),d=new ie(new mi(.0037,7,5),n);d.scale.y=1.38,d.position.set(Math.sin(l)*u,.067+.004*(c%3),Math.cos(l)*u),t.add(d)}let r=new $t("#f6e5cb"),o=new $t("#d68698"),a=new $t("#e9b69f");for(let[c,l,u,d,f]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let p=[],_=[],S=[];for(let R=0;R<c;R++){let y=f+R/c*Math.PI*2+.046*Math.sin(R*2.3),v=p.length/3,B=Math.cos(y),P=Math.sin(y),L=1+.088*Math.sin(R*2.41);for(let V=0;V<=12;V++){let T=V/12,w=.025+l*T*L,G=u*(.036+.964*Math.sin(Math.PI*T)**.73);for(let Z=0;Z<=6;Z++){let Y=Z/6*2-1,Q=.017+d*T**1.18+Y*Y*.021*Math.sin(T*Math.PI)-.017*Math.pow(T,6);p.push(B*w-P*G*Y,Q,P*w+B*G*Y);let ht=Math.exp(-Y*Y*62)*.07,K=r.clone().lerp(a,(1-T)**3*.52).lerp(o,.06+.4*Math.pow(T,2.1)+Math.abs(Y)**3*.25+ht);if(S.push(K.r,K.g,K.b),V&&Z){let dt=v+V*7+Z,tt=dt-7;_.push(tt-1,tt,dt-1,tt,dt,dt-1)}}}}t.add(Ir(p,_,e,S))}return i.add(t),i}function D1(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new kn(n);o.colorSpace=Oe,o.minFilter=xi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,f],p)=>{let _=new ie(new An(d,f),new ii({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return _.position.set(l,e+.002,u),_.rotation.x=-Math.PI*.5,_.rotation.z=.13*(p-1.42),_.renderOrder=3,i.add(_),_});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function yp(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095,a=new ie(new An(t.x1-t.x0,t.z1-t.z0),ss("#83aab2",{map:e,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(s,o,r),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new ie(new An(t.x1-t.x0,t.z1-t.z0),ss("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(s,-.57,r),c.rotation.x=-Math.PI*.5,c.receiveShadow=n,i.add(c);let l=D1(i,t,o),d=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([S,g,m,R],y)=>{let v=P1(m,R,y);return v.position.set(S,o+.012,g),i.add(v),v}),f=L1();f.position.set(20.24,o+.025,-10.14),i.add(f);let{fish:p,tail:_}=I1();return i.add(p),S=>{let g=S===null,m=S??0,R=R1(m,g);p.position.set(R.x,R.y,R.z),p.rotation.y=R.yaw,_.rotation.y=g?.09:Math.sin(m*.0072)*.34,l(m,g);for(let y=0;y<d.length;y++)d[y].position.y=o+.013+(g?0:Math.sin(m*.0012+y)*.005);f.position.y=o+.026+(g?0:Math.sin(m*.00135+.7)*.006)}}var un=i=>document.getElementById(i),Ni=un("view"),Ui=un("walk"),zs=un("guide"),Hn=un("stick"),Iu=un("portal"),vp=un("enter"),El=matchMedia("(prefers-reduced-motion: reduce)").matches,on;try{on=new fl({canvas:Ni,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{un("unsupported").hidden=!1,un("controls").hidden=!0,un("help").hidden=!0,Hn.style.display="none"}if(on)try{U1()}catch(i){un("unsupported").hidden=!1,un("controls").hidden=!0,un("help").hidden=!0,Hn.style.display="none",console.error(i)}function U1(){let i=new fo;i.background=new $t("#425064"),i.fog=new uo("#425064",.0265);let t=new pn(65,1,.065,70);t.rotation.order="YXZ",on.outputColorSpace=Oe,on.toneMapping=Ac,on.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(on.shadowMap.enabled=!0,on.shadowMap.type=yc);let n=()=>{let h=Ui.clientWidth,x=Ui.clientHeight;!h||!x||(t.aspect=h/x,t.fov=h<x?74:61,t.updateProjectionMatrix(),on.setPixelRatio(Math.min(devicePixelRatio,h<x?1.5:1.55)),on.setSize(h,x,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let x=document.createElement("canvas");x.width=x.height=256;let b=x.getContext("2d");if(h==="wood"){b.fillStyle="#98644d",b.fillRect(0,0,256,256);for(let C=0;C<520;C++){let I=s(C)*256,U=s(C+100)*256;b.strokeStyle=C%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",b.lineWidth=.25+s(C+65)*1.25,b.beginPath(),b.moveTo(I,U),b.bezierCurveTo(I-3,U+50,I+4,U+125,I-1,U+210),b.stroke()}for(let C=0;C<3800;C++)b.fillStyle=C%2?"#25140b0d":"#fff0c20c",b.fillRect(s(C+1e3)*256,s(C+1943)*256,s(C+19)*5+1,s(C+83)*2+1)}else if(h==="stone"){b.fillStyle="#8c8a83",b.fillRect(0,0,256,256);for(let C=0;C<7e3;C++){let I=s(C+583)*.1;b.fillStyle=C%2?"rgba(25,27,34,"+I+")":"rgba(255,235,204,"+I+")";let U=1+s(C+443)*5;b.fillRect(s(C+1e3)*256,s(C+1943)*256,U,U*.77)}for(let C=0;C<14;C++){let I=b.createRadialGradient(s(C+14)*256,s(C+21)*256,0,s(C+14)*256,s(C+21)*256,45);I.addColorStop(0,C%2?"#f7dab821":"#181f2a2a"),I.addColorStop(1,"#71666f00"),b.fillStyle=I,b.fillRect(0,0,256,256)}}else{let C=b.createRadialGradient(128,128,0,128,128,128);C.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),C.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),C.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),b.fillStyle=C,b.fillRect(0,0,256,256)}let A=new kn(x);return A.colorSpace=Oe,A.wrapS=A.wrapT=Zn,A.anisotropy=Math.min(5,on.capabilities.getMaxAnisotropy()),A}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Co,d=0;Ui.dataset.artCount="0";function f(){e&&(on.shadowMap.needsUpdate=!0),Ui.dataset.artCount=String(++d)}function p(h,x,{bump:b=0,repeatX:A=1,repeatY:C=1}={}){return u.load("textures/"+h,I=>{I.colorSpace=Oe,I.wrapS=I.wrapT=Zn,I.repeat.set(A,C),I.anisotropy=Math.min(8,on.capabilities.getMaxAnisotropy());for(let U of x)U.map=I,b>0&&(U.bumpMap=I,U.bumpScale=b),U.needsUpdate=!0;f()},void 0,()=>{})}function _(){let h=document.createElement("canvas");h.width=128,h.height=256;let x=h.getContext("2d"),b=x.createRadialGradient(63,132,5,63,132,132);b.addColorStop(0,"#fff2cb"),b.addColorStop(.44,"#eec18b"),b.addColorStop(.78,"#b27650"),b.addColorStop(1,"#754027"),x.fillStyle=b,x.fillRect(0,0,128,256);for(let C=0;C<3900;C++)x.fillStyle=C%3?"#5e3a221d":"#fff4d818",x.fillRect(s(C+700)*128,s(C+21)*256,.6+s(C+38)*1.3,1+s(C+447)*5);let A=new kn(h);return A.colorSpace=Oe,A.wrapS=Zn,A}let S=document.createElement("canvas");S.width=1024,S.height=512;let g=S.getContext("2d"),m=g.createLinearGradient(0,0,0,512);for(let[h,x]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])m.addColorStop(h,x);g.fillStyle=m,g.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let x=s(h+518)*1024,b=165+s(h+701)*100,A=12+s(h+629)*84,C=g.createRadialGradient(0,0,0,0,0,1);C.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),C.addColorStop(1,"#51596400"),g.save(),g.translate(x,b),g.scale(A,3+s(h+859)*7),g.fillStyle=C,g.fillRect(-1,-1,2,2),g.restore()}let R=new kn(S);R.colorSpace=Oe,R.mapping=_r,i.background=R;let y=(h,x=null,b=.76,A=0,C={})=>new bs({color:h,map:x,roughness:b,metalness:A,...C}),v=y("#d6b3ab",o,.47),B=y("#e0b7a0",o,.54),P=y("#66504a",o,.57),L=y("#d7b092",o,.49),V=y("#58483b",o,.61),T=y("#91735b",o,.59),w=y("#427575",o,.73),G=y("#3d515e",o),Z=y("#748d6a",o,.75),Y=y("#cf9849",null,.51,.32),Q=y("#5d513d",null,.44,.49),ht=y("#c4bcb0",a,.73),K=y("#9f9690",a,.74),dt=y("#8e7770",a,.89),tt=document.createElement("canvas");tt.width=tt.height=512;let mt=tt.getContext("2d");mt.fillStyle="#a5a29a",mt.fillRect(0,0,512,512),mt.globalAlpha=.34,mt.drawImage(a.image,0,0,512,512),mt.globalAlpha=1;for(let h=0;h<24;h++){let x=s(h+307)*512,b=s(h+408)*512,A=22+s(h+587)*65,C=mt.createRadialGradient(x,b,0,x,b,A);C.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),C.addColorStop(1,"#00000000"),mt.fillStyle=C,mt.fillRect(x-A,b-A,A*2,A*2)}for(let h=0;h<4;h++){let x=h*128,b=h%2?128:0;for(let A=-1;A<2;A++){let C=A*256+b,I=h*2+(A+2)%2+2e3;mt.fillStyle=s(I)>.5?"#d9d3c712":"#635f5816",mt.fillRect(C,x,256,128),mt.fillStyle="#46423b34",mt.fillRect(C,x,256,2),mt.fillRect(C,x,2,128),mt.fillStyle="#e7ded124",mt.fillRect(C,x+2,256,1),mt.fillRect(C+2,x,1,128)}}let Et=new kn(tt);Et.colorSpace=Oe,Et.wrapS=Et.wrapT=Zn,Et.anisotropy=Math.min(8,on.capabilities.getMaxAnisotropy());let Wt=y("#c6c1b6",Et,.94),re=y("#bcb7aa",Et,.92),jt=[],st=[];function gt(h,x,b=Wt){let A=new je,C=[];for(let U=0;U<h.length;U+=3)C.push(h[U]/4.24,-h[U+2]/4.24);A.setIndex(x),A.setAttribute("position",new ae(h,3)),A.setAttribute("uv",new ae(C,2)),A.computeVertexNormals();let I=new ie(A,b);I.receiveShadow=e,i.add(I)}function Vt(){let h=[],x=[];for(let b of gp(jt,st)){let A=h.length/3,C=.004;h.push(b.x0,C,b.z0,b.x0,C,b.z1,b.x1,C,b.z0,b.x1,C,b.z1),x.push(A,A+1,A+2,A+1,A+3,A+2)}gt(h,x)}function Tt(h,x){let b=[],A=[];for(let I=0;I<=32;I++){let U=h.x0+(h.x1-h.x0)*I/32,N=(h.z0+h.z1)/2,k=x(U,N)+.032;if(b.push(U,k,h.z0,U,k,h.z1),I){let j=I*2;A.push(j-2,j-1,j,j-1,j+1,j)}}gt(b,A,re)}let Ft=y("#777878",a,.84),ue=y("#777d80",a,.86),Zt=document.createElement("canvas");Zt.width=Zt.height=256;let de=Zt.getContext("2d");de.fillStyle="#46533b",de.fillRect(0,0,256,256);for(let h=0;h<26;h++){let x=s(h+871)*256,b=s(h+187)*256,A=21+s(h+31)*26,C=de.createRadialGradient(x,b,0,x,b,A);C.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),C.addColorStop(1,"#0000"),de.fillStyle=C,de.fillRect(x-A,b-A,A*2,A*2)}for(let h=0;h<3600;h++){let x=s(h+100)*256,b=s(h+1387)*256;de.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],de.lineWidth=.6+s(h+57)*.8,de.beginPath(),de.moveTo(x,b),de.lineTo(x+s(h+11)*3-1.6,b+s(h+576)*3.9),de.stroke()}let Ee=new kn(Zt);Ee.colorSpace=Oe,Ee.wrapS=Ee.wrapT=Zn,Ee.repeat.set(3.1,2.4),Ee.anisotropy=Math.min(5,on.capabilities.getMaxAnisotropy());let ne=y("#aab78e",Ee,1),z=_(),We=y("#b9a184",z,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:z}),xe=y("#e9c78e",z,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:z}),fe=y("#f3d9b8",null,.52,.09),Ut=y("#f4d0a6",null,.62,.08),Qt=y("#e5b97c",null,.53,.13);p("lacquer.webp",[v,B,L],{bump:.02}),p("stone.webp",[ht,K],{bump:.019}),p("plaster.webp",[dt],{bump:.014}),p("filigree.webp",[fe,Qt,Ut],{bump:.01});let Xt=y("#843a2b",null,.88),te=y("#813d42",o,.88),ce=y("#af8852",null,.62,.18),D=y("#343e46",null,.83),M=y("#6e6445",null,.79),q=new Ki(1,1,1),rt=new Tn(1,1,1,16),at=new mi(1,16,10),nt=new An(1,1),Ot=new Tn(.226,.315,1,6),xt=new Tn(.245,.224,1,6),Lt=new Tn(.208,.177,.455,6),zt=[],ut=[],Rt=[],Jt=[],qt=[];function ot(h,x,b,A,C,I,U,N=0,k=q,j=0,ct=0){zt.push({x:h,y:x,z:b,w:A,h:C,d:I,m:U,rot:N,g:k,rx:j,rz:ct})}function F(...h){ot(...h)}function O(h,x,b,A,C,I,U="y"){ot(h,x,b,A,C,A,I,0,rt,U==="z"?Math.PI/2:0,U==="x"?Math.PI/2:0)}function yt(h,x,b){let[A,C,I]=h;return[A+Math.cos(I)*x+Math.sin(I)*b,C-Math.sin(I)*x+Math.cos(I)*b]}function et(h,x,b,A,C,I,U,N,k=0){let[j,ct]=yt(h,x,A);F(j,b,ct,C,I,U,N,h[2]+k)}function It(h,x,b,A,C,I,U=0){let N=new ie(new To(A,C,5,20),I);return N.position.set(h,x,b),N.rotation.y=U,i.add(N),N}function ft(h,x,b,A,C,I=!1,U=1,N=0){let k=new ii({map:C,transparent:!0,opacity:I?.37:.56,color:I?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...I?{blending:xr}:{}}),j=new ie(nt,k);j.position.set(h,x,b),j.rotation.x=-Math.PI/2,j.rotation.z=N,j.scale.set(A*U,A,1),j.renderOrder=I?2:1,i.add(j)}function it(h,x,b=4.03){F(h,.119,x,.66,.23,.66,K),F(h,.255,x,.57,.1,.57,ht),O(h,.385,x,.268,.17,Q),O(h,2.1,x,.223,3.54,v),O(h,3.78,x,.238,.14,L),F(h,3.98,x,.67,.26,.67,B);for(let[A,C,I]of[[.78,4.12,w],[.63,4.23,Z],[.87,4.32,P]])F(h,C,x,A,.12,A,I);ft(h,.014,x,1.42,l),O(h,.422,x,.252,.04,Y),O(h,3.719,x,.253,.034,Y);for(let A of[.552,3.64]){let C=new ie(new Tn(.226,.226,.143,23,1,!0),fe);C.position.set(h,A,x),i.add(C)}}function bt(h,x,b,A,C=!0){let I=Math.min(.072,x*.092,b*.095),U=I*.72;C&&et(h,0,A+b/2,.055,x,b,.05,We);for(let k of[A,A+b])et(h,0,k,0,x+I,.072,.097,P),et(h,0,k,-.054,x-I,.012,.014,Qt);for(let k of[-1,1])et(h,k*x*.5,A+b*.5,0,I,b,.096,L),et(h,k*x*.5,A+b*.5,-.053,I*.19,b-.07,.014,Qt);let N=x>1.75?7:x>1.04?5:3;for(let k=1;k<=N;k++){let j=x*(k/(N+1)-.5);et(h,j,A+b*.5,0,U*.58,b-.066,.059,L)}for(let k of[.205,.795])et(h,0,A+b*k,-.013,x-I,U*.7,.091,P)}function Gt(h,x,b){let C=b*.77;O(h,3.88,x,.015,.55,Q),ot(h,3.14+.3,x,1,.125,1,P,.26,Ot),ot(h,3.14-.265,x,.91,.086,.91,P,.26,xt);let I=new ie(Lt,xe.clone());I.position.set(h,3.14,x),I.rotation.y=.26,i.add(I),ut.push([I,C]),ot(h,3.14+.215,x,1.02,.049,1.02,ce,.26,xt),ot(h,3.14-.224,x,.87,.037,.87,ce,.26,xt);for(let N=0;N<6;N++){let k=N*Math.PI/3+.26;O(h+Math.sin(k)*.214,3.14,x+Math.cos(k)*.214,.014,.47,L)}O(h,3.14+.39,x,.065,.09,ce),O(h,3.14-.34,x,.052,.09,ce),O(h,3.14-.43,x,.034,.14,Xt),O(h,3.14-.545,x,.031,.13,te),O(h,3.14-.625,x,.023,.079,ce);let U=new ie(new An(1.09,1.09),new ii({map:c,transparent:!0,opacity:.27,blending:xr,depthWrite:!1}));U.position.set(h,3.14,x),i.add(U),ut.push([U,C,!0]),ft(h-.12,.022,x,3.72,c,!0,.86)}function be(h,x,b,A=!1){for(let[C,I,U]of[[3.89,.13,Y],[4.01,.26,P],[4.17,.102,w],[4.26,.085,Z],[4.39,.2,v]])F(h,C,x,A?b:I,.1,A?I:b,U);for(let C of[-1,1]){let I=C*.137;F(h+(A?0:I),4.082,x+(A?I:0),A?b-.16:.035,.194,A?.035:b-.16,fe),F(h+(A?0:I*1.12),4.225,x+(A?I*1.12:0),A?b-.16:.022,.048,A?.022:b-.16,Qt)}}function ye(h,{open:x=!1,outer:b=!1}={}){let A=Tl(h[0],h[1]),C=b?v:L;for(let I of[-1,1])et(h,I*1.41,1.77,0,.2,3.54,.34,C),et(h,I*1.41,.2,0,.37,.31,.39,K);if(et(h,0,3.38,0,3.03,.22,.41,C),et(h,0,3.54,0,3.26,.145,.49,Y),et(h,0,3.71,0,3.3,.155,.48,w),et(h,0,.065,0,2.64,.12,.43,T),A){qo(h,A);return}if(x){for(let I of[-1,1]){et(h,I*1.31,1.54,.56,.11,3.05,.96,v);for(let U of[.4,1.08,2.28,2.9])et(h,I*1.31,U,.56,.14,.045,1.01,L)}return}for(let I of[-1,1]){et(h,I*.67,.988,0,1.28,1.77,.16,v),et(h,I*.67,1.06,-.1,.96,.96,.09,P),et(h,I*.67,1.06,-.164,.83,.8,.045,fe);for(let j of[-1,1])et(h,I*.67,1.06+j*.407,-.196,.86,.021,.022,Y);let U=yt(h,I*.67,0);bt([...U,h[2]],1.18,1.25,1.89,!0);let[N,k]=yt(h,I*.205,-.13);et(h,I*.205,1.32,-.098,.18,.19,.04,Y),It(N,1.28,k,.07,.014,Q,h[2])}}F(0,-.17,-2.61,4.52,.27,24.76,Ft),F(5.22,-.171,-12.95,10.48,.27,4.57,Ft),jt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),F(-2.27,.005,-2.64,.13,.025,24.5,ue),F(2.27,.005,-.59,.13,.025,20.56,ue),F(4.1,.005,-15.19,12.76,.025,.13,ue),F(6.34,.005,-10.71,8.2,.025,.13,ue);let an=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of an)it(-2.2,h),h>=-9.08&&it(2.2,h);it(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])it(h,-15.18),h>2.2&&it(h,-10.73);for(let h=0;h<an.length-1;h++){let x=(an[h]+an[h+1])/2,b=an[h]-an[h+1];if(F(-2.32,1.88,x,.19,3.7,b,dt),F(-2.31,4.082,x,.2,.727,b,P),F(-2.19,.47,x,.11,.73,b-.19,v),F(-2.15,.85,x,.13,.1,b-.28,L),bt([-2.16,x,-Math.PI/2],b-.62,1.88,1.04,!0),F(-2.086,3.112,x,.077,.32,b-.37,fe),F(-2.082,3.289,x,.067,.039,b-.34,Y),ft(-.65,.018,x+.035,3.1,c,!0,1.06,.08),be(-2.16,x,b),x>-10.4){be(2.16,x,b),F(2.21,.5,x,.22,.11,b-.3,L),F(2.21,.14,x,.22,.12,b-.28,K);for(let A=-2;A<=2;A++)F(2.21,.34,x+A*.44,.078,.34,.085,P)}}for(let h of[-15.21,-10.73]){let x=h<-14?2.16:2.28,b=10.14;for(let A=0;A<3;A++){let C=x+(b-x)*A/3,I=x+(b-x)*(A+1)/3,U=(C+I)/2,N=I-C;if(be(U,h,N,!0),h<-14)F(U,1.9,h,N,3.72,.17,dt),F(U,.44,h,N-.2,.72,.15,v),bt([U,h+.17,Math.PI],N-.58,1.78,1.04,!0);else{F(U,.51,h,N-.24,.12,.24,L),F(U,.12,h,N-.27,.12,.22,K);for(let k=-2;k<=2;k++)F(U+k*.43,.33,h,.083,.32,.083,P)}}}F(0,1.84,-15.22,4.51,3.68,.22,dt),bt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),F(0,4.054,-15.16,4.51,.79,.18,P),F(0,3.814,-15.03,4.22,.216,.104,fe),F(0,3.971,-14.99,4.43,.04,.06,Y);for(let h of[-1,1])F(h*1.8,1.67,9.47,.94,3.34,.2,v),F(h*1.43,1.65,10.1,.19,3.3,1.34,L);F(0,3.9,9.47,4.51,1.46,.2,P),F(0,-.074,10.16,2.88,.15,1.52,Ft),F(0,3.33,10.16,2.88,.17,1.52,L),F(0,1.64,10.94,2.89,3.31,.16,P),bt([0,10.79,0],2.42,1.78,1.03,!0);let bn=[],Bs=y("#474954",o,.88),yi=y("#4b2824",o,.79),ci=y("#534a41",null,.59,.16),ks=y("#a7836f",null,.91),Vs=y("#846650",null,.91),Pr=y("#261d1e",null,.93),rs=new Tn(.91,.7,1,7),Wo=new Tn(.79,1,1,9),os=new Set;function Xo(h,x){let[b,A]=yt(h,x*1.93,h[3]*.71),C=[b,A,h[2]+(h[3]<0?Math.PI:0)],I=(N,k,j,ct,lt,vt,Dt)=>et(C,N,k,j,ct,lt,vt,Dt),U=(N,k,j,ct,lt,vt,Dt,Kt=at,kt=0,Nt=0)=>{let[ge,Ce]=yt(C,N,j);ot(ge,k,Ce,ct,lt,vt,Dt,C[2],Kt,kt,Nt)};for(let N of[-1,1])I(N*.105,.042,.032,.136,.075,.237,Q),U(N*.105,.114,.055,.076,.092,.139,Bs),U(N*.108,.199,-.026,.061,.14,.066,Q);I(-.117,.295,0,.123,.064,.148,ce),I(.117,.295,0,.123,.064,.148,ce),U(0,.64,-.006,.288,.68,.193,Bs,rs),U(0,1.08,-.012,.33,.52,.201,yi,rs);for(let N=0;N<6;N++)for(let k of[-.178,.175]){let j=.891+N*.068,ct=.266+.012*N;I(0,j,k,ct,.049,.044,N%2?ci:yi);for(let lt of[-1,1])I(lt*ct*.34,j,k+Math.sign(k)*.027,.023,.024,.016,ce)}for(let N of[-1,1])U(N*.192,1.25,-.004,.113,.139,.151,yi),U(N*.216,1.254,.064,.088,.072,.089,ci),U(N*.202,1.025,.06,.094,.212,.086,Bs,at,0,N*.26),U(N*.109,.848,.178,.043,.066,.059,ks);I(0,.871,.035,.347,.091,.315,yi),I(0,.876,.199,.092,.057,.032,ce),U(0,1.357,.004,.064,.074,.061,Vs),U(0,1.515,.03,.106,.133,.105,ks),U(0,1.48,.112,.032,.049,.036,Vs);for(let N of[-1,1])U(N*.107,1.512,.031,.023,.037,.026,Vs),I(N*.041,1.537,.126,.026,.008,.013,Pr);return U(0,1.616,.023,.116,.112,.114,Pr),U(0,1.658,.025,.129,.125,.125,yi,Wo),I(0,1.611,.042,.26,.034,.251,Q),U(0,1.733,.024,.047,.065,.044,yi),I(0,1.65,.145,.041,.046,.017,ce),[b,A]}function qo(h,x){if(os.has(x.id))return;os.add(x.id);let b={...x,x:h[0],z:h[1]},A=new _n,C=[],I=[];A.position.set(b.x,0,b.z),A.rotation.y=h[2],i.add(A);let U=(N,k,j,ct,lt,vt,Dt,Kt)=>{let kt=new ie(q,Kt);kt.position.set(k,j,ct),kt.scale.set(lt,vt,Dt),kt.castShadow=!1,kt.receiveShadow=e,N.add(kt)};for(let N of[-1,1]){let k=new _n;k.position.x=N*1.28,A.add(k),C.push({pivot:k,side:N});let j=-N*.64;U(k,j,1.657,0,1.267,2.994,.119,v);for(let ct of[-1,1]){let lt=ct*.068;U(k,j,1,lt,1.046,1.015,.026,L),U(k,j,2.43,lt,1.046,1.007,.026,L);for(let vt of[1.5,1.69,2.92])U(k,j,vt,lt,1.206,.047,.081,P);for(let vt of[-1,1])U(k,j+vt*.503,2.43,lt,.031,1.02,.051,Qt),U(k,j+vt*.491,1,lt,.025,.99,.047,T);for(let vt of[-.31,0,.31])U(k,j+vt,2.43,lt,.031,.896,.051,P);U(k,-N*1.03,1.387,lt,.126,.163,.052,ce),U(k,-N*1.036,1.347,ct*.107,.059,.071,.047,Q)}}for(let N of x.pair?[-1,1]:[1])I.push(Xo([...h,x.guardSide],N));bn.push({gate:b,angle:h[2],hinges:C,guards:I,open:0,waiting:!1,swing:1})}function Tl(h,x){return is.gates.find(b=>Math.hypot(h-b.x,x-b.z)<.15)}function Yo(h,x,b,A=!1){for(let C of bn){let I=wl(h,x,C.gate,C.waiting),U=I.near||!I.clear&&C.open>.55;if(U&&!C.waiting&&C.open<.02){let N=(h-C.gate.x)*Math.sin(C.angle)+(x-C.gate.z)*Math.cos(C.angle);C.swing=C.gate.id==="cabinet"||N<=0?1:-1}C.waiting=U,C.open=fp(C.open,U,b,El||A);for(let{pivot:N,side:k}of C.hinges)N.rotation.y=k*C.swing*C.open*Math.PI*.5}}function Al(h,x){return bn.every(b=>{let A=b.gate,C=wl(h,x,A);return(A.id==="cross"||A.id==="screen")&&Math.abs(C.along)<.19&&Math.abs(C.cross)>1.23&&Math.abs(C.cross)<is.w+.06?!1:(b.open>=.78||C.clear)&&b.guards.every(([U,N])=>Math.hypot(h-U,x-N)>.27)})}ye([0,9.3,0]),ye([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])Gt(-.1,h,h+8);Gt(4.3,-12.95,6),Gt(8.35,-12.95,7);let Cl=y("#625e57",o,.86),Zo=y("#536a69",o,.86);function Wn(h,x,b,A,C,I=!1){if(A<.33||C<.44)return;let U=(k,j,ct,lt,vt,Dt,Kt=0)=>F(h+(I?j:k),b+Kt,x+(I?k:j),I?vt:lt,ct,I?lt:vt,Dt);U(0,0,.048,C*.64,A,Cl);for(let k of[-1,1])U(k*C*.33,0,.071,.085,A,Zo,-.014),U(k*C*.371,0,.094,.035,A,Qt,-.022);let N=Math.max(1,Math.floor(A/2.8));for(let k=0;k<N;k++){let j=(k+.5)*A/N-A*.5;U(0,j,.088,C*.71,.175,P,-.017),U(0,j,.096,C*.59,.047,Zo,-.021)}}F(0,4.56,-2.66,4.7,.26,24.8,P),F(6.26,4.56,-12.95,8.1,.26,4.6,P),Wn(0,-2.57,4.404,23.72,4.4),Wn(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let x=9.18-.714*h;F(0,4.35,x,4.66,.136,.105,h%4===0?w:T),h%4===0&&F(0,4.22,x,4.68,.07,.25,P)}for(let h=0;h<12;h++){let x=2.24+h*.707;F(x,4.35,-12.95,.1,.133,4.64,h%4===0?w:T),h%4===0&&F(x,4.24,-12.95,.19,.09,4.56,P)}let E=y("#737d81",a);p("stone.webp",[E],{bump:.012,repeatX:8,repeatY:8}),F(6.8,-.52,3.6,8.9,.61,20.5,E),F(6.77,-.534,-8.7,8.91,.54,4.35,E);let W=y("#aeaa9b",a,.61),J=y("#686c6c",a,.8),$=document.createElement("canvas");$.width=256,$.height=128;let X=$.getContext("2d"),pt=X.createLinearGradient(0,0,256,128);pt.addColorStop(0,"#1c3032"),pt.addColorStop(.52,"#304448"),pt.addColorStop(1,"#243c40"),X.fillStyle=pt,X.fillRect(0,0,256,128);for(let h=0;h<320;h++){let x=s(h+4)*256,b=s(h+25)*128,A=6+s(h+378)*26;X.strokeStyle=h%4?"#99bbc115":"#e7d4a924",X.lineWidth=.25+s(h+51)*.65,X.beginPath(),X.moveTo(x,b),X.quadraticCurveTo(x+A*.6,b+1.6,x+A,b-.47),X.stroke()}let _t=new kn($);_t.colorSpace=Oe,_t.wrapS=_t.wrapT=Zn,_t.repeat.set(2.2,1.8);let Pt=y("#92acb2",_t,.34,.11,{emissive:"#233538",emissiveIntensity:.28}),wt=(h,x,b,A)=>F((h.x0+h.x1)*.5,x,(h.z0+h.z1)*.5,h.x1-h.x0,b,h.z1-h.z0,A),At=Xe.bounds,Mt=Xe.pool,Bt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...Bt,x1:Mt.x0},{...Bt,x0:Mt.x1},{x0:Mt.x0,x1:Mt.x1,z0:Bt.z0,z1:Mt.z0},{x0:Mt.x0,x1:Mt.x1,z0:Mt.z1,z1:Bt.z1}])wt(h,-.34,.34,E);jt.push(At),st.push(Mt,...Xe.lawns);for(let h of Xe.lawns)wt(h,-.045,.106,ne);let le=yp(i,Mt,_t,{lit:e}),oe=y("#c0b9ab",a,.77),we=y("#928773",a,.83),Be=y("#a1865f",a,.71,.13),_e=y("#8b7c65",a,.89),Yt=new Tn(.093,.099,1,16),en=new mi(1,8,6);function Me(h,x,b,A){ot(h,x,b,.99,.029,.99,_e,0,Yt,Math.PI/2),ot(h,x,b+A*.021,.027,.03,.023,Be,0,at);for(let C=0;C<5;C++){let I=C*Math.PI*2/5;ot(h+Math.cos(I)*.045,x+Math.sin(I)*.045,b+A*.022,.028,.015,.016,Be,0,en,0,I)}}let Nn=new Tn(.071,.109,1,6),Fi=new Tn(.087,.054,1,8);function dn(h,x,b,A,{bridge:C=!1,height:I=.43,finish:U=()=>0}={}){let N=b-h,k=A-x,j=Math.hypot(N,k);if(j<.075)return;let ct=-Math.atan2(k,N),lt=N/j,vt=k/j,Dt=C?.5:.65,Kt=Math.max(1,Math.round(j/Dt)),kt=j/Kt,Nt=(I-.119)/.311,ge=Ce=>.119+(Ce-.119)*Nt;for(let Ce=0;Ce<Kt;Ce++){let Ve=(Ce+.5)*kt,Je=h+Ve*lt,$e=x+Ve*vt,Kn=U(Je,$e),th=C?Math.atan2(U(Je+.015,$e)-U(Je-.015,$e),.03):0;ot(Je,Kn+I,$e,kt+(C?.012:.003),.101,.129,oe,ct,q,0,th),ot(Je,Kn+I-.067,$e,kt-.009,.035,.109,we,ct,q,0,th),ot(Je,Kn+.119,$e,kt-.011,.059,.139,W,ct,q,0,th);for(let Wp of[-1,1]){let rd=Ve+Wp*kt*.24,ma=h+rd*lt,ga=x+rd*vt,eh=U(ma,ga);ot(ma,eh+ge(.204),ga,.98,.131*Nt,.98,oe,ct,Nn),ot(ma,eh+ge(.284),ga,1,.088*Nt,1,we,ct,Fi),F(ma,eh+ge(.352),ga,.111,.075*Nt,.111,W,ct)}}for(let Ce of[0,j]){let Ve=h+Ce*lt,Je=x+Ce*vt,$e=U(Ve,Je);F(Ve,$e+.096,Je,.24,.14,.24,W,ct),F(Ve,$e+I*.56,Je,.183,I*.76,.183,oe,ct),F(Ve,$e+I+.032,Je,.235,.079,.235,we,ct),ot(Ve,$e+I+.113,Je,.106,.074,.106,oe,ct,at)}}let Ue=Xe.bridges[0],Se=(Ue.z0+Ue.z1)/2,Rn=Ue.z1-Ue.z0;for(let h of[Mt.x0,Mt.x1]){let x=(Mt.z0+Mt.z1)/2,b=Mt.z1-Mt.z0,A=h===Mt.x0?.062:-.062;F(h,-.258,x,.29,.61,b+.13,J),F(h,.056,x,.291,.113,b+.18,W),F(h,.118,x,.326,.047,b+.18,we);for(let[C,I]of[[Mt.z0+.2,Ue.z0-.43],[Ue.z1+.39,-10.51],[-9.21,Mt.z1-.21]])dn(h+A,C,h+A,I)}for(let h of[Mt.z0,Mt.z1]){let x=(Mt.x0+Mt.x1)*.5,b=Mt.x1-Mt.x0,A=h===Mt.z0?.073:-.073;F(x,-.258,h,b,.6,.24,J),F(x,.057,h,b-.19,.112,.29,W),F(x,.116,h,b-.23,.047,.31,we),dn(Mt.x0+.24,h+A,Mt.x1-.24,h+A)}Tt(Ue,es);let wn=21,qe=(Ue.x1-Ue.x0)/wn;for(let h=0;h<wn;h++){let x=Ue.x0+(h+.5)*qe,b=es(x,Se),A=Math.atan2(es(x+.01,Se)-es(x-.01,Se),.02);ot(x,b-.209,Se,qe+.022,.362,Rn+.3,J,0,q,0,A);for(let C of[Ue.z0-.155,Ue.z1+.155])ot(x,b-.062,C,qe-.013,.173,.129,h%4?W:oe,0,q,0,A),ot(x,b+.028,C,qe+.004,.044,.159,we,0,q,0,A),h%3===1&&Me(x,b-.033,C+(C>Se?.071:-.071),C>Se?1:-1)}for(let h of[Ue.z0-.106,Ue.z1+.106]){let x=A=>es(A,Se),b=[Ue.x0+.05,Ue.x0+1.5,(Ue.x0+Ue.x1)*.5,Ue.x1-1.5,Ue.x1-.05];dn(b[0],h,b.at(-1),h,{bridge:!0,height:.69,finish:x});for(let A of b.slice(1,-1)){let C=x(A);F(A,C+.379,h,.162,.757,.206,oe),F(A,C+.749,h,.224,.098,.253,we),ot(A,C+.831,h,.122,.109,.122,oe,0,at)}}function Pe(h,x,b,A){F(h,-.05,x,b+.6,.42,A+.75,K),F(h,1.53,x,b,2.7,A,dt);let C=x+A/2+.065;for(let U=-Math.floor(b/2);U<=Math.floor(b/2);U+=2)F(h+U,1.43,C,.15,2.63,.18,v),bt([h+U+.82,C,Math.PI],1.28,1.71,.76,!0);let I=Math.atan2(1.06,A/2);for(let U of[-1,1])ot(h,3.34,x+U*A*.26,b+.85,.16,Math.hypot(A/2,1.06)+.65,D,0,q,U*I),F(h,2.83,x+U*(A/2+.35),b+.94,.16,.17,M);F(h,3.91,x,b+.46,.17,.15,M)}let Oi=document.createElement("canvas");Oi.width=512,Oi.height=128;let Ye=Oi.getContext("2d");Ye.fillStyle="#938e80",Ye.fillRect(0,0,512,128),Ye.globalAlpha=.38,Ye.drawImage(a.image,0,0,512,128),Ye.globalAlpha=1;for(let h=0;h<2;h++){let x=h*64,b=h*64;for(let A=-1;A<4;A++){let C=A*128+b;Ye.fillStyle=A%3?"#615b5015":"#e0d7b921",Ye.fillRect(C,x,128,64),Ye.fillStyle="#504b413e",Ye.fillRect(C,x,128,2),Ye.fillRect(C,x,2,64),Ye.fillStyle="#d5cec01f",Ye.fillRect(C+2,x,1,64)}}let Lr=new kn(Oi);Lr.colorSpace=Oe,Lr.wrapS=Lr.wrapT=Zn,Lr.anisotropy=Math.min(8,on.capabilities.getMaxAnisotropy());let Mp=y("#ada99e",Lr,.94,0,{side:Qe}),Jo=[],Pu=[],Lu=[];function Sp(h,x,b,A){for(let C of[-1,1]){let I=C*.218,U=.035,N=.375,k=b*.5,j=Jo.length/3,ct=A?h-k:x-k,lt=ct+b;A?Jo.push(ct,U,x+I,lt,U,x+I,ct,N,x+I,lt,N,x+I):Jo.push(h+I,U,ct,h+I,U,lt,h+I,N,ct,h+I,N,lt),Pu.push(ct/2.86,0,lt/2.86,0,ct/2.86,1,lt/2.86,1),Lu.push(j,j+1,j+2,j+2,j+1,j+3)}}function bp(){let h=new je;h.setIndex(Lu),h.setAttribute("position",new ae(Jo,3)),h.setAttribute("uv",new ae(Pu,2)),h.computeVertexNormals();let x=new ie(h,Mp);x.receiveShadow=e,i.add(x)}function Du(h,x,b,A){if(b<.08)return;let C=(U,N,k,j,ct,lt)=>F(h+(A?U:0),N,x+(A?0:U),A?k:ct,j,A?ct:k,lt);C(0,.202,b,.4,.408,K),Sp(h,x,b,A),C(0,.415,b,.087,.445,W),C(0,2.38,b,.051,.365,L),C(0,2.528,b+.035,.073,.485,T);for(let U of[-1,1])F(h+(A?0:U*.255),2.581,x+(A?U*.255:0),A?b+.04:.14,.07,A?.14:b+.04,M);let I=Math.floor(b/3.25);for(let U=1;U<=I;U++)C((U/(I+1)-.5)*b,.21,.115,.38,.451,W)}function Le(h,x,b){let A=(x+b)/2,C=b-x;F(h,1.18,A,.29,2.52,C,dt),Du(h,A,C,!1),F(h,2.52,A,.53,.17,C+.12,D),F(h-.13,2.43,A,.17,.061,C+.1,M)}function Ae(h,x,b){let A=(x+b)/2,C=b-x;F(A,1.18,h,C,2.52,.29,dt),Du(A,h,C,!0),F(A,2.52,h,C+.12,.17,.53,D),F(A,2.42,h+.13,C+.1,.058,.17,M)}let Dr=Xe.exits.east,Ur=Xe.exits.south,$o=Xe.exits.north;Le(At.x1+.3,At.z0,Dr.z-1.42),Le(At.x1+.3,Dr.z+1.42,At.z1),Ae(At.z1-.24,At.x0,Ur.x-1.42),Ae(At.z1-.24,Ur.x+1.42,At.x1+.34),Ae(At.z0-.23,At.x0,$o.x-1.42),Ae(At.z0-.23,$o.x+1.42,At.x1+.34),Le(At.x0+.225,At.z0,-14.91),Le(At.x0+.225,-10.97,At.z1);function Ze(h,x,b,A=!1){let C=[h,x,b];ye(C,{outer:!0,open:A});let I=Math.cos(b),U=-Math.sin(b);for(let N of[-1,1])it(h+N*1.76*I,x+N*1.76*U,4.03);for(let N=-2;N<=2;N++){let k=N*.22;et(C,0,4.512-Math.abs(N)*.123,k,4.31+Math.abs(N)*.14,.122,.277,D)}et(C,0,4.67,0,4.48,.082,.15,M),et(C,0,4.09,0,4.1,.15,.916,w)}Ze(At.x1+.26,Dr.z,Math.PI/2,!0),Ze(Ur.x,At.z1-.17,0,Ur.open),Ze($o.x,At.z0-.16,Math.PI,$o.open);let vi=[At.x1+.26,Dr.z,Math.PI/2],Ko=y("#a78350",null,.61,.29),wp=y("#4e382c",o,.69);et(vi,0,3.98,-.53,2.038,.78,.145,wp),et(vi,0,3.982,-.61,1.77,.753,.032,Ut);for(let h of[3.59,4.37])et(vi,0,h,-.608,2.11,.039,.096,Ko);for(let h of[-1,1]){let x=h*1.196;et(vi,x,3.945,-.57,.246,.63,.089,v),et(vi,x,4.31,-.567,.332,.07,.155,Ko),et(vi,h*1.56,4.22,-.427,.294,.13,.28,w),et(vi,h*1.56,4.13,-.431,.225,.06,.237,Ko),et(vi,h*1.57,3.65,-.396,.401,.12,.27,L)}for(let h=0;h<12;h++){let x=(h-5.5)*.291;et(vi,x,4.315,-.654,.093,.083,.05,[w,Ko,T][h%3])}let Rl=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,x,b]of e?Rl:[Rl[0],Rl[3]]){let A=new Io("#ffbb78",b,5.6,2);A.position.set(h,1.71,x),i.add(A),ft(h+.38,.012,x,1.24,l,!1,.73,.11)}let Ep=new Ss(1,1),Tp=y("#4e5441",a,.99),Ap=y("#5c584c",a,.96);for(let h of Xe.trees){for(let x=0;x<7;x++){let b=x*2.399+h.variant*.58,A=.14+s(x+h.variant*27)*.11,C=h.x+Math.cos(b)*A,I=h.z+Math.sin(b)*A;ot(C,.038,I,.093+s(x+19)*.043,.071+s(x+10)*.055,.084,x%3?Ap:Tp,b,Ep,.16,.22)}ft(h.x,.019,h.z,2.14,l,!1,.67,.34)}function as(h,x){F(h,.076,x,.39,.14,.38,K),F(h,.19,x,.36,.15,.35,W),F(h,.29,x,.28,.1,.27,K),O(h,.79,x,.092,1.11,P),O(h,.362,x,.115,.097,ce),O(h,1.276,x,.121,.092,L),O(h,1.324,x,.15,.063,ce),ot(h,1.354,x,.86,.075,.86,P,.26,xt),ot(h,1.555,x,.85,.82,.85,xe,.26,Lt);for(let b=0;b<6;b++){let A=b*Math.PI/3+.26;O(h+Math.sin(A)*.178,1.56,x+Math.cos(A)*.178,.012,.38,P)}ot(h,1.777,x,.96,.092,.96,ce,.26,xt),ot(h,1.854,x,1.1,.139,1.1,D,.26,Ot),O(h,1.961,x,.051,.075,ce),ft(h,.028,x,3.63,c,!0,.77)}for(let[h,x]of Xe.posts)as(h,x);let En=hn.bounds,Il=En.x1+.19,Pl=En.z0-.18,Ll=En.z1+.18;function In(h,x,b,A,C=!1){let I=x===A,U=I?b-h:A-x,N=(h+b)*.5,k=(x+A)*.5;F(N,1.9,k,I?U:.185,3.8,I?.185:U,dt),F(N,.49,k,I?U:.214,.78,I?.214:U,P),F(N,.91,k,I?U:.227,.084,I?.227:U,L);let j=Math.max(1,Math.floor(U/1.13));if(U>.39)for(let ct=0;ct<j;ct++)for(let lt of[-.118,.118]){let vt=((ct+.5)/j-.5)*U,Dt=U/j-.091;F(N+(I?vt:lt),.47,k+(I?lt:vt),I?Dt:.043,.47,I?.043:Dt,L),F(N+(I?vt:lt*1.22),.47,k+(I?lt*1.22:vt),I?Dt-.068:.018,.36,I?.018:Dt-.068,P)}for(let ct of[3.51,3.65,3.87])F(N,ct,k,I?U:.22,.075,I?.22:U,ct===3.65?fe:L);if(!C)for(let[ct,lt]of[[.23,1],[.77,-1]]){let vt=I?h+U*ct:h,Dt=I?x:x+U*ct,Kt=Math.min(1.05,U*.36);F(vt,2.035,Dt,I?Kt:.226,1.35,I?.226:Kt,P);let kt=I?[vt,Dt+.173,Math.PI]:[vt+.173,Dt,-Math.PI/2],Nt=I?[vt,Dt-.173,0]:[vt-.173,Dt,Math.PI/2];bt(kt,Kt-.11,1.29,1.39,!0),bt(Nt,Kt-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])In(...h);function cs(h,x,b,A){let C=N=>Array.from(new Set(h.flatMap(k=>[k[N+"0"],k[N+"1"]]))).sort((k,j)=>k-j),I=C("x"),U=C("z");for(let N=1;N<I.length;N++)for(let k=1;k<U.length;k++){let[j,ct,lt,vt]=[I[N-1],I[N],U[k-1],U[k]],Dt=(j+ct)*.5,Kt=(lt+vt)*.5;h.some(kt=>tn(kt,Dt,Kt))&&wt({x0:j,x1:ct,z0:lt,z1:vt},x,b,A)}}let Uu=hn.approach.slice(0,4);jt.push(...hn.approach),cs(Uu,4.14,.28,P),Wn(37.22,-12.95,4.017,4.77,2.45,!0),Wn(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let x=0;x<8;x++){let b=34.55+(h+.5)*1.01,A=-19.12+(x+.5)*1;if(!Uu.some(I=>tn(I,b,A)))continue;F(b,4,A,1.02,.105,.17,(x+h)%4===0?v:T)}for(let[h,x,b]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])Gt(h,x,b);jt.push(En),st.push(...hn.lawns);for(let h of hn.lawns)wt(h,-.045,.106,ne);Le(En.x0-.16,En.z0,-18.8),Le(En.x0-.16,-16.08,En.z1),Ze(En.x0-.13,hn.entries.toCourt.z,Math.PI/2,!0);let Nr=hn.exits.east,Dl=hn.exits.north,jo=hn.exits.south;Le(Il,En.z0,Nr.z-1.42),Le(Il,Nr.z+1.42,En.z1),Ae(Pl,En.x0,Dl.x-1.42),Ae(Pl,Dl.x+1.42,En.x1+.19),Ae(Ll,En.x0,jo.x-1.42),Ae(Ll,jo.x+1.42,En.x1+.19),Ze(Il,Nr.z,Math.PI/2,Nr.open),Ze(Dl.x,Pl,Math.PI,!0),Ze(jo.x,Ll,0,jo.open),Pe(47.22,-28.54,8.63,3.71),Pe(60.35,-4.75,6.65,3.66);for(let[h,x]of hn.posts)as(h,x);let Fn=rn.bounds,Qo=rn.northGate,ta=rn.eastGate,Ul=Fn.z0-.18,Nl=Fn.z1+.18,Fl=Fn.x1+.18,Ol=Fn.x0-.15,Fr=54.34,Nu=52.92,Fu=55.76;jt.push(...rn.approach),cs(rn.approach,4.18,.24,P),Wn(Fr,-28.05,4.061,5.27,2.67);for(let h of[Nu,Fu])In(h,-31,h,-24.83);for(let h=0;h<6;h++){let x=-30.61+h*1.03;F(Fr,4.03,x,2.91,.132,.179,h%2?T:w)}Gt(Fr,-28.16,18),jt.push(Fn),st.push(...rn.lawns);for(let h of rn.lawns)wt(h,-.045,.106,ne);Ae(Nl,Fn.x0,Nu),Ae(Nl,Fu,Fn.x1),Ze(Fr,Nl,Math.PI,!0),Ae(Ul,Fn.x0,Qo.x-1.42),Ae(Ul,Qo.x+1.42,Fn.x1),Le(Fl,Fn.z0,ta.z-1.42),Le(Fl,ta.z+1.42,Fn.z1),Ze(Qo.x,Ul,Math.PI,!0),Ze(Fl,ta.z,Math.PI/2,ta.open);let zl=rn.westGate;Le(Ol,Fn.z0,zl.z-1.42),Le(Ol,zl.z+1.42,Fn.z1),Ze(Ol,zl.z,-Math.PI/2,!0);for(let h=0;h<rn.arcade.length;h++){let x=rn.arcade[h];if(it(46.1,x,3.81),it(47.24,x,3.81),rn.arcade[h+1]-x<2.1){let b=x+.98;be(46.14,b,1.96),F(46.64,4.35,b,1.73,.27,2,P),F(46.64,4.52,b,2.06,.17,2.05,D)}}Pe(47.47,-47.33,8.95,3.92),Pe(60.49,-48.16,8.48,3.89);for(let[h,x]of rn.posts)as(h,x);let Ne=He.bounds,mn=He.pond,Or=He.northGate,Gs=He.eastGate,ea=He.entry.x,Ou=52.88,zu=55.8;jt.push(...He.approach),cs(He.approach,4.23,.23,P),Wn(ea,-48.46,4.114,6.37,2.63);for(let h of[Ou,zu])In(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let x=-50.94+h*1.03;F(ea,4.07,x,2.87,.135,.178,h%3?T:w)}Gt(ea,-48.23,21),Ae(Ne.z1+.15,Ne.x0,Ou),Ae(Ne.z1+.15,zu,Ne.x1),Ze(ea,Ne.z1+.114,Math.PI,!0),Ae(Ne.z0-.18,Ne.x0,Or.x-1.42),Ae(Ne.z0-.18,Or.x+1.42,Ne.x1+.19),Le(Ne.x1+.18,Ne.z0,Gs.z-1.42),Le(Ne.x1+.18,Gs.z+1.42,Ne.z1),Le(Ne.x0-.16,Ne.z0,Ne.z1),Ze(Or.x,Ne.z0-.18,Math.PI,Or.open),Ze(Ne.x1+.18,Gs.z,Math.PI/2,Gs.open);let ls=new pr;ls.moveTo(Ne.x0,-Ne.z0),ls.lineTo(Ne.x1,-Ne.z0),ls.lineTo(Ne.x1,-Ne.z1),ls.lineTo(Ne.x0,-Ne.z1),ls.closePath();let Bu=new vs;Bu.absellipse(mn.x,-mn.z,mn.rx+.08,mn.rz+.08,0,Math.PI*2,!0),ls.holes.push(Bu);let ku=new Eo(ls,42),na=ku.attributes.uv;for(let h=0;h<na.count;h++)na.setXY(h,na.getX(h)*.12,na.getY(h)*.12);let ia=new ie(ku,ne);ia.rotation.x=-Math.PI*.5,ia.position.y=.008,ia.receiveShadow=e,i.add(ia);let sa=new ie(new xo(1,72),Pt);sa.rotation.x=-Math.PI*.5,sa.position.set(mn.x,-.093,mn.z),sa.scale.set(mn.rx+.034,mn.rz+.034,1),i.add(sa);for(let h=0;h<56;h++){let x=h/56*Math.PI*2,b=(h+1)/56*Math.PI*2,A=mn.x+Math.cos(x)*(mn.rx+.105),C=mn.x+Math.cos(b)*(mn.rx+.105),I=mn.z+Math.sin(x)*(mn.rz+.105),U=mn.z+Math.sin(b)*(mn.rz+.105),N=Math.hypot(C-A,U-I);F((A+C)*.5,-.049,(I+U)*.5,N+.019,.175,.165,h%5===0?K:W,-Math.atan2(U-I,C-A))}let Cp=y("#c0bcab",Et,.94,0,{side:Qe});function Vu(h){for(let x of h.paths){let b=[],A=[],C=[];for(let N=0;N<x.length;N++){let[k,j]=x[N],[ct,lt]=x[Math.max(0,N-1)],[vt,Dt]=x[Math.min(x.length-1,N+1)],Kt=Math.hypot(vt-ct,Dt-lt),kt=h.pathHalfWidth;for(let Nt of[-1,1]){let ge=k+(Dt-lt)/Kt*kt*Nt,Ce=j-(vt-ct)/Kt*kt*Nt;b.push(ge,.026,Ce),A.push(ge/4.24,-Ce/4.24)}if(N>0){let Nt=N*2;C.push(Nt-2,Nt-1,Nt,Nt,Nt-1,Nt+1)}}let I=new je;I.setIndex(C),I.setAttribute("position",new ae(b,3)),I.setAttribute("uv",new ae(A,2)),I.computeVertexNormals();let U=new ie(I,Cp);U.receiveShadow=e,i.add(U)}}Vu(He);let Bl=He.pavilion,kl=Bl.x,Vl=Bl.z,zi=(h,x,b,A,C)=>{let I=new ie(new Tn(x,b,A,6),C);I.rotation.y=Math.PI/6,I.position.set(kl,h,Vl),I.castShadow=e,I.receiveShadow=e,i.add(I)};zi(-.04,2.38,2.41,.1,W),zi(.01,2.35,2.39,.06,K);for(let[h,x]of Bl.columns)it(h,x);zi(4.24,2.61,2.62,.16,fe),zi(4.38,2.86,2.89,.12,M),zi(4.55,2.98,3.12,.213,D),zi(4.89,2.35,2.98,.49,D),zi(5.34,1.08,2.36,.41,D),zi(5.62,.4,1.08,.22,M),O(kl,5.88,Vl,.115,.39,Y),Gt(kl,Vl,26);for(let[h,x]of He.lamps)as(h,x);let Gu=new Ss(1,1);for(let[h,x]of He.rocks.entries())ot(x.x,x.h*.34,x.z,x.r,x.h*.67,x.r*.77,h%2?K:W,h*.86,Gu,.19,.28);Pe(48.05,-75.25,8.8,4),Pe(60.16,-75.14,8.9,3.85);let fn=Un.bounds,Rp=Un.approach,Fe=Un.water,Xn=Un.bridge,Hs=fn.x0-.16,hs=fn.x1+.18,zr=Gs.z;jt.push(Rp);for(let h of[zr-1.41,zr+1.41])Ae(h,Gs.x,Hs);Le(Hs,fn.z0,zr-1.42),Le(Hs,zr+1.42,fn.z1),Ze(Hs,zr,Math.PI/2,!0),Ae(fn.z0-.16,Hs,hs),Ae(fn.z1+.16,Hs,hs);let li=Un.eastGate;Le(hs,fn.z0,li.z-1.42),Le(hs,li.z+1.42,fn.z1);let ra=(h,x,b,A)=>F((h+x)/2,-.019,(b+A)/2,x-h,.052,A-b,ne);ra(fn.x0,Fe.x0,fn.z0,fn.z1),ra(Fe.x1,fn.x1,fn.z0,fn.z1),ra(Fe.x0,Fe.x1,fn.z0,Fe.z0),ra(Fe.x0,Fe.x1,Fe.z1,fn.z1);let Gl=new ie(new An(Fe.x1-Fe.x0,Fe.z1-Fe.z0),Pt);Gl.rotation.x=-Math.PI*.5,Gl.position.set((Fe.x0+Fe.x1)/2,-.115,(Fe.z0+Fe.z1)/2),i.add(Gl);for(let h of[Fe.x0,Fe.x1])for(let[x,b]of[[Fe.z0,Xn.z0],[Xn.z1,Fe.z1]]){let A=Math.ceil((b-x)/.76),C=(b-x)/A;for(let I=0;I<A;I++)F(h,-.045,x+(I+.5)*C,.2,.18,C-.013,I%4?W:K)}for(let h of[Fe.z0,Fe.z1])F((Fe.x0+Fe.x1)/2,-.045,h,Fe.x1-Fe.x0,.18,.2,W);Vu(Un),Tt(Xn,Ns);let oa=(Xn.z0+Xn.z1)/2,Ip=Xn.z1-Xn.z0,Hl=18,Wl=(Xn.x1-Xn.x0)/Hl;for(let h=0;h<Hl;h++){let x=Xn.x0+(h+.5)*Wl,b=Ns(x,oa),A=Math.atan2(Ns(x+.01,oa)-Ns(x-.01,oa),.02);F(x,b-.18,oa,Wl+.016,.31,Ip+.21,K,0,q,0,A);for(let C of[Xn.z0-.077,Xn.z1+.077])F(x,b+.27,C,Wl+.012,.113,.126,W,0,q,0,A),(h%4===0||h===Hl-1)&&F(x,b+.143,C,.123,.36,.15,K)}for(let[h,x]of Un.lamps)as(h,x);for(let[h,x]of Un.rocks.entries())ot(x.x,x.h*.39,x.z,x.r,x.h*.71,x.r*.85,h%2?K:W,h*.86,Gu,.19,.28);let On=Fs,Ht=On.frame;Ze(hs,li.z,Math.PI/2,li.open),jt.push(...On.arms);let Pp=[{x0:li.x-.14,x1:Ht.west+.02,z0:Ht.neckNorth-.18,z1:Ht.neckSouth+.2},{x0:Ht.west-.18,x1:Ht.east+.2,z0:Ht.north-.14,z1:Ht.south+.17}];cs(Pp,4.52,.23,P),In(li.x,Ht.neckNorth,Ht.west,Ht.neckNorth),In(li.x,Ht.neckSouth,Ht.west,Ht.neckSouth),Ae(Ht.south,Ht.west,Ht.east),Le(Ht.east,Ht.north,Ht.south);let aa=Ht.south-Ht.north,ca=(Ht.north+Ht.south)/2;F(Ht.east,3.54,ca,.265,1.96,aa,dt),F(Ht.east-.155,3.94,ca,.128,.21,aa,P),F(Ht.east-.18,3.86,ca,.07,.042,aa,Qt),F(Ht.east-.16,2.77,ca,.08,.102,aa,L);for(let h=0;h<On.bays.length;h++){let x=On.bays[h];it(Ht.west,x),h&&be(Ht.west,(x+On.bays[h-1])/2,x-On.bays[h-1]);let b=[Ht.east-.14,x,Math.PI/2];et(b,0,1.52,.143,1.72,1.79,.154,P),bt(b,1.58,1.27,1.03,!0)}let la=Ht.west+.03,Lp=[[Ht.north,Ht.neckNorth],[Ht.neckSouth,Ht.south]];for(let[h,x]of Lp){if(x-h<.25)continue;let b=(h+x)*.5,A=x-h;F(la,.143,b,.38,.28,A,K),F(la,.8,b,.225,.129,A,L),F(la,.34,b,.19,.09,A,P);let C=Math.floor(A/.47);for(let I=0;I<C;I++)F(la,.57,h+(I+.5)*A/C,.1,.46,.104,I%5===0?v:L)}for(let h=0;h<15;h++){let x=Ht.north+.54+h*1.22;F(Ht.center,4.21,x,3.54,.15,.143,h%3?T:w)}for(let[h,x]of On.lanterns.entries())Gt(Ht.center,x,31+h);Gt(91.37,li.z,30);let Xl=Ht.south-Ht.north+.52,ha=(Ht.north+Ht.south)/2;for(let h of[-1,1]){let x=Ht.center+h*1.03;ot(x,4.91,ha,2.24,.19,Xl,D,0,q,0,-h*.345),F(Ht.center+h*2.087,4.57,ha,.108,.13,Xl+.07,M),F(91.91,4.64,li.z+h*1.72,4.95,.15,.16,D)}F(Ht.center,5.25,ha,.198,.16,Xl+.2,M),Wn(Ht.center,ha,4.343,Ht.south-Ht.north-.49,Ht.east-Ht.west-.19),Ae(Ht.north,Ht.west-.05,On.end.x-1.42),Ae(Ht.north,On.end.x+1.42,Ht.east+.05),Ze(On.end.x,On.end.z,Math.PI,On.end.open),F(92.1,-.07,-74.7,5.32,.14,14.95,ne),Le(hs,Ht.north,fn.z0-.16),Ae(Ht.north,hs,Ht.west-.04),Pe(106.6,-86.86,7.4,4.1);let Hu=[];function ql(h,x,{room:b=!1}={}){for(let[A,C,I,U,N]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let k=x.filter(lt=>lt.side===A).sort((lt,vt)=>lt.axis-vt.axis),j=(lt,vt)=>{if(!(vt-lt<.025))if(b){N==="z"?In(lt,C,vt,C):In(C,lt,C,vt);let Dt=N==="z",Kt=(lt+vt)*.5;F(Dt?Kt:C,3.98,Dt?C:Kt,Dt?vt-lt:.204,.4,Dt?.204:vt-lt,P),F(Dt?Kt:C,4.11,Dt?C:Kt,Dt?vt-lt:.234,.046,Dt?.234:vt-lt,Qt)}else N==="z"?Ae(C,lt,vt):Le(C,lt,vt)},ct=I;for(let lt of k){j(ct,Math.max(I,lt.axis-1.42)),ct=lt.axis+1.42;let vt=N==="z"?lt.axis:C,Dt=N==="z"?C:lt.axis,Kt=A==="n"?Math.PI:A==="s"?0:A==="e"?Math.PI/2:-Math.PI/2;lt.skip||Ze(vt,Dt,Kt,lt.open),lt.open||Hu.push({x:vt,z:Dt,text:lt.label})}j(ct,U)}}function Dp(h){jt.push(...h.arms),cs(h.arms,4.32,.22,P);let x=[...new Set(h.arms.flatMap(N=>[N.x0,N.x1]))].sort((N,k)=>N-k),b=[...new Set(h.arms.flatMap(N=>[N.z0,N.z1]))].sort((N,k)=>N-k),A=(N,k)=>h.arms.some(j=>N>j.x0&&N<j.x1&&k>j.z0&&k<j.z1),C=(N,k,j)=>[0,h.line.length-1].some(ct=>{let[lt,vt]=h.line[ct],[Dt,Kt]=h.line[ct?ct-1:1];return j==="z"?Dt===lt&&Math.abs(k-vt)<.6&&Math.abs(N-lt)<=h.w:Kt===vt&&Math.abs(N-lt)<.6&&Math.abs(k-vt)<=h.w}),I=(N,k,j)=>{if(C((k+j)/2,N,"z"))return;let ct=Math.ceil((j-k)/4.3);for(let lt=0;lt<ct;lt++)In(k+(j-k)*lt/ct,N,k+(j-k)*(lt+1)/ct,N)},U=(N,k,j)=>{if(C(N,(k+j)/2,"x"))return;let ct=Math.ceil((j-k)/4.3);for(let lt=0;lt<ct;lt++)In(N,k+(j-k)*lt/ct,N,k+(j-k)*(lt+1)/ct)};for(let N of x)for(let k=1;k<b.length;k++){let j=b[k-1],ct=b[k],lt=(j+ct)/2;A(N-.008,lt)!==A(N+.008,lt)&&U(N,j,ct)}for(let N of b)for(let k=1;k<x.length;k++){let j=x[k-1],ct=x[k],lt=(j+ct)/2;A(lt,N-.008)!==A(lt,N+.008)&&I(N,j,ct)}for(let N=1;N<h.line.length;N++){let[k,j]=h.line[N-1],[ct,lt]=h.line[N],vt=Math.hypot(k-ct,j-lt),Dt=Math.max(1,Math.floor(vt/1.3));for(let kt=0;kt<Dt;kt++){let Nt=(kt+.5)/Dt,ge=k+(ct-k)*Nt,Ce=j+(lt-j)*Nt;F(ge,4.14,Ce,k===ct?h.w*2+.12:.17,.14,k===ct?.17:h.w*2+.12,kt%3===0?w:T)}vt>1.4&&Wn((k+ct)/2,(j+lt)/2,4.192,vt-.39,h.w*2-.21,k!==ct);let Kt=Math.max(1,Math.floor(vt/5.6));for(let kt=0;kt<Kt;kt++){let Nt=(kt+.5)/Kt;Gt(k+(ct-k)*Nt,j+(lt-j)*Nt,40+N+kt)}}}let Wu=y("#53624f",o,.83),Yl=y("#765354",o,.87),Up=y("#aa865f",o,.91);function Np(h){let{x,z:b,w:A,d:C,kind:I}=h;if(I==="bookWall"){F(x,1.05,b,A,1.98,.081,P);for(let U of[-1,0,1])F(x+U*(A*.5-.056),1.01,b,.114,2,C+.06,L);for(let U of[.21,.59,1,1.43,1.89])if(F(x,U,b,A,.071,C+.16,L),U<1.6)for(let N=0;N<11;N++){let k=x-A*.435+N*A*.086,j=.165+N*7%5*.021;F(k,U+.04+j*.5,b+C*.13,.16+N%4*.025,j,C*.7,[We,Z,L,w][(N+Math.round(U*8))%4])}}else if(I==="rack"){F(x,1.08,b,A,.16,C,P),F(x,2.01,b,A+.12,.14,C+.1,L);for(let U of[-1,1])F(x,1.02,b+U*(C-.11)*.5,A,2.03,.12,P);for(let U of[.23,.61,1.05,1.51])F(x,U,b,A,.072,C,L);for(let U=0;U<8;U++){let N=b-C*.36+U*C*.103;F(x,.84+U%2*.025,N,A*.68,.32,.115,[We,w,L][U%3]),F(x,1.27+U%3*.035,N,A*.6,.29,.135,[We,Z,L][U%3])}}else if(I==="chest")F(x,.33,b,A,.64,C,P),F(x,.68,b,A+.07,.11,C+.07,L),F(x,.41,b+C*.52,A*.16,.12,.038,Y);else if(I==="bed"){F(x,.23,b,A,.39,C,P),F(x,.46,b,A-.19,.2,C-.17,Wu),F(x-.55,.6,b+.03,A*.64,.12,C*.83,Yl);for(let U of[-1,1])for(let N of[-1,1])F(x+U*(A*.5-.07),1.25,b+N*(C*.5-.07),.13,2.5,.13,L);F(x,2.49,b,A+.13,.14,C+.13,L),F(x-A*.46,1.49,b,.08,1.81,C-.02,Xt)}else if(I==="screen"){F(x,.12,b,A+.2,.19,C+.23,P),F(x,1.06,b,A,1.65,C,L);for(let U=-1;U<=1;U++)bt([x+U*A/3,b+C*.55,Math.PI],A/3-.17,1.25,.44,!0)}else{let U=I==="bench"?.46:.76;F(x,U,b,A+.065,.12,C+.065,L);for(let N of[-1,1])for(let k of[-1,1])F(x+N*A*.37,U*.48,b+k*C*.34,.13,U*.98,.13,P);I==="table"&&(F(x+.37,U+.086,b+.04,.73,.041,.33,We),F(x-.67,U+.095,b-.053,.26,.115,.23,Q))}}function Fp(h){let x=h.bounds,b=(x.x0+x.x1)/2,A=(x.z0+x.z1)/2,C=x.x1-x.x0,I=x.z1-x.z0;ql(x,[h.door],{room:!0}),F(b,4.28,A,C+.66,.28,I+.51,P),F(b,4.41,A,C+.98,.16,I+.83,w);for(let U of[-1,1]){let N=(I+1.16)*.5;ot(b,4.93,A+U*N*.48,C+1.36,.19,N+.24,D,0,q,U*.26,0),F(b,4.56,A+U*(N+.08),C+1.44,.14,.12,M)}F(b,5.29,A,C+1.53,.145,.16,M),Wn(b,A,4.123,C-.57,I-.4,!0);for(let U=x.x0+.95;U<x.x1-.4;U+=1.36)F(U,4.03,A,.145,.15,I+.3,T);for(let U of[b-C*.23,b+C*.23])Gt(U,A,Math.round(U)%31);if(h.style!=="guard"){let U=h.style==="private"||h.style==="reading"?Wu:Yl;F(b,.004,A,C*.53,.032,I*.54,Up),F(b,.018,A,C*.53-.2,.022,I*.54-.2,U)}for(let U of h.furniture)Np(U)}for(let h of Ml.links)Dp(h);for(let h of Ml.courts){let x=h.bounds;jt.push(x),st.push(...h.lawns);for(let b of h.lawns)wt(b,-.045,.106,ne);ql(x,h.gates);for(let[b,A]of h.lamps)as(b,A);for(let b of h.rooms)Fp(b)}let Te=is,Xu=y("#564739",a,.91),Op=y("#6d554b",o,.83);function zp(){jt.push(...Te.arms),cs(Te.arms,4.33,.231,P);let h=[];for(let I of Te.arms)h.push({x0:I.x0-11.1,x1:I.x1+11.1,z0:I.z0-9.4,z1:I.z1+9.4});cs(h,-.188,.164,Xu),Ae(-30.63,120.4,232.3),Ae(-10.35,120.4,234),Le(234,-81.4,-30.6),Le(255.12,-80.4,-30.4),Le(120.41,-29.6,-24.8),Ae(-41.12,97.32,114.3),Pe(132.03,-33.95,9.12,4.85),Pe(154.7,-34.86,12.5,5.1),Pe(187.14,-34.7,11.8,5),Pe(218.83,-7.42,12.1,4.9),Pe(260.96,-58.63,9.5,4.9),Pe(228.4,-69.3,10.3,5.5);let x=[...new Set(Te.arms.flatMap(I=>[I.x0,I.x1]))].sort((I,U)=>I-U),b=[...new Set(Te.arms.flatMap(I=>[I.z0,I.z1]))].sort((I,U)=>I-U),A=(I,U)=>Te.arms.some(N=>I>N.x0&&I<N.x1&&U>N.z0&&U<N.z1);function C(I,U,N,k){let j=U-I,ct=(I+U)*.5;if(j<.015||!k&&Math.abs(N-Te.line[0][0])<.52&&Math.abs(ct-Te.line[0][1])<=Te.w||k&&Math.abs(N-Te.line.at(-1)[1])<.62&&Math.abs(ct-Te.line.at(-1)[0])<=Te.w)return;F(k?ct:N,.68,k?N:ct,k?j:.2,1.37,k?.2:j,dt),F(k?ct:N,.158,k?N:ct,k?j:.3,.3,k?.3:j,Xu),F(k?ct:N,1.376,k?N:ct,k?j:.33,.12,k?.33:j,oe);let lt=Math.max(1,Math.ceil(j/3.62)),vt=j/lt;for(let Dt=0;Dt<lt;Dt++){let Kt=I+(Dt+.5)*vt,kt=k?Kt:N,Nt=k?N:Kt;F(kt,.21,Nt,.34,.34,.35,W),O(kt,2.07,Nt,.132,3.54,v),F(kt,3.96,Nt,.47,.23,.47,Op),F(kt,4.103,Nt,.53,.105,.52,w)}F(k?ct:N,4.09,k?N:ct,k?j:.24,.23,k?.24:j,L),F(k?ct:N,4.263,k?N:ct,k?j+.07:.52,.112,k?.52:j+.07,D)}for(let I of x)for(let U=1;U<b.length;U++){let N=b[U-1],k=b[U],j=(N+k)*.5;A(I-.008,j)!==A(I+.008,j)&&C(N,k,I,!1)}for(let I of b)for(let U=1;U<x.length;U++){let N=x[U-1],k=x[U],j=(N+k)*.5;A(j,I-.008)!==A(j,I+.008)&&C(N,k,I,!0)}for(let I=1;I<Te.line.length;I++){let[U,N]=Te.line[I-1],[k,j]=Te.line[I],ct=Math.hypot(k-U,j-N),lt=Math.max(1,Math.ceil(ct/2.42));for(let Dt=0;Dt<lt;Dt++){let Kt=(Dt+.5)/lt,kt=U+(k-U)*Kt,Nt=N+(j-N)*Kt;F(kt,4.16,Nt,U===k?Te.w*2+.18:.128,.133,U===k?.128:Te.w*2+.18,Dt%3?T:w)}let vt=Math.max(1,Math.round(ct/8.1));for(let Dt=0;Dt<vt;Dt++){let Kt=(Dt+.5)/vt;Gt(U+(k-U)*Kt,N+(j-N)*Kt,60+I*7+Dt)}}for(let I of Te.gates.filter(U=>U.id==="cross"||U.id==="screen")){I.axis==="x"?(Le(I.x,I.z-Te.w,I.z-1.42),Le(I.x,I.z+1.42,I.z+Te.w)):(Ae(I.z,I.x-Te.w,I.x-1.42),Ae(I.z,I.x+1.42,I.x+Te.w)),Ze(I.x,I.z,I.axis==="x"?Math.PI/2:Math.PI,!0);let U=[I.x,I.z,I.axis==="x"?Math.PI/2:Math.PI];et(U,0,3.94,-.49,1.87,.3,.103,P),et(U,0,3.78,-.56,1.91,.039,.096,Qt)}}function Bp(){let h=Te.court,x=Te.room,b=Te.threshold;jt.push(h,x),st.push(...Te.lawns);for(let kt of Te.lawns)wt(kt,-.045,.106,ne);ql(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:b,open:!0,skip:!0}]);for(let[kt,Nt]of Te.posts)as(kt,Nt);let A=(x.z0+x.z1)/2,C=(x.x0+x.x1)/2,I=x.x1-x.x0,U=x.z1-x.z0,N=-110.57;In(x.x0,x.z0,x.x1,x.z0,!0),In(x.x0,x.z0,x.x0,x.z1,!0),In(x.x0,x.z1,b-1.42,x.z1,!0),In(b+1.42,x.z1,x.x1,x.z1,!0);for(let[kt,Nt]of[[x.z0,N-.58],[N+.58,x.z1]])In(x.x1,kt,x.x1,Nt,!0);F(x.x1,.63,N,.229,1.26,1.16,dt),F(x.x1,3.266,N,.214,1.068,1.16,dt),F(x.x1-.12,1.26,N,.33,.13,1.29,W),bt([x.x1-.118,N,Math.PI/2],1.13,1.44,1.32,!0);for(let kt of[x.z0,x.z1])F(C,3.994,kt,I,.426,.203,P),F(C,4.11,kt,I,.044,.247,T);for(let kt of[x.x0,x.x1])F(kt,3.994,A,.204,.426,U,P),F(kt,4.11,A,.243,.044,U,T);F(C,4.29,A,I+.52,.3,U+.51,P),Wn(C,A,4.12,I-.66,U-.39,!0);for(let kt of[-1,1])ot(C,4.88,A+kt*U*.26,I+.98,.2,U*.54+.5,D,0,q,kt*.27,0);F(C,5.25,A,I+1.04,.16,.17,M),Ze(b,Te.gates.at(-1).z,0,!0),Gt(b,-108.22,53);let k=y("#8f7a68",o,.88),j=y("#bcb0a0",null,.92,0,{transparent:!0,opacity:.32,depthWrite:!1,side:Qe}),ct=y("#d6d3bc",null,.53,.03),lt=y("#ebe1c5",null,.85),vt=y("#825742",null,.91),Dt=y("#705b46",null,.6),Kt=y("#9da497",null,.61,.27);for(let kt of Te.furniture){let{x:Nt,z:ge,w:Ce,d:Ve}=kt;if(kt.kind==="bed"){F(Nt,.21,ge,Ce,.4,Ve,P),F(Nt,.45,ge,Ce-.19,.18,Ve-.16,k),F(Nt-.45,.557,ge+.05,Ce*.63,.075,Ve*.88,Yl);for(let $e of[-1,1])for(let Kn of[-1,1])F(Nt+$e*(Ce*.5-.06),1.2,ge+Kn*(Ve*.5-.057),.112,2.4,.113,L);F(Nt,2.41,ge,Ce+.14,.13,Ve+.13,L);let Je=new ie(new An(Ce-.12,1.81),j);Je.position.set(Nt,1.46,ge-Ve*.48),i.add(Je);for(let $e of[-1,1]){let Kn=new ie(new An(Ve*.94,1.81),j);Kn.position.set(Nt+$e*Ce*.49,1.46,ge),Kn.rotation.y=Math.PI/2,i.add(Kn)}}else if(kt.kind==="mirror")F(Nt,.43,ge,Ce,.78,Ve,P),F(Nt,.86,ge,Ce+.07,.096,Ve+.06,L),ot(Nt,1.303,ge-.08,.37,.398,.039,ce,0,at),ot(Nt,1.303,ge-.053,.312,.335,.04,Kt,0,at),F(Nt+.47,.968,ge+.045,.29,.135,.271,L),F(Nt-.51,.966,ge+.12,.18,.124,.177,ct);else if(kt.kind==="dinner"){F(Nt,.72,ge,Ce,.105,Ve,L);for(let Je of[-1,1])for(let $e of[-1,1])F(Nt+Je*Ce*.383,.37,ge+$e*Ve*.386,.111,.68,.111,P);for(let[Je,$e,Kn]of[[-.4,0,lt],[.1,-.08,vt],[.414,.135,lt]])ot(Nt+Je,.807,ge+$e,.18,.073,.18,ct,0,xt),ot(Nt+Je,.848,ge+$e,.112,.046,.114,Kn,0,at);O(Nt+.571,.86,ge-.24,.075,.132,Dt),ot(Nt+.571,.964,ge-.24,.09,.056,.09,ct,0,at)}else F(Nt,.34,ge,Ce,.63,Ve,P),F(Nt,.67,ge,Ce+.047,.1,Ve+.046,L),F(Nt,.4,ge+Ve*.52,.112,.083,.035,ce)}}zp(),Bp(),Vt(),bp();let Zl=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>y(h,null,1)),kp=new Ss(1,1),qu=V.clone();function Br(h,x,b){Rt.push([h,x,b]),O(h,1.2,x,.115,2.64,qu);for(let A=0;A<6;A++){let C=A*2.39+b,I=h+Math.cos(C)*(.75+.43*s(A+10)),U=x+Math.sin(C)*(.59+.45*s(A+117)),N=2.42+s(A+1)*1.25,k=new H(h,1.66+s(A+35)*.7,x),j=new H(I,N,U),ct=j.clone().sub(k),lt=new ie(rt,V);lt.position.copy(k.clone().addScaledVector(ct,.5)),lt.scale.set(.047,ct.length(),.047),lt.quaternion.setFromUnitVectors(new H(0,1,0),ct.normalize()),i.add(lt),Jt.push(lt);for(let vt=0;vt<20;vt++){let Dt=vt*2.39,Kt=.22+s(vt+A*37+b*9)*.58,kt=I+Math.sin(Dt)*Kt,Nt=U+Math.cos(Dt)*Kt,ge=N+s(vt+72+A*59)*.62-.29;ot(kt,ge,Nt,.22+s(vt+52)*.28,.16+s(vt+73)*.2,.26+s(vt+624)*.16,Zl[(b+A+vt)%Zl.length],Dt,kp)}}}Br(92.11,-73.72,1),Br(92.04,-79.24,2),Br(5.54,4.9,0),Br(5.67,-3,1);for(let h of[...Xe.trees,...hn.trees,...rn.trees,...He.trees,...Un.trees,...Ml.courts.flatMap(x=>x.trees),...is.trees])Br(h.x,h.z,h.variant);for(let[h,x]of[[5.49,-3],[5.54,4.9]])F(h,-.11,x,1.88,.18,1.63,K),F(h,-.016,x,1.6,.07,1.35,Z);i.add(new Ro("#b8bfd5","#755641",1.21),new Lo("#c4aa8d",.25));let Mi=new Ts("#a3bedf",1.08);if(Mi.position.set(5,12,2),Mi.target.position.set(0,0,-3),i.add(Mi,Mi.target),e){Mi.castShadow=!0;let h=Mi.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Mi.shadow.mapSize.set(1024,1024),Mi.shadow.bias=-15e-5,Mi.shadow.normalBias=.026,on.shadowMap.autoUpdate=!1,on.shadowMap.needsUpdate=!0}let Yu=new Ts("#ffc284",1.06);Yu.position.set(-5,5,9),i.add(Yu);let Zu=new Ts("#ffad62",.53);Zu.position.set(1,2,-14),i.add(Zu);let ua=new Map;for(let h of zt){let x=h.g.id+"-"+h.m.id;ua.has(x)||ua.set(x,[]),ua.get(x).push(h)}let kr=new ln;for(let h of ua.values()){let x=new mo(h[0].g,h[0].m,h.length);h.forEach((b,A)=>{kr.position.set(b.x,b.y,b.z),kr.rotation.set(b.rx,b.rot,b.rz),kr.scale.set(b.w,b.h,b.d),kr.updateMatrix(),x.setMatrixAt(A,kr.matrix)}),x.instanceMatrix.needsUpdate=!0,x.computeBoundingSphere(),i.add(x),e&&(x.castShadow=x.material!==E&&x.material!==Ft,x.receiveShadow=!0),(Zl.includes(x.material)||x.material===qu)&&qt.push(x)}let Ju=[];u.load("textures/pine.webp",h=>{h.colorSpace=Oe,h.anisotropy=Math.min(5,on.capabilities.getMaxAnisotropy());let x=new ii({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:Qe,toneMapped:!1});for(let[b,A,C]of Rt){let I=3.63+C%3*.22,U=h.image.width/h.image.height,N=new ie(nt,x);N.position.set(b,I*.5-.045,A),N.scale.set(I*U*(C%2?-1:1),I,1),i.add(N),Ju.push(N)}for(let b of[...qt,...Jt])b.visible=!1;f()},void 0,()=>{}),i.updateMatrixWorld(!0);let{x:pe,z:me,yaw:qn}=Ho.route.spawn,Vr=-.037,Gr=0,Hr=0,Wr=0,hi=null,Ws=null,Jl=!1,$u=0,Ku=window.PTASHKA_PROGRESS,$l=new URLSearchParams(location.search),ju=Ku?.read();if($l.get("from")!=="cabinet"&&($l.get("resume")==="1"||ju?.active==="walk")){let h=ju?.walk,x=h&&(Go(h.x,h.z)?h:_p(h.x,h.z,Mt));x&&Go(x.x,x.z)&&(pe=x.x,me=x.z,qn=h.yaw,Vr=Math.max(-.62,Math.min(.59,h.pitch)))}let da=!1,fa=0,Qu="";function Xs(h=!1){let x={x:+pe.toFixed(5),z:+me.toFixed(5),yaw:+Math.atan2(Math.sin(qn),Math.cos(qn)).toFixed(5),pitch:+Vr.toFixed(5),label:un("place").textContent},b=JSON.stringify(x);!h&&(!da||Qu===b)||Ku?.save("walk",x,{claim:h})&&(Qu=b,da=!0)}Yo(pe,me,0,!0);let Vp=1.67,$n=new Set,Kl=new Ct,Bi=new Ct,qs=new Ct,td=new Ct,jl=()=>un("controls").classList.add("faded"),Gp=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function ed(){Jl&&(Xs(),location.assign(Ho.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Xs()),addEventListener("keydown",h=>{zs.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&ed(),Gp.includes(h.code)&&(h.preventDefault(),$n.add(h.code),jl()))}),addEventListener("keyup",h=>$n.delete(h.code));let pa=()=>{$n.clear(),qs.set(0,0),hi=null,Ws=null,Gr=Hr=0,Hn.style.setProperty("--jx","0px"),Hn.style.setProperty("--jy","0px"),Ni.classList.remove("grabbing")};addEventListener("blur",()=>{Xs(),pa()}),document.addEventListener("visibilitychange",()=>{Wr=0,document.hidden&&(Xs(),pa())}),Ni.addEventListener("pointerdown",h=>{h.button!==0||hi||(hi={id:h.pointerId,x:h.clientX,y:h.clientY},Ni.setPointerCapture(h.pointerId),Ni.classList.add("grabbing"),jl())}),Ni.addEventListener("pointermove",h=>{hi?.id===h.pointerId&&(qn-=(h.clientX-hi.x)*.0046,Vr=Math.max(-.62,Math.min(.59,Vr-(h.clientY-hi.y)*.00385)),hi.x=h.clientX,hi.y=h.clientY)});let Hp=h=>{hi?.id===h.pointerId&&(hi=null,Ni.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])Ni.addEventListener(h,Hp);function nd(h){let x=Hn.getBoundingClientRect(),b=x.width*.335,A=(h.clientX-(x.left+x.width*.5))/b,C=(h.clientY-(x.top+x.height*.5))/b,I=Math.hypot(A,C);I>1&&(A/=I,C/=I);let U=.13,N=Math.min(1,I);if(N<U)Gr=Hr=0;else{let k=(N-U)/(N*(1-U));Gr=A*k,Hr=C*k}Hn.style.setProperty("--jx",A*b+"px"),Hn.style.setProperty("--jy",C*b+"px")}Hn.addEventListener("pointerdown",h=>{Ws===null&&(Ws=h.pointerId,Hn.setPointerCapture(h.pointerId),nd(h),jl())}),Hn.addEventListener("pointermove",h=>{Ws===h.pointerId&&nd(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])Hn.addEventListener(h,x=>{Ws===x.pointerId&&(Ws=null,Gr=Hr=0,Hn.style.setProperty("--jx","0px"),Hn.style.setProperty("--jy","0px"))});vp.onclick=ed,un("help").onclick=()=>{pa(),zs.showModal()},un("close").onclick=()=>zs.close(),zs.addEventListener("click",h=>{h.target===zs&&zs.close()});let Ql="";function id(){let h=Ho.portals.cabinetDoor;Jl=Math.hypot(pe-h.at[0],me-h.at[2])<2.1&&(Math.cos(qn)<-.22||me>8.38);let b=bl(pe,me)||Sl(pe,me)||(pe>89.21?yl(pe,me):null)||(pe>64.38?_l(pe,me):null)||(me<-44.28?xl(pe,me):null)||(me<-24.62?gl(pe,me):null)||(pe>34.54?ml(pe,me):null),A=b||(pe>10.23?Ru(pe,me):null),C=is.labels[b?.id]||Cu[b?.id]?b.id:b?.id==="sideGallery"?"sideGallery":b?.id==="eastGardenPassage"?"eastGardenPassage":b?.id==="eastGarden"?b.surface==="bridge"?"eastGardenBridge":"eastGarden":b?.id==="gardenPassage"?"gardenPassage":b?.id==="gardenPavilion"?"gardenPavilion":b?.id==="garden"?"garden":b?.id==="northPassage"?"northPassage":b?.id==="privateCourt"?"privateCourt":b?.id==="eastPassage"?"eastPassage":b?.id==="residence"?"residence":A?.surface==="bridge"?"bridge":A?.surface==="grass"?"lawn":A?"courtyard":pe>8.04?"gate":pe>1.92||me<-10.9?"turn":me>6.1?"cabinet":"gallery";Ql!==C&&(Ql=C,un("place").textContent={...is.labels,...Cu,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[Ql]),vp.hidden=!Jl;let I=Hu.find(k=>Math.hypot(k.x-pe,k.z-me)<2.1),U=bn.filter(k=>wl(pe,me,k.gate,k.waiting).near).sort((k,j)=>Math.hypot(pe-k.gate.x,me-k.gate.z)-Math.hypot(pe-j.gate.x,me-j.gate.z))[0],N=U?U.gate.label+(U.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):I?I.text+" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":C==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":C==="courtyard"&&pe>33.37&&Math.abs(me-Dr.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":C==="privateCourt"&&me<-43&&Math.abs(pe-Qo.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":C==="garden"&&me<-70.3&&Math.abs(pe-Or.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":C==="eastGarden"&&pe>88.1&&Math.abs(me-li.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":C==="sideGallery"&&me<On.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":C==="residence"&&me<-23.45&&Math.abs(pe-Fr)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":C==="residence"&&pe>60.1&&Math.abs(me-Nr.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":C==="courtyard"&&me>-5.68&&Math.abs(pe-Ur.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";Ui.dataset.surface=A?.surface||"stone",Ui.dataset.district=C==="eastGardenBridge"?C:b?.id||"",Ui.dataset.routeDoors=JSON.stringify(bn.map(k=>[k.gate.id,+k.open.toFixed(3),k.guards.length])),N!==Iu.textContent&&(Iu.textContent=N,Iu.hidden=!N)}function sd(h){if(requestAnimationFrame(sd),document.hidden){Wr=0;return}let x=Wr?Math.min((h-Wr)/1e3,.12):0;if(Wr=h,!zs.open){qn+=(Number($n.has("ArrowLeft"))-Number($n.has("ArrowRight")))*x*1.68;let b=Number($n.has("KeyW")||$n.has("ArrowUp"))-Number($n.has("KeyS")||$n.has("ArrowDown"))-Hr,A=Number($n.has("KeyD"))-Number($n.has("KeyA"))+Gr;Bi.set(A,b),Bi.lengthSq()>1&&Bi.normalize(),Kl.set(-Math.sin(qn),-Math.cos(qn)),td.set(Kl.x*Bi.y+Math.cos(qn)*Bi.x,Kl.y*Bi.y-Math.sin(qn)*Bi.x).multiplyScalar(3),Yo(pe,me,x);let C=Math.max(1,Math.ceil(x/.016)),I=x/C,U=1-Math.exp(-I/(Bi.lengthSq()>.001?.085:.05));for(let N=0;N<C;N++){qs.lerp(td,U),qs.lengthSq()<2e-5&&qs.set(0,0);let[k,j]=mp(pe,me,qs.x*I,qs.y*I,Al);pe=k,me=j}if(t.position.set(pe,Vp+pp(pe,me),me),t.rotation.set(Vr,qn,0,"YXZ"),h>$u)if($u=h+90,id(),Ui.dataset.position=[pe,me,qn].map(N=>N.toFixed(3)).join(","),Ui.dataset.eyeHeight=t.position.y.toFixed(3),!da&&fa===0){if(Xs(!0),fa=h+800,da&&$l.get("from")==="cabinet"){let N=new URL(location.href);N.searchParams.delete("from"),history.replaceState(null,"",N)}}else h>=fa&&(fa=h+800,Xs())}for(let b of Ju)b.rotation.y=Math.atan2(t.position.x-b.position.x,t.position.z-b.position.z);for(let[b,A,C]of ut){let I=El?0:Math.sin(h*.0029+A)*.01+Math.sin(h*.0057+A)*.005;C?(b.quaternion.copy(t.quaternion),b.material.opacity=.24+I):b.material.emissiveIntensity=1.75+I}le(El?null:h),El||(_t.offset.x=h*7e-6%1,_t.offset.y=h*11e-6%1),on.render(i,t)}Ni.addEventListener("webglcontextlost",h=>{h.preventDefault(),pa(),un("unsupported").hidden=!1},{once:!0}),id(),requestAnimationFrame(sd)}})();
