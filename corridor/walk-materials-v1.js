(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pl="177";var Ap=0,mf=1,Cp=2;var gf=1,Il=2,Zi=3,hs=0,Xn=1,ln=2,ds=0,lr=1,mo=2,xf=3,_f=4,Rp=5,Ds=100,Pp=101,Ip=102,Lp=103,zp=104,Dp=200,Up=201,Np=202,Fp=203,jc=204,Qc=205,Op=206,Bp=207,kp=208,Gp=209,Vp=210,Hp=211,Wp=212,Xp=213,qp=214,Ll=0,zl=1,Dl=2,hr=3,Ul=4,Nl=5,Fl=6,Ol=7,vf=0,Yp=1,Zp=2,ps=0,Jp=1,$p=2,Kp=3,Bl=4,jp=5,Qp=6,tm=7;var yf=300,vr=301,yr=302,Vs=303,kl=304,Fa=306,Qn=1e3,zs=1001,tl=1002,ti=1003,em=1004;var Oa=1005;var zi=1006,Gl=1007;var Ji=1008;var Ni=1009,Mf=1010,Sf=1011,go=1012,Vl=1013,Hs=1014,Fi=1015,xo=1016,Hl=1017,Wl=1018,_o=1020,bf=35902,wf=1021,Ef=1022,yi=1023,so=1026,vo=1027,Xl=1028,ql=1029,Tf=1030,Yl=1031;var Zl=1033,Ba=33776,ka=33777,Ga=33778,Va=33779,Jl=35840,$l=35841,Kl=35842,jl=35843,Ql=36196,th=37492,eh=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,fh=37818,dh=37819,ph=37820,mh=37821,Ha=36492,gh=36494,xh=36495,Af=36283,_h=36284,vh=36285,yh=36286;var ca=2300,el=2301,Kc=2302,nf=2400,sf=2401,rf=2402;var nm=3200,im=3201;var Cf=0,sm=1,ms="",ze="srgb",ur="srgb-linear",la="linear",ke="srgb";var cr=7680;var of=519,rm=512,om=513,am=514,Rf=515,cm=516,lm=517,hm=518,um=519,af=35044;var Pf="300 es",Wi=2e3,ha=2001;var us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cu=Math.PI/180,nl=180/Math.PI;function yo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function W1(n,t){return(n%t+t)%t}function Ru(n,t,e){return(1-e)*n+e*t}function Ko(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],g=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=g,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==g||l!==p||u!==x){let m=1-a,d=c*g+l*p+u*x+f*v,C=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let V=Math.sqrt(b),I=Math.atan2(V,d*C);m=Math.sin(m*I)/V,a=Math.sin(a*I)/V}let y=a*C;if(c=c*m+g*y,l=l*m+p*y,u=u*m+x*y,f=f*m+v*y,m===1-a){let V=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=V,l*=V,u*=V,f*=V}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],g=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*p-l*g,t[e+1]=c*x+u*g+l*f-a*p,t[e+2]=l*x+u*p+a*g-c*f,t[e+3]=u*x-a*f-c*g-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),g=c(i/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*f+l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f-g*p*x;break;case"YXZ":this._x=g*u*f+l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f+g*p*x;break;case"ZXY":this._x=g*u*f-l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f-g*p*x;break;case"ZYX":this._x=g*u*f-l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f+g*p*x;break;case"YZX":this._x=g*u*f+l*p*x,this._y=l*p*f+g*u*x,this._z=l*u*x-g*p*f,this._w=l*u*f-g*p*x;break;case"XZY":this._x=g*u*f-l*p*x,this._y=l*p*f-g*u*x,this._z=l*u*x+g*p*f,this._w=l*u*f+g*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],g=i+a+f;if(g>0){let p=.5/Math.sqrt(g+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*f+this._w*g,this._x=i*f+this._x*g,this._y=s*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pu.copy(this).projectOnVector(t),this.sub(Pu)}reflect(t){return this.sub(Pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pu=new K,tp=new fs,_e=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],g=i[2],p=i[5],x=i[8],v=s[0],m=s[3],d=s[6],C=s[1],b=s[4],y=s[7],V=s[2],I=s[5],P=s[8];return r[0]=o*v+a*C+c*V,r[3]=o*m+a*b+c*I,r[6]=o*d+a*y+c*P,r[1]=l*v+u*C+f*V,r[4]=l*m+u*b+f*I,r[7]=l*d+u*y+f*P,r[2]=g*v+p*C+x*V,r[5]=g*m+p*b+x*I,r[8]=g*d+p*y+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,g=a*c-u*r,p=l*r-o*c,x=e*f+i*g+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=g*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Iu.makeScale(t,e)),this}rotate(t){return this.premultiply(Iu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Iu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Iu=new _e;function If(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fm(){let n=ro("canvas");return n.style.display="block",n}var ep={};function fr(n){n in ep||(ep[n]=!0,console.warn(n))}function dm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function pm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function mm(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var np=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X1(){let n={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?la:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ur]:{primaries:t,whitePoint:i,transfer:la,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:np,fromXYZ:ip,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}var Ie=X1();function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function no(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hr,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hr===void 0&&(Hr=ro("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ls(e[i]/255)*255):e[i]=ls(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q1=0,oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lu(s[o].image)):r.push(Lu(s[o]))}else r=Lu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y1=0,zu=new K,zn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zs,s=zs,r=zi,o=Ji,a=yi,c=Ni,l=n.DEFAULT_ANISOTROPY,u=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=yo(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case zs:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case zs:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=yf;zn.DEFAULT_ANISOTROPY=1;var Ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],g=c[1],p=c[5],x=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(p+1)/2,V=(d+1)/2,I=(u+g)/4,P=(f+v)/4,A=(x+m)/4;return b>y&&b>V?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=I/i,r=P/i):y>V?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=I/s,r=A/s):V<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),i=P/r,s=A/r),this.set(i,s,r,e),this}let C=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(f-v)/C,this.z=(g-u)/C,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends us{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new zn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ua=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rc.copy(i.boundingBox)),Rc.applyMatrix4(t.matrixWorld),this.union(Rc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),Pc.subVectors(this.max,jo),Wr.subVectors(t.a,jo),Xr.subVectors(t.b,jo),qr.subVectors(t.c,jo),Ts.subVectors(Xr,Wr),As.subVectors(qr,Xr),sr.subVectors(Wr,qr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-sr.z,sr.y,Ts.z,0,-Ts.x,As.z,0,-As.x,sr.z,0,-sr.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-sr.y,sr.x,0];return!Du(e,Wr,Xr,qr,Pc)||(e=[1,0,0,0,1,0,0,0,1],!Du(e,Wr,Xr,qr,Pc))?!1:(Ic.crossVectors(Ts,As),e=[Ic.x,Ic.y,Ic.z],Du(e,Wr,Xr,qr,Pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new K,new K,new K,new K,new K,new K,new K,new K],Pi=new K,Rc=new qi,Wr=new K,Xr=new K,qr=new K,Ts=new K,As=new K,sr=new K,jo=new K,Pc=new K,Ic=new K,rr=new K;function Du(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rr.fromArray(n,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=t.dot(rr),l=e.dot(rr),u=i.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Z1=new qi,Qo=new K,Uu=new K,Us=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Z1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(Uu)),this.expandByPoint(Qo.copy(t.center).sub(Uu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rs=new K,Nu=new K,Lc=new K,Cs=new K,Fu=new K,zc=new K,Ou=new K,ol=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Nu.copy(t).add(e).multiplyScalar(.5),Lc.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(Nu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Lc),a=Cs.dot(this.direction),c=-Cs.dot(Lc),l=Cs.lengthSq(),u=Math.abs(1-o*o),f,g,p,x;if(u>0)if(f=o*c-a,g=o*a-c,x=r*u,f>=0)if(g>=-x)if(g<=x){let v=1/u;f*=v,g*=v,p=f*(f+o*g+2*a)+g*(o*f+g+2*c)+l}else g=r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;else g=-r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;else g<=-x?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+g*(g+2*c)+l):g<=x?(f=0,g=Math.min(Math.max(-r,-c),r),p=g*(g+2*c)+l):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+g*(g+2*c)+l);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),p=-f*f+g*(g+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nu).addScaledVector(Lc,g),p}intersectSphere(t,e){rs.subVectors(t.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return l>=0?(i=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(i=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-g.z)*f,c=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,c=(t.min.z-g.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,i,s,r){Fu.subVectors(e,t),zc.subVectors(i,t),Ou.crossVectors(Fu,zc);let o=this.direction.dot(Ou),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let c=a*this.direction.dot(zc.crossVectors(Cs,zc));if(c<0)return null;let l=a*this.direction.dot(Fu.cross(Cs));if(l<0||c+l>o)return null;let u=-a*Cs.dot(Ou);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m)}set(t,e,i,s,r,o,a,c,l,u,f,g,p,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=g,d[3]=p,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Yr.setFromMatrixColumn(t,0).length(),r=1/Yr.setFromMatrixColumn(t,1).length(),o=1/Yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*u,p=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+x*l,e[5]=g-v*l,e[9]=-a*c,e[2]=v-g*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,p=c*f,x=l*u,v=l*f;e[0]=g+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,p=c*f,x=l*u,v=l*f;e[0]=g-v*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,p=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=x*l-p,e[8]=g*l+v,e[1]=c*f,e[5]=v*l+g,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-g*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+x,e[10]=g-v*f}else if(t.order==="XZY"){let g=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=g*f+v,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J1,t,$1)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Rs.crossVectors(i,li),Rs.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Rs.crossVectors(i,li)),Rs.normalize(),Dc.crossVectors(li,Rs),s[0]=Rs.x,s[4]=Dc.x,s[8]=li.x,s[1]=Rs.y,s[5]=Dc.y,s[9]=li.y,s[2]=Rs.z,s[6]=Dc.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],g=i[9],p=i[13],x=i[2],v=i[6],m=i[10],d=i[14],C=i[3],b=i[7],y=i[11],V=i[15],I=s[0],P=s[4],A=s[8],E=s[12],S=s[1],U=s[5],Y=s[9],q=s[13],$=s[2],ot=s[6],nt=s[10],ht=s[14],Q=s[3],_t=s[7],yt=s[11],Nt=s[15];return r[0]=o*I+a*S+c*$+l*Q,r[4]=o*P+a*U+c*ot+l*_t,r[8]=o*A+a*Y+c*nt+l*yt,r[12]=o*E+a*q+c*ht+l*Nt,r[1]=u*I+f*S+g*$+p*Q,r[5]=u*P+f*U+g*ot+p*_t,r[9]=u*A+f*Y+g*nt+p*yt,r[13]=u*E+f*q+g*ht+p*Nt,r[2]=x*I+v*S+m*$+d*Q,r[6]=x*P+v*U+m*ot+d*_t,r[10]=x*A+v*Y+m*nt+d*yt,r[14]=x*E+v*q+m*ht+d*Nt,r[3]=C*I+b*S+y*$+V*Q,r[7]=C*P+b*U+y*ot+V*_t,r[11]=C*A+b*Y+y*nt+V*yt,r[15]=C*E+b*q+y*ht+V*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],g=t[10],p=t[14],x=t[3],v=t[7],m=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*g+i*l*g+s*a*p-i*c*p)+v*(+e*c*p-e*l*g+r*o*g-s*o*p+s*l*u-r*c*u)+m*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*u-i*l*u)+d*(-s*a*u-e*c*f+e*a*g+s*o*f-i*o*g+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],g=t[10],p=t[11],x=t[12],v=t[13],m=t[14],d=t[15],C=f*m*l-v*g*l+v*c*p-a*m*p-f*c*d+a*g*d,b=x*g*l-u*m*l-x*c*p+o*m*p+u*c*d-o*g*d,y=u*v*l-x*f*l+x*a*p-o*v*p-u*a*d+o*f*d,V=x*f*c-u*v*c-x*a*g+o*v*g+u*a*m-o*f*m,I=e*C+i*b+s*y+r*V;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=C*P,t[1]=(v*g*r-f*m*r-v*s*p+i*m*p+f*s*d-i*g*d)*P,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*d+i*c*d)*P,t[3]=(f*c*r-a*g*r-f*s*l+i*g*l+a*s*p-i*c*p)*P,t[4]=b*P,t[5]=(u*m*r-x*g*r+x*s*p-e*m*p-u*s*d+e*g*d)*P,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*P,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*p+e*c*p)*P,t[8]=y*P,t[9]=(x*f*r-u*v*r-x*i*p+e*v*p+u*i*d-e*f*d)*P,t[10]=(o*v*r-x*a*r+x*i*l-e*v*l-o*i*d+e*a*d)*P,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*p-e*a*p)*P,t[12]=V*P,t[13]=(u*v*s-x*f*s+x*i*g-e*v*g-u*i*m+e*f*m)*P,t[14]=(x*a*s-o*v*s-x*i*c+e*v*c+o*i*m-e*a*m)*P,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*g+e*a*g)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,g=r*l,p=r*u,x=r*f,v=o*u,m=o*f,d=a*f,C=c*l,b=c*u,y=c*f,V=i.x,I=i.y,P=i.z;return s[0]=(1-(v+d))*V,s[1]=(p+y)*V,s[2]=(x-b)*V,s[3]=0,s[4]=(p-y)*I,s[5]=(1-(g+d))*I,s[6]=(m+C)*I,s[7]=0,s[8]=(x+b)*P,s[9]=(m-C)*P,s[10]=(1-(g+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),o=Yr.set(s[4],s[5],s[6]).length(),a=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);let l=1/r,u=1/o,f=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,e.setFromRotationMatrix(Ii),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Wi){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),g=(i+s)/(i-s),p,x;if(a===Wi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ha)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wi){let c=this.elements,l=1/(e-t),u=1/(i-s),f=1/(o-r),g=(e+t)*l,p=(i+s)*u,x,v;if(a===Wi)x=(o+r)*f,v=-2*f;else if(a===ha)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yr=new K,Ii=new We,J1=new K(0,0,0),$1=new K(1,1,1),Rs=new K,Dc=new K,li=new K,sp=new We,rp=new fs,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],g=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K1=0,op=new K,Zr=new fs,os=new We,Uc=new K,ta=new K,j1=new K,Q1=new fs,ap=new K(1,0,0),cp=new K(0,1,0),lp=new K(0,0,1),hp={type:"added"},tg={type:"removed"},Jr={type:"childadded",child:null},Bu={type:"childremoved",child:null},_n=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new K,e=new Di,i=new fs,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new _e}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(t,e){return Zr.setFromAxisAngle(t,e),this.quaternion.premultiply(Zr),this}rotateX(t){return this.rotateOnAxis(ap,t)}rotateY(t){return this.rotateOnAxis(cp,t)}rotateZ(t){return this.rotateOnAxis(lp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ap,t)}translateY(t){return this.translateOnAxis(cp,t)}translateZ(t){return this.translateOnAxis(lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Uc.copy(t):Uc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(ta,Uc,this.up):os.lookAt(Uc,ta,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(os),this.quaternion.premultiply(Zr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hp),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),Bu.child=t,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hp),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,t,j1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,Q1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),g=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),g.length>0&&(i.skeletons=g),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};_n.DEFAULT_UP=new K(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new K,as=new K,ku=new K,cs=new K,$r=new K,Kr=new K,up=new K,Gu=new K,Vu=new K,Hu=new K,Wu=new Ne,Xu=new Ne,qu=new Ne,Ls=class n{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Li.subVectors(t,e),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Li.subVectors(s,e),as.subVectors(i,e),ku.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(as),c=Li.dot(ku),l=as.dot(as),u=as.dot(ku),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,p=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wu.setScalar(0),Xu.setScalar(0),qu.setScalar(0),Wu.fromBufferAttribute(t,e),Xu.fromBufferAttribute(t,i),qu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wu,r.x),o.addScaledVector(Xu,r.y),o.addScaledVector(qu,r.z),o}static isFrontFacing(t,e,i,s){return Li.subVectors(i,e),as.subVectors(t,e),Li.cross(as).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Li.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,i),Kr.subVectors(r,i),Gu.subVectors(t,i);let c=$r.dot(Gu),l=Kr.dot(Gu);if(c<=0&&l<=0)return e.copy(i);Vu.subVectors(t,s);let u=$r.dot(Vu),f=Kr.dot(Vu);if(u>=0&&f<=u)return e.copy(s);let g=c*f-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector($r,o);Hu.subVectors(t,r);let p=$r.dot(Hu),x=Kr.dot(Hu);if(x>=0&&p<=x)return e.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Kr,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return up.subVectors(r,s),a=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(up,a);let d=1/(m+v+g);return o=v*d,a=g*d,e.copy(i).addScaledVector($r,o).addScaledVector(Kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ps={h:0,s:0,l:0},Nc={h:0,s:0,l:0};function Yu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=W1(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Yu(o,r,t+1/3),this.g=Yu(o,r,t),this.b=Yu(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=gm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Ie.workingToColorSpace(In.copy(this),t),Math.round(Ee(In.r*255,0,255))*65536+Math.round(Ee(In.g*255,0,255))*256+Math.round(Ee(In.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(In.copy(this),e);let i=In.r,s=In.g,r=In.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ze){Ie.workingToColorSpace(In.copy(this),t);let e=In.r,i=In.g,s=In.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ps),this.setHSL(Ps.h+t,Ps.s+e,Ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ps),t.getHSL(Nc);let i=Ru(Ps.h,Nc.h,e),s=Ru(Ps.s,Nc.s,e),r=Ru(Ps.l,Nc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new le;le.NAMES=gm;var eg=0,Ns=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=lr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Qc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jc&&(i.blendSrc=this.blendSrc),this.blendDst!==Qc&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==of&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Vn=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pn=new K,Fc=new Wt,ng=0,jn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=af,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fc.fromBufferAttribute(this,e),Fc.applyMatrix3(t),this.setXY(e,Fc.x,Fc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ko(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Kn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ko(e,this.array)),e}setX(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ko(e,this.array)),e}setY(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ko(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ko(e,this.array)),e}setW(t,e){return this.normalized&&(e=Kn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Kn(e,this.array),i=Kn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Kn(e,this.array),i=Kn(i,this.array),s=Kn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Kn(e,this.array),i=Kn(i,this.array),s=Kn(s,this.array),r=Kn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==af&&(t.usage=this.usage),t}};var da=class extends jn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pa=class extends jn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends jn{constructor(t,e,i){super(new Float32Array(t),e,i)}},ig=0,vi=new We,Zu=new _n,jr=new K,hi=new qi,ea=new qi,Sn=new K,Ye=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?pa:da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return Zu.lookAt(t),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(hi.min,ea.min),hi.expandByPoint(Sn),Sn.addVectors(hi.max,ea.max),hi.expandByPoint(Sn)):(hi.expandByPoint(ea.min),hi.expandByPoint(ea.max))}hi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Sn.fromBufferAttribute(a,l),c&&(jr.fromBufferAttribute(t,l),Sn.add(jr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new K,c[A]=new K;let l=new K,u=new K,f=new K,g=new Wt,p=new Wt,x=new Wt,v=new K,m=new K;function d(A,E,S){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,S),g.fromBufferAttribute(r,A),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,S),u.sub(l),f.sub(l),p.sub(g),x.sub(g);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),a[A].add(v),a[E].add(v),a[S].add(v),c[A].add(m),c[E].add(m),c[S].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let A=0,E=C.length;A<E;++A){let S=C[A],U=S.start,Y=S.count;for(let q=U,$=U+Y;q<$;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new K,y=new K,V=new K,I=new K;function P(A){V.fromBufferAttribute(s,A),I.copy(V);let E=a[A];b.copy(E),b.sub(V.multiplyScalar(V.dot(E))).normalize(),y.crossVectors(I,E);let U=y.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,U)}for(let A=0,E=C.length;A<E;++A){let S=C[A],U=S.start,Y=S.count;for(let q=U,$=U+Y;q<$;q+=3)P(t.getX(q+0)),P(t.getX(q+1)),P(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,p=i.count;g<p;g++)i.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let g=0,p=t.count;g<p;g+=3){let x=t.getX(g+0),v=t.getX(g+1),m=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,p=e.count;g<p;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,g=new l.constructor(c.length*u),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)g[x++]=l[p++]}return new jn(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let g=l[u],p=t(g,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,g=l.length;f<g;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let g=0,p=f.length;g<p;g++)u.push(f[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fp=new We,or=new ol,Oc=new Us,dp=new K,Bc=new K,kc=new K,Gc=new K,Ju=new K,Vc=new K,pp=new K,Hc=new K,Se=class extends _n{constructor(t=new Ye,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Ju.fromBufferAttribute(f,t),o?Vc.addScaledVector(Ju,u):Vc.addScaledVector(Ju.sub(e),u))}e.add(Vc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(Oc.containsPoint(or.origin)===!1&&(or.intersectSphere(Oc,dp)===null||or.origin.distanceToSquared(dp)>(t.far-t.near)**2))&&(fp.copy(r).invert(),or.copy(t.ray).applyMatrix4(fp),!(i.boundingBox!==null&&or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,g=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],d=o[m.materialIndex],C=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=C,V=b;y<V;y+=3){let I=a.getX(y),P=a.getX(y+1),A=a.getX(y+2);s=Wc(this,d,t,i,l,u,f,I,P,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let C=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Wc(this,o,t,i,l,u,f,C,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],d=o[m.materialIndex],C=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=C,V=b;y<V;y+=3){let I=y,P=y+1,A=y+2;s=Wc(this,d,t,i,l,u,f,I,P,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,d=v;m<d;m+=3){let C=m,b=m+1,y=m+2;s=Wc(this,o,t,i,l,u,f,C,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function sg(n,t,e,i,s,r,o,a){let c;if(t.side===Xn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===hs,a),c===null)return null;Hc.copy(a),Hc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Hc);return l<e.near||l>e.far?null:{distance:l,point:Hc.clone(),object:n}}function Wc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Bc),n.getVertexPosition(c,kc),n.getVertexPosition(l,Gc);let u=sg(n,t,e,i,Bc,kc,Gc,pp);if(u){let f=new K;Ls.getBarycoord(pp,Bc,kc,Gc,f),s&&(u.uv=Ls.getInterpolatedAttribute(s,a,c,l,f,new Wt)),r&&(u.uv1=Ls.getInterpolatedAttribute(r,a,c,l,f,new Wt)),o&&(u.normal=Ls.getInterpolatedAttribute(o,a,c,l,f,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};Ls.getNormal(Bc,kc,Gc,g.normal),u.face=g,u.barycoord=f}return u}var Fs=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],g=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function x(v,m,d,C,b,y,V,I,P,A,E){let S=y/P,U=V/A,Y=y/2,q=V/2,$=I/2,ot=P+1,nt=A+1,ht=0,Q=0,_t=new K;for(let yt=0;yt<nt;yt++){let Nt=yt*U-q;for(let $t=0;$t<ot;$t++){let ge=$t*S-Y;_t[v]=ge*C,_t[m]=Nt*b,_t[d]=$,l.push(_t.x,_t.y,_t.z),_t[v]=0,_t[m]=0,_t[d]=I>0?1:-1,u.push(_t.x,_t.y,_t.z),f.push($t/P),f.push(1-yt/A),ht+=1}}for(let yt=0;yt<A;yt++)for(let Nt=0;Nt<P;Nt++){let $t=g+Nt+ot*yt,ge=g+Nt+ot*(yt+1),ct=g+(Nt+1)+ot*(yt+1),xt=g+(Nt+1)+ot*yt;c.push($t,ge,xt),c.push(ge,ct,xt),Q+=6}a.addGroup(p,Q,E),p+=Q,g+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Dn(n){let t={};for(let e=0;e<n.length;e++){let i=Mr(n[e]);for(let s in i)t[s]=i[s]}return t}function rg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Lf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var xm={clone:Mr,merge:Dn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ag=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=ag,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=rg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ma=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new K,mp=new Wt,gp=new Wt,An=class extends ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,mp,gp),e.subVectors(gp,mp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qr=-90,to=1,al=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Qr,to,t,e);s.layers=this.layers,this.add(s);let r=new An(Qr,to,t,e);r.layers=this.layers,this.add(r);let o=new An(Qr,to,t,e);o.layers=this.layers,this.add(o);let a=new An(Qr,to,t,e);a.layers=this.layers,this.add(a);let c=new An(Qr,to,t,e);c.layers=this.layers,this.add(c);let l=new An(Qr,to,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,g,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ga=class extends zn{constructor(t=[],e=vr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cl=class extends Xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:ds});r.uniforms.tEquirect.value=e;let o=new Se(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=zi),new al(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ln=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],g=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&g>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new le(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _a=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ll=class extends zn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=ti,u=ti,f,g){super(null,o,a,c,l,u,s,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends jn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},eo=new We,xp=new We,Xc=[],_p=new qi,lg=new We,na=new Se,ia=new Us,co=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,lg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),_p.copy(t.boundingBox).applyMatrix4(eo),this.boundingBox.union(_p)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,eo),ia.copy(t.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),xp.multiplyMatrices(i,eo),na.matrixWorld=xp,na.raycast(t,Xc);for(let o=0,a=Xc.length;o<a;o++){let c=Xc[o];c.instanceId=r,c.object=this,e.push(c)}Xc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,Xl,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$u=new K,hg=new K,ug=new _e,Hi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$u.subVectors(i,e).cross(hg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($u),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ug.getNormalMatrix(t),s=this.coplanarPoint($u).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ar=new Us,qc=new K,lo=class{constructor(t=new Hi,e=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],g=s[7],p=s[8],x=s[9],v=s[10],m=s[11],d=s[12],C=s[13],b=s[14],y=s[15];if(i[0].setComponents(c-r,g-l,m-p,y-d).normalize(),i[1].setComponents(c+r,g+l,m+p,y+d).normalize(),i[2].setComponents(c+o,g+u,m+x,y+C).normalize(),i[3].setComponents(c-o,g-u,m-x,y-C).normalize(),i[4].setComponents(c-a,g-f,m-v,y-b).normalize(),e===Wi)i[5].setComponents(c+a,g+f,m+v,y+b).normalize();else if(e===ha)i[5].setComponents(a,f,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qc.x=s.normal.x>0?t.max.x:t.min.x,qc.y=s.normal.y>0?t.max.y:t.min.y,qc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bn=class extends zn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ya=class extends zn{constructor(t,e,i=Hs,s,r,o,a=ti,c=ti,l,u=so,f=1){if(u!==so&&u!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Ma=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Wt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){let p=i+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],g=[],p=[],x=0,v=[],m=i/2,d=0;C(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(p,2));function C(){let y=new K,V=new K,I=0,P=(e-t)/i;for(let A=0;A<=r;A++){let E=[],S=A/r,U=S*(e-t)+t;for(let Y=0;Y<=s;Y++){let q=Y/s,$=q*c+a,ot=Math.sin($),nt=Math.cos($);V.x=U*ot,V.y=-S*i+m,V.z=U*nt,f.push(V.x,V.y,V.z),y.set(ot,P,nt).normalize(),g.push(y.x,y.y,y.z),p.push(q,1-S),E.push(x++)}v.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){let S=v[E][A],U=v[E+1][A],Y=v[E+1][A+1],q=v[E][A+1];(t>0||E!==0)&&(u.push(S,U,q),I+=3),(e>0||E!==r-1)&&(u.push(U,Y,q),I+=3)}l.addGroup(d,I,0),d+=I}function b(y){let V=x,I=new Wt,P=new K,A=0,E=y===!0?t:e,S=y===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,m*S,0),g.push(0,S,0),p.push(.5,.5),x++;let U=x;for(let Y=0;Y<=s;Y++){let $=Y/s*c+a,ot=Math.cos($),nt=Math.sin($);P.x=E*nt,P.y=m*S,P.z=E*ot,f.push(P.x,P.y,P.z),g.push(0,S,0),I.x=ot*.5+.5,I.y=nt*.5*S+.5,p.push(I.x,I.y),x++}for(let Y=0;Y<s;Y++){let q=V+Y,$=U+Y;y===!0?u.push($,$+1,q):u.push($+1,$,q),A+=3}l.addGroup(d,A,y===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var hl=class n extends Ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let b=new K,y=new K,V=new K;for(let I=0;I<e.length;I+=3)p(e[I+0],b),p(e[I+1],y),p(e[I+2],V),c(b,y,V,C)}function c(C,b,y,V){let I=V+1,P=[];for(let A=0;A<=I;A++){P[A]=[];let E=C.clone().lerp(y,A/I),S=b.clone().lerp(y,A/I),U=I-A;for(let Y=0;Y<=U;Y++)Y===0&&A===I?P[A][Y]=E:P[A][Y]=E.clone().lerp(S,Y/U)}for(let A=0;A<I;A++)for(let E=0;E<2*(I-A)-1;E++){let S=Math.floor(E/2);E%2===0?(g(P[A][S+1]),g(P[A+1][S]),g(P[A][S])):(g(P[A][S+1]),g(P[A+1][S+1]),g(P[A+1][S]))}}function l(C){let b=new K;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(C),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let C=new K;for(let b=0;b<r.length;b+=3){C.x=r[b+0],C.y=r[b+1],C.z=r[b+2];let y=m(C)/2/Math.PI+.5,V=d(C)/Math.PI+.5;o.push(y,1-V)}x(),f()}function f(){for(let C=0;C<o.length;C+=6){let b=o[C+0],y=o[C+2],V=o[C+4],I=Math.max(b,y,V),P=Math.min(b,y,V);I>.9&&P<.1&&(b<.2&&(o[C+0]+=1),y<.2&&(o[C+2]+=1),V<.2&&(o[C+4]+=1))}}function g(C){r.push(C.x,C.y,C.z)}function p(C,b){let y=C*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function x(){let C=new K,b=new K,y=new K,V=new K,I=new Wt,P=new Wt,A=new Wt;for(let E=0,S=0;E<r.length;E+=9,S+=6){C.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),I.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),V.copy(C).add(b).add(y).divideScalar(3);let U=m(V);v(I,S+0,C,U),v(P,S+2,b,U),v(A,S+4,y,U)}}function v(C,b,y,V){V<0&&C.x===1&&(o[b]=C.x-1),y.x===0&&y.z===0&&(o[b]=V/2/Math.PI+.5)}function m(C){return Math.atan2(C.z,-C.x)}function d(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],g=i[s+1]-u,p=(o-u)/g;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Wt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new K,s=[],r=[],o=[],a=new K,c=new We;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),g<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ho=class extends ui{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Wt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=c-this.aX,p=l-this.aY;c=g*u-p*f+this.aX,l=g*f+p*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends ho{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;g*=u,p*=u,s(o,a,g,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Yc=new K,Ku=new zf,ju=new zf,Qu=new zf,fl=class extends ui{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new K){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Yc.subVectors(s[0],s[1]).add(s[0]),l=Yc);let f=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(g),p),m=Math.pow(g.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Ku.initNonuniformCatmullRom(l.x,f.x,g.x,u.x,x,v,m),ju.initNonuniformCatmullRom(l.y,f.y,g.y,u.y,x,v,m),Qu.initNonuniformCatmullRom(l.z,f.z,g.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Ku.initCatmullRom(l.x,f.x,g.x,u.x,this.tension),ju.initCatmullRom(l.y,f.y,g.y,u.y,this.tension),Qu.initCatmullRom(l.z,f.z,g.z,u.z,this.tension));return i.set(Ku.calc(c),ju.calc(c),Qu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function fg(n,t){let e=1-n;return e*e*t}function dg(n,t){return 2*(1-n)*n*t}function pg(n,t){return n*n*t}function oa(n,t,e,i){return fg(n,t)+dg(n,e)+pg(n,i)}function mg(n,t){let e=1-n;return e*e*e*t}function gg(n,t){let e=1-n;return 3*e*e*n*t}function xg(n,t){return 3*(1-n)*n*n*t}function _g(n,t){return n*n*n*t}function aa(n,t,e,i,s){return mg(n,t)+gg(n,e)+xg(n,i)+_g(n,s)}var Sa=class extends ui{constructor(t=new Wt,e=new Wt,i=new Wt,s=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Wt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(aa(t,s.x,r.x,o.x,a.x),aa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends ui{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(aa(t,s.x,r.x,o.x,a.x),aa(t,s.y,r.y,o.y,a.y),aa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends ui{constructor(t=new Wt,e=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends ui{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends ui{constructor(t=new Wt,e=new Wt,i=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Wt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oa(t,s.x,r.x,o.x),oa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends ui{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(oa(t,s.x,r.x,o.x),oa(t,s.y,r.y,o.y),oa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Wt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(vp(a,c.x,l.x,u.x,f.x),vp(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Wt().fromArray(s))}return this}},yp=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:Sa,CubicBezierCurve3:dl,EllipseCurve:ho,LineCurve:ba,LineCurve3:pl,QuadraticBezierCurve:wa,QuadraticBezierCurve3:ml,SplineCurve:Ea}),gl=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new yp[s.type]().fromJSON(s))}return this}},dr=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new Wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ba(this.currentPoint.clone(),new Wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new wa(this.currentPoint.clone(),new Wt(t,e),new Wt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Sa(this.currentPoint.clone(),new Wt(t,e),new Wt(i,s),new Wt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ea(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ho(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},uo=class extends dr{constructor(t){super(t),this.uuid=yo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new dr().fromJSON(s))}return this}};function vg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=_m(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=wg(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let g=e;g<s;g+=e){let p=n[g],x=n[g+1];p<a&&(a=p),x<c&&(c=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ta(r,o,e,a,c,l,0),o}function _m(n,t,e,i,s){let r;if(s===Ug(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Mp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Mp(o/i|0,n[o],n[o+1],r);return r&&fo(r,r.next)&&(Ca(r),r=r.next),r}function pr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fo(e,e.next)||en(e.prev,e,e.next)===0)){if(Ca(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ta(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Rg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Mg(n,i,s,r):yg(n)){t.push(c.i,n.i,l.i),Ca(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Sg(pr(n),t),Ta(n,t,e,i,s,r,2)):o===2&&bg(n,t,e,i,s,r):Ta(pr(n),t,e,i,s,r,1);break}}}function yg(n){let t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),g=Math.max(s,r,o),p=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=f&&x.y<=p&&ra(s,a,r,c,o,l,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Mg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(en(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,g=o.y,p=Math.min(a,c,l),x=Math.min(u,f,g),v=Math.max(a,c,l),m=Math.max(u,f,g),d=cf(p,x,t,e,i),C=cf(v,m,t,e,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=d&&y&&y.z<=C;){if(b.x>=p&&b.x<=v&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&ra(a,u,c,f,l,g,b.x,b.y)&&en(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&ra(a,u,c,f,l,g,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=v&&b.y>=x&&b.y<=m&&b!==s&&b!==o&&ra(a,u,c,f,l,g,b.x,b.y)&&en(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=C;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&ra(a,u,c,f,l,g,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!fo(i,s)&&ym(i,e,e.next,s)&&Aa(i,s)&&Aa(s,i)&&(t.push(i.i,e.i,s.i),Ca(e),Ca(e.next),e=n=s),e=e.next}while(e!==n);return pr(e)}function bg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lg(o,a)){let c=Mm(o,a);o=pr(o,o.next),c=pr(c,c.next),Ta(o,t,e,i,s,r,0),Ta(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function wg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=_m(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ig(l))}s.sort(Eg);for(let r=0;r<s.length;r++)e=Tg(s[r],e);return e}function Eg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Tg(n,t){let e=Ag(n,t);if(!e)return t;let i=Mm(e,n);return pr(i,i.next),pr(e,e.next)}function Ag(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(fo(n,e))return e;do{if(fo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&vm(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Aa(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Cg(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Cg(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function Rg(n,t,e,i){let s=n;do s.z===0&&(s.z=cf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pg(s)}function Pg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function cf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ig(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ra(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&vm(n,t,e,i,s,r,o,a)}function Lg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!zg(n,t)&&(Aa(n,t)&&Aa(t,n)&&Dg(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||fo(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fo(n,t){return n.x===t.x&&n.y===t.y}function ym(n,t,e,i){let s=Jc(en(n,t,e)),r=Jc(en(n,t,i)),o=Jc(en(e,i,n)),a=Jc(en(e,i,t));return!!(s!==r&&o!==a||s===0&&Zc(n,e,t)||r===0&&Zc(n,i,t)||o===0&&Zc(e,n,i)||a===0&&Zc(e,t,i))}function Zc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Jc(n){return n>0?1:n<0?-1:0}function zg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ym(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Aa(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function Dg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Mm(n,t){let e=lf(n.i,n.x,n.y),i=lf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Mp(n,t,e,i){let s=lf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ug(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var hf=class{static triangulate(t,e,i=2){return vg(t,e,i)}},io=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Sp(t),bp(i,t);let o=t.length;e.forEach(Sp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,bp(i,e[c]);let a=hf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Sp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function bp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Wn=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,g=e/c,p=[],x=[],v=[],m=[];for(let d=0;d<u;d++){let C=d*g-o;for(let b=0;b<l;b++){let y=b*f-r;x.push(y,-C,0),v.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let C=0;C<a;C++){let b=C+l*d,y=C+l*(d+1),V=C+1+l*(d+1),I=C+1+l*d;p.push(b,y,I),p.push(y,V,I)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ra=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,g=(e-t)/s,p=new K,x=new Wt;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=g}for(let v=0;v<s;v++){let m=v*(i+1);for(let d=0;d<i;d++){let C=d+m,b=C,y=C+i+1,V=C+i+2,I=C+1;a.push(b,y,I),a.push(y,V,I)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pa=class n extends Ye{constructor(t=new uo([new Wt(0,.5),new Wt(-.5,-.5),new Wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(u){let f=s.length/3,g=u.extractPoints(e),p=g.shape,x=g.holes;io.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=x.length;m<d;m++){let C=x[m];io.isClockWise(C)===!0&&(x[m]=C.reverse())}let v=io.triangulateShape(p,x);for(let m=0,d=x.length;m<d;m++){let C=x[m];p=p.concat(C)}for(let m=0,d=p.length;m<d;m++){let C=p[m];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let m=0,d=v.length;m<d;m++){let C=v[m],b=C[0]+f,y=C[1]+f,V=C[2]+f;i.push(b,y,V),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ng(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Ng(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Yi=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new K,g=new K,p=[],x=[],v=[],m=[];for(let d=0;d<=i;d++){let C=[],b=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let V=0;V<=e;V++){let I=V/e;f.x=-t*Math.cos(s+I*r)*Math.sin(o+b*a),f.y=t*Math.cos(o+b*a),f.z=t*Math.sin(s+I*r)*Math.sin(o+b*a),x.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),m.push(I+y,1-b),C.push(l++)}u.push(C)}for(let d=0;d<i;d++)for(let C=0;C<e;C++){let b=u[d][C+1],y=u[d][C],V=u[d+1][C],I=u[d+1][C+1];(d!==0||o>0)&&p.push(b,y,I),(d!==i-1||c<Math.PI)&&p.push(y,V,I)}this.setIndex(p),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ia=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,f=new K,g=new K;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,C=(s+1)*p+x;o.push(v,m,C),o.push(m,d,C)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mr=class extends Ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var xl=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $c(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sf:r=t,a=2*e-i;break;case rf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case sf:o=t,c=2*i-e;break;case rf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),v=x*x,m=v*x,d=-g*m+2*g*v-g*x,C=(1+g)*m+(-1.5-2*g)*v+(-.5+g)*x+1,b=(-1-p)*m+(1.5+p)*v+.5*x,y=p*m-p*v;for(let V=0;V!==a;++V)r[V]=d*o[u+V]+C*o[l+V]+b*o[c+V]+y*o[f+V];return r}},yl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*f+o[c+g]*u;return r}},Ml=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$c(e,this.TimeBufferType),this.values=$c(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$c(t.times,Array),values:$c(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Fg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,g=f-i,p=f+i;for(let x=0;x!==i;++x){let v=e[f+x];if(v!==e[g+x]||v!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,g=o*i;for(let p=0;p!==i;++p)e[g+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=el;var Bs=class extends fi{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ca;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Sl.prototype.ValueTypeName="color";var bl=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="number";var wl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)fs.slerpFlat(r,0,o,l-a,o,l,c);return r}},La=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends fi{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ca;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="vector";var uf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Tl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=l.length;f<g;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},Sm=new Tl,po=class{constructor(t){this.manager=t!==void 0?t:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Al=class extends po{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=uf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ro("img");function c(){u(),uf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var xr=class extends po{constructor(t){super(t)}load(t,e,i,s){let r=new zn,o=new Al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},_r=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},za=class extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tf=new We,wp=new K,Ep=new K,Cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;wp.setFromMatrixPosition(t.matrixWorld),e.position.copy(wp),Ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ep),e.updateMatrixWorld(),tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Tp=new We,sa=new K,ef=new K,ff=class extends Cl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Wt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),sa.setFromMatrixPosition(t.matrixWorld),i.position.copy(sa),ef.copy(i.position),ef.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ef),i.updateMatrixWorld(),s.makeTranslation(-sa.x,-sa.y,-sa.z),Tp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tp)}},Da=class extends _r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ua=class extends ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},df=class extends Cl{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new df}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Na=class extends _r{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Rl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Df="\\[\\]\\.:\\/",Og=new RegExp("["+Df+"]","g"),Uf="[^"+Df+"]",Bg="[^"+Df.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Uf),Gg=/(WCOD+)?/.source.replace("WCOD",Bg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),Wg=new RegExp("^"+kg+Gg+Vg+Hg+"$"),Xg=["material","materials","bones","map"],pf=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=pf;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eM=new Float32Array(1);function Nf(n,t,e,i){let s=qg(i);switch(e){case wf:return n*t;case Xl:return n*t/s.components*s.byteLength;case ql:return n*t/s.components*s.byteLength;case Tf:return n*t*2/s.components*s.byteLength;case Yl:return n*t*2/s.components*s.byteLength;case Ef:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case Zl:return n*t*4/s.components*s.byteLength;case Ba:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case jl:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case Kl:return Math.max(n,8)*Math.max(t,8)/2;case Ql:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ha:case gh:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Af:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vh:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qg(n){switch(n){case Ni:case Mf:return{byteLength:1,components:1};case go:case Sf:case xo:return{byteLength:2,components:1};case Hl:case Wl:return{byteLength:2,components:4};case Hs:case Vl:case Fi:return{byteLength:4,components:1};case bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Yg(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let g=0;for(let p=1;p<f.length;p++){let x=f[g],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++g,f[g]=v)}f.length=g+1;for(let p=0,x=f.length;p<x;p++){let v=f[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,qx=`struct PhysicalMaterial {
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
}`,Yx=`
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,x_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,t2=`#if DEPTH_PACKING == 3200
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
}`,e2=`#define DISTANCE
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
}`,n2=`#define DISTANCE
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`uniform float scale;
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,c2=`uniform vec3 diffuse;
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
}`,l2=`#define LAMBERT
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
}`,h2=`#define LAMBERT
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
}`,u2=`#define MATCAP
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
}`,f2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,p2=`#define NORMAL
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
}`,m2=`#define PHONG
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
}`,g2=`#define PHONG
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
}`,x2=`#define STANDARD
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
}`,_2=`#define STANDARD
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
}`,v2=`#define TOON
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
}`,y2=`#define TOON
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
}`,M2=`uniform float size;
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
}`,S2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,E2=`uniform float rotation;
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
}`,T2=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:$g,alphamap_pars_fragment:Kg,alphatest_fragment:jg,alphatest_pars_fragment:Qg,aomap_fragment:tx,aomap_pars_fragment:ex,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:cx,clipping_planes_fragment:lx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:fx,color_fragment:dx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:xx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:vx,displacementmap_pars_vertex:yx,displacementmap_vertex:Mx,emissivemap_fragment:Sx,emissivemap_pars_fragment:bx,colorspace_fragment:wx,colorspace_pars_fragment:Ex,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Cx,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:kx,envmap_vertex:Px,fog_vertex:Ix,fog_pars_vertex:Lx,fog_fragment:zx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Nx,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Bx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:Zx,lights_fragment_end:Jx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Qx,map_fragment:t_,map_pars_fragment:e_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:c_,morphtarget_pars_vertex:l_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:x_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:v_,iridescence_pars_fragment:y_,opaque_fragment:M_,packing:S_,premultiplied_alpha_fragment:b_,project_vertex:w_,dithering_fragment:E_,dithering_pars_fragment:T_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:C_,shadowmap_pars_fragment:R_,shadowmap_pars_vertex:P_,shadowmap_vertex:I_,shadowmask_pars_fragment:L_,skinbase_vertex:z_,skinning_pars_vertex:D_,skinning_vertex:U_,skinnormal_vertex:N_,specularmap_fragment:F_,specularmap_pars_fragment:O_,tonemapping_fragment:B_,tonemapping_pars_fragment:k_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:H_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:Z_,backgroundCube_vert:J_,backgroundCube_frag:$_,cube_vert:K_,cube_frag:j_,depth_vert:Q_,depth_frag:t2,distanceRGBA_vert:e2,distanceRGBA_frag:n2,equirect_vert:i2,equirect_frag:s2,linedashed_vert:r2,linedashed_frag:o2,meshbasic_vert:a2,meshbasic_frag:c2,meshlambert_vert:l2,meshlambert_frag:h2,meshmatcap_vert:u2,meshmatcap_frag:f2,meshnormal_vert:d2,meshnormal_frag:p2,meshphong_vert:m2,meshphong_frag:g2,meshphysical_vert:x2,meshphysical_frag:_2,meshtoon_vert:v2,meshtoon_frag:y2,points_vert:M2,points_frag:S2,shadow_vert:b2,shadow_frag:w2,sprite_vert:E2,sprite_frag:T2},Gt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Dn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Dn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Dn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new le(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Dn([Gt.points,Gt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Dn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Dn([Gt.common,Gt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Dn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Dn([Gt.sprite,Gt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Dn([Gt.common,Gt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Dn([Gt.lights,Gt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Mh={r:0,b:0,g:0},Sr=new Di,A2=new We;function C2(n,t,e,i,s,r,o){let a=new le(0),c=r===!0?0:1,l,u,f=null,g=0,p=null;function x(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function v(b){let y=!1,V=x(b);V===null?d(a,c):V&&V.isColor&&(d(V,1),y=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let V=x(y);V&&(V.isCubeTexture||V.mapping===Fa)?(u===void 0&&(u=new Se(new Fs(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:Mr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Sr.copy(y.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),u.material.uniforms.envMap.value=V,u.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(A2.makeRotationFromEuler(Sr)),u.material.toneMapped=Ie.getTransfer(V.colorSpace)!==ke,(f!==V||g!==V.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=V,g=V.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):V&&V.isTexture&&(l===void 0&&(l=new Se(new Wn(2,2),new Ui({name:"BackgroundMaterial",uniforms:Mr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=V,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(V.colorSpace)!==ke,V.matrixAutoUpdate===!0&&V.updateMatrix(),l.material.uniforms.uvTransform.value.copy(V.matrix),(f!==V||g!==V.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=V,g=V.version,p=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,y){b.getRGB(Mh,Lf(n)),i.buffers.color.setClear(Mh.r,Mh.g,Mh.b,y,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,d(a,c)},render:v,addToRenderList:m,dispose:C}}function R2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,o=!1;function a(S,U,Y,q,$){let ot=!1,nt=f(q,Y,U);r!==nt&&(r=nt,l(r.object)),ot=p(S,q,Y,$),ot&&x(S,q,Y,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,y(S,U,Y,q),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function f(S,U,Y){let q=Y.wireframe===!0,$=i[S.id];$===void 0&&($={},i[S.id]=$);let ot=$[U.id];ot===void 0&&(ot={},$[U.id]=ot);let nt=ot[q];return nt===void 0&&(nt=g(c()),ot[q]=nt),nt}function g(S){let U=[],Y=[],q=[];for(let $=0;$<e;$++)U[$]=0,Y[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:q,object:S,attributes:{},index:null}}function p(S,U,Y,q){let $=r.attributes,ot=U.attributes,nt=0,ht=Y.getAttributes();for(let Q in ht)if(ht[Q].location>=0){let yt=$[Q],Nt=ot[Q];if(Nt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Nt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Nt=S.instanceColor)),yt===void 0||yt.attribute!==Nt||Nt&&yt.data!==Nt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==q}function x(S,U,Y,q){let $={},ot=U.attributes,nt=0,ht=Y.getAttributes();for(let Q in ht)if(ht[Q].location>=0){let yt=ot[Q];yt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));let Nt={};Nt.attribute=yt,yt&&yt.data&&(Nt.data=yt.data),$[Q]=Nt,nt++}r.attributes=$,r.attributesNum=nt,r.index=q}function v(){let S=r.newAttributes;for(let U=0,Y=S.length;U<Y;U++)S[U]=0}function m(S){d(S,0)}function d(S,U){let Y=r.newAttributes,q=r.enabledAttributes,$=r.attributeDivisors;Y[S]=1,q[S]===0&&(n.enableVertexAttribArray(S),q[S]=1),$[S]!==U&&(n.vertexAttribDivisor(S,U),$[S]=U)}function C(){let S=r.newAttributes,U=r.enabledAttributes;for(let Y=0,q=U.length;Y<q;Y++)U[Y]!==S[Y]&&(n.disableVertexAttribArray(Y),U[Y]=0)}function b(S,U,Y,q,$,ot,nt){nt===!0?n.vertexAttribIPointer(S,U,Y,$,ot):n.vertexAttribPointer(S,U,Y,q,$,ot)}function y(S,U,Y,q){v();let $=q.attributes,ot=Y.getAttributes(),nt=U.defaultAttributeValues;for(let ht in ot){let Q=ot[ht];if(Q.location>=0){let _t=$[ht];if(_t===void 0&&(ht==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),ht==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),_t!==void 0){let yt=_t.normalized,Nt=_t.itemSize,$t=t.get(_t);if($t===void 0)continue;let ge=$t.buffer,ct=$t.type,xt=$t.bytesPerElement,qt=ct===n.INT||ct===n.UNSIGNED_INT||_t.gpuType===Vl;if(_t.isInterleavedBufferAttribute){let Ft=_t.data,Jt=Ft.stride,ee=_t.offset;if(Ft.isInstancedInterleavedBuffer){for(let Qt=0;Qt<Q.locationSize;Qt++)d(Q.location+Qt,Ft.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Qt=0;Qt<Q.locationSize;Qt++)m(Q.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let Qt=0;Qt<Q.locationSize;Qt++)b(Q.location+Qt,Nt/Q.locationSize,ct,yt,Jt*xt,(ee+Nt/Q.locationSize*Qt)*xt,qt)}else{if(_t.isInstancedBufferAttribute){for(let Ft=0;Ft<Q.locationSize;Ft++)d(Q.location+Ft,_t.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ft=0;Ft<Q.locationSize;Ft++)m(Q.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let Ft=0;Ft<Q.locationSize;Ft++)b(Q.location+Ft,Nt/Q.locationSize,ct,yt,Nt*xt,Nt/Q.locationSize*Ft*xt,qt)}}else if(nt!==void 0){let yt=nt[ht];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(Q.location,yt);break;case 3:n.vertexAttrib3fv(Q.location,yt);break;case 4:n.vertexAttrib4fv(Q.location,yt);break;default:n.vertexAttrib1fv(Q.location,yt)}}}}C()}function V(){A();for(let S in i){let U=i[S];for(let Y in U){let q=U[Y];for(let $ in q)u(q[$].object),delete q[$];delete U[Y]}delete i[S]}}function I(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let Y in U){let q=U[Y];for(let $ in q)u(q[$].object),delete q[$];delete U[Y]}delete i[S.id]}function P(S){for(let U in i){let Y=i[U];if(Y[S.id]===void 0)continue;let q=Y[S.id];for(let $ in q)u(q[$].object),delete q[$];delete Y[S.id]}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:V,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:C}}function P2(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,i,1)}function c(l,u,f,g){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,g,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v]*g[v];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function I2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==yi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let A=P===xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ni&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Fi&&!A)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),V=x>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:C,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:V,maxSamples:I}}function L2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hi,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let p=f.length!==0||g||i!==0||s;return s=g,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,p){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let C=r?0:i,b=C*4,y=d.clippingState||null;c.value=y,y=u(x,g,b,p);for(let V=0;V!==b;++V)y[V]=e[V];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,g,p,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let d=p+v*4,C=g.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==v;++b,y+=4)o.copy(f[b]).applyMatrix4(C,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function z2(n){let t=new WeakMap;function e(o,a){return a===Vs?o.mapping=vr:a===kl&&(o.mapping=yr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vs||a===kl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new cl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var So=4,bm=[.125,.215,.35,.446,.526,.582],Er=20,Ff=new Ua,wm=new le,Of=null,Bf=0,kf=0,Gf=!1,wr=(1+Math.sqrt(5))/2,Mo=1/wr,Em=[new K(-wr,Mo,0),new K(wr,Mo,0),new K(-Mo,0,wr),new K(Mo,0,wr),new K(0,wr,-Mo),new K(0,wr,Mo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],D2=new K,wh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=D2}=r;Of=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Of,Bf,kf),this._renderer.xr.enabled=Gf,t.scissorTest=!1,Sh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vr||t.mapping===yr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Of=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),kf=this._renderer.getActiveMipmapLevel(),Gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zi,minFilter:zi,generateMipmaps:!1,type:xo,format:yi,colorSpace:ur,depthBuffer:!1},s=Tm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U2(r)),this._blurMaterial=N2(r,t,e)}return s}_compileMaterial(t){let e=new Se(this._lodPlanes[0],t);this._renderer.compile(e,Ff)}_sceneToCubeUV(t,e,i,s,r){let c=new An(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,p=f.toneMapping;f.getClearColor(wm),f.toneMapping=ps,f.autoClear=!1;let x=new Vn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),v=new Se(new Fs,x),m=!1,d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,m=!0):(x.color.copy(wm),m=!0);for(let C=0;C<6;C++){let b=C%3;b===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[C],r.y,r.z)):b===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[C]));let y=this._cubeSize;Sh(s,b*y,C>2?y:0,y,y),f.setRenderTarget(s),m&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=g,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vr||t.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Am());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Sh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Ff)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Em[(s-r-1)%Em.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Se(this._lodPlanes[s],l),g=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Er-1),v=r/x,m=isFinite(r)?1+Math.floor(u*v):Er;m>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Er}`);let d=[],C=0;for(let P=0;P<Er;++P){let A=P/v,E=Math.exp(-A*A/2);d.push(E),P===0?C+=E:P<m&&(C+=2*E)}for(let P=0;P<d.length;P++)d[P]=d[P]/C;g.envMap.value=t.texture,g.samples.value=m,g.weights.value=d,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:b}=this;g.dTheta.value=x,g.mipInt.value=b-i;let y=this._sizeLods[s],V=3*y*(s>b-So?s-b+So:0),I=4*(this._cubeSize-y);Sh(e,V,I,3*y,2*y),c.setRenderTarget(e),c.render(f,Ff)}};function U2(n){let t=[],e=[],i=[],s=n,r=n-So+1+bm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-So?c=bm[o-n+So-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,g=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,v=3,m=2,d=1,C=new Float32Array(v*x*p),b=new Float32Array(m*x*p),y=new Float32Array(d*x*p);for(let I=0;I<p;I++){let P=I%3*2/3-1,A=I>2?0:-1,E=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];C.set(E,v*x*I),b.set(g,m*x*I);let S=[I,I,I,I,I,I];y.set(S,d*x*I)}let V=new Ye;V.setAttribute("position",new jn(C,v)),V.setAttribute("uv",new jn(b,m)),V.setAttribute("faceIndex",new jn(y,d)),t.push(V),s>So&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Tm(n,t,e){let i=new Xi(n,t,e);return i.texture.mapping=Fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function N2(n,t,e){let i=new Float32Array(Er),s=new K(0,1,0);return new Ui({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Am(){return new Ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kf(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Cm(){return new Ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Kf(){return`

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
	`}function F2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vs||c===kl,u=c===vr||c===yr;if(l||u){let f=t.get(a),g=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new wh(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new wh(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function O2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B2(n,t,e,i){let s={},r=new WeakMap;function o(f){let g=f.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let p=r.get(g);p&&(t.remove(p),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(f,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(f){let g=f.attributes;for(let p in g)t.update(g[p],n.ARRAY_BUFFER)}function l(f){let g=[],p=f.index,x=f.attributes.position,v=0;if(p!==null){let C=p.array;v=p.version;for(let b=0,y=C.length;b<y;b+=3){let V=C[b+0],I=C[b+1],P=C[b+2];g.push(V,I,I,P,P,V)}}else if(x!==void 0){let C=x.array;v=x.version;for(let b=0,y=C.length/3-1;b<y;b+=3){let V=b+0,I=b+1,P=b+2;g.push(V,I,I,P,P,V)}}else return;let m=new(If(g)?pa:da)(g,1);m.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,m)}function u(f){let g=r.get(f);if(g){let p=f.index;p!==null&&g.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function k2(n,t,e){let i;function s(g){i=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,p){n.drawElements(i,p,r,g*o),e.update(p,i,1)}function l(g,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,g*o,x),e.update(p,i,x))}function u(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,g,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,i,1)}function f(g,p,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<g.length;d++)l(g[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,g,0,v,0,x);let d=0;for(let C=0;C<x;C++)d+=p[C]*v[C];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function G2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function V2(n,t,e){let i=new WeakMap,s=new Ne;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,g=i.get(a);if(g===void 0||g.count!==f){let E=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",E)};g!==void 0&&g.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,V=1;y>t.maxTextureSize&&(V=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let I=new Float32Array(y*V*4*f),P=new ua(I,y,V,f);P.type=Fi,P.needsUpdate=!0;let A=b*4;for(let S=0;S<f;S++){let U=m[S],Y=d[S],q=C[S],$=y*V*4*S;for(let ot=0;ot<U.count;ot++){let nt=ot*A;p===!0&&(s.fromBufferAttribute(U,ot),I[$+nt+0]=s.x,I[$+nt+1]=s.y,I[$+nt+2]=s.z,I[$+nt+3]=0),x===!0&&(s.fromBufferAttribute(Y,ot),I[$+nt+4]=s.x,I[$+nt+5]=s.y,I[$+nt+6]=s.z,I[$+nt+7]=0),v===!0&&(s.fromBufferAttribute(q,ot),I[$+nt+8]=s.x,I[$+nt+9]=s.y,I[$+nt+10]=s.z,I[$+nt+11]=q.itemSize===4?s.w:1)}}g={count:f,texture:P,size:new Wt(y,V)},i.set(a,g),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function H2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ym=new zn,Rm=new ya(1,1),Zm=new ua,Jm=new rl,$m=new ga,Pm=[],Im=[],Lm=new Float32Array(16),zm=new Float32Array(9),Dm=new Float32Array(4);function wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function yn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Th(n,t){let e=Im[t];e===void 0&&(e=new Int32Array(t),Im[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function W2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function X2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2fv(this.addr,t),yn(e,t)}}function q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;n.uniform3fv(this.addr,t),yn(e,t)}}function Y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4fv(this.addr,t),yn(e,t)}}function Z2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,i))return;Dm.set(i),n.uniformMatrix2fv(this.addr,!1,Dm),yn(e,i)}}function J2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,i))return;zm.set(i),n.uniformMatrix3fv(this.addr,!1,zm),yn(e,i)}}function $2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,i))return;Lm.set(i),n.uniformMatrix4fv(this.addr,!1,Lm),yn(e,i)}}function K2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function j2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2iv(this.addr,t),yn(e,t)}}function Q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3iv(this.addr,t),yn(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4iv(this.addr,t),yn(e,t)}}function ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;n.uniform2uiv(this.addr,t),yn(e,t)}}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;n.uniform3uiv(this.addr,t),yn(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;n.uniform4uiv(this.addr,t),yn(e,t)}}function rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rm.compareFunction=Rf,r=Rm):r=Ym,e.setTexture2D(t||r,s)}function ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jm,s)}function av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||$m,s)}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Zm,s)}function lv(n){switch(n){case 5126:return W2;case 35664:return X2;case 35665:return q2;case 35666:return Y2;case 35674:return Z2;case 35675:return J2;case 35676:return $2;case 5124:case 35670:return K2;case 35667:case 35671:return j2;case 35668:case 35672:return Q2;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return cv}}function hv(n,t){n.uniform1fv(this.addr,t)}function uv(n,t){let e=wo(t,this.size,2);n.uniform2fv(this.addr,e)}function fv(n,t){let e=wo(t,this.size,3);n.uniform3fv(this.addr,e)}function dv(n,t){let e=wo(t,this.size,4);n.uniform4fv(this.addr,e)}function pv(n,t){let e=wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function mv(n,t){let e=wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function gv(n,t){let e=wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function xv(n,t){n.uniform1iv(this.addr,t)}function _v(n,t){n.uniform2iv(this.addr,t)}function vv(n,t){n.uniform3iv(this.addr,t)}function yv(n,t){n.uniform4iv(this.addr,t)}function Mv(n,t){n.uniform1uiv(this.addr,t)}function Sv(n,t){n.uniform2uiv(this.addr,t)}function bv(n,t){n.uniform3uiv(this.addr,t)}function wv(n,t){n.uniform4uiv(this.addr,t)}function Ev(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ym,r[o])}function Tv(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jm,r[o])}function Av(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$m,r[o])}function Cv(n,t,e){let i=this.cache,s=t.length,r=Th(e,s);vn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zm,r[o])}function Rv(n){switch(n){case 5126:return hv;case 35664:return uv;case 35665:return fv;case 35666:return dv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return _v;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return Mv;case 36294:return Sv;case 36295:return bv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Cv}}var Hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=lv(e.type)}},Wf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rv(e.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vf=/(\w+)(\])?(\[|\.)?/g;function Um(n,t){n.seq.push(t),n.map[t.id]=t}function Pv(n,t,e){let i=n.name,s=i.length;for(Vf.lastIndex=0;;){let r=Vf.exec(i),o=Vf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Um(e,l===void 0?new Hf(a,n,t):new Wf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Xf(a),Um(e,f)),e=f}}}var bo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Pv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Iv=37297,Lv=0;function zv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Fm=new _e;function Dv(n){Ie._getMatrix(Fm,Ie.workingColorSpace,n);let t=`mat3( ${Fm.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case la:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Om(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zv(n.getShaderSource(t),o)}else return s}function Uv(n,t){let e=Dv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nv(n,t){let e;switch(t){case Jp:e="Linear";break;case $p:e="Reinhard";break;case Kp:e="Cineon";break;case Bl:e="ACESFilmic";break;case Qp:e="AgX";break;case tm:e="Neutral";break;case jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new K;function Fv(){Ie.getLuminanceCoefficients(bh);let n=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Bv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function kv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Wa(n){return n!==""}function Bm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function km(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(n){return n.replace(Gv,Hv)}var Vv=new Map;function Hv(n,t){let e=be[t];if(e===void 0){let i=Vv.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qf(e)}var Wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(n){return n.replace(Wv,Xv)}function Xv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function qv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function Yv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vr:case yr:t="ENVMAP_TYPE_CUBE";break;case Fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yr:t="ENVMAP_MODE_REFRACTION";break}return t}function Jv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vf:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case Zp:t="ENVMAP_BLENDING_ADD";break}return t}function $v(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Kv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=qv(e),l=Yv(e),u=Zv(e),f=Jv(e),g=$v(e),p=Ov(e),x=Bv(r),v=s.createProgram(),m,d,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Wa).join(`
`),d.length>0&&(d+=`
`)):(m=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),d=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?be.tonemapping_pars_fragment:"",e.toneMapping!==ps?Nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=qf(o),o=Bm(o,e),o=km(o,e),a=qf(a),a=Bm(a,e),a=km(a,e),o=Gm(o),a=Gm(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=C+m+o,y=C+d+a,V=Nm(s,s.VERTEX_SHADER,b),I=Nm(s,s.FRAGMENT_SHADER,y);s.attachShader(v,V),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(U){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(v).trim(),q=s.getShaderInfoLog(V).trim(),$=s.getShaderInfoLog(I).trim(),ot=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ot=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,V,I);else{let ht=Om(s,V,"vertex"),Q=Om(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Y+`
`+ht+`
`+Q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||$==="")&&(nt=!1);nt&&(U.diagnostics={runnable:ot,programLog:Y,vertexShader:{log:q,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(V),s.deleteShader(I),A=new bo(s,v),E=kv(s,v)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,Iv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=V,this.fragmentShader=I,this}var jv=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zf(t),e.set(t,i)),i}},Zf=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};function Qv(n,t,e,i,s,r,o){let a=new fa,c=new Yf,l=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,U,Y,q){let $=Y.fog,ot=q.geometry,nt=E.isMeshStandardMaterial?Y.environment:null,ht=(E.isMeshStandardMaterial?e:t).get(E.envMap||nt),Q=ht&&ht.mapping===Fa?ht.image.height:null,_t=x[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let yt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Nt=yt!==void 0?yt.length:0,$t=0;ot.morphAttributes.position!==void 0&&($t=1),ot.morphAttributes.normal!==void 0&&($t=2),ot.morphAttributes.color!==void 0&&($t=3);let ge,ct,xt,qt;if(_t){let ue=$i[_t];ge=ue.vertexShader,ct=ue.fragmentShader}else ge=E.vertexShader,ct=E.fragmentShader,c.update(E),xt=c.getVertexShaderID(E),qt=c.getFragmentShaderID(E);let Ft=n.getRenderTarget(),Jt=n.state.buffers.depth.getReversed(),ee=q.isInstancedMesh===!0,Qt=q.isBatchedMesh===!0,Te=!!E.map,Me=!!E.matcap,ve=!!ht,J=!!E.aoMap,se=!!E.lightMap,we=!!E.bumpMap,Le=!!E.normalMap,Vt=!!E.displacementMap,ye=!!E.emissiveMap,Yt=!!E.metalnessMap,de=!!E.roughnessMap,De=E.anisotropy>0,H=E.clearcoat>0,T=E.dispersion>0,it=E.iridescence>0,ut=E.sheen>0,Mt=E.transmission>0,ft=De&&!!E.anisotropyMap,Zt=H&&!!E.clearcoatMap,Ot=H&&!!E.clearcoatNormalMap,Xt=H&&!!E.clearcoatRoughnessMap,jt=it&&!!E.iridescenceMap,St=it&&!!E.iridescenceThicknessMap,Ht=ut&&!!E.sheenColorMap,re=ut&&!!E.sheenRoughnessMap,te=!!E.specularMap,Dt=!!E.specularColorMap,Lt=!!E.specularIntensityMap,L=Mt&&!!E.transmissionMap,Rt=Mt&&!!E.thicknessMap,Et=!!E.gradientMap,bt=!!E.alphaMap,Pt=E.alphaTest>0,gt=!!E.alphaHash,kt=!!E.extensions,ie=ps;E.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ae={shaderID:_t,shaderType:E.type,shaderName:E.name,vertexShader:ge,fragmentShader:ct,defines:E.defines,customVertexShaderID:xt,customFragmentShaderID:qt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Qt,batchingColor:Qt&&q._colorsTexture!==null,instancing:ee,instancingColor:ee&&q.instanceColor!==null,instancingMorph:ee&&q.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ur,alphaToCoverage:!!E.alphaToCoverage,map:Te,matcap:Me,envMap:ve,envMapMode:ve&&ht.mapping,envMapCubeUVHeight:Q,aoMap:J,lightMap:se,bumpMap:we,normalMap:Le,displacementMap:g&&Vt,emissiveMap:ye,normalMapObjectSpace:Le&&E.normalMapType===sm,normalMapTangentSpace:Le&&E.normalMapType===Cf,metalnessMap:Yt,roughnessMap:de,anisotropy:De,anisotropyMap:ft,clearcoat:H,clearcoatMap:Zt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:Xt,dispersion:T,iridescence:it,iridescenceMap:jt,iridescenceThicknessMap:St,sheen:ut,sheenColorMap:Ht,sheenRoughnessMap:re,specularMap:te,specularColorMap:Dt,specularIntensityMap:Lt,transmission:Mt,transmissionMap:L,thicknessMap:Rt,gradientMap:Et,opaque:E.transparent===!1&&E.blending===lr&&E.alphaToCoverage===!1,alphaMap:bt,alphaTest:Pt,alphaHash:gt,combine:E.combine,mapUv:Te&&v(E.map.channel),aoMapUv:J&&v(E.aoMap.channel),lightMapUv:se&&v(E.lightMap.channel),bumpMapUv:we&&v(E.bumpMap.channel),normalMapUv:Le&&v(E.normalMap.channel),displacementMapUv:Vt&&v(E.displacementMap.channel),emissiveMapUv:ye&&v(E.emissiveMap.channel),metalnessMapUv:Yt&&v(E.metalnessMap.channel),roughnessMapUv:de&&v(E.roughnessMap.channel),anisotropyMapUv:ft&&v(E.anisotropyMap.channel),clearcoatMapUv:Zt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:St&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(E.sheenRoughnessMap.channel),specularMapUv:te&&v(E.specularMap.channel),specularColorMapUv:Dt&&v(E.specularColorMap.channel),specularIntensityMapUv:Lt&&v(E.specularIntensityMap.channel),transmissionMapUv:L&&v(E.transmissionMap.channel),thicknessMapUv:Rt&&v(E.thicknessMap.channel),alphaMapUv:bt&&v(E.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Le||De),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ot.attributes.uv&&(Te||bt),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Jt,skinning:q.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:$t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:Te&&E.map.isVideoTexture===!0&&Ie.getTransfer(E.map.colorSpace)===ke,decodeVideoTextureEmissive:ye&&E.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(E.emissiveMap.colorSpace)===ke,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ln,flipSided:E.side===Xn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:kt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&E.extensions.multiDraw===!0||Qt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function d(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)S.push(U),S.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(C(S,E),b(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function C(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let S=x[E.type],U;if(S){let Y=$i[S];U=xm.clone(Y.uniforms)}else U=E.uniforms;return U}function V(E,S){let U;for(let Y=0,q=u.length;Y<q;Y++){let $=u[Y];if($.cacheKey===S){U=$,++U.usedTimes;break}}return U===void 0&&(U=new Kv(n,S,E,r),u.push(U)),U}function I(E){if(--E.usedTimes===0){let S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function P(E){c.remove(E)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:V,releaseProgram:I,releaseShaderCache:P,programs:u,dispose:A}}function ty(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ey(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,g,p,x,v,m){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:g,material:p,groupOrder:x,renderOrder:f.renderOrder,z:v,group:m},n[t]=d):(d.id=f.id,d.object=f,d.geometry=g,d.material=p,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=m),t++,d}function a(f,g,p,x,v,m){let d=o(f,g,p,x,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(f,g,p,x,v,m){let d=o(f,g,p,x,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,g){e.length>1&&e.sort(f||ey),i.length>1&&i.sort(g||Hm),s.length>1&&s.sort(g||Hm)}function u(){for(let f=t,g=n.length;f<g;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ny(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Wm,n.set(i,[o])):s>=r.length?(o=new Wm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new le};break;case"SpotLight":e={position:new K,direction:new K,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ry=0;function oy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ay(n){let t=new iy,e=sy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new K);let s=new K,r=new We,o=new We;function a(l){let u=0,f=0,g=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,x=0,v=0,m=0,d=0,C=0,b=0,y=0,V=0,I=0,P=0;l.sort(oy);for(let E=0,S=l.length;E<S;E++){let U=l[E],Y=U.color,q=U.intensity,$=U.distance,ot=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=Y.r*q,f+=Y.g*q,g+=Y.b*q;else if(U.isLightProbe){for(let nt=0;nt<9;nt++)i.probe[nt].addScaledVector(U.sh.coefficients[nt],q);P++}else if(U.isDirectionalLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ht=U.shadow,Q=e.get(U);Q.shadowIntensity=ht.intensity,Q.shadowBias=ht.bias,Q.shadowNormalBias=ht.normalBias,Q.shadowRadius=ht.radius,Q.shadowMapSize=ht.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=ot,i.directionalShadowMatrix[p]=U.shadow.matrix,C++}i.directional[p]=nt,p++}else if(U.isSpotLight){let nt=t.get(U);nt.position.setFromMatrixPosition(U.matrixWorld),nt.color.copy(Y).multiplyScalar(q),nt.distance=$,nt.coneCos=Math.cos(U.angle),nt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),nt.decay=U.decay,i.spot[v]=nt;let ht=U.shadow;if(U.map&&(i.spotLightMap[V]=U.map,V++,ht.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[v]=ht.matrix,U.castShadow){let Q=e.get(U);Q.shadowIntensity=ht.intensity,Q.shadowBias=ht.bias,Q.shadowNormalBias=ht.normalBias,Q.shadowRadius=ht.radius,Q.shadowMapSize=ht.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=ot,y++}v++}else if(U.isRectAreaLight){let nt=t.get(U);nt.color.copy(Y).multiplyScalar(q),nt.halfWidth.set(U.width*.5,0,0),nt.halfHeight.set(0,U.height*.5,0),i.rectArea[m]=nt,m++}else if(U.isPointLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),nt.distance=U.distance,nt.decay=U.decay,U.castShadow){let ht=U.shadow,Q=e.get(U);Q.shadowIntensity=ht.intensity,Q.shadowBias=ht.bias,Q.shadowNormalBias=ht.normalBias,Q.shadowRadius=ht.radius,Q.shadowMapSize=ht.mapSize,Q.shadowCameraNear=ht.camera.near,Q.shadowCameraFar=ht.camera.far,i.pointShadow[x]=Q,i.pointShadowMap[x]=ot,i.pointShadowMatrix[x]=U.shadow.matrix,b++}i.point[x]=nt,x++}else if(U.isHemisphereLight){let nt=t.get(U);nt.skyColor.copy(U.color).multiplyScalar(q),nt.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[d]=nt,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let A=i.hash;(A.directionalLength!==p||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==C||A.numPointShadows!==b||A.numSpotShadows!==y||A.numSpotMaps!==V||A.numLightProbes!==P)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=d,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+V-I,i.spotLightMap.length=V,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=P,A.directionalLength=p,A.pointLength=x,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=C,A.numPointShadows=b,A.numSpotShadows=y,A.numSpotMaps=V,A.numLightProbes=P,i.version=ry++)}function c(l,u){let f=0,g=0,p=0,x=0,v=0,m=u.matrixWorldInverse;for(let d=0,C=l.length;d<C;d++){let b=l[d];if(b.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let y=i.point[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),g++}else if(b.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Xm(n){let t=new ay(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xm(n),t.set(s,[a])):r>=o.length?(a=new Xm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function uy(n,t,e){let i=new lo,s=new Wt,r=new Wt,o=new Ne,a=new xl({depthPacking:im}),c=new _l,l={},u=e.maxTextureSize,f={[hs]:Xn,[Xn]:hs,[ln]:ln},g=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:ly,fragmentShader:hy}),p=g.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Se(x,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let d=this.type;this.render=function(I,P,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ds),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let q=d!==Zi&&this.type===Zi,$=d===Zi&&this.type!==Zi;for(let ot=0,nt=I.length;ot<nt;ot++){let ht=I[ot],Q=ht.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let _t=Q.getFrameExtents();if(s.multiply(_t),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/_t.x),s.x=r.x*_t.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/_t.y),s.y=r.y*_t.y,Q.mapSize.y=r.y)),Q.map===null||q===!0||$===!0){let Nt=this.type!==Zi?{minFilter:ti,magFilter:ti}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Xi(s.x,s.y,Nt),Q.map.texture.name=ht.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let yt=Q.getViewportCount();for(let Nt=0;Nt<yt;Nt++){let $t=Q.getViewport(Nt);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),Y.viewport(o),Q.updateMatrices(ht,Nt),i=Q.getFrustum(),y(P,A,Q.camera,ht,this.type)}Q.isPointLightShadow!==!0&&this.type===Zi&&C(Q,A),Q.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,U)};function C(I,P){let A=t.update(v);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Xi(s.x,s.y)),g.uniforms.shadow_pass.value=I.map.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(P,null,A,g,v,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(P,null,A,p,v,null)}function b(I,P,A,E){let S=null,U=A.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(U!==void 0)S=U;else if(S=A.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let Y=S.uuid,q=P.uuid,$=l[Y];$===void 0&&($={},l[Y]=$);let ot=$[q];ot===void 0&&(ot=S.clone(),$[q]=ot,P.addEventListener("dispose",V)),S=ot}if(S.visible=P.visible,S.wireframe=P.wireframe,E===Zi?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:f[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=n.properties.get(S);Y.light=A}return S}function y(I,P,A,E,S){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&S===Zi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,I.matrixWorld);let q=t.update(I),$=I.material;if(Array.isArray($)){let ot=q.groups;for(let nt=0,ht=ot.length;nt<ht;nt++){let Q=ot[nt],_t=$[Q.materialIndex];if(_t&&_t.visible){let yt=b(I,_t,E,S);I.onBeforeShadow(n,I,P,A,q,yt,Q),n.renderBufferDirect(A,null,q,yt,I,Q),I.onAfterShadow(n,I,P,A,q,yt,Q)}}}else if($.visible){let ot=b(I,$,E,S);I.onBeforeShadow(n,I,P,A,q,ot,null),n.renderBufferDirect(A,null,q,ot,I,null),I.onAfterShadow(n,I,P,A,q,ot,null)}}let Y=I.children;for(let q=0,$=Y.length;q<$;q++)y(Y[q],P,A,E,S)}function V(I){I.target.removeEventListener("dispose",V);for(let A in l){let E=l[A],S=I.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var fy={[Ll]:zl,[Dl]:Fl,[Ul]:Ol,[hr]:Nl,[zl]:Ll,[Fl]:Dl,[Ol]:Ul,[Nl]:hr};function dy(n,t){function e(){let L=!1,Rt=new Ne,Et=null,bt=new Ne(0,0,0,0);return{setMask:function(Pt){Et!==Pt&&!L&&(n.colorMask(Pt,Pt,Pt,Pt),Et=Pt)},setLocked:function(Pt){L=Pt},setClear:function(Pt,gt,kt,ie,Ae){Ae===!0&&(Pt*=ie,gt*=ie,kt*=ie),Rt.set(Pt,gt,kt,ie),bt.equals(Rt)===!1&&(n.clearColor(Pt,gt,kt,ie),bt.copy(Rt))},reset:function(){L=!1,Et=null,bt.set(-1,0,0,0)}}}function i(){let L=!1,Rt=!1,Et=null,bt=null,Pt=null;return{setReversed:function(gt){if(Rt!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Rt=gt;let ie=Pt;Pt=null,this.setClear(ie)}},getReversed:function(){return Rt},setTest:function(gt){gt?Ft(n.DEPTH_TEST):Jt(n.DEPTH_TEST)},setMask:function(gt){Et!==gt&&!L&&(n.depthMask(gt),Et=gt)},setFunc:function(gt){if(Rt&&(gt=fy[gt]),bt!==gt){switch(gt){case Ll:n.depthFunc(n.NEVER);break;case zl:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case hr:n.depthFunc(n.LEQUAL);break;case Ul:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=gt}},setLocked:function(gt){L=gt},setClear:function(gt){Pt!==gt&&(Rt&&(gt=1-gt),n.clearDepth(gt),Pt=gt)},reset:function(){L=!1,Et=null,bt=null,Pt=null,Rt=!1}}}function s(){let L=!1,Rt=null,Et=null,bt=null,Pt=null,gt=null,kt=null,ie=null,Ae=null;return{setTest:function(ue){L||(ue?Ft(n.STENCIL_TEST):Jt(n.STENCIL_TEST))},setMask:function(ue){Rt!==ue&&!L&&(n.stencilMask(ue),Rt=ue)},setFunc:function(ue,Ge,qn){(Et!==ue||bt!==Ge||Pt!==qn)&&(n.stencilFunc(ue,Ge,qn),Et=ue,bt=Ge,Pt=qn)},setOp:function(ue,Ge,qn){(gt!==ue||kt!==Ge||ie!==qn)&&(n.stencilOp(ue,Ge,qn),gt=ue,kt=Ge,ie=qn)},setLocked:function(ue){L=ue},setClear:function(ue){Ae!==ue&&(n.clearStencil(ue),Ae=ue)},reset:function(){L=!1,Rt=null,Et=null,bt=null,Pt=null,gt=null,kt=null,ie=null,Ae=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},g=new WeakMap,p=[],x=null,v=!1,m=null,d=null,C=null,b=null,y=null,V=null,I=null,P=new le(0,0,0),A=0,E=!1,S=null,U=null,Y=null,q=null,$=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,ht=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Q)[1]),nt=ht>=1):Q.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),nt=ht>=2);let _t=null,yt={},Nt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),ge=new Ne().fromArray(Nt),ct=new Ne().fromArray($t);function xt(L,Rt,Et,bt){let Pt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(L,gt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<Et;kt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(Rt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return gt}let qt={};qt[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),qt[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qt[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ft(n.DEPTH_TEST),o.setFunc(hr),we(!1),Le(mf),Ft(n.CULL_FACE),J(ds);function Ft(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Jt(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function ee(L,Rt){return f[L]!==Rt?(n.bindFramebuffer(L,Rt),f[L]=Rt,L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Rt),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Qt(L,Rt){let Et=p,bt=!1;if(L){Et=g.get(Rt),Et===void 0&&(Et=[],g.set(Rt,Et));let Pt=L.textures;if(Et.length!==Pt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,kt=Pt.length;gt<kt;gt++)Et[gt]=n.COLOR_ATTACHMENT0+gt;Et.length=Pt.length,bt=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,bt=!0);bt&&n.drawBuffers(Et)}function Te(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let Me={[Ds]:n.FUNC_ADD,[Pp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};Me[Lp]=n.MIN,Me[zp]=n.MAX;let ve={[Dp]:n.ZERO,[Up]:n.ONE,[Np]:n.SRC_COLOR,[jc]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[kp]:n.DST_COLOR,[Op]:n.DST_ALPHA,[Fp]:n.ONE_MINUS_SRC_COLOR,[Qc]:n.ONE_MINUS_SRC_ALPHA,[Gp]:n.ONE_MINUS_DST_COLOR,[Bp]:n.ONE_MINUS_DST_ALPHA,[Hp]:n.CONSTANT_COLOR,[Wp]:n.ONE_MINUS_CONSTANT_COLOR,[Xp]:n.CONSTANT_ALPHA,[qp]:n.ONE_MINUS_CONSTANT_ALPHA};function J(L,Rt,Et,bt,Pt,gt,kt,ie,Ae,ue){if(L===ds){v===!0&&(Jt(n.BLEND),v=!1);return}if(v===!1&&(Ft(n.BLEND),v=!0),L!==Rp){if(L!==m||ue!==E){if((d!==Ds||y!==Ds)&&(n.blendEquation(n.FUNC_ADD),d=Ds,y=Ds),ue)switch(L){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.ONE,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}C=null,b=null,V=null,I=null,P.set(0,0,0),A=0,m=L,E=ue}return}Pt=Pt||Rt,gt=gt||Et,kt=kt||bt,(Rt!==d||Pt!==y)&&(n.blendEquationSeparate(Me[Rt],Me[Pt]),d=Rt,y=Pt),(Et!==C||bt!==b||gt!==V||kt!==I)&&(n.blendFuncSeparate(ve[Et],ve[bt],ve[gt],ve[kt]),C=Et,b=bt,V=gt,I=kt),(ie.equals(P)===!1||Ae!==A)&&(n.blendColor(ie.r,ie.g,ie.b,Ae),P.copy(ie),A=Ae),m=L,E=!1}function se(L,Rt){L.side===ln?Jt(n.CULL_FACE):Ft(n.CULL_FACE);let Et=L.side===Xn;Rt&&(Et=!Et),we(Et),L.blending===lr&&L.transparent===!1?J(ds):J(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;a.setTest(bt),bt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ye(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ft(n.SAMPLE_ALPHA_TO_COVERAGE):Jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(L){S!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),S=L)}function Le(L){L!==Ap?(Ft(n.CULL_FACE),L!==U&&(L===mf?n.cullFace(n.BACK):L===Cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Jt(n.CULL_FACE),U=L}function Vt(L){L!==Y&&(nt&&n.lineWidth(L),Y=L)}function ye(L,Rt,Et){L?(Ft(n.POLYGON_OFFSET_FILL),(q!==Rt||$!==Et)&&(n.polygonOffset(Rt,Et),q=Rt,$=Et)):Jt(n.POLYGON_OFFSET_FILL)}function Yt(L){L?Ft(n.SCISSOR_TEST):Jt(n.SCISSOR_TEST)}function de(L){L===void 0&&(L=n.TEXTURE0+ot-1),_t!==L&&(n.activeTexture(L),_t=L)}function De(L,Rt,Et){Et===void 0&&(_t===null?Et=n.TEXTURE0+ot-1:Et=_t);let bt=yt[Et];bt===void 0&&(bt={type:void 0,texture:void 0},yt[Et]=bt),(bt.type!==L||bt.texture!==Rt)&&(_t!==Et&&(n.activeTexture(Et),_t=Et),n.bindTexture(L,Rt||qt[L]),bt.type=L,bt.texture=Rt)}function H(){let L=yt[_t];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ut(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Zt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ot(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xt(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function jt(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ht(L){ge.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ge.copy(L))}function re(L){ct.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ct.copy(L))}function te(L,Rt){let Et=l.get(Rt);Et===void 0&&(Et=new WeakMap,l.set(Rt,Et));let bt=Et.get(L);bt===void 0&&(bt=n.getUniformBlockIndex(Rt,L.name),Et.set(L,bt))}function Dt(L,Rt){let bt=l.get(Rt).get(L);c.get(Rt)!==bt&&(n.uniformBlockBinding(Rt,bt,L.__bindingPointIndex),c.set(Rt,bt))}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},_t=null,yt={},f={},g=new WeakMap,p=[],x=null,v=!1,m=null,d=null,C=null,b=null,y=null,V=null,I=null,P=new le(0,0,0),A=0,E=!1,S=null,U=null,Y=null,q=null,$=null,ge.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ft,disable:Jt,bindFramebuffer:ee,drawBuffers:Qt,useProgram:Te,setBlending:J,setMaterial:se,setFlipSided:we,setCullFace:Le,setLineWidth:Vt,setPolygonOffset:ye,setScissorTest:Yt,activeTexture:de,bindTexture:De,unbindTexture:H,compressedTexImage2D:T,compressedTexImage3D:it,texImage2D:jt,texImage3D:St,updateUBOMapping:te,uniformBlockBinding:Dt,texStorage2D:Ot,texStorage3D:Xt,texSubImage2D:ut,texSubImage3D:Mt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Zt,scissor:Ht,viewport:re,reset:Lt}}function py(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,u=new WeakMap,f,g=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(H,T){return p?new OffscreenCanvas(H,T):ro("canvas")}function v(H,T,it){let ut=1,Mt=De(H);if((Mt.width>it||Mt.height>it)&&(ut=it/Math.max(Mt.width,Mt.height)),ut<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ft=Math.floor(ut*Mt.width),Zt=Math.floor(ut*Mt.height);f===void 0&&(f=x(ft,Zt));let Ot=T?x(ft,Zt):f;return Ot.width=ft,Ot.height=Zt,Ot.getContext("2d").drawImage(H,0,0,ft,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+ft+"x"+Zt+")."),Ot}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),H;return H}function m(H){return H.generateMipmaps}function d(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(H,T,it,ut,Mt=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ft=T;if(T===n.RED&&(it===n.FLOAT&&(ft=n.R32F),it===n.HALF_FLOAT&&(ft=n.R16F),it===n.UNSIGNED_BYTE&&(ft=n.R8)),T===n.RED_INTEGER&&(it===n.UNSIGNED_BYTE&&(ft=n.R8UI),it===n.UNSIGNED_SHORT&&(ft=n.R16UI),it===n.UNSIGNED_INT&&(ft=n.R32UI),it===n.BYTE&&(ft=n.R8I),it===n.SHORT&&(ft=n.R16I),it===n.INT&&(ft=n.R32I)),T===n.RG&&(it===n.FLOAT&&(ft=n.RG32F),it===n.HALF_FLOAT&&(ft=n.RG16F),it===n.UNSIGNED_BYTE&&(ft=n.RG8)),T===n.RG_INTEGER&&(it===n.UNSIGNED_BYTE&&(ft=n.RG8UI),it===n.UNSIGNED_SHORT&&(ft=n.RG16UI),it===n.UNSIGNED_INT&&(ft=n.RG32UI),it===n.BYTE&&(ft=n.RG8I),it===n.SHORT&&(ft=n.RG16I),it===n.INT&&(ft=n.RG32I)),T===n.RGB_INTEGER&&(it===n.UNSIGNED_BYTE&&(ft=n.RGB8UI),it===n.UNSIGNED_SHORT&&(ft=n.RGB16UI),it===n.UNSIGNED_INT&&(ft=n.RGB32UI),it===n.BYTE&&(ft=n.RGB8I),it===n.SHORT&&(ft=n.RGB16I),it===n.INT&&(ft=n.RGB32I)),T===n.RGBA_INTEGER&&(it===n.UNSIGNED_BYTE&&(ft=n.RGBA8UI),it===n.UNSIGNED_SHORT&&(ft=n.RGBA16UI),it===n.UNSIGNED_INT&&(ft=n.RGBA32UI),it===n.BYTE&&(ft=n.RGBA8I),it===n.SHORT&&(ft=n.RGBA16I),it===n.INT&&(ft=n.RGBA32I)),T===n.RGB&&it===n.UNSIGNED_INT_5_9_9_9_REV&&(ft=n.RGB9_E5),T===n.RGBA){let Zt=Mt?la:Ie.getTransfer(ut);it===n.FLOAT&&(ft=n.RGBA32F),it===n.HALF_FLOAT&&(ft=n.RGBA16F),it===n.UNSIGNED_BYTE&&(ft=Zt===ke?n.SRGB8_ALPHA8:n.RGBA8),it===n.UNSIGNED_SHORT_4_4_4_4&&(ft=n.RGBA4),it===n.UNSIGNED_SHORT_5_5_5_1&&(ft=n.RGB5_A1)}return(ft===n.R16F||ft===n.R32F||ft===n.RG16F||ft===n.RG32F||ft===n.RGBA16F||ft===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function y(H,T){let it;return H?T===null||T===Hs||T===_o?it=n.DEPTH24_STENCIL8:T===Fi?it=n.DEPTH32F_STENCIL8:T===go&&(it=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hs||T===_o?it=n.DEPTH_COMPONENT24:T===Fi?it=n.DEPTH_COMPONENT32F:T===go&&(it=n.DEPTH_COMPONENT16),it}function V(H,T){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==ti&&H.minFilter!==zi?Math.log2(Math.max(T.width,T.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?T.mipmaps.length:1}function I(H){let T=H.target;T.removeEventListener("dispose",I),A(T),T.isVideoTexture&&u.delete(T)}function P(H){let T=H.target;T.removeEventListener("dispose",P),S(T)}function A(H){let T=i.get(H);if(T.__webglInit===void 0)return;let it=H.source,ut=g.get(it);if(ut){let Mt=ut[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&E(H),Object.keys(ut).length===0&&g.delete(it)}i.remove(H)}function E(H){let T=i.get(H);n.deleteTexture(T.__webglTexture);let it=H.source,ut=g.get(it);delete ut[T.__cacheKey],o.memory.textures--}function S(H){let T=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let Mt=0;Mt<T.__webglFramebuffer[ut].length;Mt++)n.deleteFramebuffer(T.__webglFramebuffer[ut][Mt]);else n.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)n.deleteFramebuffer(T.__webglFramebuffer[ut]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=H.textures;for(let ut=0,Mt=it.length;ut<Mt;ut++){let ft=i.get(it[ut]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),o.memory.textures--),i.remove(it[ut])}i.remove(H)}let U=0;function Y(){U=0}function q(){let H=U;return H>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+s.maxTextures),U+=1,H}function $(H){let T=[];return T.push(H.wrapS),T.push(H.wrapT),T.push(H.wrapR||0),T.push(H.magFilter),T.push(H.minFilter),T.push(H.anisotropy),T.push(H.internalFormat),T.push(H.format),T.push(H.type),T.push(H.generateMipmaps),T.push(H.premultiplyAlpha),T.push(H.flipY),T.push(H.unpackAlignment),T.push(H.colorSpace),T.join()}function ot(H,T){let it=i.get(H);if(H.isVideoTexture&&Yt(H),H.isRenderTargetTexture===!1&&H.version>0&&it.__version!==H.version){let ut=H.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{qt(it,H,T);return}}e.bindTexture(n.TEXTURE_2D,it.__webglTexture,n.TEXTURE0+T)}function nt(H,T){let it=i.get(H);if(H.version>0&&it.__version!==H.version){qt(it,H,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,it.__webglTexture,n.TEXTURE0+T)}function ht(H,T){let it=i.get(H);if(H.version>0&&it.__version!==H.version){qt(it,H,T);return}e.bindTexture(n.TEXTURE_3D,it.__webglTexture,n.TEXTURE0+T)}function Q(H,T){let it=i.get(H);if(H.version>0&&it.__version!==H.version){Ft(it,H,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture,n.TEXTURE0+T)}let _t={[Qn]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},yt={[ti]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[Oa]:n.NEAREST_MIPMAP_LINEAR,[zi]:n.LINEAR,[Gl]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},Nt={[rm]:n.NEVER,[um]:n.ALWAYS,[om]:n.LESS,[Rf]:n.LEQUAL,[am]:n.EQUAL,[hm]:n.GEQUAL,[cm]:n.GREATER,[lm]:n.NOTEQUAL};function $t(H,T){if(T.type===Fi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===zi||T.magFilter===Gl||T.magFilter===Oa||T.magFilter===Ji||T.minFilter===zi||T.minFilter===Gl||T.minFilter===Oa||T.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,_t[T.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,_t[T.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,_t[T.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,yt[T.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ti||T.minFilter!==Oa&&T.minFilter!==Ji||T.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ge(H,T){let it=!1;H.__webglInit===void 0&&(H.__webglInit=!0,T.addEventListener("dispose",I));let ut=T.source,Mt=g.get(ut);Mt===void 0&&(Mt={},g.set(ut,Mt));let ft=$(T);if(ft!==H.__cacheKey){Mt[ft]===void 0&&(Mt[ft]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,it=!0),Mt[ft].usedTimes++;let Zt=Mt[H.__cacheKey];Zt!==void 0&&(Mt[H.__cacheKey].usedTimes--,Zt.usedTimes===0&&E(T)),H.__cacheKey=ft,H.__webglTexture=Mt[ft].texture}return it}function ct(H,T,it){return Math.floor(Math.floor(H/it)/T)}function xt(H,T,it,ut){let ft=H.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,it,ut,T.data);else{ft.sort((St,Ht)=>St.start-Ht.start);let Zt=0;for(let St=1;St<ft.length;St++){let Ht=ft[Zt],re=ft[St],te=Ht.start+Ht.count,Dt=ct(re.start,T.width,4),Lt=ct(Ht.start,T.width,4);re.start<=te+1&&Dt===Lt&&ct(re.start+re.count-1,T.width,4)===Dt?Ht.count=Math.max(Ht.count,re.start+re.count-Ht.start):(++Zt,ft[Zt]=re)}ft.length=Zt+1;let Ot=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),jt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let St=0,Ht=ft.length;St<Ht;St++){let re=ft[St],te=Math.floor(re.start/4),Dt=Math.ceil(re.count/4),Lt=te%T.width,L=Math.floor(te/T.width),Rt=Dt,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),e.texSubImage2D(n.TEXTURE_2D,0,Lt,L,Rt,Et,it,ut,T.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ot),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,jt)}}function qt(H,T,it){let ut=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=n.TEXTURE_3D);let Mt=ge(H,T),ft=T.source;e.bindTexture(ut,H.__webglTexture,n.TEXTURE0+it);let Zt=i.get(ft);if(ft.version!==Zt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+it);let Ot=Ie.getPrimaries(Ie.workingColorSpace),Xt=T.colorSpace===ms?null:Ie.getPrimaries(T.colorSpace),jt=T.colorSpace===ms||Ot===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let St=v(T.image,!1,s.maxTextureSize);St=de(T,St);let Ht=r.convert(T.format,T.colorSpace),re=r.convert(T.type),te=b(T.internalFormat,Ht,re,T.colorSpace,T.isVideoTexture);$t(ut,T);let Dt,Lt=T.mipmaps,L=T.isVideoTexture!==!0,Rt=Zt.__version===void 0||Mt===!0,Et=ft.dataReady,bt=V(T,St);if(T.isDepthTexture)te=y(T.format===vo,T.type),Rt&&(L?e.texStorage2D(n.TEXTURE_2D,1,te,St.width,St.height):e.texImage2D(n.TEXTURE_2D,0,te,St.width,St.height,0,Ht,re,null));else if(T.isDataTexture)if(Lt.length>0){L&&Rt&&e.texStorage2D(n.TEXTURE_2D,bt,te,Lt[0].width,Lt[0].height);for(let Pt=0,gt=Lt.length;Pt<gt;Pt++)Dt=Lt[Pt],L?Et&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Dt.width,Dt.height,Ht,re,Dt.data):e.texImage2D(n.TEXTURE_2D,Pt,te,Dt.width,Dt.height,0,Ht,re,Dt.data);T.generateMipmaps=!1}else L?(Rt&&e.texStorage2D(n.TEXTURE_2D,bt,te,St.width,St.height),Et&&xt(T,St,Ht,re)):e.texImage2D(n.TEXTURE_2D,0,te,St.width,St.height,0,Ht,re,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){L&&Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,te,Lt[0].width,Lt[0].height,St.depth);for(let Pt=0,gt=Lt.length;Pt<gt;Pt++)if(Dt=Lt[Pt],T.format!==yi)if(Ht!==null)if(L){if(Et)if(T.layerUpdates.size>0){let kt=Nf(Dt.width,Dt.height,T.format,T.type);for(let ie of T.layerUpdates){let Ae=Dt.data.subarray(ie*kt/Dt.data.BYTES_PER_ELEMENT,(ie+1)*kt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,ie,Dt.width,Dt.height,1,Ht,Ae)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,Dt.width,Dt.height,St.depth,Ht,Dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pt,te,Dt.width,Dt.height,St.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,Dt.width,Dt.height,St.depth,Ht,re,Dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Pt,te,Dt.width,Dt.height,St.depth,0,Ht,re,Dt.data)}else{L&&Rt&&e.texStorage2D(n.TEXTURE_2D,bt,te,Lt[0].width,Lt[0].height);for(let Pt=0,gt=Lt.length;Pt<gt;Pt++)Dt=Lt[Pt],T.format!==yi?Ht!==null?L?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,Pt,0,0,Dt.width,Dt.height,Ht,Dt.data):e.compressedTexImage2D(n.TEXTURE_2D,Pt,te,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?Et&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Dt.width,Dt.height,Ht,re,Dt.data):e.texImage2D(n.TEXTURE_2D,Pt,te,Dt.width,Dt.height,0,Ht,re,Dt.data)}else if(T.isDataArrayTexture)if(L){if(Rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,te,St.width,St.height,St.depth),Et)if(T.layerUpdates.size>0){let Pt=Nf(St.width,St.height,T.format,T.type);for(let gt of T.layerUpdates){let kt=St.data.subarray(gt*Pt/St.data.BYTES_PER_ELEMENT,(gt+1)*Pt/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,St.width,St.height,1,Ht,re,kt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ht,re,St.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,te,St.width,St.height,St.depth,0,Ht,re,St.data);else if(T.isData3DTexture)L?(Rt&&e.texStorage3D(n.TEXTURE_3D,bt,te,St.width,St.height,St.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ht,re,St.data)):e.texImage3D(n.TEXTURE_3D,0,te,St.width,St.height,St.depth,0,Ht,re,St.data);else if(T.isFramebufferTexture){if(Rt)if(L)e.texStorage2D(n.TEXTURE_2D,bt,te,St.width,St.height);else{let Pt=St.width,gt=St.height;for(let kt=0;kt<bt;kt++)e.texImage2D(n.TEXTURE_2D,kt,te,Pt,gt,0,Ht,re,null),Pt>>=1,gt>>=1}}else if(Lt.length>0){if(L&&Rt){let Pt=De(Lt[0]);e.texStorage2D(n.TEXTURE_2D,bt,te,Pt.width,Pt.height)}for(let Pt=0,gt=Lt.length;Pt<gt;Pt++)Dt=Lt[Pt],L?Et&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Ht,re,Dt):e.texImage2D(n.TEXTURE_2D,Pt,te,Ht,re,Dt);T.generateMipmaps=!1}else if(L){if(Rt){let Pt=De(St);e.texStorage2D(n.TEXTURE_2D,bt,te,Pt.width,Pt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ht,re,St)}else e.texImage2D(n.TEXTURE_2D,0,te,Ht,re,St);m(T)&&d(ut),Zt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}H.__version=T.version}function Ft(H,T,it){if(T.image.length!==6)return;let ut=ge(H,T),Mt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+it);let ft=i.get(Mt);if(Mt.version!==ft.__version||ut===!0){e.activeTexture(n.TEXTURE0+it);let Zt=Ie.getPrimaries(Ie.workingColorSpace),Ot=T.colorSpace===ms?null:Ie.getPrimaries(T.colorSpace),Xt=T.colorSpace===ms||Zt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let jt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,Ht=[];for(let gt=0;gt<6;gt++)!jt&&!St?Ht[gt]=v(T.image[gt],!0,s.maxCubemapSize):Ht[gt]=St?T.image[gt].image:T.image[gt],Ht[gt]=de(T,Ht[gt]);let re=Ht[0],te=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),Lt=b(T.internalFormat,te,Dt,T.colorSpace),L=T.isVideoTexture!==!0,Rt=ft.__version===void 0||ut===!0,Et=Mt.dataReady,bt=V(T,re);$t(n.TEXTURE_CUBE_MAP,T);let Pt;if(jt){L&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Lt,re.width,re.height);for(let gt=0;gt<6;gt++){Pt=Ht[gt].mipmaps;for(let kt=0;kt<Pt.length;kt++){let ie=Pt[kt];T.format!==yi?te!==null?L?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,ie.width,ie.height,te,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,Lt,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,ie.width,ie.height,te,Dt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,Lt,ie.width,ie.height,0,te,Dt,ie.data)}}}else{if(Pt=T.mipmaps,L&&Rt){Pt.length>0&&bt++;let gt=De(Ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,Lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(St){L?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ht[gt].width,Ht[gt].height,te,Dt,Ht[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Lt,Ht[gt].width,Ht[gt].height,0,te,Dt,Ht[gt].data);for(let kt=0;kt<Pt.length;kt++){let Ae=Pt[kt].image[gt].image;L?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,Ae.width,Ae.height,te,Dt,Ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,Lt,Ae.width,Ae.height,0,te,Dt,Ae.data)}}else{L?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,te,Dt,Ht[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Lt,te,Dt,Ht[gt]);for(let kt=0;kt<Pt.length;kt++){let ie=Pt[kt];L?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,te,Dt,ie.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,Lt,te,Dt,ie.image[gt])}}}m(T)&&d(n.TEXTURE_CUBE_MAP),ft.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}H.__version=T.version}function Jt(H,T,it,ut,Mt,ft){let Zt=r.convert(it.format,it.colorSpace),Ot=r.convert(it.type),Xt=b(it.internalFormat,Zt,Ot,it.colorSpace),jt=i.get(T),St=i.get(it);if(St.__renderTarget=T,!jt.__hasExternalTextures){let Ht=Math.max(1,T.width>>ft),re=Math.max(1,T.height>>ft);Mt===n.TEXTURE_3D||Mt===n.TEXTURE_2D_ARRAY?e.texImage3D(Mt,ft,Xt,Ht,re,T.depth,0,Zt,Ot,null):e.texImage2D(Mt,ft,Xt,Ht,re,0,Zt,Ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Mt,St.__webglTexture,0,Vt(T)):(Mt===n.TEXTURE_2D||Mt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,Mt,St.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(H,T,it){if(n.bindRenderbuffer(n.RENDERBUFFER,H),T.depthBuffer){let ut=T.depthTexture,Mt=ut&&ut.isDepthTexture?ut.type:null,ft=y(T.stencilBuffer,Mt),Zt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=Vt(T);ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,ft,T.width,T.height):it?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Zt,n.RENDERBUFFER,H)}else{let ut=T.textures;for(let Mt=0;Mt<ut.length;Mt++){let ft=ut[Mt],Zt=r.convert(ft.format,ft.colorSpace),Ot=r.convert(ft.type),Xt=b(ft.internalFormat,Zt,Ot,ft.colorSpace),jt=Vt(T);it&&ye(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Xt,T.width,T.height):ye(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,Xt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(H,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=i.get(T.depthTexture);ut.__renderTarget=T,(!ut.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot(T.depthTexture,0);let Mt=ut.__webglTexture,ft=Vt(T);if(T.depthTexture.format===so)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Mt,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===vo)ye(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Mt,0,ft):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Te(H){let T=i.get(H),it=H.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==H.depthTexture){let ut=H.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",Mt)};ut.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=ut}if(H.depthTexture&&!T.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let ut=H.texture.mipmaps;ut&&ut.length>0?Qt(T.__webglFramebuffer[0],H):Qt(T.__webglFramebuffer,H)}else if(it){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=n.createRenderbuffer(),ee(T.__webglDepthbuffer[ut],H,!1);else{let Mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,ft)}}else{let ut=H.texture.mipmaps;if(ut&&ut.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ee(T.__webglDepthbuffer,H,!1);else{let Mt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,ft)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(H,T,it){let ut=i.get(H);T!==void 0&&Jt(ut.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),it!==void 0&&Te(H)}function ve(H){let T=H.texture,it=i.get(H),ut=i.get(T);H.addEventListener("dispose",P);let Mt=H.textures,ft=H.isWebGLCubeRenderTarget===!0,Zt=Mt.length>1;if(Zt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=T.version,o.memory.textures++),ft){it.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer[Ot]=[];for(let Xt=0;Xt<T.mipmaps.length;Xt++)it.__webglFramebuffer[Ot][Xt]=n.createFramebuffer()}else it.__webglFramebuffer[Ot]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)it.__webglFramebuffer[Ot]=n.createFramebuffer()}else it.__webglFramebuffer=n.createFramebuffer();if(Zt)for(let Ot=0,Xt=Mt.length;Ot<Xt;Ot++){let jt=i.get(Mt[Ot]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&ye(H)===!1){it.__webglMultisampledFramebuffer=n.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ot=0;Ot<Mt.length;Ot++){let Xt=Mt[Ot];it.__webglColorRenderbuffer[Ot]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,it.__webglColorRenderbuffer[Ot]);let jt=r.convert(Xt.format,Xt.colorSpace),St=r.convert(Xt.type),Ht=b(Xt.internalFormat,jt,St,Xt.colorSpace,H.isXRRenderTarget===!0),re=Vt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,Ht,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,it.__webglColorRenderbuffer[Ot])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(it.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(it.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),$t(n.TEXTURE_CUBE_MAP,T);for(let Ot=0;Ot<6;Ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let Xt=0;Xt<T.mipmaps.length;Xt++)Jt(it.__webglFramebuffer[Ot][Xt],H,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Xt);else Jt(it.__webglFramebuffer[Ot],H,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);m(T)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Ot=0,Xt=Mt.length;Ot<Xt;Ot++){let jt=Mt[Ot],St=i.get(jt);e.bindTexture(n.TEXTURE_2D,St.__webglTexture),$t(n.TEXTURE_2D,jt),Jt(it.__webglFramebuffer,H,jt,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,0),m(jt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let Ot=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ot=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ot,ut.__webglTexture),$t(Ot,T),T.mipmaps&&T.mipmaps.length>0)for(let Xt=0;Xt<T.mipmaps.length;Xt++)Jt(it.__webglFramebuffer[Xt],H,T,n.COLOR_ATTACHMENT0,Ot,Xt);else Jt(it.__webglFramebuffer,H,T,n.COLOR_ATTACHMENT0,Ot,0);m(T)&&d(Ot),e.unbindTexture()}H.depthBuffer&&Te(H)}function J(H){let T=H.textures;for(let it=0,ut=T.length;it<ut;it++){let Mt=T[it];if(m(Mt)){let ft=C(H),Zt=i.get(Mt).__webglTexture;e.bindTexture(ft,Zt),d(ft),e.unbindTexture()}}}let se=[],we=[];function Le(H){if(H.samples>0){if(ye(H)===!1){let T=H.textures,it=H.width,ut=H.height,Mt=n.COLOR_BUFFER_BIT,ft=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Zt=i.get(H),Ot=T.length>1;if(Ot)for(let jt=0;jt<T.length;jt++)e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Xt=H.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let jt=0;jt<T.length;jt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Mt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Mt|=n.STENCIL_BUFFER_BIT)),Ot){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[jt]);let St=i.get(T[jt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,St,0)}n.blitFramebuffer(0,0,it,ut,0,0,it,ut,Mt,n.NEAREST),c===!0&&(se.length=0,we.length=0,se.push(n.COLOR_ATTACHMENT0+jt),H.depthBuffer&&H.resolveDepthBuffer===!1&&(se.push(ft),we.push(ft),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,we)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ot)for(let jt=0;jt<T.length;jt++){e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.RENDERBUFFER,Zt.__webglColorRenderbuffer[jt]);let St=i.get(T[jt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+jt,n.TEXTURE_2D,St,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let T=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Vt(H){return Math.min(s.maxSamples,H.samples)}function ye(H){let T=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Yt(H){let T=o.render.frame;u.get(H)!==T&&(u.set(H,T),H.update())}function de(H,T){let it=H.colorSpace,ut=H.format,Mt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||it!==ur&&it!==ms&&(Ie.getTransfer(it)===ke?(ut!==yi||Mt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),T}function De(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=Y,this.setTexture2D=ot,this.setTexture2DArray=nt,this.setTexture3D=ht,this.setTextureCube=Q,this.rebindTextures=Me,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=ye}function my(n,t){function e(i,s=ms){let r,o=Ie.getTransfer(s);if(i===Ni)return n.UNSIGNED_BYTE;if(i===Hl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return n.BYTE;if(i===Sf)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Hs)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===xo)return n.HALF_FLOAT;if(i===wf)return n.ALPHA;if(i===Ef)return n.RGB;if(i===yi)return n.RGBA;if(i===so)return n.DEPTH_COMPONENT;if(i===vo)return n.DEPTH_STENCIL;if(i===Xl)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Tf)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Zl)return n.RGBA_INTEGER;if(i===Ba||i===ka||i===Ga||i===Va)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===$l||i===Kl||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===th)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===gh||i===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ha)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Af||i===_h||i===vh||i===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ui({vertexShader:gy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends us{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,g=null,p=null,x=null,v=new Jf,m=e.getContextAttributes(),d=null,C=null,b=[],y=[],V=new Wt,I=null,P=new An;P.viewport=new Ne;let A=new An;A.viewport=new Ne;let E=[P,A],S=new Rl,U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=b[ct];return xt===void 0&&(xt=new ao,b[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=b[ct];return xt===void 0&&(xt=new ao,b[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=b[ct];return xt===void 0&&(xt=new ao,b[ct]=xt),xt.getHandSpace()};function q(ct){let xt=y.indexOf(ct.inputSource);if(xt===-1)return;let qt=b[xt];qt!==void 0&&(qt.update(ct.inputSource,ct.frame,l||o),qt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function $(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ot);for(let ct=0;ct<b.length;ct++){let xt=y[ct];xt!==null&&(y[ct]=null,b[ct].disconnect(xt))}U=null,Y=null,v.reset(),t.setRenderTarget(d),p=null,g=null,f=null,s=null,C=null,ge.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(V.width,V.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return g!==null?g:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ot),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(V),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,Ft=null,Jt=null;m.depth&&(Jt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=m.stencil?vo:so,Ft=m.stencil?_o:Hs);let ee={colorFormat:e.RGBA8,depthFormat:Jt,scaleFactor:r};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(ee),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),C=new Xi(g.textureWidth,g.textureHeight,{format:yi,type:Ni,depthTexture:new ya(g.textureWidth,g.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let qt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Xi(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ot(ct){for(let xt=0;xt<ct.removed.length;xt++){let qt=ct.removed[xt],Ft=y.indexOf(qt);Ft>=0&&(y[Ft]=null,b[Ft].disconnect(qt))}for(let xt=0;xt<ct.added.length;xt++){let qt=ct.added[xt],Ft=y.indexOf(qt);if(Ft===-1){for(let ee=0;ee<b.length;ee++)if(ee>=y.length){y.push(qt),Ft=ee;break}else if(y[ee]===null){y[ee]=qt,Ft=ee;break}if(Ft===-1)break}let Jt=b[Ft];Jt&&Jt.connect(qt)}}let nt=new K,ht=new K;function Q(ct,xt,qt){nt.setFromMatrixPosition(xt.matrixWorld),ht.setFromMatrixPosition(qt.matrixWorld);let Ft=nt.distanceTo(ht),Jt=xt.projectionMatrix.elements,ee=qt.projectionMatrix.elements,Qt=Jt[14]/(Jt[10]-1),Te=Jt[14]/(Jt[10]+1),Me=(Jt[9]+1)/Jt[5],ve=(Jt[9]-1)/Jt[5],J=(Jt[8]-1)/Jt[0],se=(ee[8]+1)/ee[0],we=Qt*J,Le=Qt*se,Vt=Ft/(-J+se),ye=Vt*-J;if(xt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(ye),ct.translateZ(Vt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Jt[10]===-1)ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let Yt=Qt+Vt,de=Te+Vt,De=we-ye,H=Le+(Ft-ye),T=Me*Te/de*Yt,it=ve*Te/de*Yt;ct.projectionMatrix.makePerspective(De,H,T,it,Yt,de),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function _t(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let xt=ct.near,qt=ct.far;v.texture!==null&&(v.depthNear>0&&(xt=v.depthNear),v.depthFar>0&&(qt=v.depthFar)),S.near=A.near=P.near=xt,S.far=A.far=P.far=qt,(U!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,Y=S.far),P.layers.mask=ct.layers.mask|2,A.layers.mask=ct.layers.mask|4,S.layers.mask=P.layers.mask|A.layers.mask;let Ft=ct.parent,Jt=S.cameras;_t(S,Ft);for(let ee=0;ee<Jt.length;ee++)_t(Jt[ee],Ft);Jt.length===2?Q(S,P,A):S.projectionMatrix.copy(P.projectionMatrix),yt(ct,S,Ft)};function yt(ct,xt,qt){qt===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(qt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=nl*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(g===null&&p===null))return c},this.setFoveation=function(ct){c=ct,g!==null&&(g.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Nt=null;function $t(ct,xt){if(u=xt.getViewerPose(l||o),x=xt,u!==null){let qt=u.views;p!==null&&(t.setRenderTargetFramebuffer(C,p.framebuffer),t.setRenderTarget(C));let Ft=!1;qt.length!==S.cameras.length&&(S.cameras.length=0,Ft=!0);for(let Qt=0;Qt<qt.length;Qt++){let Te=qt[Qt],Me=null;if(p!==null)Me=p.getViewport(Te);else{let J=f.getViewSubImage(g,Te);Me=J.viewport,Qt===0&&(t.setRenderTargetTextures(C,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(C))}let ve=E[Qt];ve===void 0&&(ve=new An,ve.layers.enable(Qt),ve.viewport=new Ne,E[Qt]=ve),ve.matrix.fromArray(Te.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Te.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Me.x,Me.y,Me.width,Me.height),Qt===0&&(S.matrix.copy(ve.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ft===!0&&S.cameras.push(ve)}let Jt=s.enabledFeatures;if(Jt&&Jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Qt=f.getDepthInformation(qt[0]);Qt&&Qt.isValid&&Qt.texture&&v.init(t,Qt,s.renderState)}}for(let qt=0;qt<b.length;qt++){let Ft=y[qt],Jt=b[qt];Ft!==null&&Jt!==void 0&&Jt.update(Ft,xt,l||o)}Nt&&Nt(ct,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),x=null}let ge=new qm;ge.setAnimationLoop($t),this.setAnimationLoop=function(ct){Nt=ct},this.dispose=function(){}}},br=new Di,_y=new We;function vy(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Lf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,C,b,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),g(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,C,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let C=t.get(d),b=C.envMap,y=C.envMapRotation;b&&(m.envMap.value=b,br.copy(y),br.x*=-1,br.y*=-1,br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(_y.makeRotationFromEuler(br)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,C,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*C,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function g(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,C){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let C=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,b){let y=b.program;i.uniformBlockBinding(C,y)}function l(C,b){let y=s[C.id];y===void 0&&(x(C),y=u(C),s[C.id]=y,C.addEventListener("dispose",m));let V=b.program;i.updateUBOMapping(C,V);let I=t.render.frame;r[C.id]!==I&&(g(C),r[C.id]=I)}function u(C){let b=f();C.__bindingPointIndex=b;let y=n.createBuffer(),V=C.__size,I=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,V,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){let b=s[C.id],y=C.uniforms,V=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let I=0,P=y.length;I<P;I++){let A=Array.isArray(y[I])?y[I]:[y[I]];for(let E=0,S=A.length;E<S;E++){let U=A[E];if(p(U,I,E,V)===!0){let Y=U.__offset,q=Array.isArray(U.value)?U.value:[U.value],$=0;for(let ot=0;ot<q.length;ot++){let nt=q[ot],ht=v(nt);typeof nt=="number"||typeof nt=="boolean"?(U.__data[0]=nt,n.bufferSubData(n.UNIFORM_BUFFER,Y+$,U.__data)):nt.isMatrix3?(U.__data[0]=nt.elements[0],U.__data[1]=nt.elements[1],U.__data[2]=nt.elements[2],U.__data[3]=0,U.__data[4]=nt.elements[3],U.__data[5]=nt.elements[4],U.__data[6]=nt.elements[5],U.__data[7]=0,U.__data[8]=nt.elements[6],U.__data[9]=nt.elements[7],U.__data[10]=nt.elements[8],U.__data[11]=0):(nt.toArray(U.__data,$),$+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(C,b,y,V){let I=C.value,P=b+"_"+y;if(V[P]===void 0)return typeof I=="number"||typeof I=="boolean"?V[P]=I:V[P]=I.clone(),!0;{let A=V[P];if(typeof I=="number"||typeof I=="boolean"){if(A!==I)return V[P]=I,!0}else if(A.equals(I)===!1)return A.copy(I),!0}return!1}function x(C){let b=C.uniforms,y=0,V=16;for(let P=0,A=b.length;P<A;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,U=E.length;S<U;S++){let Y=E[S],q=Array.isArray(Y.value)?Y.value:[Y.value];for(let $=0,ot=q.length;$<ot;$++){let nt=q[$],ht=v(nt),Q=y%V,_t=Q%ht.boundary,yt=Q+_t;y+=_t,yt!==0&&V-yt<ht.storage&&(y+=V-yt),Y.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=ht.storage}}}let I=y%V;return I>0&&(y+=V-I),C.__size=y,C.__cache={},this}function v(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function m(C){let b=C.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Eh=class{constructor(t={}){let{canvas:e=fm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,C=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,V=!1;this._outputColorSpace=ze;let I=0,P=0,A=null,E=-1,S=null,U=new Ne,Y=new Ne,q=null,$=new le(0),ot=0,nt=e.width,ht=e.height,Q=1,_t=null,yt=null,Nt=new Ne(0,0,nt,ht),$t=new Ne(0,0,nt,ht),ge=!1,ct=new lo,xt=!1,qt=!1,Ft=new We,Jt=new We,ee=new K,Qt=new Ne,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ve(){return A===null?Q:1}let J=i;function se(_,D){return e.getContext(_,D)}try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pl}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),J===null){let D="webgl2";if(J=se(D,_),J===null)throw se(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let we,Le,Vt,ye,Yt,de,De,H,T,it,ut,Mt,ft,Zt,Ot,Xt,jt,St,Ht,re,te,Dt,Lt,L;function Rt(){we=new O2(J),we.init(),Dt=new my(J,we),Le=new I2(J,we,t,Dt),Vt=new dy(J,we),Le.reverseDepthBuffer&&g&&Vt.buffers.depth.setReversed(!0),ye=new G2(J),Yt=new ty,de=new py(J,we,Vt,Yt,Le,Dt,ye),De=new z2(y),H=new F2(y),T=new Yg(J),Lt=new R2(J,T),it=new B2(J,T,ye,Lt),ut=new H2(J,it,T,ye),Ht=new V2(J,Le,de),Xt=new L2(Yt),Mt=new Qv(y,De,H,we,Le,Lt,Xt),ft=new vy(y,Yt),Zt=new ny,Ot=new cy(we),St=new C2(y,De,H,Vt,ut,p,c),jt=new uy(y,ut,Le),L=new yy(J,ye,Le,Vt),re=new P2(J,we,ye),te=new k2(J,we,ye),ye.programs=Mt.programs,y.capabilities=Le,y.extensions=we,y.properties=Yt,y.renderLists=Zt,y.shadowMap=jt,y.state=Vt,y.info=ye}Rt();let Et=new $f(y,J);this.xr=Et,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let _=we.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=we.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(_){_!==void 0&&(Q=_,this.setSize(nt,ht,!1))},this.getSize=function(_){return _.set(nt,ht)},this.setSize=function(_,D,O=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=_,ht=D,e.width=Math.floor(_*Q),e.height=Math.floor(D*Q),O===!0&&(e.style.width=_+"px",e.style.height=D+"px"),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(nt*Q,ht*Q).floor()},this.setDrawingBufferSize=function(_,D,O){nt=_,ht=D,Q=O,e.width=Math.floor(_*O),e.height=Math.floor(D*O),this.setViewport(0,0,_,D)},this.getCurrentViewport=function(_){return _.copy(U)},this.getViewport=function(_){return _.copy(Nt)},this.setViewport=function(_,D,O,X){_.isVector4?Nt.set(_.x,_.y,_.z,_.w):Nt.set(_,D,O,X),Vt.viewport(U.copy(Nt).multiplyScalar(Q).round())},this.getScissor=function(_){return _.copy($t)},this.setScissor=function(_,D,O,X){_.isVector4?$t.set(_.x,_.y,_.z,_.w):$t.set(_,D,O,X),Vt.scissor(Y.copy($t).multiplyScalar(Q).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(_){Vt.setScissorTest(ge=_)},this.setOpaqueSort=function(_){_t=_},this.setTransparentSort=function(_){yt=_},this.getClearColor=function(_){return _.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,O=!0){let X=0;if(_){let k=!1;if(A!==null){let st=A.texture.format;k=st===Zl||st===Yl||st===ql}if(k){let st=A.texture.type,tt=st===Ni||st===Hs||st===go||st===_o||st===Hl||st===Wl,rt=St.getClearColor(),et=St.getClearAlpha(),mt=rt.r,vt=rt.g,dt=rt.b;tt?(x[0]=mt,x[1]=vt,x[2]=dt,x[3]=et,J.clearBufferuiv(J.COLOR,0,x)):(v[0]=mt,v[1]=vt,v[2]=dt,v[3]=et,J.clearBufferiv(J.COLOR,0,v))}else X|=J.COLOR_BUFFER_BIT}D&&(X|=J.DEPTH_BUFFER_BIT),O&&(X|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),St.dispose(),Zt.dispose(),Ot.dispose(),Yt.dispose(),De.dispose(),H.dispose(),ut.dispose(),Lt.dispose(),L.dispose(),Mt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",wi),Et.removeEventListener("sessionend",ji),Ke.stop()};function bt(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let _=ye.autoReset,D=jt.enabled,O=jt.autoUpdate,X=jt.needsUpdate,k=jt.type;Rt(),ye.autoReset=_,jt.enabled=D,jt.autoUpdate=O,jt.needsUpdate=X,jt.type=k}function gt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function kt(_){let D=_.target;D.removeEventListener("dispose",kt),ie(D)}function ie(_){Ae(_),Yt.remove(_)}function Ae(_){let D=Yt.get(_).programs;D!==void 0&&(D.forEach(function(O){Mt.releaseProgram(O)}),_.isShaderMaterial&&Mt.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,O,X,k,st){D===null&&(D=Te);let tt=k.isMesh&&k.matrixWorld.determinant()<0,rt=ts(_,D,O,X,k);Vt.setMaterial(X,tt);let et=O.index,mt=1;if(X.wireframe===!0){if(et=it.getWireframeAttribute(O),et===void 0)return;mt=2}let vt=O.drawRange,dt=O.attributes.position,wt=vt.start*mt,pt=(vt.start+vt.count)*mt;st!==null&&(wt=Math.max(wt,st.start*mt),pt=Math.min(pt,(st.start+st.count)*mt)),et!==null?(wt=Math.max(wt,0),pt=Math.min(pt,et.count)):dt!=null&&(wt=Math.max(wt,0),pt=Math.min(pt,dt.count));let Ct=pt-wt;if(Ct<0||Ct===1/0)return;Lt.setup(k,X,rt,O,et);let Tt,At=re;if(et!==null&&(Tt=T.get(et),At=te,At.setIndex(Tt)),k.isMesh)X.wireframe===!0?(Vt.setLineWidth(X.wireframeLinewidth*ve()),At.setMode(J.LINES)):At.setMode(J.TRIANGLES);else if(k.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),Vt.setLineWidth(zt*ve()),k.isLineSegments?At.setMode(J.LINES):k.isLineLoop?At.setMode(J.LINE_LOOP):At.setMode(J.LINE_STRIP)}else k.isPoints?At.setMode(J.POINTS):k.isSprite&&At.setMode(J.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))At.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let zt=k._multiDrawStarts,he=k._multiDrawCounts,Kt=k._multiDrawCount,Fe=et?T.get(et).bytesPerElement:1,Xe=Yt.get(X).currentProgram.getUniforms();for(let Oe=0;Oe<Kt;Oe++)Xe.setValue(J,"_gl_DrawID",Oe),At.render(zt[Oe]/Fe,he[Oe])}else if(k.isInstancedMesh)At.renderInstances(wt,Ct,k.count);else if(O.isInstancedBufferGeometry){let zt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,he=Math.min(O.instanceCount,zt);At.renderInstances(wt,Ct,he)}else At.render(wt,Ct)};function ue(_,D,O){_.transparent===!0&&_.side===ln&&_.forceSinglePass===!1?(_.side=Xn,_.needsUpdate=!0,Ei(_,D,O),_.side=hs,_.needsUpdate=!0,Ei(_,D,O),_.side=ln):Ei(_,D,O)}this.compile=function(_,D,O=null){O===null&&(O=_),d=Ot.get(O),d.init(D),b.push(d),O.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),_!==O&&_.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights();let X=new Set;return _.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let st=k.material;if(st)if(Array.isArray(st))for(let tt=0;tt<st.length;tt++){let rt=st[tt];ue(rt,O,k),X.add(rt)}else ue(st,O,k),X.add(st)}),d=b.pop(),X},this.compileAsync=function(_,D,O=null){let X=this.compile(_,D,O);return new Promise(k=>{function st(){if(X.forEach(function(tt){Yt.get(tt).currentProgram.isReady()&&X.delete(tt)}),X.size===0){k(_);return}setTimeout(st,10)}we.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Ge=null;function qn(_){Ge&&Ge(_)}function wi(){Ke.stop()}function ji(){Ke.start()}let Ke=new qm;Ke.setAnimationLoop(qn),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(_){Ge=_,Et.setAnimationLoop(_),_===null?Ke.stop():Ke.start()},Et.addEventListener("sessionstart",wi),Et.addEventListener("sessionend",ji),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(D),D=Et.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,D,A),d=Ot.get(_,b.length),d.init(D),b.push(d),Jt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ct.setFromProjectionMatrix(Jt),qt=this.localClippingEnabled,xt=Xt.init(this.clippingPlanes,qt),m=Zt.get(_,C.length),m.init(),C.push(m),Et.enabled===!0&&Et.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&Bn(st,D,-1/0,y.sortObjects)}Bn(_,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(_t,yt),Me=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Me&&St.addToRenderList(m,_),this.info.render.frame++,xt===!0&&Xt.beginShadows();let O=d.state.shadowsArray;jt.render(O,_,D),xt===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(d.setupLights(),D.isArrayCamera){let st=D.cameras;if(k.length>0)for(let tt=0,rt=st.length;tt<rt;tt++){let et=st[tt];gi(X,k,_,et)}Me&&St.render(_);for(let tt=0,rt=st.length;tt<rt;tt++){let et=st[tt];oi(m,_,et,et.viewport)}}else k.length>0&&gi(X,k,_,D),Me&&St.render(_),oi(m,_,D);A!==null&&P===0&&(de.updateMultisampleRenderTarget(A),de.updateRenderTargetMipmap(A)),_.isScene===!0&&_.onAfterRender(y,_,D),Lt.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(d=b[b.length-1],xt===!0&&Xt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function Bn(_,D,O,X){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||ct.intersectsSprite(_)){X&&Qt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Jt);let tt=ut.update(_),rt=_.material;rt.visible&&m.push(_,tt,rt,O,Qt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||ct.intersectsObject(_))){let tt=ut.update(_),rt=_.material;if(X&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Qt.copy(_.boundingSphere.center)):(tt.boundingSphere===null&&tt.computeBoundingSphere(),Qt.copy(tt.boundingSphere.center)),Qt.applyMatrix4(_.matrixWorld).applyMatrix4(Jt)),Array.isArray(rt)){let et=tt.groups;for(let mt=0,vt=et.length;mt<vt;mt++){let dt=et[mt],wt=rt[dt.materialIndex];wt&&wt.visible&&m.push(_,tt,wt,O,Qt.z,dt)}}else rt.visible&&m.push(_,tt,rt,O,Qt.z,null)}}let st=_.children;for(let tt=0,rt=st.length;tt<rt;tt++)Bn(st[tt],D,O,X)}function oi(_,D,O,X){let k=_.opaque,st=_.transmissive,tt=_.transparent;d.setupLightsView(O),xt===!0&&Xt.setGlobalState(y.clippingPlanes,O),X&&Vt.viewport(U.copy(X)),k.length>0&&ai(k,D,O),st.length>0&&ai(st,D,O),tt.length>0&&ai(tt,D,O),Vt.buffers.depth.setTest(!0),Vt.buffers.depth.setMask(!0),Vt.buffers.color.setMask(!0),Vt.setPolygonOffset(!1)}function gi(_,D,O,X){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[X.id]===void 0&&(d.state.transmissionRenderTarget[X.id]=new Xi(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?xo:Ni,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let st=d.state.transmissionRenderTarget[X.id],tt=X.viewport||U;st.setSize(tt.z*y.transmissionResolutionScale,tt.w*y.transmissionResolutionScale);let rt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor($),ot=y.getClearAlpha(),ot<1&&y.setClearColor(16777215,.5),y.clear(),Me&&St.render(O);let et=y.toneMapping;y.toneMapping=ps;let mt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),d.setupLightsView(X),xt===!0&&Xt.setGlobalState(y.clippingPlanes,X),ai(_,O,X),de.updateMultisampleRenderTarget(st),de.updateRenderTargetMipmap(st),we.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let dt=0,wt=D.length;dt<wt;dt++){let pt=D[dt],Ct=pt.object,Tt=pt.geometry,At=pt.material,zt=pt.group;if(At.side===ln&&Ct.layers.test(X.layers)){let he=At.side;At.side=Xn,At.needsUpdate=!0,js(Ct,O,X,Tt,At,zt),At.side=he,At.needsUpdate=!0,vt=!0}}vt===!0&&(de.updateMultisampleRenderTarget(st),de.updateRenderTargetMipmap(st))}y.setRenderTarget(rt),y.setClearColor($,ot),mt!==void 0&&(X.viewport=mt),y.toneMapping=et}function ai(_,D,O){let X=D.isScene===!0?D.overrideMaterial:null;for(let k=0,st=_.length;k<st;k++){let tt=_[k],rt=tt.object,et=tt.geometry,mt=tt.group,vt=tt.material;vt.allowOverride===!0&&X!==null&&(vt=X),rt.layers.test(O.layers)&&js(rt,D,O,et,vt,mt)}}function js(_,D,O,X,k,st){_.onBeforeRender(y,D,O,X,k,st),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),k.onBeforeRender(y,D,O,X,_,st),k.transparent===!0&&k.side===ln&&k.forceSinglePass===!1?(k.side=Xn,k.needsUpdate=!0,y.renderBufferDirect(O,D,X,k,_,st),k.side=hs,k.needsUpdate=!0,y.renderBufferDirect(O,D,X,k,_,st),k.side=ln):y.renderBufferDirect(O,D,X,k,_,st),_.onAfterRender(y,D,O,X,k,st)}function Ei(_,D,O){D.isScene!==!0&&(D=Te);let X=Yt.get(_),k=d.state.lights,st=d.state.shadowsArray,tt=k.state.version,rt=Mt.getParameters(_,k.state,st,D,O),et=Mt.getProgramCacheKey(rt),mt=X.programs;X.environment=_.isMeshStandardMaterial?D.environment:null,X.fog=D.fog,X.envMap=(_.isMeshStandardMaterial?H:De).get(_.envMap||X.environment),X.envMapRotation=X.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,mt===void 0&&(_.addEventListener("dispose",kt),mt=new Map,X.programs=mt);let vt=mt.get(et);if(vt!==void 0){if(X.currentProgram===vt&&X.lightsStateVersion===tt)return Bi(_,rt),vt}else rt.uniforms=Mt.getUniforms(_),_.onBeforeCompile(rt,y),vt=Mt.acquireProgram(rt,et),mt.set(et,vt),X.uniforms=rt.uniforms;let dt=X.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(dt.clippingPlanes=Xt.uniform),Bi(_,rt),X.needsLights=es(_),X.lightsStateVersion=tt,X.needsLights&&(dt.ambientLightColor.value=k.state.ambient,dt.lightProbe.value=k.state.probe,dt.directionalLights.value=k.state.directional,dt.directionalLightShadows.value=k.state.directionalShadow,dt.spotLights.value=k.state.spot,dt.spotLightShadows.value=k.state.spotShadow,dt.rectAreaLights.value=k.state.rectArea,dt.ltc_1.value=k.state.rectAreaLTC1,dt.ltc_2.value=k.state.rectAreaLTC2,dt.pointLights.value=k.state.point,dt.pointLightShadows.value=k.state.pointShadow,dt.hemisphereLights.value=k.state.hemi,dt.directionalShadowMap.value=k.state.directionalShadowMap,dt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,dt.spotShadowMap.value=k.state.spotShadowMap,dt.spotLightMatrix.value=k.state.spotLightMatrix,dt.spotLightMap.value=k.state.spotLightMap,dt.pointShadowMap.value=k.state.pointShadowMap,dt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=vt,X.uniformsList=null,vt}function Qi(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=bo.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Bi(_,D){let O=Yt.get(_);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function ts(_,D,O,X,k){D.isScene!==!0&&(D=Te),de.resetTextureUnits();let st=D.fog,tt=X.isMeshStandardMaterial?D.environment:null,rt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ur,et=(X.isMeshStandardMaterial?H:De).get(X.envMap||tt),mt=X.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vt=!!O.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),dt=!!O.morphAttributes.position,wt=!!O.morphAttributes.normal,pt=!!O.morphAttributes.color,Ct=ps;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ct=y.toneMapping);let Tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,At=Tt!==void 0?Tt.length:0,zt=Yt.get(X),he=d.state.lights;if(xt===!0&&(qt===!0||_!==S)){let fn=_===S&&X.id===E;Xt.setState(X,_,fn)}let Kt=!1;X.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==he.state.version||zt.outputColorSpace!==rt||k.isBatchedMesh&&zt.batching===!1||!k.isBatchedMesh&&zt.batching===!0||k.isBatchedMesh&&zt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&zt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&zt.instancing===!1||!k.isInstancedMesh&&zt.instancing===!0||k.isSkinnedMesh&&zt.skinning===!1||!k.isSkinnedMesh&&zt.skinning===!0||k.isInstancedMesh&&zt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&zt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&zt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&zt.instancingMorph===!1&&k.morphTexture!==null||zt.envMap!==et||X.fog===!0&&zt.fog!==st||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Xt.numPlanes||zt.numIntersection!==Xt.numIntersection)||zt.vertexAlphas!==mt||zt.vertexTangents!==vt||zt.morphTargets!==dt||zt.morphNormals!==wt||zt.morphColors!==pt||zt.toneMapping!==Ct||zt.morphTargetsCount!==At)&&(Kt=!0):(Kt=!0,zt.__version=X.version);let Fe=zt.currentProgram;Kt===!0&&(Fe=Ei(X,D,k));let Xe=!1,Oe=!1,Ve=!1,Ce=Fe.getUniforms(),gn=zt.uniforms;if(Vt.useProgram(Fe.program)&&(Xe=!0,Oe=!0,Ve=!0),X.id!==E&&(E=X.id,Oe=!0),Xe||S!==_){Vt.buffers.depth.getReversed()?(Ft.copy(_.projectionMatrix),pm(Ft),mm(Ft),Ce.setValue(J,"projectionMatrix",Ft)):Ce.setValue(J,"projectionMatrix",_.projectionMatrix),Ce.setValue(J,"viewMatrix",_.matrixWorldInverse);let an=Ce.map.cameraPosition;an!==void 0&&an.setValue(J,ee.setFromMatrixPosition(_.matrixWorld)),Le.logarithmicDepthBuffer&&Ce.setValue(J,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ce.setValue(J,"isOrthographic",_.isOrthographicCamera===!0),S!==_&&(S=_,Oe=!0,Ve=!0)}if(k.isSkinnedMesh){Ce.setOptional(J,k,"bindMatrix"),Ce.setOptional(J,k,"bindMatrixInverse");let fn=k.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ce.setValue(J,"boneTexture",fn.boneTexture,de))}k.isBatchedMesh&&(Ce.setOptional(J,k,"batchingTexture"),Ce.setValue(J,"batchingTexture",k._matricesTexture,de),Ce.setOptional(J,k,"batchingIdTexture"),Ce.setValue(J,"batchingIdTexture",k._indirectTexture,de),Ce.setOptional(J,k,"batchingColorTexture"),k._colorsTexture!==null&&Ce.setValue(J,"batchingColorTexture",k._colorsTexture,de));let rn=O.morphAttributes;if((rn.position!==void 0||rn.normal!==void 0||rn.color!==void 0)&&Ht.update(k,O,Fe),(Oe||zt.receiveShadow!==k.receiveShadow)&&(zt.receiveShadow=k.receiveShadow,Ce.setValue(J,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(gn.envMap.value=et,gn.flipEnvMap.value=et.isCubeTexture&&et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&D.environment!==null&&(gn.envMapIntensity.value=D.environmentIntensity),Oe&&(Ce.setValue(J,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&Ms(gn,Ve),st&&X.fog===!0&&ft.refreshFogUniforms(gn,st),ft.refreshMaterialUniforms(gn,X,Q,ht,d.state.transmissionRenderTarget[_.id]),bo.upload(J,Qi(zt),gn,de)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(bo.upload(J,Qi(zt),gn,de),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ce.setValue(J,"center",k.center),Ce.setValue(J,"modelViewMatrix",k.modelViewMatrix),Ce.setValue(J,"normalMatrix",k.normalMatrix),Ce.setValue(J,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let fn=X.uniformsGroups;for(let an=0,je=fn.length;an<je;an++){let kn=fn[an];L.update(kn,Fe),L.bind(kn,Fe)}}return Fe}function Ms(_,D){_.ambientLightColor.needsUpdate=D,_.lightProbe.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function es(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(_,D,O){let X=Yt.get(_);X.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Yt.get(_.texture).__webglTexture=D,Yt.get(_.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:O,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let O=Yt.get(_);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};let z=J.createFramebuffer();this.setRenderTarget=function(_,D=0,O=0){A=_,I=D,P=O;let X=!0,k=null,st=!1,tt=!1;if(_){let et=Yt.get(_);if(et.__useDefaultFramebuffer!==void 0)Vt.bindFramebuffer(J.FRAMEBUFFER,null),X=!1;else if(et.__webglFramebuffer===void 0)de.setupRenderTarget(_);else if(et.__hasExternalTextures)de.rebindTextures(_,Yt.get(_.texture).__webglTexture,Yt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let dt=_.depthTexture;if(et.__boundDepthTexture!==dt){if(dt!==null&&Yt.has(dt)&&(_.width!==dt.image.width||_.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(_)}}let mt=_.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(tt=!0);let vt=Yt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(vt[D])?k=vt[D][O]:k=vt[D],st=!0):_.samples>0&&de.useMultisampledRTT(_)===!1?k=Yt.get(_).__webglMultisampledFramebuffer:Array.isArray(vt)?k=vt[O]:k=vt,U.copy(_.viewport),Y.copy(_.scissor),q=_.scissorTest}else U.copy(Nt).multiplyScalar(Q).floor(),Y.copy($t).multiplyScalar(Q).floor(),q=ge;if(O!==0&&(k=z),Vt.bindFramebuffer(J.FRAMEBUFFER,k)&&X&&Vt.drawBuffers(_,k),Vt.viewport(U),Vt.scissor(Y),Vt.setScissorTest(q),st){let et=Yt.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+D,et.__webglTexture,O)}else if(tt){let et=Yt.get(_.texture),mt=D;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,et.__webglTexture,O,mt)}else if(_!==null&&O!==0){let et=Yt.get(_.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,et.__webglTexture,O)}E=-1},this.readRenderTargetPixels=function(_,D,O,X,k,st,tt,rt=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&tt!==void 0&&(et=et[tt]),et){Vt.bindFramebuffer(J.FRAMEBUFFER,et);try{let mt=_.textures[rt],vt=mt.format,dt=mt.type;if(!Le.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-X&&O>=0&&O<=_.height-k&&(_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+rt),J.readPixels(D,O,X,k,Dt.convert(vt),Dt.convert(dt),st))}finally{let mt=A!==null?Yt.get(A).__webglFramebuffer:null;Vt.bindFramebuffer(J.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(_,D,O,X,k,st,tt,rt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&tt!==void 0&&(et=et[tt]),et)if(D>=0&&D<=_.width-X&&O>=0&&O<=_.height-k){Vt.bindFramebuffer(J.FRAMEBUFFER,et);let mt=_.textures[rt],vt=mt.format,dt=mt.type;if(!Le.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,wt),J.bufferData(J.PIXEL_PACK_BUFFER,st.byteLength,J.STREAM_READ),_.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+rt),J.readPixels(D,O,X,k,Dt.convert(vt),Dt.convert(dt),0);let pt=A!==null?Yt.get(A).__webglFramebuffer:null;Vt.bindFramebuffer(J.FRAMEBUFFER,pt);let Ct=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await dm(J,Ct,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,wt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,st),J.deleteBuffer(wt),J.deleteSync(Ct),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,O=0){let X=Math.pow(2,-O),k=Math.floor(_.image.width*X),st=Math.floor(_.image.height*X),tt=D!==null?D.x:0,rt=D!==null?D.y:0;de.setTexture2D(_,0),J.copyTexSubImage2D(J.TEXTURE_2D,O,0,0,tt,rt,k,st),Vt.unbindTexture()};let B=J.createFramebuffer(),W=J.createFramebuffer();this.copyTextureToTexture=function(_,D,O=null,X=null,k=0,st=null){st===null&&(k!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=k,k=0):st=0);let tt,rt,et,mt,vt,dt,wt,pt,Ct,Tt=_.isCompressedTexture?_.mipmaps[st]:_.image;if(O!==null)tt=O.max.x-O.min.x,rt=O.max.y-O.min.y,et=O.isBox3?O.max.z-O.min.z:1,mt=O.min.x,vt=O.min.y,dt=O.isBox3?O.min.z:0;else{let rn=Math.pow(2,-k);tt=Math.floor(Tt.width*rn),rt=Math.floor(Tt.height*rn),_.isDataArrayTexture?et=Tt.depth:_.isData3DTexture?et=Math.floor(Tt.depth*rn):et=1,mt=0,vt=0,dt=0}X!==null?(wt=X.x,pt=X.y,Ct=X.z):(wt=0,pt=0,Ct=0);let At=Dt.convert(D.format),zt=Dt.convert(D.type),he;D.isData3DTexture?(de.setTexture3D(D,0),he=J.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(de.setTexture2DArray(D,0),he=J.TEXTURE_2D_ARRAY):(de.setTexture2D(D,0),he=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,D.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,D.unpackAlignment);let Kt=J.getParameter(J.UNPACK_ROW_LENGTH),Fe=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Xe=J.getParameter(J.UNPACK_SKIP_PIXELS),Oe=J.getParameter(J.UNPACK_SKIP_ROWS),Ve=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,Tt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Tt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,mt),J.pixelStorei(J.UNPACK_SKIP_ROWS,vt),J.pixelStorei(J.UNPACK_SKIP_IMAGES,dt);let Ce=_.isDataArrayTexture||_.isData3DTexture,gn=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let rn=Yt.get(_),fn=Yt.get(D),an=Yt.get(rn.__renderTarget),je=Yt.get(fn.__renderTarget);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,an.__webglFramebuffer),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let kn=0;kn<et;kn++)Ce&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Yt.get(_).__webglTexture,k,dt+kn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Yt.get(D).__webglTexture,st,Ct+kn)),J.blitFramebuffer(mt,vt,tt,rt,wt,pt,tt,rt,J.DEPTH_BUFFER_BIT,J.NEAREST);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(k!==0||_.isRenderTargetTexture||Yt.has(_)){let rn=Yt.get(_),fn=Yt.get(D);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,B),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,W);for(let an=0;an<et;an++)Ce?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,rn.__webglTexture,k,dt+an):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,rn.__webglTexture,k),gn?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,fn.__webglTexture,st,Ct+an):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,fn.__webglTexture,st),k!==0?J.blitFramebuffer(mt,vt,tt,rt,wt,pt,tt,rt,J.COLOR_BUFFER_BIT,J.NEAREST):gn?J.copyTexSubImage3D(he,st,wt,pt,Ct+an,mt,vt,tt,rt):J.copyTexSubImage2D(he,st,wt,pt,mt,vt,tt,rt);Vt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Vt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else gn?_.isDataTexture||_.isData3DTexture?J.texSubImage3D(he,st,wt,pt,Ct,tt,rt,et,At,zt,Tt.data):D.isCompressedArrayTexture?J.compressedTexSubImage3D(he,st,wt,pt,Ct,tt,rt,et,At,Tt.data):J.texSubImage3D(he,st,wt,pt,Ct,tt,rt,et,At,zt,Tt):_.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,st,wt,pt,tt,rt,At,zt,Tt.data):_.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,st,wt,pt,Tt.width,Tt.height,At,Tt.data):J.texSubImage2D(J.TEXTURE_2D,st,wt,pt,tt,rt,At,zt,Tt);J.pixelStorei(J.UNPACK_ROW_LENGTH,Kt),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Fe),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Xe),J.pixelStorei(J.UNPACK_SKIP_ROWS,Oe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Ve),st===0&&D.generateMipmaps&&J.generateMipmap(he),Vt.unbindTexture()},this.copyTextureToTexture3D=function(_,D,O=null,X=null,k=0){return fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,D,O,X,k)},this.initRenderTarget=function(_){Yt.get(_).__webglFramebuffer===void 0&&de.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?de.setTextureCube(_,0):_.isData3DTexture?de.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?de.setTexture2DArray(_,0):de.setTexture2D(_,0),Vt.unbindTexture()},this.resetState=function(){I=0,P=0,A=null,Vt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Ki={gateX:249.34,gateZ:-104.05,x:247.41,z:-103.32,face:0},Km={paving:["paving","#b7ab96","#898478",.53,.81,4.24],stone:["stone","#af9f8d","#938f87",.57,.82,1.44],plaster:["limewash","#b39c87","#b29e8a",.91,.92,3.8],red:["lacquer","#986255","#876a58",.88,.75,2.4],carved:["lacquer","#b58f72","#876a58",.67,.85,2.4],timber:["lacquer","#715447","#876a58",.77,.86,2.6],teal:["lacquer","#63776d","#876a58",.74,.78,2.2],roof:["ceramic","#59676a","#707d7c",.85,.84,2.9],ridge:["ceramic","#8f8670","#707d7c",.59,.78,2.1],decoration:["lacquer","#c8ae89","#876a58",.19,.87,2.9]};function jm(n,t,e,i){let s={value:1},r={value:new Ne(239.4,259.6,-112.9,-90.8)},o={},a=new WeakSet,c=new xr,l={ready:!1,after:!0,sprite:null,frame:-1,atlas:-1,lights:null,oldBG:null,beforeExposure:n.toneMappingExposure},u=document.getElementById("materials-mode"),f=document.getElementById("material-after"),g=document.getElementById("material-before"),p=(I,P)=>c.loadAsync(I).then(A=>(A.colorSpace=ze,A.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy()),P&&(A.wrapS=A.wrapT=Qn),n.initTexture(A),A));function x(I,P){if(!I||!Km[P]||a.has(I))return;a.add(I);let A=Km[P],E={time:s,box:r,tint:{value:new le(A[1])},ref:{value:new le(A[2])},amount:{value:new Wt(A[3],A[4])},repeat:{value:1/A[5]},kind:{value:P==="plaster"?1:P==="paving"?2:0}},S=I.onBeforeCompile;I.onBeforeCompile=function(U,Y){S&&S.call(I,U,Y),Object.assign(U.uniforms,{pilotTime:E.time,pilotBox:E.box,pilotTint:E.tint,pilotReference:E.ref,pilotAmount:E.amount,pilotRepeat:E.repeat,pilotKind:E.kind,pilotTexture:{value:o[A[0]]}}),U.vertexShader=`varying vec3 vPilotW;
`+U.vertexShader.replace("#include <project_vertex>",`
   vec4 pilotPos = vec4(transformed, 1.0);
   #ifdef USE_INSTANCING
    pilotPos = instanceMatrix * pilotPos;
   #endif
   vPilotW = (modelMatrix * pilotPos).xyz;
   #include <project_vertex>`),U.fragmentShader=`varying vec3 vPilotW; uniform float pilotTime; uniform vec4 pilotBox; uniform vec3 pilotTint,pilotReference; uniform vec2 pilotAmount; uniform float pilotRepeat,pilotKind; uniform sampler2D pilotTexture; float pilotWeight;
`+U.fragmentShader,U.fragmentShader=U.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    vec3 nPilot = abs(normalize(cross(dFdx(vPilotW), dFdy(vPilotW))));
    vec2 dPilot = min(vPilotW.xz - pilotBox.xz, pilotBox.yw - vPilotW.xz);
    pilotWeight = pilotTime * smoothstep(0.0, 0.82, min(dPilot.x,dPilot.y));
    if(pilotWeight > 0.001) {
     vec3 uvw = vPilotW * pilotRepeat;
     // Both directions use metre-based coordinates. A diagonal cylindrical
     // projection keeps side grain continuous with one texture fetch.
     vec2 surfaceUv = nPilot.y>.58 ? uvw.xz : vec2((uvw.x+uvw.z),uvw.y);
     vec3 detail = texture2D(pilotTexture,surfaceUv).rgb;
     vec3 pigment = pilotTint * clamp(detail/pilotReference, vec3(0.54),vec3(1.48));
     if(pilotKind>0.5 && pilotKind<1.5){
      pigment*=mix(vec3(.77,.74,.70),vec3(1.),smoothstep(0.04,0.83,vPilotW.y));
     }
     if(pilotKind>1.5) pigment*=.93+(.07*sin(vPilotW.x*.36+sin(vPilotW.z*.42)));
     diffuseColor.rgb = mix(diffuseColor.rgb,pigment,pilotAmount.x*pilotWeight);
    }`),U.fragmentShader=U.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,pilotAmount.y,pilotWeight);`)},I.customProgramCacheKey=()=>"guard-pigment-shared-v1",I.needsUpdate=!0}function v(){let I=document.createElement("canvas");I.width=768,I.height=384;let P=I.getContext("2d"),A=P.createLinearGradient(0,0,0,384);for(let[S,U]of[[0,"#686d7a"],[.25,"#868c92"],[.44,"#c7bbb0"],[.52,"#d9c6ae"],[.66,"#9b8a80"],[1,"#615954"]])A.addColorStop(S,U);P.fillStyle=A,P.fillRect(0,0,768,384);let E=new bn(I);return E.colorSpace=ze,E.mapping=Vs,E}let m;function d(I){l.lights=I,l.lighting=Object.fromEntries(Object.entries(I).map(([P,A])=>[P,{color:A.color?.clone(),ground:A.groundColor?.clone(),position:A.position?.clone(),target:A.target?.position.clone(),intensity:A.intensity}])),l.oldBG=t.background,l.oldFog=t.fog.color.clone(),m=v()}function C(I){if(l.after=I,s.value=I?1:0,i.dataset.materialMode=I?"after":"before",g.setAttribute("aria-pressed",String(!I)),f.setAttribute("aria-pressed",String(I)),!l.lights)return;let{hemi:P,ambient:A,moon:E,interior:S,warm:U}=l.lights;for(let[Y,q]of Object.entries(l.lights)){let $=l.lighting[Y];$.color&&q.color.copy($.color),$.ground&&q.groundColor.copy($.ground),q.intensity=$.intensity,$.position&&q.position.copy($.position),$.target&&q.target.position.copy($.target)}t.background=l.oldBG,t.fog.color.copy(l.oldFog),n.toneMappingExposure=l.beforeExposure,I&&(n.toneMappingExposure=1.19,P.color.set("#ece0cf"),P.groundColor.set("#796254"),P.intensity=1.27,A.color.set("#b5a393"),A.intensity=.23,E.color.set("#f5dfc0"),E.intensity=1.01,E.position.set(246,10,-96),E.target.position.set(249.5,.4,-103),S.color.set("#c3c4d2"),S.intensity=.43,U.color.set("#e5b086"),U.intensity=.37,t.background=m,t.fog.color.set("#8e8984")),t.updateMatrixWorld(!0),n.shadowMap.enabled&&(n.shadowMap.needsUpdate=!0)}g.onclick=()=>C(!1),f.onclick=()=>C(!0);function b(I,P){return d(P),C(location.search.indexOf("coat=before")<0),Promise.all(["stone","paving","limewash","lacquer","ceramic"].map(A=>p("textures/guard-pilot/"+A+".webp",!0).then(E=>o[A]=E))).then(()=>{for(let[A,E]of Object.entries(I))for(let S of E)x(S,A);i.dataset.surfaceSet="ready",u.hidden=!1,l.ready=!0}).catch(()=>{i.dataset.surfaceSet="unavailable",u.hidden=!1,C(!1),document.getElementById("materials-status").textContent="\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C. \u041F\u043E\u043A\u0430\u0437\u0430\u043D \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0434\u0432\u043E\u0440.",f.disabled=!0})}function y(I,P,A,E){let S=new Wn(.8420454545454544,1.95);S.translate(0,1.95*(.5-18/528),0);let U=new Vn({transparent:!0,alphaTest:.2,depthWrite:!0,toneMapped:!1}),Y=new Se(S,U);Y.position.set(I,P+.012,A),Y.visible=!1,t.add(Y),l.sprite={sprite:Y,geom:S,mat:U,x:I,z:A,heading:E},Promise.all(["guard.webp","guard-mid.webp","guard-quarter.webp"].map(_t=>p("../guards/fan/"+_t,!1))).then(_t=>{l.sprite.textures=_t,Y.visible=!0,i.dataset.fanGuard="ready"}).catch(()=>i.dataset.fanGuard="unavailable");let q=document.createElement("canvas");q.width=q.height=64;let $=q.getContext("2d"),ot=$.createRadialGradient(32,32,1,32,32,30);ot.addColorStop(0,"#221a15a4"),ot.addColorStop(.46,"#221a155c"),ot.addColorStop(1,"#221a1500"),$.fillStyle=ot,$.fillRect(0,0,64,64);let nt=new bn(q);nt.colorSpace=ze;let ht=new Vn({map:nt,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1}),Q=new Se(new Wn(.82,.48),ht);Q.rotation.x=-Math.PI*.5,Q.position.set(I,P+.012,A),t.add(Q)}function V(){let I=l.sprite;if(!I?.textures)return;let P=Math.atan2(e.position.x-I.x,e.position.z-I.z);I.sprite.rotation.y=P;let A=I.heading-P,E=Math.PI/16,S=_t=>Math.atan2(Math.sin(_t),Math.cos(_t)),U=l.frame>=0&&Math.abs(S(A-l.frame*E))<=E*.5+.0096?l.frame:(Math.round(A/E)%32+32)%32;if(U===l.frame)return;let Y=U%2?2:U/2%2,q=Math.floor(Y===2?U/2:U/4),$=Y===2?8:4;Y!==l.atlas&&(I.mat.map=I.textures[Y],l.atlas<0&&(I.mat.needsUpdate=!0),l.atlas=Y);let ot=q%$/$,nt=ot+1/$,ht=(1-Math.floor(q/$))*.5,Q=I.geom.attributes.uv;Q.setXY(0,ot,ht+.5),Q.setXY(1,nt,ht+.5),Q.setXY(2,ot,ht),Q.setXY(3,nt,ht),Q.needsUpdate=!0,i.dataset.guardFrame=String(U),l.frame=U}return{ready:b,actor:y,tick:V}}var jf=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function Ah(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=jf(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function Ch(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(jf(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(jf(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Qf(n){return(n.pavilion?5.3:n.w*2+.15)/2+.67}function Qm(n){let t=Ah(n),e=n.map(s=>Ch(s,t)).filter(s=>s.L>=.56),i=[...t.values()];return(s,r,o=0)=>i.some(a=>Math.abs(s-a.x)<=a.r+o&&Math.abs(r-a.z)<=a.r+o)?!0:e.some(a=>{let c=(a.a-a.x)/a.L,l=(a.b-a.z)/a.L,u=s-a.x,f=r-a.z,g=u*c+f*l,p=u*l-f*c;return g>=-(a.trimStart?0:.78)-o&&g<=a.L+(a.trimEnd?0:.78)+o&&Math.abs(p)<=Qf(a)+o})}function t0(n,t,e,i=.22){return n.some(s=>t>=s.x0-i&&t<=s.x1+i&&e>=s.z0-i&&e<=s.z1+i)}var My={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},Xa=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),e0=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function n0(n,t,e,i){let s=My[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:f}=e,{x0:g,x1:p,z0:x,z1:v}=t,m=(g+p)/2,d=p-g,C=v-x,b=x+C*s.split,y=s.rear?x+C*s.rear:null,V=y?[y,b]:[b];for(let[P,A]of V.entries()){let E=s.gate.map(S=>({at:m+S*d,half:1.43}));o(g,A,p,A,E,2.7,.67);for(let[S,U]of E.entries())a(n+":division-"+P+"-"+S,s.names[0],U.at,A,"z",1,S===0),r([[U.at,A-6],[U.at,A+6]],1.37,"residential"),f.push({id:n+":crossing-"+P+"-"+S,x:U.at,z:A-4})}let I=[x,...V,v];for(let P=0;P<I.length-1;P++){let A=I[P],E=I[P+1],S=(A+E)/2,U=s.names[I.length-2-P];if(n==="princes"&&P===1){let q=[g,m-d*.115,m+d*.115,p],$=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let ot=0;ot<3;ot++){let[nt,ht]=q.slice(ot,ot+2),Q=(nt+ht)/2;i.push({id:n,room:n+":south-"+ot,name:$[ot]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:Xa(nt,A,ht,E),x:Q,z:S}),f.push({id:n+":south-"+ot,x:Q,z:S}),ot&&(o(nt,A+.5,nt,E-.5,[{at:S,half:1.43}],2.2,.58),a(n+":side-"+ot,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",nt,S,"x",ot===1?1:-1))}}else i.push({id:n,room:n+":yard-"+P,name:U,b:Xa(g,A,p,E),x:m,z:S}),f.push({id:n+":yard-"+P,x:m,z:S});r([[g+9,S],[p-9,S]],1.6,"residential");let Y=s.gate.map(q=>m+q*d);for(let q of Y)r([[q,A],[q,E]],1.68,"residential");r([[m,A+4],[m,E-4]],1.35,"residential");for(let q of[-1,1]){let $=m+q*(d*.39);c(n+":wing-"+P+"-"+q,Xa($-3.1,S-8,$+3.1,S-2),s.kind,"s",!1);let ot=m+q*(d*.31);l(Xa(ot-2.7,S+3,ot+2.7,E-5),2),u.push([m+q*3.4,S+2]);let nt=m+q*(d*.44);r([[nt,S+5],[nt,E-4]],1.38,"residential",!0)}if(P===0||s.kind==="royal")for(let q of[-1,1]){let $=m+q*d*.11;c(n+":hall-"+P+"-"+q,Xa($-3.1,S-12,$+3.1,S-4),s.kind)}}return!0}function i0(n,t,e){let i=n.find(s=>e0(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function s0(n,t,e){if(!n.some(i=>e0(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Rh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ph=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,Sy={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function r0(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Rh(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function o0(n,t,e){let i=n.find(s=>Ph(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function a0(n,t,e){let i=n.find(r=>Ph(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function c0(n,t,e,i){let s=Sy[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:f,lanterns:g,keypoints:p,exits:x}=e,v=(t.x0+t.x1)*.5,m=(t.z0+t.z1)*.5,d=t.z1-t.z0,C=t.x1-t.x0,b=t.z0+d*.615,y=t.z0+d*.49,V=n==="ancestral"?Math.max(v-C*.36,291.5):v-C*.36;i.ritual.push({id:n,b:t,x:v,z:m,split:b,...s}),c(n+":principal",Rh(v-C*.305,t.z0+4.4,v+C*.305,t.z0+Math.min(18,d*.252)),"royal","s",!0);for(let A of[-1,1]){let E=v+A*C*.31,S=A<0?V:v+C*.36;if(c(n+":wing:"+A,Rh(E-3.1,t.z1-d*.24,E+3.1,t.z1-3.4),"ritual","n",!1),r([[S,t.z0+d*.41],[S,b-3.3]],1.25,"ceremony",!0),r([[S,b-3.3],[S,b+3.3]],1.23,"ceremony"),r([[S,b+3.3],[S,t.z1-d*.24-1.6]],1.25,"ceremony",!0),r([[S,y],[v,y]],1.29,"ceremony"),g.push([v+A*5.1,b+3.46],[v+A*5.1,b-5.3]),n!=="ancestral"){let U=v+A*C*.215;l(Rh(U-4.1,y-5.2,U+4.1,y+3.1),0),s.garden==="pine"?u.push({x:U+.12,z:y-2.7,s:.92}):f.push({x:U+.21,z:y-1.6,r:1.55,h:1.33})}else{let U={x:v+A*6.6,z:y-2.4,r:.66};i.ritualObjects.push({...U,kind:"bronze"})}}{o(t.x0,b,t.x1,b,[{at:v,half:1.43},{at:V,half:1.43},{at:v+C*.36,half:1.43}],2.24,.46);for(let[A,E]of[[v,"axis"],[V,"west"],[v+C*.36,"east"]])a(n+":inner:"+E,s.back,A,b,"z",1,!1)}r([[v,t.z0+d*.274],[v,t.z1]],2.62,"ceremony");let I=t.z1-(n==="ancestral"?5:Math.min(11,d*.25)),P=t.z1-1.56;for(let A of[-1,1]){if(!x.includes(A<0?"w":"e"))continue;let E=A<0?t.x0:t.x1,S=E-A*2.15;r([[E,I],[S,I],[S,P],[v,P]],1.13,"ceremony")}return p.push({id:n+":ritual-front",x:v,z:b+7},{id:n+":ritual-back",x:v,z:y-3.1}),!0}function l0(n,t,e){let i=n.find(s=>Ph(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function h0(n,t,e){if(!t||!n.some(i=>Ph(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var by="#38575b",Ih="#527875",Tr="#cfb286",Ws="#e6d3ac",Lh="#b77f6d",wy="#495975";function td(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?wy:by,r.fillRect(0,0,i,s);let o=(p,x,v=2)=>{r.strokeStyle=x,r.lineWidth=v,r.strokeRect(p,p,i-p*2,s-p*2)};for(let[p,x,v]of[[4,Ws,3],[11,Tr,5],[19,Ih,10],[28,Lh,4],[33,Ws,1.8],[39,Tr,2],[49,Ws,1.2]])o(p,x,v);function a(p,x,v,m,d,C=0){r.beginPath(),r.ellipse(p,x,v,m,0,0,Math.PI*2),r.fillStyle=d,r.fill(),C&&(r.strokeStyle=Tr,r.lineWidth=C,r.stroke())}function c(p,x,v,m,d){r.save(),r.translate(p,x),r.rotate(v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-m*.88,-m*.85,-m*.69,-m*1.72,0,-m*1.97),r.bezierCurveTo(m*.76,-m*1.67,m*.8,-m*.67,0,0),r.fillStyle=d,r.fill(),r.lineWidth=1.5,r.strokeStyle=Tr,r.stroke(),r.beginPath(),r.moveTo(0,-m*.4),r.quadraticCurveTo(m*.13,-m,m*.025,-m*1.65),r.strokeStyle=Ws,r.lineWidth=1,r.stroke(),r.restore()}function l(p,x,v){for(let m=0;m<8;m++)c(p,x,m*Math.PI/4,v,[Ws,Ih,Lh,Ih][m%4]);for(let m=0;m<6;m++)c(p,x,m*Math.PI/3+.15,v*.63,m%2?Lh:Tr);a(p,x,v*.24,v*.24,Tr,1.7),a(p,x,v*.1,v*.1,Ws)}function u(p,x,v,m=1){r.save(),r.translate(p,x),r.rotate(v),r.scale(m,m),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Tr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,Ih),c(55,4,2.4,10,Lh),c(23,23,2.2,10,Ws),r.restore()}let f=(p,x,v,m,d=23)=>{r.beginPath(),r.roundRect(p,x,v,m,[d,d,d,d]),r.strokeStyle=Ws,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){f(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let p of[70,i-70])for(let x of[81,s-81])l(p,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let p=0;p<4;p++){let x=p*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let p of[75,437])for(let x of[75,437])l(p,x,12)}for(let p=0;p<11e3;p++){let x=Math.sin(p*51.41+4.2)*9754.012%1,v=Math.sin(p*13.8+9)*5347.58%1;r.fillStyle=p%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(v)*s,p%4*.52+.36,p%3*.65+.55)}let g=new bn(e);return g.colorSpace=ze,g.anisotropy=4,g}function Ey(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,f=c-o,g=Math.hypot(u,f);if(g<5e-4)return;let p=-f/g,x=u/g,v=5,m=(d,C,b)=>{let y=d*2*Math.PI/v;return[C+p*l*Math.cos(y),b+x*l*Math.cos(y),l*Math.sin(y)]};for(let d=0;d<v;d++)t(m(d,r,o),m(d+1,r,o),m(d,a,c),m(d+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ye;return s.setAttribute("position",new fe(n,3)),s.computeVertexNormals(),s}function u0({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=td(!0),c=td(),l=td(!1,!0),u=[c,l].map(I=>i("#eadcc4",I,.83,.03,{emissive:"#d6c6ab",emissiveMap:I,emissiveIntensity:.42})),f=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),p=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),v=i("#b7b7a3",r,.9),m=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),d=i("#9f826b",s,.86),C=Ey();function b(I,P,A,E,S,U=3.35,{trim:Y=!0,steps:q=!0,blush:$=!1}={}){let ot=Math.hypot(A-I,E-P);if(ot<2.1)return;let nt=Math.atan2(P-E,A-I),ht=Math.cos(nt),Q=Math.sin(nt),_t=(ct,xt)=>[I+ht*ct+Q*xt,P-Q*ct+ht*xt],yt=(ct,xt,qt,Ft,Jt,ee,Qt)=>{let[Te,Me]=_t(ct,qt);n(Te,xt,Me,Ft,Jt,ee,Qt,nt)},Nt=Math.max(1,Math.ceil(ot/2.83)),$t=ot/Nt,ge=S*2;for(let ct=0;ct<Nt;ct++){let xt=(ct+.5)*$t;yt(xt,U-.032,0,$t-.062,.053,ge-.08,u[ct%2]),yt(ct*$t+.046,U-.13,0,.146,.212,ge+.12,x),yt(ct*$t+.046,U-.237,0,.093,.037,ge+.1,m);for(let qt of[-1,1]){let Ft=qt*(S-.094),Jt=Math.min(.59,($t-.35)*.27);yt(xt,U-.2,Ft,$t-.17,.225,.07,f);for(let ee of[-1,1])yt(xt+ee*($t*.5-.176),U-.36,Ft,.103,.38,.2,p),yt(xt+ee*($t*.5-.176),U-.503,Ft,.168,.085,.23,m);if(Y)for(let ee of[-1,0,1]){let[Qt,Te]=_t(xt+ee*Jt,Ft);t(Qt,U-.495,Te,Jt*.89,.158,.52,m,nt,C)}}}for(let ct of[-1,1]){let xt=ct*(S+.006);yt(ot/2,U-.087,xt,ot-.08,.075,.103,m),yt(ot/2,U-.34,xt,ot-.1,.076,.112,$?g:x),Y&&yt(ot/2,U-.598,xt,ot-.16,.053,.088,d)}}function y(I,P,A=3.38,E=!1){n(I,.133,P,.39,.244,.39,v),e(I,(A+.24)*.5,P,.124,A-.24,E?p:g),n(I,A-.16,P,.31,.167,.35,x),n(I,A-.035,P,.39,.085,.42,m)}function V(I,P,A,E,S=3.35){let U=Math.min(A-.21,1.56),Y=2*U;n(I,S-.032,P,Y,.053,Y,u[0]);for(let[q,[$,ot,nt]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(I+$*U,S-.084,P+ot*U,Y+.07,.08,.105,m,nt),!E[q]){n(I+$*(A-.22),S-.18,P+ot*(A-.22),2*A-.43,.22,.11,f,nt);for(let ht of[-1,0,1])t(I+$*(A-.25)+ot*ht*.67,S-.37,P+ot*(A-.25)-$*ht*.67,.61,.151,.48,m,nt,C)}}return{segment:b,column:y,corner:V,finish:{stone:[v],red:[g],carved:[m,d],teal:[p,x],decoration:[...u,f]}}}function f0({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,m,d)=>s[x].push(...v,...m,...d),o=(x,v,m,d,C)=>{r(x,v,m,d),r(x,d,m,C)},a=Math.PI*2,c=(x,v,m)=>[Math.cos(v)*x,m,Math.sin(v)*x];function l(x,v,m=6,d=Math.PI/6){for(let C=1;C<v.length;C++)for(let b=0;b<m;b++){let y=b*a/m+d,V=(b+1)*a/m+d,[I,P]=v[C-1],[A,E]=v[C];o(x,c(P,y,I),c(E,y,A),c(P,V,I),c(E,V,A))}for(let[C,[b,y]]of v.entries())if(C===0||C===v.length-1)for(let V=0;V<m;V++){let I=c(y,V*a/m+d,b),P=c(y,(V+1)*a/m+d,b);C===0?r(x,[0,b,0],I,P):r(x,[0,b,0],P,I)}}function u(x,v,m,d,C=5){let b=m.map((U,Y)=>U-v[Y]),y=Math.hypot(...b);if(y<1e-4)return;for(let U=0;U<3;U++)b[U]/=y;let V=Math.abs(b[1])<.9?[0,1,0]:[1,0,0],I=(U,Y)=>[U[1]*Y[2]-U[2]*Y[1],U[2]*Y[0]-U[0]*Y[2],U[0]*Y[1]-U[1]*Y[0]],P=I(b,V),A=Math.hypot(...P);for(let U=0;U<3;U++)P[U]/=A;let E=I(b,P),S=(U,Y)=>Y.map((q,$)=>q+d*(P[$]*Math.cos(U*a/C)+E[$]*Math.sin(U*a/C)));for(let U=0;U<C;U++)o(x,S(U,v),S(U+1,v),S(U,m),S(U+1,m))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let d=(C,b)=>{let y=c(f,v,b),V=c(f,m,b),I=y.map((P,A)=>P+(V[A]-P)*C);return I[0]*=1.006,I[2]*=1.006,I};for(let[C,b]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let y=(C+b)/2;u("metal",d(C,2.84),d(y,2.97),.009,4),u("metal",d(y,2.97),d(b,2.84),.009,4),u("metal",d(C,2.84),d(y,2.74),.009,4),u("metal",d(y,2.74),d(b,2.84),.009,4)}for(let[C,b,y]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",d(C,2.24),d(C,y),.009,4),u("metal",d(C,y),d(b,2.24),.009,4);for(let[C,b,y,V]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(y,v,C),c(V,v+.12,b),.049),u("metal",c(y-.014,v,C+.022),c(V-.017,v+.12,b+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let d=1;d<m.length;d++){let[C,b]=m[d],[y,V]=m[d-1];u("gold",c(y,v,V),c(C,v,b),d<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},p=Object.entries(s).map(([x,v])=>{let m=new Ye,d=[];for(let C=0;C<v.length;C+=3)d.push(v[C]+v[C+2],v[C+1]);return m.setAttribute("position",new fe(v,3)),m.setAttribute("uv",new fe(d,2)),m.computeVertexNormals(),[m,g[x]]});return(x,v,m=0)=>{for(let[d,C]of p)n(x,m,v,.86,.86,.86,C,0,d)}}function d0({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(f,g,p,x,v)=>i[f].push(...g,...p,...x,...x,...p,...v),r=(f,g,p)=>[Math.cos(g)*f,p,Math.sin(g)*f],o=Math.PI*2;function a(f,g,p=6,x=Math.PI/6){for(let v=1;v<g.length;v++)for(let m=0;m<p;m++){let d=m*o/p+x,C=(m+1)*o/p+x,[b,y]=g[v-1],[V,I]=g[v];s(f,r(y,d,b),r(I,d,V),r(y,C,b),r(I,C,V))}}function c(f,g,p,x,v=5){let m=p.map((A,E)=>A-g[E]),d=Math.hypot(...m);if(d<1e-4)return;for(let A=0;A<3;A++)m[A]/=d;let C=Math.abs(m[1])<.9?[0,1,0]:[1,0,0],b=(A,E)=>[A[1]*E[2]-A[2]*E[1],A[2]*E[0]-A[0]*E[2],A[0]*E[1]-A[1]*E[0]],y=b(m,C),V=Math.hypot(...y);for(let A=0;A<3;A++)y[A]/=V;let I=b(m,y),P=(A,E)=>E.map((S,U)=>S+x*(y[U]*Math.cos(A*o/v)+I[U]*Math.sin(A*o/v)));for(let A=0;A<v;A++)s(f,P(A,g),P(A+1,g),P(A,p),P(A+1,p))}for(let f=0;f<5;f++)for(let g=0;g<8;g++){let p=g*o/8,x=(g+1)*o/8,v=m=>[f%2?0:Math.cos(m)*.018,-.028-f*.049+Math.sin(m)*.033,f%2?Math.cos(m)*.018:0];c("frame",v(p),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let g=f*o/6+Math.PI/6,p=(f+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(y,V,I=.324)=>{let P=r(I,g,V),A=r(I,p,V);return P.map((E,S)=>E+(A[S]-E)*y)};for(let[y,V]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let I=(y+V)*.5;c("gilt",x(y,-.345),x(I,-.306),.006,4),c("gilt",x(I,-.306),x(V,-.345),.006,4),c("gilt",x(y,-.96),x(I,-.919,.296),.006,4),c("gilt",x(I,-.919,.296),x(V,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let y=1;y<v.length;y++)c("gilt",r(v[y-1][0],g,v[y-1][1]),r(v[y][0],g,v[y][1]),.015,5);let[m,d,C]=r(.423,g,-.383),b=y=>[m,y,C];c("thread",b(d),b(-1.04),.007,5),c("gilt",b(-.735),b(-.695),.015,6),c("thread",b(-.891),b(-.73),.022,6),c("gilt",b(-1.022),b(-.985),.015,6),c("thread",b(-1.283),b(-1.015),.023,8);for(let y=0;y<5;y++)c("thread",[m+Math.cos(y*o/5)*.021,-1.272,C+Math.sin(y*o/5)*.021],[m+Math.cos(y*o/5)*.024,-1.309,C+Math.sin(y*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([f,g])=>{let p=new Ye,x=[];for(let v=0;v<g.length;v+=3)x.push(g[v]+g[v+2],g[v+1]);return p.setAttribute("position",new fe(g,3)),p.setAttribute("uv",new fe(x,2)),p.computeVertexNormals(),[p,l[f]]});return(f,g,p=3.98)=>{for(let[x,v]of u)n(f,p,g,.89,.89,.89,v,0,x)}}var zh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Mi=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var p0=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],ed=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?zh(t,r,e,o):zh(r,t,o,e)},nd=p0.map(n=>({...n,b:ed(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),m0=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:zh(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),qa=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=p0.find(r=>r.id===n);return{...s,t,id:e,label:i,run:ed(s,t-1.94,t+1.94,3.74,23.74),landing:ed(s,t-1.94,t+1.94,1.3,3.76)}}),Ty=zh(193.25,-426.38,501.5,-423.51),id={level:8.77,half:1.44,segments:nd,corners:m0,stairs:qa};function gs(n,t){for(let e of nd)if(Mi(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of qa){if(Mi(i,n,t))return 8.77;if(Mi(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function g0(n,t){return Mi(Ty,n,t)||qa.slice(0,2).some(e=>Mi(e.run,n,t)||Mi(e.landing,n,t))}function x0(n,t){for(let e of m0)if(Mi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of nd)if(Mi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of qa)if(Mi(e,n,t)||Mi(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var sd=(n,t)=>qa.some(e=>Mi(e.run,n,t)||Mi(e.landing,n,t));var Eo=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),_0=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Ay=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function v0(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:f,rockeries:g,water:p,keypoints:x},v,m){let d=+n.split("-").at(-1),C=n.startsWith("east"),[b,y]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],V=d%2?"w":"e",I=d%2?"e":"w",P=V==="w"?1:-1,A=e.z1-Math.min(11,(e.z1-e.z0)*.25),E=e.z0+10.2,S=y+.4,U=I==="w"?e.x0:e.x1,Y={id:n,name:t,b:e,wing:C?"east-palaces":"west-palaces",frontZ:A,backZ:E,entryX:V==="w"?e.x0:e.x1,wx:U,mid:S,theme:Ay[d]};v.push(Y);let q=e.x1-e.x0;o(n+":main",Eo(b-q*.255,e.z0+2.68,b+q*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",Eo(b+P*q*.13-3.1,e.z1-5,b+P*q*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,S,e.x1,S,[{at:b,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",b,S,"z",1,!1);let $=[[Y.entryX,A],[b,A],[b,S],[b,E],[U,E]];a($,1.34,"residence"),a([[b,e.z0+8.14],[b,E]],1.18,"residence");let ot=b-P*q*.3,nt=S-1.44;a([[ot,e.z0+3.7],[ot,nt]],1.35,"ladies",!0),a([[ot,nt],[b,nt]],.98,"residence");let ht=Eo(b-q*.26,S+.94,b-q*.1,A-1.43),Q=Eo(b+q*.1,S+.94,b+q*.26,A-1.43);for(let $t of[ht,Q])$t.z1-$t.z0>.55&&c($t,0);let _t=b+P*q*.3,yt=S-2.85,Nt=Eo(_t-3.3,yt-2.2,_t+3.3,yt+2);if(c(Nt,0),m.plots.push({x:_t,z:yt,kind:d===3?"bamboo":d===1?"rock":d===2||d===5?"pond":d===4?"pavilion":"peony",n:d,wing:Y.wing}),d===2||d===5){let $t=Eo(_t-3.04,yt-1.84,_t+3.04,yt+1.57);p.push({id:n+":pond",b:$t})}else d===4?f.push({x:_t-2.2,z:yt,a:_t+2.2,b:yt,w:1.45,pavilion:!0,carved:!0}):d===1?g.push({x:_t+.7,z:yt,r:1.32,h:1.27},{x:_t-1.43,z:yt+.35,r:.61,h:.58}):d===0&&l.push({x:_t+1.8,z:yt+.68,s:.68});for(let $t of[-1,1]){let ge=b+$t*q*.25;m.benches.push({x:ge,z:e.z1-2,w:1.9,d:.56}),u.push([b+$t*2.35,S-1.55],[b+$t*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:b,z:A},{id:n+":back-garden",x:b,z:E}),Y}function y0(n,t,e){let i=n.find(r=>_0(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function M0(n,t,e){if(!t||!n.some(i=>_0(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Dh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),rd=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,S0={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},b0=Object.keys(S0);function w0(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[f,g,p,x]=S0[n],v=t.x1-t.x0,m=t.z1-t.z0,d=(t.x0+t.x1)*.5,C=(t.z0+t.z1)*.5,b=Math.min(11,m*.21),y=Math.min(23,v*.32),V=t.z0+2.9,I=t.z1-2.9,P=d-v*.27,A=d+v*.27;e(n+":store",Dh(P-y*.5,V,P+y*.5,V+b),"service","s",!0),e(n+":work",Dh(A-y*.5,I-b,A+y*.5,I),"service","n",!0);let E=[d,t.z1-6.1],S={id:n,b:t,front:f,back:g,x:d,z:C,entry:E};l.push(S),i([[d,t.z0],[d,t.z1]],Math.min(v*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[Y,q]of[[P,1],[A,-1]]){let $=Y+(Y<d?-1:1)*y*.42,ot=q===1?V+b+3.3:t.z0+4,nt=q===1?t.z1-12:I-b-3.3;nt-ot>6.1&&(i([[$,ot],[$,nt]],1.63,"service",!0),i([[$,(ot+nt)/2],[d,(ot+nt)/2]],1.37,"service"))}let U=[[P,C+m*.095,p],[A,C-m*.095,x]];for(let[Y,q,$]of U){let ot=Dh(Y-3.05,q-2.02,Y+3.05,q+2.02);u.push({kind:$,x:Y,z:q,b:ot}),a.push([Y-3.47,q+2.2],[Y+3.47,q-2.23])}if(m>45)for(let Y of[-1,1]){let q=d+Y*v*.12,$=t.z0+m*.22;r(Dh(q-2.2,$-2.05,q+2.2,$+2.05),0),o.push({x:q,z:$,s:.73})}c.push({id:n+":service-front",x:d,z:t.z1-6.1},{id:n+":service-back",x:d,z:t.z0+6.1})}function E0(n,t,e){let i=n.find(s=>rd(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function T0(n,t,e){if(!t||!n.some(s=>rd(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>rd(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var Uh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),A0=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],C0=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],hn={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:A0,side:C0,portals:[...A0,...C0],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Uh(109,522,215,550),inner:Uh(115,464,209,514),bridgeLandings:[Uh(124,431,200,440.9),Uh(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var R0=[229,432];var I0={x0:-338,x1:633,z0:-541,z1:638},_s=([n,t])=>[n-R0[0],t-R0[1]],Pe=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Rr=(n,t,e,i)=>Pe(n-229,t-432,e-229,i-432),di=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,od=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],Cy=(n,t,e,i,s)=>Pe(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var L0=[Pe(-14,-103,119,24),Pe(108,-32,255,-9),Pe(231,-144,286,-18)],ad=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],Cr=[],$a=[],Za=[],z0=[],Ys=[],Ao=[],cd=[],Co=[],Ka=[],qs=[],ni=[],To=[],D0=[],ja=[],Ja=[],ld=[],Oi={},pi=[],Qa=[],hd={plots:[],benches:[]},Nh=[],ud=[],Si={ritual:[],ritualObjects:[],links:[],paving:[]};function nn(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=Cy(o,a,c,l,t);Ys.push(u),s.push(u),i&&To.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&D0.push({line:n,kind:e}),s}var Qe=(n,t,e="street",i=!1)=>nn(n.map(_s),t,e,i);function Ya(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Pe(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Pe(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));Cr.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function Ar(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return $a.push(c),c}function ei(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((f,g)=>f.at-g.at))a?Ya(c,t,l-u,t,r,o):Ya(n,c,n,l-u,r,o),c=l+u;a?Ya(c,t,e,t,r,o):Ya(n,c,n,i,r,o)}function xs(n,t,e="residence",i="s",s=!0){let[r,o]=od(t),a=t.x1-t.x0,c=t.z1-t.z0;Za.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&z0.push({x:r,z:i==="s"?t.z1:t.z0,face:i})}function Xs(n,t=3){cd.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;qs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function tc(n,t,e,i="sn",s="residence"){let r=Rr(...e);Oi[n]=t,Ao.push({id:n,b:r,style:s});let[o,a]=od(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(y,V,I,P,A,E)=>i.includes(y)?(Ar(n+":"+y,t,I,P,A,E,y==="s"),nn(A==="z"?[[I,P-3],[I,P+3]]:[[I-3,P],[I+3,P]],1.37),[{at:V,half:1.43}]):[],f=n==="imperial-garden"?162:o,g=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",x=p&&!i.includes("w")?r.z0+10.2:g,v=p&&!i.includes("e")?r.z0+10.2:g,m=()=>u("w",x,r.x0,x,"x",1),d=()=>u("e",v,r.x1,v,"x",-1);if(p&&(i+="we"),ei(r.x0,r.z0,r.x1,r.z0,u("n",f,f,r.z0,"z",1)),ei(r.x0,r.z1,r.x1,r.z1,u("s",f,f,r.z1,"z",-1)),ei(r.x0,r.z0,r.x0,r.z1,m()),ei(r.x1,r.z0,r.x1,r.z1,d()),p)return v0(n,t,r,{wall:Ya,edge:ei,gate:Ar,hall:xs,track:nn,lawn:Xs,trees:qs,lanterns:ni,galleries:To,rockeries:Ja,water:Co,keypoints:pi},Qa,hd),r;if(b0.includes(n))return w0(n,r,{hall:xs,track:nn,galleries:To,lawn:Xs,trees:qs,lanterns:ni,keypoints:pi},Nh,ud),r;if(c0(n,r,{track:nn,edge:ei,gate:Ar,hall:xs,lawn:Xs,trees:qs,rockeries:Ja,lanterns:ni,keypoints:pi,exits:i},Si)||(pi.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||n0(n,r,{track:nn,edge:ei,gate:Ar,hall:xs,lawn:Xs,lanterns:ni,keypoints:pi},ld))return r;let C=Math.min(c*.57,45),b=Math.min(l*.25,16);if(xs(n+":main",Pe(o-C/2,r.z0+5,o+C/2,r.z0+5+b),s),c>28&&l>27){let y=Math.min(l*.44,30),V=Math.min(8,c*.17),I=a+1,P=i.includes("w")?4.6:3,A=i.includes("e")?4.6:3;xs(n+":west",Pe(r.x0+P,I-y/2,r.x0+P+V,I+y/2),s,"s",!1),xs(n+":east",Pe(r.x1-A-V,I-y/2,r.x1-A,I+y/2),s,"s",!1)}if(c>38&&l>36)for(let y of[-1,1]){let V=o+y*c*.23,I=Pe(V-c*.105,r.z1-l*.32,V+c*.105,r.z1-4);Xs(I,3)}return ni.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function Ry(n,t,e=null){Co.push({id:n,b:t,span:e}),e&&(Ka.push({id:n+":bridge",b:e}),Ys.push(e))}function Fh(n,t,e,i="sn",s=!1){let r=tc(n,t,e,i,"garden"),[o,a]=od(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",f=u?162:o;nn([[f,r.z0],[f,r.z1]],7*.5,"garden");let p=u?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,v=l*.18,m=Pe(p-x,a-v,p+x,a+v);Ry(n+":pond",m,Pe(m.x0-2,a-1.6,m.x1+2,a+1.6)),nn([[f,a],[p+Math.sign(p-f)*(x+4),a]],1.6,"garden");for(let C of[-1,1]){let b=o+C*c*.24;Xs(Pe(b-c*.16,r.z0+4,b+c*.16,a-v-2),5),Xs(Pe(b-c*.16,a+v+2,b+c*.16,r.z1-4),5),ni.push([f+C*4.4,a-l*.32],[f+C*4.4,a+l*.32])}let d=u?f+21:f-(s?-1:1)*c*.22;return nn([[f,a],[d,a]],1.5,"garden"),To.push({x:d-3,z:a,a:d+3,b:a,w:2.25,pavilion:!0}),r}var Un=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=Rr(Un-i/2,e-s/2,Un+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,f=Pe(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:Pe(Un-229-u,f.z1,Un-229+u,f.z1+l)},{face:"n",b:Pe(Un-229-u,f.z0-l,Un-229+u,f.z0)}];ja.push({id:n,top:f,ramps:g,h:a}),xs(n,o,"royal","s",!1),Za.at(-1).base=a,Za.at(-1).monument=!0;let p=Rr(Un-i/2-14,e-s/2-15,Un+i/2+14,e+s/2+15);Ao.push({id:r?"imperial-family":n,b:p,style:"plaza"}),Oi[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,pi.push({id:n,x:Un-229,z:e+s/2+4-432})}Si.links=r0(ja,162);Si.paving.push(Rr(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])nn([[n,295],[n,124]],2.15,"ceremony",!0),pi.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Si.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});tc("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=Cr.length-4;n<Cr.length;n++)n>=0&&(Cr[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=_s([Un,t]);Ar(n,e,i,s,"z",-1,!0),ei(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),Ao.push({id:n,b:Rr(Un-48,t-8,Un+48,t+8),style:"plaza"}),Oi[n]=e,pi.push({id:n,x:i,z:s+3})}Qe([[Un,950],[Un,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])ni.push(_s([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=_s([n,t]);qs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])ni.push(_s([n,t]));Qe([[Un,44],[Un,9]],5.8,"axis");Qe([[280,728],[280,793]],2.45,"gallery",!0);Qe([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])Qe([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])Qe([[35,n],[714,n]],2.6,"cross");Qe([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])Qe([[n,38],[n,916]],2.25,"cross");var Py=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of Py)tc(...n);var U0=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of U0)nn(n,1.81,"ceremony");Si.walks=U0;for(let n of Si.ritual)Si.paving.push(n.b);var N0=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of N0)nn(n,2.14,"service-lane");for(let n of Nh)for(let t of $a.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;nn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&To.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var Iy=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;tc("west-palaces-"+n,Iy[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}Qe([[259,166],[259,319]],3.25,"ladies",!0);Qe([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Qe([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of Qa.filter(t=>t.wing==="west-palaces"))nn([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var Ly=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;tc("east-palaces-"+n,Ly[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}Qe([[521,163],[521,339]],3.4,"east");Qe([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Qe([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of Qa.filter(t=>t.wing==="east-palaces"))nn([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");Qe([[521,338],[521,357],[475,357]],2.1,"cross",!0);Qe([[516,171],[516,265]],1.25,"ladies",!0);Qe([[526,273],[526,291.5],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])ni.push(_s([t,n]));Fh("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=_s([n,t]);Ja.push({x:s,z:r,r:e,h:i})}Qe([[331,61],[331,75],[302,75]],1.5,"garden");Fh("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);Fh("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");Fh("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Qe([[391,143],[391,169]],2.75,"garden");Qe([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Qe([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Cn=(n,t,e=1.8)=>{let i=$a.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(_s)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");nn(s,e,"residential")};Cn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Cn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Cn("queen-mother:w",[[39,433],[39,454],[100,454]]);Cn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Cn("north-east-princes:e",[[607,124],[607,154]]);Cn("qianlong-garden:n",[[665,146],[607,146]]);Cn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Cn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Cn("retirement:s",[[664.5,449],[607,449]]);Cn("retirement:e",[[716,418],[716,611]]);Cn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Cn("princes:e",[[716,554]]);Cn("princes:s",[[653,615],[716,615]]);Cn("queen-mother:e",[[169,433],[169,522],[152,522]]);Cn("cining-garden:e",[[100,522]]);Cn("qianlong-garden:w",[[665,234]]);Cn("qianlong-garden:e",[[665,234]]);Qe([[581,417],[607,417],[607,475]],2.25,"cross",!0);var zy=Rr(42,875,711,892);Co.push({id:"bridges",b:zy});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=Rr(n-t,872,n+t,895);Ka.push({id:"golden-water-"+n,b:e,axis:"z"}),Ys.push(e)}Qe([[31,870],[721,870]],2.6,"riverbank");Qe([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=_s([t,e]),o=Ar(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,hn.fronts[1],{monument:"umen"}),pi.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}ei(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);ei(-222,521,hn.base.x0,521,[],8.7,4.2);ei(hn.base.x1,521,517,521,[],8.7,4.2);function F0(...n){let t=Cr.length;ei(...n);for(let e of Cr.slice(t))e.umen=!0}F0(hn.base.x0,521,hn.base.x1,521,hn.fronts.map(n=>({at:n.x,half:1.43})),8.77,hn.base.d);for(let n of hn.side)F0(n.x,hn.wing.z0,n.x,hn.wing.z1,[{at:n.z,half:1.43}],8.77,hn.wing.d);for(let n of[...hn.fronts.filter(t=>t.id!=="south-gate"),...hn.side]){let t=Ar(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",pi.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Ys.push(hn.apron,hn.inner,...hn.bridgeLandings);for(let n of hn.bridgeXs){nn([[n,429],[n,443]],1.35,"ceremonial"),nn([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])ni.push([n+t*3.14,439.3],[n+t*3.14,463.6])}Ao.push({id:"umen-court",b:hn.inner,style:"plaza"},{id:"umen-approach",b:hn.apron,style:"plaza"});Oi["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Oi["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";ei(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);ei(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])xs("wall-tower",Pe(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])Co.push({id:"moat",b:Pe(n,t,e,i)});var Dy=Pe(-305,-508,600,605),O0=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];nn(O0,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Pe(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Pe(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Pe(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Pe(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Ka.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Ys.push(r),nn([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Pe(i-10,s-5,i+10,s+5):Pe(i-5,s-10,i+5,s+10);Ys.push(a);for(let c of[-1,1]){let l=c*4.4;ni.push(o==="z"?[i+l,s-2]:[i-2,s+l]),ni.push(o==="z"?[i+l,s+2]:[i+2,s+l])}pi.push({id:"embankment-"+n,x:i,z:s})}var B0=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of B0){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,f=t===i?t<0?-5:5:0;qs.push({x:c+u,z:l+f,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Xs(Pe(n,t,e,i),5);for(let n of ad){let t=n.id==="waitingGarden:e:-131.2"?[...n.line.slice(0,-1),[297,-140.5]]:n.line;nn(t,1.34,n.id.startsWith("waiting")?"ladies":"original",!0)}Oi.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Oi["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of id.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);pi.push({id:s,x:o,z:a}),nn([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),ni.push(r(-3.52,26.5),r(3.52,26.5))}Oi.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Oi["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var k0=Cr.filter(n=>!n.remove),P0=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,Uy=ad.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Pe(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Pe(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),Ny=k0.map(n=>n.area).concat(Za.map(n=>n.b),Si.ritualObjects.map(({x:n,z:t,r:e})=>Pe(n-e,t-e,n+e,t+e)),ud.map(n=>n.b),hd.benches.map(({x:n,z:t,w:e,d:i})=>Pe(n-e/2,t-i/2,n+e/2,t+i/2)),Ja.map(({x:n,z:t,r:e})=>Pe(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function Oh(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var Fy=Oh(Ny),Oy=Oh(Ys),By=Oh(Ao.map(n=>({...n.b,zone:n}))),ky=Oh(qs.map(n=>({...Pe(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),G0=Dy;function Bh(n,t,e=!1,i){let s=i!==!1&&x0(n,t);if(s)return e?!0:s;if(!di(G0,n,t)||Fy(n,t).some(x=>di(x,n,t,.14)))return null;for(let x of ja){let v=x.top;if(!di(v,n,t,.23))continue;if((n<v.x0+.37||n>v.x1-.37||t<v.z0+.37||t>v.z1-.37)&&![...x.ramps,...x.joins||[]].some(d=>di(d.b,n,t,.51)))return null}let r=a0(Si.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=Uy.some(x=>di(x,n,t));if(!o&&L0.some(x=>di(x,n,t))||ky(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=Ka.find(x=>di(x.b,n,t));if(!a&&Co.some(x=>di(x.b,n,t,.22)))return null;if(e)return!0;let c=By(n,t).find(x=>di(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":P0(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=i0(ld,n,t)||y0(Qa,n,t)||E0(Nh,n,t)||l0(Si.ritual,n,t);if(l)return{...l,surface:cd.some(x=>di(x,n,t))?"grass":"stone"};let u=$a.find(x=>Math.hypot(x.x-n,x.z-t)<8),f=Math.min(n+222,517-n,t+425,521-t)<16,g=n<-222||n>517||t<-425||t>521,p=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":f?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:p,zone:p.startsWith("umen-")?"south-gate":P0(p==="east-avenue"?"east-palaces":p),label:Oi[p]??u?.label??(p==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:Oy(n,t).some(x=>di(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function V0(n,t,e){let i=e===!1?null:gs(n,t);if(i!==null)return i;let s=o0(Si.links,n,t);if(s!==null)return s;for(let r of ja){if(di(r.top,n,t))return r.h;for(let o of r.ramps)if(di(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var me={umen:hn,patrol:id,formal:Si,residential:ld,ladies:Qa,ladiesDecor:hd,service:Nh,serviceProps:ud,serviceLanes:N0,terraces:ja,rockeries:Ja,reserves:L0,thresholds:ad,playable:G0,borderWater:B0,outerWalk:O0,paths:Ys,courts:Ao,lawns:cd,water:Co,bridges:Ka,walls:k0,gates:$a,halls:Za,doors:z0,trees:qs,lanterns:ni,galleries:To,branches:D0,keypoints:pi,labels:Oi};var bi=.16,fd=3.54,Gy=n=>n.pavilion?1.14:.68;function W0(n){let t=Qf(n),e=n.pavilion?5.3:n.w*2+.15,i=e*.22,s=Gy(n);return[[-t,0],[-i,.52*s],[0,s],[i,.52*s],[t,0]]}function Ro(){return{v:[],idx:[],uv:[]}}function Pr(n,t,e,i=!1){let s=n.v.length/3;for(let r=0;r<t.length;r++)n.v.push(...t[r]),n.uv.push(...e[r]);for(let r=1;r<t.length-1;r++)n.idx.push(...i?[s,s+r+1,s+r]:[s,s+r,s+r+1])}var H0=([n,t,e])=>[n/2.5,-e/2.5];function X0(n){let t=W0(n),e={top:Ro(),underside:Ro(),fascia:Ro()},i=(n.a-n.x)/n.L,s=(n.b-n.z)/n.L,r=n.x,o=n.z,a=n.trimStart?0:-.78,c=n.L+(n.trimEnd?0:.78),l=(f,g,p,x=0)=>[r+i*f-s*g,fd+p-x,o+s*f+i*g],u=0;for(let f=1;f<t.length;f++){let[g,p]=t[f-1],[x,v]=t[f],m=u;u+=Math.hypot(x-g,v-p);let d=b=>[l(a,g,p,b),l(a,x,v,b),l(c,x,v,b),l(c,g,p,b)],C=[[a/2.5,m/2.5],[a/2.5,u/2.5],[c/2.5,u/2.5],[c/2.5,m/2.5]];Pr(e.top,d(0),C),Pr(e.underside,d(bi),C,!0);for(let[b,y,V]of[[a,n.trimStart,!0],[c,n.trimEnd,!1]])y||Pr(e.fascia,[l(b,g,p),l(b,x,v),l(b,x,v,bi),l(b,g,p,bi)],[[g,p],[x,v],[x,v-bi],[g,p-bi]],V)}for(let f of[0,t.length-1]){let[g,p]=t[f];Pr(e.fascia,[l(a,g,p),l(c,g,p),l(c,g,p,bi),l(a,g,p,bi)],[[a,0],[c,0],[c,-bi],[a,-bi]],f!==0)}return e}function q0({x:n,z:t,r:e,arms:i}){let s={top:Ro(),underside:Ro(),fascia:Ro()},r=[n,fd+.68,t],o=c=>[c[0],c[1]-bi,c[2]],a=[[-1,0],[0,1],[1,0],[0,-1]];for(let[c,[l,u]]of a.entries()){let f=i[c],g=f?W0({w:f}):[[-e,0],[e,0]];g[0][0]>-e+.001&&g.unshift([-e,0]),g.at(-1)[0]<e-.001&&g.push([e,0]);let p=g.map(([x,v])=>[n+l*e+u*x,fd+v,t+u*e-l*x]);for(let x=1;x<p.length;x++){let v=p[x-1],m=p[x],d=[v,m,r];Pr(s.top,d,d.map(H0)),Pr(s.underside,d.map(o),d.map(H0),!0),(!f||g[x-1][0]<-f-.745||g[x][0]>f+.745)&&Pr(s.fascia,[v,o(v),o(m),m],[[0,0],[0,bi],[1,bi],[1,0]])}}return s}function ec(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],f=(l+u)/2,g=null;for(let p=1;p<=s.length;p++){let x=(s[p-1]+s[p])/2,v=p<s.length&&n.some(m=>a(x,f,m))&&!t.some(m=>a(x,f,m));v&&g===null&&(g=s[p-1]),!v&&g!==null&&(o.push({x0:g,x1:s[p-1],z0:l,z1:u}),g=null)}}return o}function Y0(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:f,shutGate:g,door:p,streetLamp:x,galleryLamp:v,ladiesStyle:m,guardModel:d,red:C,plinth:b,pavingMat:y,scene:V,addGardenPondLife:I,fullTrees:P,rockShape:A}=n,E=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),S=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),U=y,Y=r("#aa9f89",o,.89),q=r("#d0c3a6",o,.86),$=r("#874e42",o,.96),ot=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),nt=r("#bb674a",a,.76),ht=r("#534731",o,.86),Q=r("#8e7042",a,.72),_t=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),yt=r("#8f7045",o,.84),Nt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),$t=r("#2d2424",a,.96),ge=r("#674d3d",a,.92),ct=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),xt=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),qt=r("#4d4438",a,1),Ft=["#455c45","#54684c","#69765a","#747851"].map(z=>r(z,null,1)),Jt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ee=(z,B,W,_)=>{let D=[],O=[];for(let X of ec(z,B)){let k=D.length/3;D.push(X.x0,W,X.z0,X.x0,W,X.z1,X.x1,W,X.z0,X.x1,W,X.z1),O.push(k,k+1,k+2,k+1,k+3,k+2)}D.length&&s(D,O,_)},Qt=me.water.map(z=>z.b),Te=me.paths.concat(me.courts.filter(z=>z.style!=="garden").map(z=>z.b)),Me=[...me.reserves,...Qt,...me.lawns],ve=ec(Te,[...Me,...me.formal.paving]),J=r("#696b6c",U.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});ee(ve,[],-.008,U),ee(me.formal.paving,Me,-.009,J),ee(me.thresholds.flatMap(z=>z.line.slice(1).map(([B,W],_)=>{let[D,O]=z.line[_];return{x0:Math.min(B,D)-(B===D?1.31:0),x1:Math.max(B,D)+(B===D?1.31:0),z0:Math.min(W,O)-(W===O?1.31:0),z1:Math.max(W,O)+(W===O?1.31:0)}})),[],.001,U),ee(me.lawns,me.reserves,-.017,S),ee([I0],[...me.reserves,...Qt],-.057,E);let se=(z,B,W,_,D,O,X,k)=>{let st=Math.hypot(W-z,_-B);st>.005&&t((z+W)/2,X+D/2,(B+_)/2,st,D,O,k,Math.atan2(B-_,W-z))};function we(z){let B=z.h>5,W=z.h,_=z.d;if(se(z.x,z.z,z.a,z.b,W-.5,_,.02,$),se(z.x,z.z,z.a,z.b,B?1.16:.65,_+.18,.02,Y),se(z.x,z.z,z.a,z.b,.13,_+.26,W-.61,ge),se(z.x,z.z,z.a,z.b,B?.38:.19,_+.49,W-.45,ht),B){let D=Math.max(1,Math.ceil(Math.hypot(z.a-z.x,z.b-z.z)/18));for(let O=0;O<D;O++){let X=(O+.52)/D,k=z.x+(z.a-z.x)*X,st=z.z+(z.b-z.z)*X;t(k,W-.16,st,.94,.33,.94,$)}}}for(let z of me.walls)z.umen||we(z);let Le=me.reserves,Vt=[...new Set(Le.flatMap(z=>[z.x0,z.x1]))].sort((z,B)=>z-B),ye=[...new Set(Le.flatMap(z=>[z.z0,z.z1]))].sort((z,B)=>z-B),Yt=(z,B)=>Le.some(W=>z>W.x0&&z<W.x1&&B>W.z0&&B<W.z1);function de(z,B,W,_){let D=[];for(let{line:X}of me.thresholds)for(let k=1;k<X.length;k++){let[st,tt]=X[k-1],[rt,et]=X[k];_&&st===rt&&Math.min(tt,et)<=z&&Math.max(tt,et)>=z&&D.push(st),!_&&tt===et&&Math.min(st,rt)<=z&&Math.max(st,rt)>=z&&D.push(tt)}let O=B;for(let X of D.filter(k=>k>B-1.6&&k<W+1.6).sort((k,st)=>k-st)){let k=Math.min(W,X-1.72);k>O&&(_?se(O,z,k,z,2.4,.51,0,$):se(z,O,z,k,2.4,.51,0,$)),O=Math.max(O,X+1.72)}W>O&&(_?(se(O,z,W,z,2.4,.51,0,$),se(O,z,W,z,.17,.73,2.42,ht)):(se(z,O,z,W,2.4,.51,0,$),se(z,O,z,W,.17,.73,2.42,ht)))}for(let z of Vt)for(let B=1;B<ye.length;B++){let W=ye[B-1],_=ye[B],D=(W+_)/2;Yt(z-.01,D)!==Yt(z+.01,D)&&de(z,W,_,!1)}for(let z of ye)for(let B=1;B<Vt.length;B++){let W=Vt[B-1],_=Vt[B],D=(W+_)/2;Yt(D,z-.01)!==Yt(D,z+.01)&&de(z,W,_,!0)}function De(z,B,W,_,D,O,X,k=0,st=!1,tt=!1){let rt=_*.5;for(let et of[-1,1]){let mt=rt+.67,vt=rt*.44,dt=(Xe,Oe)=>[z+Math.sin(k)*et*Xe,Oe,B+Math.cos(k)*et*Xe],[wt,pt,Ct]=dt((mt+vt)/2,D+O*.26),[Tt,At,zt]=dt(vt/2,D+O*.76);e(wt,pt,Ct,W+1.6,.24,Math.hypot(mt-vt,O*.52)+.08,X,k,u,et*Math.atan2(O*.52,mt-vt)),e(Tt,At,zt,W+.98,.24,Math.hypot(vt,O*.48)+.09,X,k,u,et*Math.atan2(O*.48,vt));let[he,Kt,Fe]=dt(mt-.03,D+.045);if(t(he,Kt,Fe,W+1.63,.18,.17,Q,k),st){let Xe=Math.max(8,Math.min(96,Math.ceil(W/1.05)));for(let Oe=0;Oe<Xe;Oe++){let Ve=(Oe+.5-Xe/2)*(W+.7)/Xe,Ce=Math.cos(k)*Ve,gn=-Math.sin(k)*Ve;e(wt+Ce,pt+.13,Ct+gn,.055,.04,Math.hypot(mt-vt,O*.52),yt,k,u,et*Math.atan2(O*.52,mt-vt)),e(Tt+Ce,D+O*.76+.13,zt+gn,.055,.04,Math.hypot(vt,O*.48),yt,k,u,et*Math.atan2(O*.48,vt))}}for(let Xe of[-1,1]){let Oe=he+Xe*(W+.98)*.5*Math.cos(k),Ve=Fe-Xe*(W+.98)*.5*Math.sin(k);e(Oe,D+.225,Ve,.52,.22,.33,Q,k,u,0,.24*Xe)}}if(t(z,D+O+.12,B,W+1.12,.24,.25,Q,k),tt){let et=Math.cos(k),mt=Math.sin(k);for(let vt of[-1,1]){let dt=vt*(W*.5-.045),wt=[],pt=[];for(let[Tt,At]of[[-rt,-.17],[rt,-.17],[rt,.14*O],[rt*.44,.52*O],[0,O],[-rt*.44,.52*O],[-rt,.14*O]])wt.push(z+dt*et+Tt*mt,D+At,B-dt*mt+Tt*et),pt.push((Tt+rt)/3,(At+.17)/3);let Ct=[];for(let Tt=1;Tt<6;Tt++)Ct.push(...vt>0?[0,Tt+1,Tt]:[0,Tt,Tt+1]);s(wt,Ct,ot,pt)}}}function H(z,B,W,_,D){se(z,B,W,_,.16,.28,D+.71,q),se(z,B,W,_,.14,.27,D+.1,Y);let O=Math.max(1,Math.ceil(Math.hypot(W-z,_-B)/3.2));for(let X=0;X<=O;X++){let k=X/O,st=z+(W-z)*k,tt=B+(_-B)*k;t(st,D+.43,tt,.21,.84,.21,q),t(st,D+.88,tt,.28,.14,.28,Y)}}for(let z of me.terraces){let{top:B,h:W,ramps:_}=z,D=(B.x0+B.x1)/2,O=(B.z0+B.z1)/2,X=B.x1-B.x0,k=B.z1-B.z0,st=z.id.startsWith("outer");for(let tt=0;tt<3;tt++){let rt=(2-tt)*(st?1.18:.32),et=(tt+.5)*W/3;if(t(D,et,O,X+rt,W/3-.016,k+rt,st||tt===1?q:Y),st)for(let mt of[-1,1]){let vt=O+mt*(k+rt)*.5,dt=D+mt*(X+rt)*.5;se(D-(X+rt)*.5,vt,D+(X+rt)*.5,vt,.112,.24,et+W/6-.09,Y),se(dt,O-(k+rt)*.5,dt,O+(k+rt)*.5,.112,.24,et+W/6-.09,Y);for(let wt=0;wt<Math.floor(X/4.2);wt++){let pt=D-X*.47+(wt+.5)*4.2;t(pt,et-.08,vt+mt*.021,3.54,.43,.06,q),t(pt,et-.3,vt+mt*.04,3.68,.041,.086,Y)}}}ee([B],[],W+.012,U);for(let tt of[B.x0+.14,B.x1-.14])H(tt,B.z0+.12,tt,B.z1-.12,W);for(let{face:tt,b:rt}of _){let et=tt==="s"?B.z1-.13:B.z0+.13;H(B.x0+.13,et,rt.x0-.15,et,W),H(rt.x1+.15,et,B.x1-.13,et,W);let mt=rt.z1-rt.z0,vt=Math.ceil(W/.155);for(let wt=0;wt<vt;wt++){let pt=(wt+.5)/vt,Ct=(wt+1)*W/vt,Tt=tt==="s"?rt.z1-pt*mt:rt.z0+pt*mt;t(D,Ct/2,Tt,rt.x1-rt.x0,Ct,mt/vt-.014,q)}for(let wt of[rt.x0+.09,rt.x1-.09]){let pt=(tt==="s"?1:-1)*Math.atan2(W,mt);e(wt,W/2+.63,(rt.z0+rt.z1)/2,.23,.17,Math.hypot(W,mt),q,0,u,pt);for(let Ct=0;Ct<5;Ct++){let Tt=Ct/5,At=tt==="s"?rt.z1-Tt*mt:rt.z0+Tt*mt;t(wt,Tt*W+.29,At,.21,.6,.21,Y)}}let dt=tt==="s"?rt.z1+1.5:rt.z0-1.5;d([D,dt,tt==="s"?0:Math.PI,1],-1),d([D,dt,tt==="s"?0:Math.PI,1],1)}for(let{face:tt,b:rt}of z.joins||[]){let et=tt==="s"?B.z1-.13:B.z0+.13;H(B.x0+.13,et,rt.x0-.15,et,W),H(rt.x1+.15,et,B.x1-.13,et,W)}}for(let{b:z,h0:B,h1:W}of me.formal.links){let _=z.x1-z.x0,D=(z.x0+z.x1)*.5,O=Math.max(1,Math.ceil(Math.abs(W-B)/.145)),X=(z.z1-z.z0)/O;for(let k=0;k<O;k++){let st=B+(W-B)*(k+.5)/O,tt=z.z0+(k+.5)*X;t(D,st*.5-.028,tt,_,st+.008,X-.003,q),ee([{x0:z.x0+.09,x1:z.x1-.09,z0:tt-X*.5+.002,z1:tt+X*.5-.002}],[],st+.012,U)}for(let k of[z.x0+.12,z.x1-.12]){let st=W-B,tt=z.z1-z.z0,rt=-Math.atan2(st,tt);e(k,(B+W)*.5+.81,(z.z0+z.z1)*.5,.24,.135,Math.hypot(tt,st),q,0,u,rt);let et=Math.ceil(tt/2.5);for(let mt=0;mt<=et;mt++){let vt=mt/et,dt=z.z0+vt*tt,wt=B+vt*st;t(k,wt+.412,dt,.24,.808,.24,q),t(k,wt+.9,dt,.3,.13,.3,Y)}}}let{level:T,segments:it,stairs:ut,corners:Mt}=me.patrol,ft=r("#a78369",o,.91),Zt=r("#b7a08a",o,.82),Ot=(z,B,W,_,D,O=.31)=>se(z,B,W,_,.128,O,D,Zt),Xt=(z,B,W)=>z.axis==="x"?[B,z.wall+z.inward*W]:[z.wall+z.inward*W,B],jt=(z,B,W,_)=>t((z.x0+z.x1)*.5,B,(z.z0+z.z1)*.5,z.x1-z.x0,W,z.z1-z.z0,_),St=(z,B,W,_,D=!1)=>{if(W-B<.08)return;let O=Xt(z,B,_),X=Xt(z,W,_);se(...O,...X,D?.68:.76,D?.44:.35,T,$),Ot(...O,...X,T+(D?.68:.76),D?.57:.43)};for(let z of it){let{lo:B,hi:W,b:_}=z;jt(_,T-.12,.237,ft),St(z,B-1.58,W+1.58,-1.55,!0);for(let O=B+1.8;O<W-.6;O+=3.05){let[X,k]=Xt(z,O,-1.55),st=z.axis==="x";t(X,T+.91,k,st?1.26:.51,.46,st?.51:1.26,$),t(X,T+1.16,k,st?1.35:.6,.105,st?.6:1.35,Zt)}let D=B+1.56;for(let O of ut.filter(X=>X.wall===z.wall&&X.axis===z.axis).sort((X,k)=>X.t-k.t))St(z,D,O.t-2.13,1.55),D=O.t+2.13;St(z,D,W-1.56,1.55);for(let O=B+11;O<W-6;O+=29){let[X,k]=Xt(z,O,1.53);x(X,k,T)}}ee(it.map(z=>z.b),[],T+.012,U);for(let z of ut){let{t:B,axis:W,inward:_,run:D,landing:O}=z,X=(pt,Ct)=>Xt(z,B+pt,Ct),k=W==="x";jt(O,T/2-.022,T,$),ee([O],[...it.map(pt=>pt.b)],T+.012,U);let st=58,tt=20/st,rt=T/st;for(let pt=0;pt<st;pt++){let Ct=rt*(pt+1),Tt=23.74-(pt+.5)*tt,[At,zt]=X(0,Tt),[he,Kt]=X(0,Tt+tt*.4);t(At,Ct*.5-.041,zt,k?4.25:tt-.004,Ct+.08,k?tt-.004:4.25,ft),t(he,Ct-.022,Kt,k?4.255:.059,.059,k?.059:4.255,Zt)}for(let pt of[-2.08,2.08]){let[Ct,Tt]=X(pt,13.74),At=Math.atan2(T,20)*_,zt=k?0:Math.PI/2;e(Ct,T*.5+.39,Tt,.39,.73,Math.hypot(20,T)+.12,$,zt,u,At),e(Ct,T*.5+.78,Tt,.5,.13,Math.hypot(20,T)+.12,Zt,zt,u,At);let he=X(pt,1.31),Kt=X(pt,3.75);se(...he,...Kt,.76,.37,T,$),Ot(...he,...Kt,T+.76,.47);for(let[Fe,Xe]of[[23.78,0],[3.74,T]]){let[Oe,Ve]=X(pt,Fe);t(Oe,Xe+.54,Ve,.6,1.07,.59,q),t(Oe,Xe+1.102,Ve,.7,.136,.69,Zt)}}let[et,mt]=X(0,25.25),vt=k?_>0?0:Math.PI:_>0?Math.PI/2:-Math.PI/2;d([et,mt,vt,1],-1),d([et,mt,vt,1],1);let[dt,wt]=X(0,27.5);ee([{x0:dt-(k?5:3.75),z0:wt-(k?3.75:5),x1:dt+(k?5:3.75),z1:wt+(k?3.75:5)}],[],.018,U)}for(let{x:z,z:B}of Mt){for(let W of[-2.11,2.11])for(let _ of[-2.11,2.11])t(z+W,T+.22,B+_,.66,.42,.66,q),i(z+W,T+1.85,B+_,.21,3.37,nt);t(z,T+3.46,B,5.25,.25,5.25,Q),De(z,B,5.98,5.52,T+3.65,1.33,Nt,0,!0),De(z,B,4,3.76,T+4.9,1.21,Nt,Math.PI/2)}for(let z of me.halls){let{x:B,z:W,w:_,d:D,kind:O}=z,X=O==="royal",k=O==="tower",st=O==="ladies",tt=z.base||0,rt=tt+(X?1.05:k?3.5:st?.43:.32);if(k){t(B,3.36,W,_,6.73,D,$),t(B,.45,W,_+.32,.91,D+.32,Y);continue}let et=z.id==="outer-middle",mt=z.id==="outer-north",vt=z.id==="outer-south",dt=et?5.8:mt?7.4:z.monument?9.8:X?5.1:k?5:3.34;t(B,(rt+tt)*.5-.04,W,_+1.56,rt-tt,D+1.55,Y),t(B,rt+dt*.5,W,_-.95,dt,D-.95,ot);let wt=Math.min(15,Math.max(3,Math.floor(_/(z.monument?8:X?5.5:3.5)))|1);for(let pt of[-1,1]){let Ct=W+pt*D*.497,Tt=(_-.8)/wt;for(let At=0;At<=wt;At++){let zt=B+(At-wt*.5)*Tt;if(i(zt,rt+dt*.49,Ct,X?.25:.14,dt,nt),t(zt,rt+.16,Ct,.52,.31,.52,q),At===wt)continue;let he=zt+Tt*.5;t(he,rt+dt*.56,Ct-pt*.1,Tt-.47,dt*.59,.16,ge);for(let Kt of[-.25,.25])t(he+Tt*Kt,rt+dt*.56,Ct-pt*.194,.057,dt*.56,.045,nt);(z.monument||st)&&At%2===0&&(t(he,rt+dt*.2,Ct-pt*.055,Tt-.28,.1,.08,q),t(he,rt+dt*.86,Ct-pt*.035,Tt-.24,.23,.24,Q));for(let Kt of[.28,.58,.82])t(he,rt+dt*Kt,Ct-pt*.205,Tt-.39,.064,.045,nt)}t(B,rt+dt-.09,Ct,_+.42,.23,.27,Q)}if(z.monument)for(let pt of[-1,1]){let Ct=W+pt*(D*.5+.15),Tt=rt+dt-.52;t(B,Tt,Ct,_+.3,.39,.45,ct),t(B,Tt+.22,Ct,_+.36,.088,.47,Q);for(let At=0;At<wt;At++){let zt=B+(At-(wt-1)*.5)*_/wt;t(zt,Tt-.24,Ct,.52,.33,.62,Q);for(let he of[-.26,0,.26])t(zt+he,Tt+.03,Ct+.31*pt,.075,.22,.11,ct);At%2===0&&(vt||mt||et?v(zt,Ct+pt*.38,Tt-.36):(i(zt,Tt-.87,Ct+pt*.29,.14,.56,Q),t(zt,Tt-1.11,Ct+pt*.29,.4,.48,.39,xt)))}}if(et){let pt=rt+dt+.14,Ct=[],Tt=[],At=[],zt=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let he=1;he<zt.length;he++)for(let Kt of[0,1])for(let Fe of[-1,1]){let Xe=zt[he-1],Oe=zt[he],Ve=Ct.length/3,Ce=(rn,fn)=>[B+_*.5*rn[1]*(Kt?Fe:fn),pt+rn[0],W+D*.5*rn[1]*(Kt?fn:Fe)];for(let rn of[Ce(Xe,-1),Ce(Xe,1),Ce(Oe,-1),Ce(Oe,1)])Ct.push(...rn),At.push(rn[0]*.15,rn[2]*.15);let gn=Kt?Fe===1:Fe===-1;Tt.push(...gn?[Ve,Ve+2,Ve+1,Ve+1,Ve+2,Ve+3]:[Ve,Ve+1,Ve+2,Ve+1,Ve+3,Ve+2])}s(Ct,Tt,Nt,At);for(let he of[-1,1])t(B,pt-.03,W+he*D*.527,_*1.065,.16,.28,Q),t(B+he*_*.527,pt-.03,W,.28,.16,D*1.065,Q);i(B,pt+4.22,W,.27,.39,Q),i(B,pt+4.49,W,.13,.2,Nt)}else if(De(B,W,_,D,rt+dt+.12,mt?3.48:z.monument?4.4:X?2.45:1.55,X||k?Nt:st?ct:ht,0,!!z.monument||st,!0),X||k){let pt=rt+dt+(mt?3.61:z.monument?4.78:X?1.87:1.27);z.monument&&t(B,pt-.92,W,_*.78,1.85,D*.68,ot),De(B,W,_*.82,D*(z.monument?.72:.62),pt,mt?2.57:X?3.25:1.64,Nt,0,!!z.monument)}if(X)for(let pt=0;pt<4;pt++)t(B,tt+.105+pt*.198,W+D/2+1.4-pt*.26,Math.min(_*.31,23),.24+pt*.15,.36,q)}let Ht=Ah(me.galleries),re=(z,B)=>{for(let[W,_]of Object.entries(z))_.idx.length&&s(_.v,_.idx,W==="top"?B:W==="fascia"?Q:_t,_.uv)};for(let z of Ht.values()){let{x:B,z:W,r:_,carved:D,arms:O}=z;re(q0(z),D?ct:ht),t(B,3.43,W,2*_,.16,2*_,_t),D&&m.corner(B,W,_,O);for(let[X,k]of[[-1,0],[1,2]])for(let[st,tt]of[[-1,3],[1,1]]){if(O[k]||O[tt])continue;let rt=B+X*(_-.31),et=W+st*(_-.31);D?m.column(rt,et,3.36,W<-175):(i(rt,1.73,et,.112,3.4,nt),t(rt,.15,et,.32,.28,.32,Y))}}for(let z of me.galleries){let{x:B,z:W,a:_,b:D,w:O,pavilion:X,carved:k,L:st,trimStart:tt,trimEnd:rt}=Ch(z,Ht);if(st<.56)continue;let et=Math.atan2(W-D,_-B),mt=(_+B)/2,vt=(D+W)/2;re(X0({...z,x:B,z:W,a:_,b:D,L:st,trimStart:tt,trimEnd:rt}),k?ct:ht),t(mt,3.43,vt,st+(tt||rt?0:.04),.16,O*2+.37,_t,et),k&&m.segment(B,W,_,D,O,3.35,{blush:B%2>1});for(let wt of[-1,1]){let pt=(O+.11)*wt;t(mt+Math.sin(et)*pt,3.31,vt+Math.cos(et)*pt,st+(tt||rt?0:.23),.17,.22,nt,et)}if(st<2.1)continue;let dt=Math.max(1,Math.ceil(st/(X?2.8:5.7)));for(let wt=0;wt<=dt;wt++){let pt=(wt+.07)/(dt+.14),Ct=B+(_-B)*pt,Tt=W+(D-W)*pt;if(k||t(Ct,3.32,Tt,.17,.21,O*2+.38,Q,et),wt%2===0&&wt!==dt&&st>2.2){let At=1.77/st;v(Ct+(_-B)*At,Tt+(D-W)*At,3.35)}for(let At of[-1,1]){let zt=(O+.11)*At,he=B+(_-B)*pt+Math.sin(et)*zt,Kt=W+(D-W)*pt+Math.cos(et)*zt;k?m.column(he,Kt,3.39,W<-175):(i(he,1.73,Kt,.112,3.4,nt),t(he,.15,Kt,.32,.28,.32,Y))}}}let te=me.umen,Dt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Lt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),L=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Rt=r("#c59756",a,.69);for(let z of me.walls.filter(B=>B.umen))se(z.x,z.z,z.a,z.b,8.52,z.d,0,Dt),se(z.x,z.z,z.a,z.b,.64,z.d+.3,-.025,Y),se(z.x,z.z,z.a,z.b,.115,z.d+.32,.62,q),se(z.x,z.z,z.a,z.b,.34,z.d+.4,8.43,Zt);for(let z of te.portals){let B=z.axis==="z",W=B?te.base.d:te.wing.d,_=1.43,D=3.54,O=18,X=[],k=[],st=[],tt=(et,mt,vt)=>[z.x+(B?et:vt),mt,z.z+(B?vt:et)],rt=(et,mt,vt=!1)=>{let dt=X.length/3;for(let wt of et)X.push(...wt),st.push(wt[B?0:2]/4.24,(vt?wt[B?2:0]:wt[1])/4.24);k.push(...mt?[dt,dt+2,dt+1,dt+1,dt+2,dt+3]:[dt,dt+1,dt+2,dt+1,dt+3,dt+2])};for(let et=0;et<O;et++){let mt=-_*Math.cos(Math.PI*et/O),vt=-_*Math.cos(Math.PI*(et+1)/O),dt=D+Math.sqrt(Math.max(0,_*_-mt*mt)),wt=D+Math.sqrt(Math.max(0,_*_-vt*vt)),pt=W*.5;for(let Ct of[-1,1])rt([tt(mt,dt,Ct*pt),tt(vt,wt,Ct*pt),tt(mt,8.77,Ct*pt),tt(vt,8.77,Ct*pt)],Ct<0===B);rt([tt(mt,dt,-pt),tt(vt,wt,-pt),tt(mt,dt,pt),tt(vt,wt,pt)],!B,!0)}s(X,k,Dt,st);for(let et of[-1,1]){let mt=et*(W*.5+.011);for(let wt of[-1,1]){let pt=z.x+(B?wt*1.57:mt),Ct=z.z+(B?mt:wt*1.57);t(pt,1.8,Ct,.28,3.54,B?.23:.33,Lt),t(pt,3.51,Ct,.39,.19,.39,q)}for(let wt=0;wt<15;wt++){let pt=(wt+.5)*Math.PI/15,Ct=_+.16,Tt=Ct*Math.cos(pt),At=D+Ct*Math.sin(pt),zt=z.x+(B?Tt:mt),he=z.z+(B?mt:Tt);e(zt,At,he,.312,.329,.205,wt===7?q:Lt,B?0:-Math.PI/2,u,0,pt)}let vt=z.z+(B?mt*1.027:0),dt=z.x+(B?0:mt*1.03);for(let wt of[-2.4,2.4])t(dt+(B?wt:0),3.49,vt+(B?0:wt),.35,.48,.35,xt),t(dt+(B?wt:0),3.77,vt+(B?0:wt),.46,.079,.46,Q)}p([z.x,z.z,B?0:Math.PI/2],{outer:!0,open:!0})}function Et(z,B,W,_,D,O=0,X=!1){let k=(rt,et)=>[z+Math.cos(O)*rt+Math.sin(O)*et,B-Math.sin(O)*rt+Math.cos(O)*et],st=X?11:5,tt=X?5.3:3.85;t(z,D+.1,B,W+.7,.21,_+.55,Y,O),t(z,D+tt+.035,B,W+.57,.21,_+.52,_t,O);for(let rt of[-1,1])for(let et=0;et<=st;et++){let mt=(et/st-.5)*W,[vt,dt]=k(mt,rt*_*.44);i(vt,D+tt*.5,dt,X?.21:.16,tt,L),t(vt,D+.17,dt,.66,.29,.66,q,O);let wt=rt*_*.453;if(et===0)for(let[pt,Ct]of[[tt-.22,ct],[tt+.105,Rt],[tt+.28,Q]]){let[Tt,At]=k(0,wt);t(Tt,D+pt,At,W+.47,.135,.32,Ct,O)}for(let pt of[-.22,.22]){let[Ct,Tt]=k(mt+pt,rt*(_*.45+.09));t(Ct,D+tt-.38,Tt,.185,.34,.52,ct,O)}if(et%2===1&&et!==st||!X&&et===2){let[pt,Ct]=k(mt+.77,rt*_*.44);t(pt,D+tt-1.11,Ct,.32,.49,.32,xt,O),t(pt,D+tt-.815,Ct,.37,.09,.38,Q,O)}}if(De(z,B,W,_,D+tt+.31,X?2.36:1.55,Nt,O,!0),X){t(z,D+tt+1.66,B,W*.82,1.68,_*.66,ot,O),De(z,B,W*.88,_*.73,D+tt+2.42,2.19,Nt,O,!0);let[rt,et]=k(0,_*.47);t(rt,D+tt-.52,et,4,.83,.31,ct,O),t(rt,D+tt-.52,et+.17,3.44,.52,.06,Rt,O)}}Et(162,521,48.8,12.42,8.79,0,!0);for(let z of[122,202])Et(z,528,19.5,6.45,8.77,Math.PI/2),Et(z,543,12.1,10.48,8.77,0),De(z,543,10.2,8.8,14.4,1.8,Nt,Math.PI/2,!0);let bt=te.apron;for(let[z,B,W,_]of[[bt.x0,529,bt.x0,bt.z1],[bt.x1,529,bt.x1,bt.z1],[bt.x0,bt.z1,159.55,bt.z1],[164.45,bt.z1,bt.x1,bt.z1]])se(z,B,W,_,.56,.47,-.29,Y);for(let z of[442.3,460.7]){let B=124;for(let W of te.bridgeXs){let _=W===162?4.04:3.1;W-_>B&&H(B,z,W-_,z,.015),B=W+_}H(B,z,200,z,.015)}for(let z of[473,484,495,505])for(let B of[132.2,191.8])x(B,z);for(let z of me.gates){if(z.monument==="umen")continue;let B=z.axis==="x"?Math.PI/2:0;if(g(z.x,z.z,B,z.connected,{id:z.id,label:z.label,requires:z.requires||[]}),z.id==="taihe-gate"||z.id==="inner-gate"){t(z.x,4.52,z.z,23.5,.27,5.6,Q),De(z.x,z.z,22.9,5,4.68,1.85,Nt);for(let W of[-9,-5,5,9])i(z.x+W,2.24,z.z-1.48,.18,4.43,nt),t(z.x+W,3.55,z.z-1.5,.38,.48,.37,xt)}if(z.perimeter){let W=z.axis==="x",_=W?13:15;De(z.x,z.z,_,7.2,12.25,2.1,Nt,B),t(z.x,7.699,z.z,W?5.55:_-.9,2.1,W?_-.9:5.55,ot);for(let D of[-1,1])for(let O of[-1,1]){let X=z.x+(W?O*2.83:D*5.28),k=z.z+(W?D*5.28:O*2.83);i(X,T+1.71,k,.22,3.45,nt)}}}for(let{x:z,z:B,face:W}of me.doors)d([z,B+(W==="s"?.42:-.42),W==="s"?0:Math.PI,1],1);let Pt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],gt=r("#586745",null,.94),kt=r("#76625a",o,.9);function ie(z,B,W,_){i(z,W*.5,B,.026,W,gt);for(let D=0;D<5;D++){let O=D*Math.PI*.4;e(z+Math.cos(O)*_*.45,W+Math.sin(O)*_*.2,B+Math.sin(O)*_*.45,_*.49,_*.39,_*.47,Pt[D%3],O,A,.19,.11)}e(z,W,B,_*.26,_*.24,_*.27,q,0,A)}for(let z of me.ladiesDecor.benches){let{x:B,z:W,w:_,d:D}=z;t(B,.49,W,_,.16,D+.18,q);for(let O of[-1,1])t(B+O*(_*.5-.34),.231,W,.43,.45,D,Y)}for(let{x:z,z:B,kind:W,n:_}of me.ladiesDecor.plots){if(W==="bamboo")for(let D=0;D<14;D++){let O=2.399*D,X=.21+1.63*Math.sqrt(D/14),k=z+Math.cos(O)*X,st=B+Math.sin(O)*X*.77,tt=1.86+D%5*.24;i(k,tt*.5,st,.038,tt,gt);for(let rt=0;rt<4;rt++){let et=O+rt*1.73,mt=tt*(.51+.115*rt);e(k+Math.cos(et)*.21,mt,st+Math.sin(et)*.21,.56,.052,.18,gt,et,A,.12,.19)}}else if(W==="peony"||W==="pavilion")for(let D=0;D<10;D++){let O=2.399*D,X=.45+.21*D,k=z+Math.cos(O)*X,st=B+Math.sin(O)*X*.67;e(k,.24,st,.47,.45,.39,gt,O,A),ie(k,st,.52+D%3*.07,.23)}if(W!=="pond")for(let D of[-1,1]){let O=z+D*2.85,X=B+1.93;i(O,.24,X,.29,.45,kt),i(O,.45,X,.34,.11,Y),ie(O,X,.79,.27)}}for(let[z,B]of me.rockeries.entries()){let W=z%3===0?q:Y;e(B.x,B.h*.42,B.z,B.r,B.h,B.r*.82,W,z*1.12,A,.19,.15);for(let _=0;_<3;_++){let D=z+_*2.39,O=B.r*(_*.16+.32);e(B.x+Math.cos(D)*B.r*.48,B.h*(.19+_*.105),B.z+Math.sin(D)*B.r*.42,O,B.h*(.47+_*.055),O*.77,W,D,A,.17,-.28)}}for(let[z,B]of me.trees.entries())if(P.push([B.x,B.z,4.35*B.s+z%5*.24,z]),z%4===0)for(let W=0;W<3;W++){let _=W*2.39+z,D=.37+W*.29;e(B.x+Math.cos(_)*1.24,.15+D*.21,B.z+Math.sin(_)*1.24,D,.29+D*.3,D*.82,Y,_,A,.19,.12)}for(let[z,B]of me.lanterns)x(z,B);let Ae=r("#99704f",a,.88),ue=r("#624634",a,.93),Ge=r("#95654b",o,.9),qn=r("#6c796d",o,.82),wi=r("#9a8b69",null,.94),ji=r("#665747",null,.92);function Ke(z,B,W,_=.84,D=.6,O=.53){t(z,W+O/2,B,_,O,D,Ae);for(let X of[-1,1])t(z+X*_*.383,W+O*.51,B,.09,O+.04,D+.045,ue),t(z,W+O+.018,B+X*D*.37,_+.04,.047,.096,ue);for(let X of[-1,0,1])t(z+X*_*.21,W+O*.52,B+D*.501,.014,O*.92,.012,ue)}function Bn(z,B,W=1,_=Ge){let D=[.64,.81,.95,1,.95,.77,.48,.52];for(let O=0;O<D.length;O++)i(z,W*(.064+O*.113),B,D[O]*.32*W,.124*W,O===D.length-1?ue:_);i(z,W*.876,B,.122*W,.025,ge)}function oi(z,B,W,_=.76){e(z,_*.38,B,_,_*.8,_*.8,wi,W,A,.1,.11),i(z,_*.71,B,.146*_,.11,ji)}function gi(z,B,W,_){t(z,.52,B,W,.16,_,ai);for(let D of[-1,1])t(z+D*(W*.5-.24),.232,B,.23,.47,_*.79,ue)}let ai=r("#77543d",a,.81);function js(z,B){t(z,.6,B,2.1,.19,1.18,Ae),t(z,.45,B,.34,.19,1.68,ue);for(let W of[-1,1]){let _=B+W*.75;i(z,.44,_,.49,.14,ue,"z"),i(z,.44,_+W*.08,.37,.075,Ae,"z");for(let D=0;D<6;D++)e(z,.44,_+W*.13,.065,.66,.067,ue,0,u,0,D*Math.PI/6);i(z,.44,_+W*.15,.107,.081,Rt,"z"),t(z+.93,.69,B+W*.34,2.85,.075,.09,ue)}Ke(z-.62,B,.71,.64,.56,.47)}for(let{kind:z,x:B,z:W}of me.serviceProps)if(z==="cargo"||z==="food"){Ke(B-1.42,W-.59,0,1.17,.82,.62),Ke(B-.21,W-.52,0,.98,.79,.51),Ke(B-1.45,W-.59,.62,.75,.66,.47);for(let _=0;_<3;_++)oi(B+_*.56,W+.55,_*.71,.81-.07*_);z==="food"&&(Bn(B+1.6,W-.61,.91,qn),Bn(B+2.25,W-.47,.65),oi(B+1.6,W+.57,1.32,.68))}else if(z==="jar"){let _=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let D=0;D<_.length;D++){let[O,X,k]=_[D];Bn(B+O,W+X,k,D%3?Ge:qn)}for(let D of[-2.27,2.24])Ke(B+D,W+.65,0,.64,.61,.41)}else if(z==="cart")js(B,W),oi(B-1.68,W+.71,.81,.79),oi(B-2.27,W+.63,.36,.78);else if(z==="records")gi(B,W,3.8,1.01),Ke(B-1.13,W,.6,.84,.69,.32),Ke(B+.21,W,.6,.91,.72,.28),oi(B+1.18,W,.12,.58),t(B,.5,W-1.18,4.2,.15,.37,ue);else if(z==="timber"){for(let _=0;_<8;_++)t(B+_%2*.11,.22+Math.floor(_/2)*.135,W-1.04+_%2*.26,4.45,.133,.24,Ae);for(let _ of[-1,1])t(B+_*1.45,.13,W-.88,.22,.21,.77,ue);gi(B,W+.69,3.8,.66)}else if(z==="workbench"){gi(B,W,4.65,.91),t(B-1.3,.65,W-.16,1.75,.083,.32,Ae),Ke(B+.82,W,.61,.68,.54,.27);for(let _ of[-2.42,2.32])oi(B+_,W+.71,_,.72)}else gi(B-.22,W-.59,4.4,.74),gi(B-.22,W+.51,4.4,.74),Ke(B+2.5,W,0,.68,.58,.4);let Ei=r("#756345",null,.65,.38);for(let{x:z,z:B,r:W}of me.formal.ritualObjects){t(z,.133,B,W*1.72,.24,W*1.71,q);for(let _=0;_<3;_++){let D=_*Math.PI*2/3;i(z+Math.cos(D)*W*.38,.396,B+Math.sin(D)*W*.38,.087,.52,Ei)}for(let _=0;_<7;_++){let D=.55+_*.118,O=W*(.44+.4*Math.sin(_/6*Math.PI*.66));i(z,D,B,O,.133,Ei)}i(z,1.345,B,W*.77,.125,Ei),i(z,1.426,B,W*.55,.079,ge)}let Qi=[];for(let z of me.water){let{b:B,id:W}=z,_=B.x1-B.x0,D=B.z1-B.z0,O=(B.x0+B.x1)/2,X=(B.z0+B.z1)/2;if(W.endsWith(":pond")){let k=_/2,st=D/2;ee([B],[],-.57,Jt),Qi.push(I(V,{x:O,z:X,rx:k,rz:st,y:-.18,clusters:[[-k*.65,-st*.54,.76,0],[k*.48,st*.5,.69,1]],lanes:[[0,0,k*.57,st*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[tt,rt,et,mt]of[[B.x0,B.z0,B.x1,B.z0],[B.x0,B.z1,B.x1,B.z1],[B.x0,B.z0,B.x0,B.z1],[B.x1,B.z0,B.x1,B.z1]])se(tt,rt,et,mt,.13,.24,-.05,q)}else if(ee([B],[],-.34,Jt),W==="bridges")for(let k of[B.z0,B.z1])se(B.x0,k,B.x1,k,.38,.32,-.28,Y)}for(let[z,B,W,_]of me.borderWater){let D=z===W,O=D?183:162;D?(se(z,B,W,O-2.38,.29,.45,-.04,Y),se(W,O+2.38,W,_,.29,.45,-.04,Y)):(se(z,B,O-2.38,_,.29,.45,-.04,Y),se(O+2.38,_,W,_,.29,.45,-.04,Y))}let{x0:Bi,x1:ts,z0:Ms,z1:es}=me.playable;for(let[z,B,W,_]of[[Bi,Ms,ts,Ms],[ts,Ms,ts,es],[Bi,es,ts,es],[Bi,Ms,Bi,es]]){se(z,B,W,_,.47,.59,-.04,Y);let D=Math.ceil(Math.hypot(W-z,_-B)/8);for(let O=0;O<=D;O++){let X=O/D,k=z+(W-z)*X,st=B+(_-B)*X;t(k,.33,st,.52,.73,.52,q)}se(z,B,W,_,.095,.24,.68,q)}for(let{b:z,axis:B,overMoat:W,id:_}of me.bridges){let D=(z.x0+z.x1)/2,O=(z.z0+z.z1)/2,X=z.x1-z.x0,k=z.z1-z.z0;t(D,-.17,O,X,.36,k,Y),ee([z],[],.023,U);for(let st of[-1,1])if(B==="z"){let tt=D+st*(X*.5-.14),rt=_.startsWith("golden-water-");se(tt,z.z0,tt,z.z1,rt?.145:.12,rt?.24:.17,.57,q),rt&&se(tt,z.z0,tt,z.z1,.16,.28,.05,Lt);let et=W?Math.ceil(k/2.5):rt?11:7;for(let mt=0;mt<et;mt++){let vt=z.z0+(mt+.5)*k/et;t(tt,.287,vt,rt?.26:.22,.58,rt?.24:.22,q),rt&&(t(tt,.695,vt,.3,.15,.29,q),(mt===0||mt===et-1)&&(t(tt,.52,vt,.39,1.05,.4,Y),i(tt,1.1,vt,.18,.2,q)))}}else{let tt=O+st*(k*.5-.13);se(z.x0,tt,z.x1,tt,.12,.17,.57,q);let rt=W?Math.ceil(X/2.5):7;for(let et=0;et<rt;et++)t(z.x0+(et+.5)*X/rt,.28,tt,.22,.57,.22,q)}}return Qi}var un=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),$e=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Vy={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},Z0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function J0(n,t){if(!$e(un.bounds,n,t)&&!$e(Z0,n,t)||n<10.58&&!$e(Z0,n,t)||un.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||un.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=un.bridges.find(s=>$e(s,n,t));if(e)return{id:e.id,surface:"bridge"};if($e(Vy,n,t))return null;let i=un.lawns.find(s=>$e(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Zs(n,t){let e=un.bridges.find(s=>$e(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var wn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function kh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=wn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var Mn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Gh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=Mn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Ir={x:60.39,z:-61.95,r:1.88},sn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Ir,columns:Array.from({length:6},(n,t)=>[Ir.x+Math.cos(t*Math.PI/3+Math.PI/6)*Ir.r,Ir.z+Math.sin(t*Math.PI/3+Math.PI/6)*Ir.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function dd(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,f=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*f,t-o-u*f))}return i}function Vh(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=sn;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-Ir.x,t-Ir.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>dd(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var $0=sn.eastGate,ii=Object.freeze({approach:{x0:64.39,x1:68.35,z0:$0.z-1.11,z1:$0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Po=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Hh(n,t){let e=ii,i=e.bridge;if(!Po(e.bounds,n,t))return Po(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!Po(e.approach,e.approach.x1,t))return null;if(Po(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Po({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>dd(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Lr(n,t){let e=ii.bridge;if(!Po(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var Hy=ii.eastGate,Q0=94.46,t1=97.42,pd=-82.52,K0=-64.22,j0=(Q0+t1)/2,zr=Object.freeze({entry:Hy,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:pd+.12,z1:K0-.12}],frame:{west:Q0,east:t1,north:pd,south:K0,center:j0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:j0,z:pd,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Wh(n,t){let e=zr;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Ze=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Nn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),Fn=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function Js(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,f=a===e.length-2?.42:i;if(c===r){let p=Math.sign(o-l);return Ze(r-i,r+i,Math.min(l-p*u,o+p*f),Math.max(l-p*u,o+p*f))}let g=Math.sign(r-c);return Ze(Math.min(c-g*u,r+g*f),Math.max(c-g*u,r+g*f),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var Xh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(16.7,48.2,-.68,17.92),gates:[Nn("n",26.92),Nn("e",4.25),Nn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Ze(18.14,23.93,1.3,7.85),Ze(35.35,45.55,1.12,3),Ze(33.8,45.55,6.35,9.2)],trees:[Fn(20.3,5.08,1),Fn(38.57,2,2),Fn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Ze(19.2,31.72,10,16.62),door:Nn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Ze(36.03,45.51,11.02,16.53),door:Nn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Ze(9.84,40.02,-43.96,-25.34),gates:[Nn("s",18.25),Nn("e",-36.73),Nn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Ze(11.98,15.92,-32.95,-26.96),Ze(21.05,28.42,-32.67,-27.14),Ze(33,38.67,-34.51,-27.22),Ze(27.5,35.86,-42.42,-38.76)],trees:[Fn(13.71,-29.3,3),Fn(26.45,-29.53,0),Fn(35.29,-31.32,2),Fn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Ze(11.53,25.24,-42.35,-34.62),door:Nn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Ze(68.22,93.49,-49.76,-11.72),gates:[Nn("w",-17.44),Nn("w",-36.73),Nn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Ze(70.14,76.37,-48.12,-39.42),Ze(79.8,91.74,-47.62,-38.86),Ze(69.53,72.19,-32.22,-22.05),Ze(80.04,91.09,-18.96,-13.02)],trees:[Fn(72.57,-44.12,1),Fn(87.87,-43.83,0),Fn(70.69,-27.49,4),Fn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Ze(79.03,91.63,-29.82,-20.3),door:Nn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(53.03,100.29,-94.76,-85.35),gates:[Nn("s",54.34),Nn("s",95.94),Nn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Ze(57.28,69.94,-93.47,-90.96),Ze(79.25,92.89,-93.47,-90.96),Ze(61.35,71.22,-88.16,-86.29),Ze(78.81,91.72,-88.16,-86.29)],trees:[Fn(60.32,-92.05,4),Fn(67.59,-92.07,0),Fn(82.57,-92.06,2),Fn(90.03,-92.03,3),Fn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],md=[Js("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Js("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Js("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Js("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Js("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Js("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Js("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Js("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],qh=Object.freeze({courts:Xh,links:md}),gd=Object.fromEntries([...Xh,...md,...Xh.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),e1=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),Wy=(n,t,e)=>n==="w"||n==="e"?e:t,n1=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(Wy(n,e,i)-t.axis)<1.13;function Yh(n,t){for(let e of md)if(e.arms.some(i=>$e(i,n,t)))return{id:e.id,surface:"stone"};for(let e of Xh){let i=e.bounds;if($e(i,n,t)){if(e1(i,n,t,.32).some(s=>!e.gates.some(r=>n1(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if($e(Ze(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!e1(r,n,t,.21).every(a=>n1(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>$e(s,n,t))?"grass":"stone"}}}return null}var On=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),ic=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Dr=2.16,Xy=ic.slice(1).map(([n,t],e)=>{let[i,s]=ic[e],r=e===0?.34:Dr,o=e===ic.length-2?.34:Dr;if(n===i){let c=Math.sign(t-s);return On(n-Dr,n+Dr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return On(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-Dr,t+Dr)}),xd=On(240.13,258.53,-104.05,-91.35),qy=On(241.37,257.24,-112.24,-103.98),Yy=On(240.94,258.05,-107.08,-103.98),Jh=On(252.56,257.86,-112.33,-107.08),Zh=249.34,nc=254.48,Zy=[{id:"juniorRoomWest",x:243.68,bounds:On(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:On(246.43,252.56,-112.33,-107.08)}],si=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),Jy=1.51,Io=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:Jy,arms:[On(258.18,275.51,-102.51,-99.49),On(272.49,275.51,-114.34,-99.49)],bounds:On(260,285,-134,-114),lawns:[On(261.12,269.02,-126.44,-115.6),On(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function $y(n,t){let e=Io;if(e.arms.some(s=>$e(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!$e(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>$e(s,n,t))?"grass":"stone"}}var $s=Object.freeze({line:ic,arms:Xy,w:Dr,court:xd,room:Jh,threshold:nc,gallery:Yy,courtyardEntry:Zh,adjacentRooms:Zy,lawns:[On(241.66,246.31,-101.98,-94.48),On(252.03,257.07,-102.72,-101.78),On(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[si("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),si("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),si("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),si("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),si("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),si("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),si("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),si("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),si("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),si("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),si("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Zh,xd.z0,"z",1),{...si("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",nc,Jh.z1,"z",0),portal:"quarters"},si("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),si("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...ic,[244.7,-95.12],[249.34,-99.7],[Zh,xd.z0],[Zh,-105.65],[nc,-105.65],[nc,Jh.z1]]});function sc(n,t){let e=$s;if(e.arms.some(r=>$e(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return $e(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:$e(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-Io.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>$e(r,n,t))?"grass":"stone"}:$y(n,t)}function i1(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!$e(qy,t,e)&&!$e(Jh,t,e)?null:!sc(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:nc,z:-105.74,yaw:0,pitch:-.04}:null}function $h(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function s1(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var rc={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:wn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:wn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:Mn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:sn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:sn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:zr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[un.exits.east.x,0,un.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[wn.entries.toCourt.x,0,wn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[Mn.entry.x,0,Mn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[sn.entry.x,0,sn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[sn.eastGate.x,0,sn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[zr.entry.x,0,zr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Ky=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,_d=J0;var vd=(n,t,e)=>Zs(n,t)+Lr(n,t)+V0(n,t,e);function Ks(n,t,e){return e===!0?gs(n,t)!==null:e===!1&&sd(n,t)&&(gs(n,t)??0)>.19?!1:!!sc(n,t)||!!Yh(n,t)||!!Wh(n,t)||!!Hh(n,t)||!!Vh(n,t)||!!Gh(n,t)||!!kh(n,t)||!!_d(n,t)||rc.rooms.gallery.walkable.some(i=>Ky(i,n,t))||!!Bh(n,t,!0,e)}function r1(n,t,e,i,s=()=>!0,r=!1){function o(a,c){let l=gs(a,c),u=r?gs(n,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){n=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&sd(a,c)){n=a,t=c,r=!0;return}Ks(a,c,!1)&&s(a,c)&&(n=a,t=c,r=!1)}return o(n+e,t),o(n,t+i),[n,t,r]}function o1(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function a1(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var c1={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function l1(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<c1.z0||t>c1.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function jy(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var vs=(n,t={})=>new mr({color:n,roughness:.84,...t});function Ur(n,t,e,i){let s=new Ye;return s.setIndex(t),s.setAttribute("position",new fe(n,3)),i&&s.setAttribute("color",new fe(i,3)),s.computeVertexNormals(),new Se(s,e)}function h1(n={}){let t=new Ln,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new le(n.base??"#f4dec2"),c=new le(n.spots??"#e57432"),l=new le("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[m,d,C]=e[x],b=v/o*Math.PI*2;i.push(m,Math.cos(b)*d,Math.sin(b)*C);let y=4;for(let[P,A,E,S]of u){let U=Math.atan2(Math.sin(b-A),Math.cos(b-A));y=Math.min(y,Math.hypot((m-P)/E,U/S)+Math.sin(b*7+m*51)*.066+Math.cos(b*4-m*28)*.06)}let V=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-y)*8))),I=Math.sin(m*193+Math.sin(b*7)*.49)*Math.sin(b*51+m*66);if(V.multiplyScalar(.98+.053*I),m>.19&&m<.25&&Math.cos(b)>.94&&V.lerp(l,.2),r.push(V.r,V.g,V.b),x){let P=(x-1)*o+v,A=(x-1)*o+(v+1)%o;s.push(P,P+o,A,A,P+o,A+o)}}let f=Ur(i,s,vs("#fff",{vertexColors:!0,side:ln,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let g=vs("#d6a177",{side:ln,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new Ln;p.position.x=-.37,p.add(Ur([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(p);for(let x of[-1,1]){let v=Ur([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(v);let m=new Se(new Yi(.016,10,7),vs("#31211d",{roughness:.57}));m.position.set(.248,.038,x*.081),t.add(m)}return t.add(Ur([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:p}}function u1(n,t,e){let i=new Ln,s=[],r=[],o=[],a=.21,c=60,l=10,u=new le(e%2?"#3e623d":"#557747"),f=new le("#87a36e"),g=new le("#7d7250"),p=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let m=x/l,d=t+a+p*v/c,C=n*m*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),b=.004+.012*m*m*Math.sin(v*.25)-.004*m;s.push(Math.cos(d)*C,b,Math.sin(d)*C);let y=u.clone().lerp(g,m**8*.27),V=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+m*.47)),30)*(.4+m*.6);if(y.lerp(f,V*.27+Math.sin(v*.3+m*7)**2*.093),o.push(y.r,y.g,y.b),x&&v){let I=x*(c+1)+v,P=(x-1)*(c+1)+v;r.push(P-1,P,I-1,P,I,I-1)}}return i.add(Ur(s,r,vs("#fff",{vertexColors:!0,side:ln,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function f1(n="#d68698"){let t=new Ln,e=new Ln,i=vs("#fff",{vertexColors:!0,side:ln,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=vs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Se(new Yi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,f=.018+.009*(l%3),g=new Se(new Yi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*f,.067+.004*(l%3),Math.cos(u)*f),e.add(g)}let o=new le("#f6e5cb"),a=new le(n),c=new le("#e9b69f");for(let[l,u,f,g,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],m=[];for(let b=0;b<l;b++){let y=p+b/l*Math.PI*2+.046*Math.sin(b*2.3),V=x.length/3,I=Math.cos(y),P=Math.sin(y),A=1+.088*Math.sin(b*2.41);for(let E=0;E<=12;E++){let S=E/12,U=.025+u*S*A,Y=f*(.036+.964*Math.sin(Math.PI*S)**.73);for(let q=0;q<=6;q++){let $=q/6*2-1,ot=.017+g*S**1.18+$*$*.021*Math.sin(S*Math.PI)-.017*Math.pow(S,6);x.push(I*U-P*Y*$,ot,P*U+I*Y*$);let nt=Math.exp(-$*$*62)*.07,ht=o.clone().lerp(c,(1-S)**3*.52).lerp(a,.06+.4*Math.pow(S,2.1)+Math.abs($)**3*.25+nt);if(m.push(ht.r,ht.g,ht.b),E&&q){let Q=V+E*7+q,_t=Q-7;v.push(_t-1,_t,Q-1,_t,Q,Q-1)}}}}e.add(Ur(x,v,i,m))}return t.add(e),t}function Qy(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new bn(i);o.colorSpace=ze,o.minFilter=Ji;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,f,g],p)=>{let x=new Se(new Wn(f,g),new Vn({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(p-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(u?0:Math.sin(l*.00115+f*.79)*.022)}}function d1(n,t,e,i,s,r,o){let a=new Se(t(),vs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Se(t(),vs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function p1(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;d1(n,()=>new Wn(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=Qy(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,x,v,m],d)=>{let C=u1(v,m,d);return C.position.set(p,o+.012,x),n.add(C),C}),u=f1();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:f,tail:g}=h1();return n.add(f),p=>{let x=p===null,v=p??0,m=jy(v,x);f.position.set(m.x,m.y,m.z),f.rotation.y=m.yaw,g.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let d=0;d<l.length;d++)l[d].position.y=o+.013+(x?0:Math.sin(v*.0012+d)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function Kh(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:f}=t;d1(n,()=>{let I=l?new Ma(1,72):new Wn(2,2);return I.scale(o,a,1),I},s,r,c,e,i);let p=l?Array.from({length:72},(I,P)=>[o*Math.cos(P*Math.PI/36),a*Math.sin(P*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[I,P]of p)x.push(s+I,c+.012,r+P,s+I,c-.477,r+P);for(let I=0;I<p.length;I++){let P=2*I,A=2*((I+1)%p.length);v.push(P,P+1,A,A,P+1,A+1)}let m=Ur(x,v,vs("#3c4642",{side:ln,emissive:"#122326",emissiveIntensity:.31}));n.add(m);let d=[],C=[],b=[];for(let[I,P]of u.entries()){let[A,E,S,U]=P;for(let[q,$]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ot,nt,ht]=$,Q=u1(ht*S,1.3*(I+q),I+q);Q.position.set(s+A+ot*S,c+.012,r+E+nt*S),n.add(Q),d.push(Q)}let Y=f1(U);Y.scale.setScalar(S),Y.position.set(s+A,c+.035,r+E),n.add(Y),C.push(Y)}let y=new Ra(.91,1,44);for(let[I,P]of f.entries()){let A=h1(I%2?{base:"#e4b466",spots:"#c75d38"}:{});A.fish.scale.setScalar(P[4]),n.add(A.fish);let E=new Se(y,new Vn({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:ln}));E.rotation.x=-Math.PI*.5,E.position.y=c+.005,E.renderOrder=2,n.add(E),b.push({...A,lane:P,wake:E})}let V=!1;return(I,P=s,A=r)=>{if(V&&Math.hypot(P-s,A-r)>34)return;V=!0;let E=I===null,S=I??0;for(let[U,{fish:Y,tail:q,wake:$,lane:ot}]of b.entries()){let[nt,ht,Q,_t,yt,Nt,$t]=ot,ge=Nt+S*$t,ct=Math.cos(ge),xt=Math.sin(ge);Y.position.set(s+nt+Q*ct,c-.133+Math.sin(ge*2)*.012,r+ht+_t*xt),Y.rotation.y=Math.atan2(-_t*ct,-Q*xt),q.rotation.y=E?.08:Math.sin(S*.0069+U*1.1)*.29;let qt=(S*7e-4+U*.37)%1;$.position.x=Y.position.x,$.position.z=Y.position.z,$.scale.setScalar((.12+.22*qt)*yt),$.material.opacity=(1-qt)*.19}for(let[U,Y]of d.entries())Y.position.y=c+.013+(E?0:Math.sin(S*.0012+U)*.005);for(let[U,Y]of C.entries())Y.position.y=c+.035+(E?0:Math.sin(S*.00135+U*.7)*.006)}}var En=n=>document.getElementById(n),ys=En("view"),ri=En("walk"),Nr=En("guide"),mi=En("stick"),yd=En("portal"),m1=En("enter"),jh=matchMedia("(prefers-reduced-motion: reduce)").matches,mn;try{mn=new Eh({canvas:ys,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{En("unsupported").hidden=!1,En("controls").hidden=!0,En("help").hidden=!0,mi.style.display="none"}if(mn)try{tM()}catch(n){En("unsupported").hidden=!1,En("controls").hidden=!0,En("help").hidden=!0,mi.style.display="none",console.error(n)}function tM(){let n=new _a;n.background=new le("#425064"),n.fog=new xa("#425064",.0265);let t=new An(65,1,.065,70);t.rotation.order="YXZ";let e=jm(mn,n,t,ri);mn.outputColorSpace=ze,mn.toneMapping=Bl,mn.toneMappingExposure=1.31;let i=!matchMedia("(any-pointer:coarse)").matches;i&&(mn.shadowMap.enabled=!0,mn.shadowMap.type=Il);let s=()=>{let h=ri.clientWidth,M=ri.clientHeight;!h||!M||(t.aspect=h/M,t.fov=h<M?74:61,t.updateProjectionMatrix(),mn.setPixelRatio(Math.min(devicePixelRatio,h<M?1.5:1.55)),mn.setSize(h,M,!1))};addEventListener("resize",s),s();let r=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function o(h){let M=document.createElement("canvas");M.width=M.height=256;let w=M.getContext("2d");if(h==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let F=0;F<520;F++){let N=r(F)*256,G=r(F+100)*256;w.strokeStyle=F%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+r(F+65)*1.25,w.beginPath(),w.moveTo(N,G),w.bezierCurveTo(N-3,G+50,N+4,G+125,N-1,G+210),w.stroke()}for(let F=0;F<3800;F++)w.fillStyle=F%2?"#25140b0d":"#fff0c20c",w.fillRect(r(F+1e3)*256,r(F+1943)*256,r(F+19)*5+1,r(F+83)*2+1)}else if(h==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let F=0;F<7e3;F++){let N=r(F+583)*.1;w.fillStyle=F%2?"rgba(25,27,34,"+N+")":"rgba(255,235,204,"+N+")";let G=1+r(F+443)*5;w.fillRect(r(F+1e3)*256,r(F+1943)*256,G,G*.77)}for(let F=0;F<14;F++){let N=w.createRadialGradient(r(F+14)*256,r(F+21)*256,0,r(F+14)*256,r(F+21)*256,45);N.addColorStop(0,F%2?"#f7dab821":"#181f2a2a"),N.addColorStop(1,"#71666f00"),w.fillStyle=N,w.fillRect(0,0,256,256)}}else{let F=w.createRadialGradient(128,128,0,128,128,128);F.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),F.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),F.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),w.fillStyle=F,w.fillRect(0,0,256,256)}let R=new bn(M);return R.colorSpace=ze,R.wrapS=R.wrapT=Qn,R.anisotropy=Math.min(5,mn.capabilities.getMaxAnisotropy()),R}let a=o("wood"),c=o("stone"),l=o("glow"),u=o("shadow"),f=new xr,g=0;ri.dataset.artCount="0";function p(){i&&(mn.shadowMap.needsUpdate=!0),ri.dataset.artCount=String(++g)}function x(h,M,{bump:w=0,repeatX:R=1,repeatY:F=1}={}){return f.load("textures/"+h,N=>{N.colorSpace=ze,N.wrapS=N.wrapT=Qn,N.repeat.set(R,F),N.anisotropy=Math.min(8,mn.capabilities.getMaxAnisotropy());for(let G of M)G.map=N,w>0&&(G.bumpMap=N,G.bumpScale=w),G.needsUpdate=!0;p()},void 0,()=>{})}function v(){let h=document.createElement("canvas");h.width=128,h.height=256;let M=h.getContext("2d"),w=M.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),M.fillStyle=w,M.fillRect(0,0,128,256);for(let F=0;F<3900;F++)M.fillStyle=F%3?"#5e3a221d":"#fff4d818",M.fillRect(r(F+700)*128,r(F+21)*256,.6+r(F+38)*1.3,1+r(F+447)*5);let R=new bn(h);return R.colorSpace=ze,R.wrapS=Qn,R}let m=document.createElement("canvas");m.width=1024,m.height=512;let d=m.getContext("2d"),C=d.createLinearGradient(0,0,0,512);for(let[h,M]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])C.addColorStop(h,M);d.fillStyle=C,d.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let M=r(h+518)*1024,w=165+r(h+701)*100,R=12+r(h+629)*84,F=d.createRadialGradient(0,0,0,0,0,1);F.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),F.addColorStop(1,"#51596400"),d.save(),d.translate(M,w),d.scale(R,3+r(h+859)*7),d.fillStyle=F,d.fillRect(-1,-1,2,2),d.restore()}let b=new bn(m);b.colorSpace=ze,b.mapping=Vs,n.background=b;let y=(h,M=null,w=.76,R=0,F={})=>new mr({color:h,map:M,roughness:w,metalness:R,...F}),V=y("#d6b3ab",a,.47),I=y("#e0b7a0",a,.54),P=y("#66504a",a,.57),A=y("#d7b092",a,.49),E=y("#58483b",a,.61),S=y("#91735b",a,.59),U=y("#427575",a,.73),Y=y("#3d515e",a),q=y("#748d6a",a,.75),$=y("#cf9849",null,.51,.32),ot=y("#5d513d",null,.44,.49),nt=y("#c4bcb0",c,.73),ht=y("#9f9690",c,.74),Q=y("#8e7770",c,.89),_t=document.createElement("canvas");_t.width=_t.height=512;let yt=_t.getContext("2d");yt.fillStyle="#a5a29a",yt.fillRect(0,0,512,512),yt.globalAlpha=.34,yt.drawImage(c.image,0,0,512,512),yt.globalAlpha=1;for(let h=0;h<24;h++){let M=r(h+307)*512,w=r(h+408)*512,R=22+r(h+587)*65,F=yt.createRadialGradient(M,w,0,M,w,R);F.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),F.addColorStop(1,"#00000000"),yt.fillStyle=F,yt.fillRect(M-R,w-R,R*2,R*2)}for(let h=0;h<4;h++){let M=h*128,w=h%2?128:0;for(let R=-1;R<2;R++){let F=R*256+w,N=h*2+(R+2)%2+2e3;yt.fillStyle=r(N)>.5?"#d9d3c712":"#635f5816",yt.fillRect(F,M,256,128),yt.fillStyle="#46423b34",yt.fillRect(F,M,256,2),yt.fillRect(F,M,2,128),yt.fillStyle="#e7ded124",yt.fillRect(F,M+2,256,1),yt.fillRect(F+2,M,1,128)}}let Nt=new bn(_t);Nt.colorSpace=ze,Nt.wrapS=Nt.wrapT=Qn,Nt.anisotropy=Math.min(8,mn.capabilities.getMaxAnisotropy());let $t=y("#c6c1b6",Nt,.94),ge=y("#bcb7aa",Nt,.92),ct=[],xt=[];function qt(h,M,w=$t,R=null){let F=new Ye,N=R||[];if(!R)for(let j=0;j<h.length;j+=3)N.push(h[j]/4.24,-h[j+2]/4.24);F.setIndex(M),F.setAttribute("position",new fe(h,3)),F.setAttribute("uv",new fe(N,2)),F.computeVertexNormals();let G=new Se(F,w);G.receiveShadow=i,n.add(G)}function Ft(){let h=[],M=[];for(let w of ec(ct,xt)){let R=h.length/3,F=.004;h.push(w.x0,F,w.z0,w.x0,F,w.z1,w.x1,F,w.z0,w.x1,F,w.z1),M.push(R,R+1,R+2,R+1,R+3,R+2)}qt(h,M)}function Jt(h,M){let w=[],R=[];for(let N=0;N<=32;N++){let G=h.x0+(h.x1-h.x0)*N/32,j=(h.z0+h.z1)/2,Z=M(G,j)+.032;if(w.push(G,Z,h.z0,G,Z,h.z1),N){let at=N*2;R.push(at-2,at-1,at,at-1,at+1,at)}}qt(w,R,ge)}let ee=y("#777878",c,.84),Qt=y("#777d80",c,.86),Te=document.createElement("canvas");Te.width=Te.height=256;let Me=Te.getContext("2d");Me.fillStyle="#46533b",Me.fillRect(0,0,256,256);for(let h=0;h<26;h++){let M=r(h+871)*256,w=r(h+187)*256,R=21+r(h+31)*26,F=Me.createRadialGradient(M,w,0,M,w,R);F.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),F.addColorStop(1,"#0000"),Me.fillStyle=F,Me.fillRect(M-R,w-R,R*2,R*2)}for(let h=0;h<3600;h++){let M=r(h+100)*256,w=r(h+1387)*256;Me.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Me.lineWidth=.6+r(h+57)*.8,Me.beginPath(),Me.moveTo(M,w),Me.lineTo(M+r(h+11)*3-1.6,w+r(h+576)*3.9),Me.stroke()}let ve=new bn(Te);ve.colorSpace=ze,ve.wrapS=ve.wrapT=Qn,ve.repeat.set(3.1,2.4),ve.anisotropy=Math.min(5,mn.capabilities.getMaxAnisotropy());let J=y("#aab78e",ve,1),se=v(),we=y("#b9a184",se,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:se}),Le=y("#e9c78e",se,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:se}),Vt=y("#f3d9b8",null,.52,.09),ye=y("#f4d0a6",null,.62,.08),Yt=y("#e5b97c",null,.53,.13);x("lacquer.webp",[V,I,A],{bump:.02}),x("stone.webp",[nt,ht],{bump:.019}),x("plaster.webp",[Q],{bump:.014}),x("filigree.webp",[Vt,Yt,ye],{bump:.01});let de=y("#843a2b",null,.88),De=y("#813d42",a,.88),H=y("#af8852",null,.62,.18),T=y("#343e46",null,.83),it=y("#6e6445",null,.79),ut=new Fs(1,1,1),Mt=new Hn(1,1,1,16),ft=new Yi(1,16,10),Zt=new Wn(1,1),Ot=new Hn(.226,.315,1,6),Xt=new Hn(.245,.224,1,6),jt=new Hn(.208,.177,.455,6),St=[],Ht=[],re=[],te=[],Dt=[];function Lt(h,M,w,R,F,N,G,j=0,Z=ut,at=0,lt=0){St.push({x:h,y:M,z:w,w:R,h:F,d:N,m:G,rot:j,g:Z,rx:at,rz:lt})}function L(...h){Lt(...h)}function Rt(h,M,w,R,F,N,G="y"){Lt(h,M,w,R,F,R,N,0,Mt,G==="z"?Math.PI/2:0,G==="x"?Math.PI/2:0)}function Et(h,M,w){let[R,F,N]=h;return[R+Math.cos(N)*M+Math.sin(N)*w,F-Math.sin(N)*M+Math.cos(N)*w]}function bt(h,M,w,R,F,N,G,j,Z=0){let[at,lt]=Et(h,M,R);L(at,w,lt,F,N,G,j,h[2]+Z)}function Pt(h,M,w,R,F,N,G=0){let j=new Se(new Ia(R,F,5,20),N);return j.position.set(h,M,w),j.rotation.y=G,n.add(j),j}function gt(h,M,w,R,F,N=!1,G=1,j=0){let Z=new Vn({map:F,transparent:!0,opacity:N?.37:.56,color:N?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...N?{blending:mo}:{}}),at=new Se(Zt,Z);at.position.set(h,M,w),at.rotation.x=-Math.PI/2,at.rotation.z=j,at.scale.set(R*G,R,1),at.renderOrder=N?2:1,n.add(at)}function kt(h,M,w=4.03){L(h,.119,M,.66,.23,.66,ht),L(h,.255,M,.57,.1,.57,nt),Rt(h,.385,M,.268,.17,ot),Rt(h,2.1,M,.223,3.54,V),Rt(h,3.78,M,.238,.14,A),L(h,3.98,M,.67,.26,.67,I);for(let[R,F,N]of[[.78,4.12,U],[.63,4.23,q],[.87,4.32,P]])L(h,F,M,R,.12,R,N);gt(h,.014,M,1.42,u),Rt(h,.422,M,.252,.04,$),Rt(h,3.719,M,.253,.034,$);for(let R of[.552,3.64]){let F=new Se(new Hn(.226,.226,.143,23,1,!0),Vt);F.position.set(h,R,M),n.add(F)}}function ie(h,M,w,R,F=!0){let N=Math.min(.072,M*.092,w*.095),G=N*.72;F&&bt(h,0,R+w/2,.055,M,w,.05,we);for(let Z of[R,R+w])bt(h,0,Z,0,M+N,.072,.097,P),bt(h,0,Z,-.054,M-N,.012,.014,Yt);for(let Z of[-1,1])bt(h,Z*M*.5,R+w*.5,0,N,w,.096,A),bt(h,Z*M*.5,R+w*.5,-.053,N*.19,w-.07,.014,Yt);let j=M>1.75?7:M>1.04?5:3;for(let Z=1;Z<=j;Z++){let at=M*(Z/(j+1)-.5);bt(h,at,R+w*.5,0,G*.58,w-.066,.059,A)}for(let Z of[.205,.795])bt(h,0,R+w*Z,-.013,M-N,G*.7,.091,P)}let Ae=d0({block:Lt,surface:y,wood:a}),ue=u0({box:L,block:Lt,cyl:Rt,surface:y,wood:a,stone:c,boxG:ut});function Ge(h,M,w){Ae(h,M,3.98),gt(h-.12,.022,M,3.52,l,!0,.86)}function qn(h,M,w){let F=w*.77;Rt(h,3.88,M,.015,.55,ot),Lt(h,3.14+.3,M,1,.125,1,P,.26,Ot),Lt(h,3.14-.265,M,.91,.086,.91,P,.26,Xt);let N=new Se(jt,Le.clone());N.position.set(h,3.14,M),N.rotation.y=.26,n.add(N),Ht.push([N,F]),Lt(h,3.14+.215,M,1.02,.049,1.02,H,.26,Xt),Lt(h,3.14-.224,M,.87,.037,.87,H,.26,Xt);for(let j=0;j<6;j++){let Z=j*Math.PI/3+.26;Rt(h+Math.sin(Z)*.214,3.14,M+Math.cos(Z)*.214,.014,.47,A)}Rt(h,3.14+.39,M,.065,.09,H),Rt(h,3.14-.34,M,.052,.09,H),Rt(h,3.14-.43,M,.034,.14,de),Rt(h,3.14-.545,M,.031,.13,De),Rt(h,3.14-.625,M,.023,.079,H);let G=new Se(new Wn(1.09,1.09),new Vn({map:l,transparent:!0,opacity:.27,blending:mo,depthWrite:!1}));G.position.set(h,3.14,M),n.add(G),Ht.push([G,F,!0]),gt(h-.12,.022,M,3.72,l,!0,.86)}function wi(h,M,w,R=!1){for(let[F,N,G]of[[3.89,.13,$],[4.01,.26,P],[4.17,.102,U],[4.26,.085,q],[4.39,.2,V]])L(h,F,M,R?w:N,.1,R?N:w,G);for(let F of[-1,1]){let N=F*.137;L(h+(R?0:N),4.082,M+(R?N:0),R?w-.16:.035,.194,R?.035:w-.16,Vt),L(h+(R?0:N*1.12),4.225,M+(R?N*1.12:0),R?w-.16:.022,.048,R?.022:w-.16,Yt)}}function ji(h,M={}){let{outer:w=!1}=M;me.thresholds.find(G=>Math.hypot(h[0]-G.x,h[1]-G.z)<.09)&&(M={...M,open:!0});let F=a1(h,M,D(h[0],h[1])),N=w?V:A;for(let G of[-1,1])bt(h,G*1.41,1.77,0,.2,3.54,.34,N),bt(h,G*1.41,.2,0,.37,.31,.39,ht);bt(h,0,3.38,0,3.03,.22,.41,N),bt(h,0,3.54,0,3.26,.145,.49,$),bt(h,0,3.71,0,3.3,.155,.48,U),bt(h,0,.065,0,2.64,.12,.43,S),B(h,F)}L(0,-.17,-2.61,4.52,.27,24.76,ee),L(5.22,-.171,-12.95,10.48,.27,4.57,ee),ct.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),L(-2.27,.005,-2.64,.13,.025,24.5,Qt),L(2.27,.005,-.59,.13,.025,20.56,Qt),L(4.1,.005,-15.19,12.76,.025,.13,Qt),L(6.34,.005,-10.71,8.2,.025,.13,Qt);let Ke=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Ke)kt(-2.2,h),h>=-9.08&&kt(2.2,h);kt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])kt(h,-15.18),h>2.2&&kt(h,-10.73);for(let h=0;h<Ke.length-1;h++){let M=(Ke[h]+Ke[h+1])/2,w=Ke[h]-Ke[h+1];if(L(-2.32,1.88,M,.19,3.7,w,Q),L(-2.31,4.082,M,.2,.727,w,P),L(-2.19,.47,M,.11,.73,w-.19,V),L(-2.15,.85,M,.13,.1,w-.28,A),ie([-2.16,M,-Math.PI/2],w-.62,1.88,1.04,!0),L(-2.086,3.112,M,.077,.32,w-.37,Vt),L(-2.082,3.289,M,.067,.039,w-.34,$),gt(-.65,.018,M+.035,3.1,l,!0,1.06,.08),wi(-2.16,M,w),M>-10.4){wi(2.16,M,w),L(2.21,.5,M,.22,.11,w-.3,A),L(2.21,.14,M,.22,.12,w-.28,ht);for(let R=-2;R<=2;R++)L(2.21,.34,M+R*.44,.078,.34,.085,P)}}for(let h of[-15.21,-10.73]){let M=h<-14?2.16:2.28,w=10.14;for(let R=0;R<3;R++){let F=M+(w-M)*R/3,N=M+(w-M)*(R+1)/3,G=(F+N)/2,j=N-F;if(wi(G,h,j,!0),h<-14)L(G,1.9,h,j,3.72,.17,Q),L(G,.44,h,j-.2,.72,.15,V),ie([G,h+.17,Math.PI],j-.58,1.78,1.04,!0);else{L(G,.51,h,j-.24,.12,.24,A),L(G,.12,h,j-.27,.12,.22,ht);for(let Z=-2;Z<=2;Z++)L(G+Z*.43,.33,h,.083,.32,.083,P)}}}L(0,1.84,-15.22,4.51,3.68,.22,Q),ie([0,-14.99,Math.PI],2.65,1.78,1.03,!0),L(0,4.054,-15.16,4.51,.79,.18,P),L(0,3.814,-15.03,4.22,.216,.104,Vt),L(0,3.971,-14.99,4.43,.04,.06,$);for(let h of[-1,1])L(h*1.8,1.67,9.47,.94,3.34,.2,V),L(h*1.43,1.65,10.1,.19,3.3,1.34,A);L(0,3.9,9.47,4.51,1.46,.2,P),L(0,-.074,10.16,2.88,.15,1.52,ee),L(0,3.33,10.16,2.88,.17,1.52,A),L(0,1.64,10.94,2.89,3.31,.16,P),ie([0,10.79,0],2.42,1.78,1.03,!0);let Bn=[],oi=new Map,gi=y("#474954",a,.88),ai=y("#4b2824",a,.79),js=y("#534a41",null,.59,.16),Ei=y("#a7836f",null,.91),Qi=y("#846650",null,.91),Bi=y("#261d1e",null,.93),ts=new Hn(.91,.7,1,7),Ms=new Hn(.79,1,1,9),es=new Set;function z(h,M){if(Math.abs(h[0]-Ki.gateX)<.12&&Math.abs(h[1]-Ki.gateZ)<.12)return e.actor(Ki.x,vd(Ki.x,Ki.z),Ki.z,Ki.face),[Ki.x,Ki.z];let[w,R]=Et(h,M*1.93,h[3]*.71),F=[w,R,h[2]+(h[3]<0?Math.PI:0)],N=(j,Z,at,lt,It,Ut,Bt)=>bt(F,j,Z,at,lt,It,Ut,Bt),G=(j,Z,at,lt,It,Ut,Bt,ce=ft,xe=0,pe=0)=>{let[xn,on]=Et(F,j,at);Lt(xn,Z,on,lt,It,Ut,Bt,F[2],ce,xe,pe)};for(let j of[-1,1])N(j*.105,.042,.032,.136,.075,.237,ot),G(j*.105,.114,.055,.076,.092,.139,gi),G(j*.108,.199,-.026,.061,.14,.066,ot);N(-.117,.295,0,.123,.064,.148,H),N(.117,.295,0,.123,.064,.148,H),G(0,.64,-.006,.288,.68,.193,gi,ts),G(0,1.08,-.012,.33,.52,.201,ai,ts);for(let j=0;j<6;j++)for(let Z of[-.178,.175]){let at=.891+j*.068,lt=.266+.012*j;N(0,at,Z,lt,.049,.044,j%2?js:ai);for(let It of[-1,1])N(It*lt*.34,at,Z+Math.sign(Z)*.027,.023,.024,.016,H)}for(let j of[-1,1])G(j*.192,1.25,-.004,.113,.139,.151,ai),G(j*.216,1.254,.064,.088,.072,.089,js),G(j*.202,1.025,.06,.094,.212,.086,gi,ft,0,j*.26),G(j*.109,.848,.178,.043,.066,.059,Ei);N(0,.871,.035,.347,.091,.315,ai),N(0,.876,.199,.092,.057,.032,H),G(0,1.357,.004,.064,.074,.061,Qi),G(0,1.515,.03,.106,.133,.105,Ei),G(0,1.48,.112,.032,.049,.036,Qi);for(let j of[-1,1])G(j*.107,1.512,.031,.023,.037,.026,Qi),N(j*.041,1.537,.126,.026,.008,.013,Bi);return G(0,1.616,.023,.116,.112,.114,Bi),G(0,1.658,.025,.129,.125,.125,ai,Ms),N(0,1.611,.042,.26,.034,.251,ot),G(0,1.733,.024,.047,.065,.044,ai),N(0,1.65,.145,.041,.046,.017,H),[w,R]}function B(h,M){if(es.has(M.id))return;es.add(M.id);let w=new Ln,R=[],F=[],N=[];w.position.set(M.x,0,M.z),w.rotation.y=h[2];let G=(j,Z,at,lt,It,Ut,Bt,ce)=>{let xe=new _n;xe.position.set(Z,at,lt),xe.scale.set(It,Ut,Bt),j.add(xe);let pe=me.gates.some($n=>$n.id===M.id)?Math.floor(M.x/66)+","+Math.floor(M.z/66):"legacy",xn=ce.id+"|"+pe,on=oi.get(xn);on||(on={mat:ce,parts:[],mesh:null},oi.set(xn,on));let Jn={node:xe,batch:on,i:on.parts.length};on.parts.push(Jn),N.push(Jn)};for(let j of[-1,1]){let Z=new Ln;Z.position.x=j*1.28,w.add(Z),R.push({pivot:Z,side:j});let at=-j*.64;G(Z,at,1.657,0,1.267,2.994,.119,V),M.portal&&j===1&&G(Z,-1.279,1.657,0,.061,2.994,.142,A);for(let lt of[-1,1]){let It=lt*.068;G(Z,at,1,It,1.046,1.015,.026,A),G(Z,at,2.43,It,1.046,1.007,.026,A);for(let Ut of[1.5,1.69,2.92])G(Z,at,Ut,It,1.206,.047,.081,P);for(let Ut of[-1,1])G(Z,at+Ut*.503,2.43,It,.031,1.02,.051,Yt),G(Z,at+Ut*.491,1,It,.025,.99,.047,S);for(let Ut of[-.31,0,.31])G(Z,at+Ut,2.43,It,.031,.896,.051,P);G(Z,-j*1.03,1.387,It,.126,.163,.052,H),G(Z,-j*1.036,1.347,lt*.107,.059,.071,.047,ot)}}if(M.guardSide)for(let j of M.pair?[-1,1]:[1])F.push(z([...h,M.guardSide],j));w.updateMatrixWorld(!0),Bn.push({gate:M,group:w,parts:N,angle:h[2],hinges:R,guards:F,open:0,waiting:!1,swing:1,access:"unbuilt"})}function W(){for(let h of oi.values()){if(!h.parts.some(w=>{let R=w.node.matrixWorld.elements;return R[12]>=225&&R[12]<=273&&R[14]>=-130&&R[14]<=-76}))continue;let M=new co(ut,h.mat,h.parts.length);for(let w of h.parts)M.setMatrixAt(w.i,w.node.matrixWorld);M.receiveShadow=i,M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere(),M.boundingSphere.radius+=1.55,h.mesh=M,n.add(M)}}function _(h){for(let{pivot:M,side:w}of h.hinges)M.rotation.y=w*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:M,batch:w,i:R}of h.parts)w.mesh&&(w.mesh.setMatrixAt(R,M.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0)}function D(h,M){return $s.gates.find(w=>Math.hypot(h-w.x,M-w.z)<.15)||me.gates.find(w=>Math.hypot(h-w.x,M-w.z)<.1)||me.thresholds.filter(w=>Math.hypot(h-w.x,M-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function O(h,M,w,R=!1){for(let F of Bn){if(!F.open&&!F.waiting&&Math.abs(F.gate.x-h)>4.4&&F.access!=="portal"||!F.open&&!F.waiting&&Math.abs(F.gate.z-M)>4.4&&F.access!=="portal")continue;let N=$h(h,M,F.gate,F.waiting),G=F.access==="open"&&(N.near||!N.clear&&F.open>.55);if(G&&!F.waiting&&F.open<.02){let Z=(h-F.gate.x)*Math.sin(F.angle)+(M-F.gate.z)*Math.cos(F.angle);F.swing=F.gate.id==="cabinet"||Z<=0?1:-1}F.waiting=G;let j=s1(F.open,G,w,jh||R);F.open!==j&&(F.open=j,_(F))}}function X(h,M){return Bn.every(w=>{let R=w.gate;if(Math.abs(R.x-h)>3.2||Math.abs(R.z-M)>3.2)return!0;let F=$h(h,M,R);return(R.id==="cross"||R.id==="screen")&&Math.abs(F.along)<.19&&Math.abs(F.cross)>1.23&&Math.abs(F.cross)<$s.w+.06?!1:(w.access==="open"&&w.open>=.78||F.clear)&&w.guards.every(([G,j])=>Math.hypot(h-G,M-j)>.27)})}ji([0,9.3,0]),ji([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])Ge(-.1,h,h+8);Ge(4.3,-12.95,6),Ge(8.35,-12.95,7);let k=y("#625e57",a,.86),st=y("#536a69",a,.86);function tt(h,M,w,R,F,N=!1){if(R<.33||F<.44)return;let G=(Z,at,lt,It,Ut,Bt,ce=0)=>L(h+(N?at:Z),w+ce,M+(N?Z:at),N?Ut:It,lt,N?It:Ut,Bt);G(0,0,.048,F*.64,R,k);for(let Z of[-1,1])G(Z*F*.33,0,.071,.085,R,st,-.014),G(Z*F*.371,0,.094,.035,R,Yt,-.022);let j=Math.max(1,Math.floor(R/2.8));for(let Z=0;Z<j;Z++){let at=(Z+.5)*R/j-R*.5;G(0,at,.088,F*.71,.175,P,-.017),G(0,at,.096,F*.59,.047,st,-.021)}}L(0,4.56,-2.66,4.7,.26,24.8,P),L(6.26,4.56,-12.95,8.1,.26,4.6,P),tt(0,-2.57,4.404,23.72,4.4),tt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let M=9.18-.714*h;L(0,4.35,M,4.66,.136,.105,h%4===0?U:S),h%4===0&&L(0,4.22,M,4.68,.07,.25,P)}for(let h=0;h<12;h++){let M=2.24+h*.707;L(M,4.35,-12.95,.1,.133,4.64,h%4===0?U:S),h%4===0&&L(M,4.24,-12.95,.19,.09,4.56,P)}let rt=y("#737d81",c);x("stone.webp",[rt],{bump:.012,repeatX:8,repeatY:8}),L(6.8,-.52,3.6,8.9,.61,20.5,rt),L(6.77,-.534,-8.7,8.91,.54,4.35,rt);let et=y("#aeaa9b",c,.61),mt=y("#686c6c",c,.8),vt=document.createElement("canvas");vt.width=256,vt.height=128;let dt=vt.getContext("2d"),wt=dt.createLinearGradient(0,0,256,128);wt.addColorStop(0,"#1c3032"),wt.addColorStop(.52,"#304448"),wt.addColorStop(1,"#243c40"),dt.fillStyle=wt,dt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let M=r(h+4)*256,w=r(h+25)*128,R=6+r(h+378)*26;dt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",dt.lineWidth=.25+r(h+51)*.65,dt.beginPath(),dt.moveTo(M,w),dt.quadraticCurveTo(M+R*.6,w+1.6,M+R,w-.47),dt.stroke()}let pt=new bn(vt);pt.colorSpace=ze,pt.wrapS=pt.wrapT=Qn,pt.repeat.set(2.2,1.8);let Ct=(h,M,w,R)=>L((h.x0+h.x1)*.5,M,(h.z0+h.z1)*.5,h.x1-h.x0,w,h.z1-h.z0,R),Tt=un.bounds,At=un.pool,zt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...zt,x1:At.x0},{...zt,x0:At.x1},{x0:At.x0,x1:At.x1,z0:zt.z0,z1:At.z0},{x0:At.x0,x1:At.x1,z0:At.z1,z1:zt.z1}])Ct(h,-.34,.34,rt);ct.push(Tt),xt.push(At,...un.lawns);for(let h of un.lawns)Ct(h,-.045,.106,J);let he=p1(n,At,pt,{lit:i}),Kt=y("#c0b9ab",c,.77),Fe=y("#928773",c,.83),Xe=y("#a1865f",c,.71,.13),Oe=y("#8b7c65",c,.89),Ve=new Hn(.093,.099,1,16),Ce=new Yi(1,8,6);function gn(h,M,w,R){Lt(h,M,w,.99,.029,.99,Oe,0,Ve,Math.PI/2),Lt(h,M,w+R*.021,.027,.03,.023,Xe,0,ft);for(let F=0;F<5;F++){let N=F*Math.PI*2/5;Lt(h+Math.cos(N)*.045,M+Math.sin(N)*.045,w+R*.022,.028,.015,.016,Xe,0,Ce,0,N)}}let rn=new Hn(.071,.109,1,6),fn=new Hn(.087,.054,1,8);function an(h,M,w,R,{bridge:F=!1,height:N=.43,finish:G=()=>0}={}){let j=w-h,Z=R-M,at=Math.hypot(j,Z);if(at<.075)return;let lt=-Math.atan2(Z,j),It=j/at,Ut=Z/at,Bt=F?.5:.65,ce=Math.max(1,Math.round(at/Bt)),xe=at/ce,pe=(N-.119)/.311,xn=on=>.119+(on-.119)*pe;for(let on=0;on<ce;on++){let Jn=(on+.5)*xe,$n=h+Jn*It,Ri=M+Jn*Ut,Eu=G($n,Ri),Tu=F?Math.atan2(G($n+.015,Ri)-G($n-.015,Ri),.03):0;Lt($n,Eu+N,Ri,xe+(F?.012:.003),.101,.129,Kt,lt,ut,0,Tu),Lt($n,Eu+N-.067,Ri,xe-.009,.035,.109,Fe,lt,ut,0,Tu),Lt($n,Eu+.119,Ri,xe-.011,.059,.139,et,lt,ut,0,Tu);for(let H1 of[-1,1]){let Qd=Jn+H1*xe*.24,Ac=h+Qd*It,Cc=M+Qd*Ut,Au=G(Ac,Cc);Lt(Ac,Au+xn(.204),Cc,.98,.131*pe,.98,Kt,lt,rn),Lt(Ac,Au+xn(.284),Cc,1,.088*pe,1,Fe,lt,fn),L(Ac,Au+xn(.352),Cc,.111,.075*pe,.111,et,lt)}}for(let on of[0,at]){let Jn=h+on*It,$n=M+on*Ut,Ri=G(Jn,$n);L(Jn,Ri+.096,$n,.24,.14,.24,et,lt),L(Jn,Ri+N*.56,$n,.183,N*.76,.183,Kt,lt),L(Jn,Ri+N+.032,$n,.235,.079,.235,Fe,lt),Lt(Jn,Ri+N+.113,$n,.106,.074,.106,Kt,lt,ft)}}let je=un.bridges[0],kn=(je.z0+je.z1)/2,g1=je.z1-je.z0;for(let h of[At.x0,At.x1]){let M=(At.z0+At.z1)/2,w=At.z1-At.z0,R=h===At.x0?.062:-.062;L(h,-.258,M,.29,.61,w+.13,mt),L(h,.056,M,.291,.113,w+.18,et),L(h,.118,M,.326,.047,w+.18,Fe);for(let[F,N]of[[At.z0+.2,je.z0-.43],[je.z1+.39,-10.51],[-9.21,At.z1-.21]])an(h+R,F,h+R,N)}for(let h of[At.z0,At.z1]){let M=(At.x0+At.x1)*.5,w=At.x1-At.x0,R=h===At.z0?.073:-.073;L(M,-.258,h,w,.6,.24,mt),L(M,.057,h,w-.19,.112,.29,et),L(M,.116,h,w-.23,.047,.31,Fe),an(At.x0+.24,h+R,At.x1-.24,h+R)}Jt(je,Zs);let Md=21,oc=(je.x1-je.x0)/Md;for(let h=0;h<Md;h++){let M=je.x0+(h+.5)*oc,w=Zs(M,kn),R=Math.atan2(Zs(M+.01,kn)-Zs(M-.01,kn),.02);Lt(M,w-.209,kn,oc+.022,.362,g1+.3,mt,0,ut,0,R);for(let F of[je.z0-.155,je.z1+.155])Lt(M,w-.062,F,oc-.013,.173,.129,h%4?et:Kt,0,ut,0,R),Lt(M,w+.028,F,oc+.004,.044,.159,Fe,0,ut,0,R),h%3===1&&gn(M,w-.033,F+(F>kn?.071:-.071),F>kn?1:-1)}for(let h of[je.z0-.106,je.z1+.106]){let M=R=>Zs(R,kn),w=[je.x0+.05,je.x0+1.5,(je.x0+je.x1)*.5,je.x1-1.5,je.x1-.05];an(w[0],h,w.at(-1),h,{bridge:!0,height:.69,finish:M});for(let R of w.slice(1,-1)){let F=M(R);L(R,F+.379,h,.162,.757,.206,Kt),L(R,F+.749,h,.224,.098,.253,Fe),Lt(R,F+.831,h,.122,.109,.122,Kt,0,ft)}}function Yn(h,M,w,R){L(h,-.05,M,w+.6,.42,R+.75,ht),L(h,1.53,M,w,2.7,R,Q);let F=M+R/2+.065;for(let G=-Math.floor(w/2);G<=Math.floor(w/2);G+=2)L(h+G,1.43,F,.15,2.63,.18,V),ie([h+G+.82,F,Math.PI],1.28,1.71,.76,!0);let N=Math.atan2(1.06,R/2);for(let G of[-1,1])Lt(h,3.34,M+G*R*.26,w+.85,.16,Math.hypot(R/2,1.06)+.65,T,0,ut,G*N),L(h,2.83,M+G*(R/2+.35),w+.94,.16,.17,it);L(h,3.91,M,w+.46,.17,.15,it)}let ac=document.createElement("canvas");ac.width=512,ac.height=128;let xi=ac.getContext("2d");xi.fillStyle="#938e80",xi.fillRect(0,0,512,128),xi.globalAlpha=.38,xi.drawImage(c.image,0,0,512,128),xi.globalAlpha=1;for(let h=0;h<2;h++){let M=h*64,w=h*64;for(let R=-1;R<4;R++){let F=R*128+w;xi.fillStyle=R%3?"#615b5015":"#e0d7b921",xi.fillRect(F,M,128,64),xi.fillStyle="#504b413e",xi.fillRect(F,M,128,2),xi.fillRect(F,M,2,64),xi.fillStyle="#d5cec01f",xi.fillRect(F+2,M,1,64)}}let Lo=new bn(ac);Lo.colorSpace=ze,Lo.wrapS=Lo.wrapT=Qn,Lo.anisotropy=Math.min(8,mn.capabilities.getMaxAnisotropy());let Sd=y("#ada99e",Lo,.94,0,{side:ln}),cc=[],bd=[],wd=[];function x1(h,M,w,R){for(let F of[-1,1]){let N=F*.218,G=.035,j=.375,Z=w*.5,at=cc.length/3,lt=R?h-Z:M-Z,It=lt+w;R?cc.push(lt,G,M+N,It,G,M+N,lt,j,M+N,It,j,M+N):cc.push(h+N,G,lt,h+N,G,It,h+N,j,lt,h+N,j,It),bd.push(lt/2.86,0,It/2.86,0,lt/2.86,1,It/2.86,1),wd.push(at,at+1,at+2,at+2,at+1,at+3)}}function _1(){let h=new Ye;h.setIndex(wd),h.setAttribute("position",new fe(cc,3)),h.setAttribute("uv",new fe(bd,2)),h.computeVertexNormals();let M=new Se(h,Sd);M.receiveShadow=i,n.add(M)}function Ed(h,M,w,R){if(w<.08)return;let F=(G,j,Z,at,lt,It)=>L(h+(R?G:0),j,M+(R?0:G),R?Z:lt,at,R?lt:Z,It);F(0,.202,w,.4,.408,ht),x1(h,M,w,R),F(0,.415,w,.087,.445,et),F(0,2.38,w,.051,.365,A),F(0,2.528,w+.035,.073,.485,S);for(let G of[-1,1])L(h+(R?0:G*.255),2.581,M+(R?G*.255:0),R?w+.04:.14,.07,R?.14:w+.04,it);let N=Math.floor(w/3.25);for(let G=1;G<=N;G++)F((G/(N+1)-.5)*w,.21,.115,.38,.451,et)}function He(h,M,w){let R=(M+w)/2,F=w-M;L(h,1.18,R,.29,2.52,F,Q),Ed(h,R,F,!1),L(h,2.52,R,.53,.17,F+.12,T),L(h-.13,2.43,R,.17,.061,F+.1,it)}function Be(h,M,w){let R=(M+w)/2,F=w-M;L(R,1.18,h,F,2.52,.29,Q),Ed(R,h,F,!0),L(R,2.52,h,F+.12,.17,.53,T),L(R,2.42,h+.13,F+.1,.058,.17,it)}let zo=un.exits.east,Fr=un.exits.south,Do=un.exits.north;He(Tt.x1+.3,Tt.z0,zo.z-1.42),He(Tt.x1+.3,zo.z+1.42,Tt.z1),Be(Tt.z1-.24,Tt.x0,Fr.x-1.42),Be(Tt.z1-.24,Fr.x+1.42,Tt.x1+.34),Be(Tt.z0-.23,Tt.x0,Do.x-1.42),Be(Tt.z0-.23,Do.x+1.42,Tt.x1+.34),He(Tt.x0+.225,Tt.z0,-14.91),He(Tt.x0+.225,-10.97,Tt.z1);function cn(h,M,w,R=!1,F={}){let N=[h,M,w];ji(N,{outer:!0,open:R,...F});let G=Math.cos(w),j=-Math.sin(w);for(let Z of[-1,1])kt(h+Z*1.76*G,M+Z*1.76*j,4.03);for(let Z=-2;Z<=2;Z++){let at=Z*.22;bt(N,0,4.512-Math.abs(Z)*.123,at,4.31+Math.abs(Z)*.14,.122,.277,T)}bt(N,0,4.67,0,4.48,.082,.15,it),bt(N,0,4.09,0,4.1,.15,.916,U)}cn(Tt.x1+.26,zo.z,Math.PI/2,!0),cn(Fr.x,Tt.z1-.17,0,Fr.open,{id:"yardSouth",label:Fr.label}),cn(Do.x,Tt.z0-.16,Math.PI,Do.open,{id:"yardNorth",label:Do.label});let ns=[Tt.x1+.26,zo.z,Math.PI/2],lc=y("#a78350",null,.61,.29),Td=y("#4e382c",a,.69);bt(ns,0,3.98,-.53,2.038,.78,.145,Td),bt(ns,0,3.982,-.61,1.77,.753,.032,ye);for(let h of[3.59,4.37])bt(ns,0,h,-.608,2.11,.039,.096,lc);for(let h of[-1,1]){let M=h*1.196;bt(ns,M,3.945,-.57,.246,.63,.089,V),bt(ns,M,4.31,-.567,.332,.07,.155,lc),bt(ns,h*1.56,4.22,-.427,.294,.13,.28,U),bt(ns,h*1.56,4.13,-.431,.225,.06,.237,lc),bt(ns,h*1.57,3.65,-.396,.401,.12,.27,A)}for(let h=0;h<12;h++){let M=(h-5.5)*.291;bt(ns,M,4.315,-.654,.093,.083,.05,[U,lc,S][h%3])}let Qh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,M,w]of i?Qh:[Qh[0],Qh[3]]){let R=new Da("#ffbb78",w,5.6,2);R.position.set(h,1.71,M),n.add(R),gt(h+.38,.012,M,1.24,u,!1,.73,.11)}let v1=new Os(1,1),y1=y("#4e5441",c,.99),M1=y("#5c584c",c,.96);for(let h of un.trees){for(let M=0;M<7;M++){let w=M*2.399+h.variant*.58,R=.14+r(M+h.variant*27)*.11,F=h.x+Math.cos(w)*R,N=h.z+Math.sin(w)*R;Lt(F,.038,N,.093+r(M+19)*.043,.071+r(M+10)*.055,.084,M%3?M1:y1,w,v1,.16,.22)}gt(h.x,.019,h.z,2.14,u,!1,.67,.34)}let S1=f0({block:Lt,surface:y,stone:c,wood:a}),hc=[],Ad=[],b1=Qm(me.galleries);function Cd(h,M,w=0){return w<3&&(b1(h,M,.22)||t0(hc,h,M))?!1:(S1(h,M,w),!0)}function Ss(h,M){Ad.push([h,M])}for(let[h,M]of un.posts)Ss(h,M);let Gn=wn.bounds,tu=Gn.x1+.19,eu=Gn.z0-.18,nu=Gn.z1+.18;function Rn(h,M,w,R,F=!1){let N=M===R,G=N?w-h:R-M,j=(h+w)*.5,Z=(M+R)*.5;L(j,1.9,Z,N?G:.185,3.8,N?.185:G,Q),L(j,.49,Z,N?G:.214,.78,N?.214:G,P),L(j,.91,Z,N?G:.227,.084,N?.227:G,A);let at=Math.max(1,Math.floor(G/1.13));if(G>.39)for(let lt=0;lt<at;lt++)for(let It of[-.118,.118]){let Ut=((lt+.5)/at-.5)*G,Bt=G/at-.091;L(j+(N?Ut:It),.47,Z+(N?It:Ut),N?Bt:.043,.47,N?.043:Bt,A),L(j+(N?Ut:It*1.22),.47,Z+(N?It*1.22:Ut),N?Bt-.068:.018,.36,N?.018:Bt-.068,P)}for(let lt of[3.51,3.65,3.87])L(j,lt,Z,N?G:.22,.075,N?.22:G,lt===3.65?Vt:A);if(!F)for(let[lt,It]of[[.23,1],[.77,-1]]){let Ut=N?h+G*lt:h,Bt=N?M:M+G*lt,ce=Math.min(1.05,G*.36);L(Ut,2.035,Bt,N?ce:.226,1.35,N?.226:ce,P);let xe=N?[Ut,Bt+.173,Math.PI]:[Ut+.173,Bt,-Math.PI/2],pe=N?[Ut,Bt-.173,0]:[Ut-.173,Bt,Math.PI/2];ie(xe,ce-.11,1.29,1.39,!0),ie(pe,ce-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Rn(...h);function Qs(h,M,w,R){M>3&&hc.push(...h);let F=j=>Array.from(new Set(h.flatMap(Z=>[Z[j+"0"],Z[j+"1"]]))).sort((Z,at)=>Z-at),N=F("x"),G=F("z");for(let j=1;j<N.length;j++)for(let Z=1;Z<G.length;Z++){let[at,lt,It,Ut]=[N[j-1],N[j],G[Z-1],G[Z]],Bt=(at+lt)*.5,ce=(It+Ut)*.5;h.some(xe=>$e(xe,Bt,ce))&&Ct({x0:at,x1:lt,z0:It,z1:Ut},M,w,R)}}let Rd=wn.approach.slice(0,4);ct.push(...wn.approach),Qs(Rd,4.14,.28,P),tt(37.22,-12.95,4.017,4.77,2.45,!0),tt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let M=0;M<8;M++){let w=34.55+(h+.5)*1.01,R=-19.12+(M+.5)*1;if(!Rd.some(N=>$e(N,w,R)))continue;L(w,4,R,1.02,.105,.17,(M+h)%4===0?V:S)}for(let[h,M,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])Ge(h,M,w);ct.push(Gn),xt.push(...wn.lawns);for(let h of wn.lawns)Ct(h,-.045,.106,J);He(Gn.x0-.16,Gn.z0,-18.8),He(Gn.x0-.16,-16.08,Gn.z1),cn(Gn.x0-.13,wn.entries.toCourt.z,Math.PI/2,!0);let Uo=wn.exits.east,No=wn.exits.north,Fo=wn.exits.south;He(tu,Gn.z0,Uo.z-1.42),He(tu,Uo.z+1.42,Gn.z1),Be(eu,Gn.x0,No.x-1.42),Be(eu,No.x+1.42,Gn.x1+.19),Be(nu,Gn.x0,Fo.x-1.42),Be(nu,Fo.x+1.42,Gn.x1+.19),cn(tu,Uo.z,Math.PI/2,Uo.open),cn(No.x,eu,Math.PI,No.open,{id:"residenceNorth",label:No.label}),cn(Fo.x,nu,0,Fo.open,{id:"residenceSouth",label:Fo.label}),Yn(47.22,-28.54,8.63,3.71),Yn(60.35,-4.75,6.65,3.66);for(let[h,M]of wn.posts)Ss(h,M);let ci=Mn.bounds,Or=Mn.northGate,Oo=Mn.eastGate,iu=ci.z0-.18,su=ci.z1+.18,ru=ci.x1+.18,ou=ci.x0-.15,Bo=54.34,Pd=52.92,Id=55.76;ct.push(...Mn.approach),Qs(Mn.approach,4.18,.24,P),tt(Bo,-28.05,4.061,5.27,2.67);for(let h of[Pd,Id])Rn(h,-31,h,-24.83);for(let h=0;h<6;h++){let M=-30.61+h*1.03;L(Bo,4.03,M,2.91,.132,.179,h%2?S:U)}Ge(Bo,-28.16,18),ct.push(ci),xt.push(...Mn.lawns);for(let h of Mn.lawns)Ct(h,-.045,.106,J);Be(su,ci.x0,Pd),Be(su,Id,ci.x1),cn(Bo,su,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Be(iu,ci.x0,Or.x-1.42),Be(iu,Or.x+1.42,ci.x1),He(ru,ci.z0,Oo.z-1.42),He(ru,Oo.z+1.42,ci.z1),cn(Or.x,iu,Math.PI,Or.open,{id:"northCourtNorth",label:Or.label}),cn(ru,Oo.z,Math.PI/2,Oo.open,{id:"northCourtEast",label:Oo.label});let ko=Mn.westGate;He(ou,ci.z0,ko.z-1.42),He(ou,ko.z+1.42,ci.z1),cn(ou,ko.z,-Math.PI/2,ko.open,{id:"northCourtWest",label:ko.label});for(let h=0;h<Mn.arcade.length;h++){let M=Mn.arcade[h];if(kt(46.1,M,3.81),kt(47.24,M,3.81),Mn.arcade[h+1]-M<2.1){let w=M+.98;wi(46.14,w,1.96),L(46.64,4.35,w,1.73,.27,2,P),L(46.64,4.52,w,2.06,.17,2.05,T)}}Yn(47.47,-47.33,8.95,3.92),Yn(60.49,-48.16,8.48,3.89);for(let[h,M]of Mn.posts)Ss(h,M);let qe=sn.bounds,dn=sn.pond,Br=sn.northGate,tr=sn.eastGate,uc=sn.entry.x,Ld=52.88,zd=55.8;ct.push(...sn.approach),Qs(sn.approach,4.23,.23,P),tt(uc,-48.46,4.114,6.37,2.63);for(let h of[Ld,zd])Rn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let M=-50.94+h*1.03;L(uc,4.07,M,2.87,.135,.178,h%3?S:U)}Ge(uc,-48.23,21),Be(qe.z1+.15,qe.x0,Ld),Be(qe.z1+.15,zd,qe.x1),cn(uc,qe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Be(qe.z0-.18,qe.x0,Br.x-1.42),Be(qe.z0-.18,Br.x+1.42,qe.x1+.19),He(qe.x1+.18,qe.z0,tr.z-1.42),He(qe.x1+.18,tr.z+1.42,qe.z1),He(qe.x0-.16,qe.z0,qe.z1),cn(Br.x,qe.z0-.18,Math.PI,Br.open,{id:"gardenNorth",label:Br.label}),cn(qe.x1+.18,tr.z,Math.PI/2,tr.open,{id:"gardenEast",label:tr.label});let er=new uo;er.moveTo(qe.x0,-qe.z0),er.lineTo(qe.x1,-qe.z0),er.lineTo(qe.x1,-qe.z1),er.lineTo(qe.x0,-qe.z1),er.closePath();let Dd=new dr;Dd.absellipse(dn.x,-dn.z,dn.rx+.08,dn.rz+.08,0,Math.PI*2,!0),er.holes.push(Dd);let Ud=new Pa(er,42),fc=Ud.attributes.uv;for(let h=0;h<fc.count;h++)fc.setXY(h,fc.getX(h)*.12,fc.getY(h)*.12);let dc=new Se(Ud,J);dc.rotation.x=-Math.PI*.5,dc.position.y=.008,dc.receiveShadow=i,n.add(dc);let w1=Kh(n,{x:dn.x,z:dn.z,rx:dn.rx+.045,rz:dn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},pt,{lit:i}),E1=new Os(1,1);for(let[h,M,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let R=dn.x+Math.cos(h)*(dn.rx-.22),F=dn.z+Math.sin(h)*(dn.rz-.27);Lt(R,w*.27-.077,F,M,w*.68,M*.81,h>2&&h<3?ht:et,h,E1,.12,.34)}for(let h=0;h<56;h++){let M=h/56*Math.PI*2,w=(h+1)/56*Math.PI*2,R=dn.x+Math.cos(M)*(dn.rx+.105),F=dn.x+Math.cos(w)*(dn.rx+.105),N=dn.z+Math.sin(M)*(dn.rz+.105),G=dn.z+Math.sin(w)*(dn.rz+.105),j=Math.hypot(F-R,G-N),Z=-Math.atan2(G-N,F-R),at=(R+F)*.5,lt=(N+G)*.5;L(at,-.163,lt,j+.02,.25,.174,ht,Z),L(at,-.029,lt,j+.009,.132,.197,h%5===0?ht:et,Z),L(at,.043,lt,j+.004,.031,.15,Kt,Z)}let Nd=y("#c0bcab",Nt,.94,0,{side:ln});function Fd(h){for(let M of h.paths){let w=[],R=[],F=[];for(let j=0;j<M.length;j++){let[Z,at]=M[j],[lt,It]=M[Math.max(0,j-1)],[Ut,Bt]=M[Math.min(M.length-1,j+1)],ce=Math.hypot(Ut-lt,Bt-It),xe=h.pathHalfWidth;for(let pe of[-1,1]){let xn=Z+(Bt-It)/ce*xe*pe,on=at-(Ut-lt)/ce*xe*pe;w.push(xn,.026,on),R.push(xn/4.24,-on/4.24)}if(j>0){let pe=j*2;F.push(pe-2,pe-1,pe,pe,pe-1,pe+1)}}let N=new Ye;N.setIndex(F),N.setAttribute("position",new fe(w,3)),N.setAttribute("uv",new fe(R,2)),N.computeVertexNormals();let G=new Se(N,Nd);G.receiveShadow=i,n.add(G)}}Fd(sn);let au=sn.pavilion,cu=au.x,lu=au.z,bs=(h,M,w,R,F)=>{let N=new Se(new Hn(M,w,R,6),F);N.rotation.y=Math.PI/6,N.position.set(cu,h,lu),N.castShadow=i,N.receiveShadow=i,n.add(N)};bs(-.04,2.38,2.41,.1,et),bs(.01,2.35,2.39,.06,ht);for(let[h,M]of au.columns)kt(h,M);bs(4.24,2.61,2.62,.16,Vt),bs(4.38,2.86,2.89,.12,it),bs(4.55,2.98,3.12,.213,T),bs(4.89,2.35,2.98,.49,T),bs(5.34,1.08,2.36,.41,T),bs(5.62,.4,1.08,.22,it),Rt(cu,5.88,lu,.115,.39,$),Ge(cu,lu,26);for(let[h,M]of sn.lamps)Ss(h,M);let pc=new Os(1,1);for(let[h,M]of sn.rocks.entries())Lt(M.x,M.h*.34,M.z,M.r,M.h*.67,M.r*.77,h%2?ht:et,h*.86,pc,.19,.28);Yn(48.05,-75.25,8.8,4),Yn(60.16,-75.14,8.9,3.85);let Tn=ii.bounds,T1=ii.approach,Ue=ii.water,_i=ii.bridge,kr=Tn.x0-.16,nr=Tn.x1+.18,Go=tr.z;ct.push(T1);for(let h of[Go-1.41,Go+1.41])Be(h,tr.x,kr);He(kr,Tn.z0,Go-1.42),He(kr,Go+1.42,Tn.z1),cn(kr,Go,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Be(Tn.z0-.16,kr,nr),Be(Tn.z1+.16,kr,nr);let Ti=ii.eastGate;He(nr,Tn.z0,Ti.z-1.42),He(nr,Ti.z+1.42,Tn.z1);let mc=(h,M,w,R)=>L((h+M)/2,-.019,(w+R)/2,M-h,.052,R-w,J);mc(Tn.x0,Ue.x0,Tn.z0,Tn.z1),mc(Ue.x1,Tn.x1,Tn.z0,Tn.z1),mc(Ue.x0,Ue.x1,Tn.z0,Ue.z0),mc(Ue.x0,Ue.x1,Ue.z1,Tn.z1);let A1=Kh(n,{x:(Ue.x0+Ue.x1)*.5,z:(Ue.z0+Ue.z1)*.5,rx:(Ue.x1-Ue.x0)*.5,rz:(Ue.z1-Ue.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},pt,{lit:i});for(let h of[Ue.x0,Ue.x1])for(let[M,w]of[[Ue.z0,_i.z0],[_i.z1,Ue.z1]]){let R=Math.ceil((w-M)/.76),F=(w-M)/R,N=h===Ue.x0?1:-1;for(let j=0;j<R;j++){let Z=M+(j+.5)*F;L(h,-.137,Z,.22,.21,F+.005,ht),L(h+N*.025,-.03,Z,.215,.164,F-.013,j%4?et:ht),L(h+N*.025,.06,Z,.235,.034,F-.006,Kt)}let G=h+N*.09;an(G,M+.23,G,M+Math.min(1.63,(w-M)*.41),{height:.38}),an(G,w-Math.min(1.74,(w-M)*.42),G,w-.24,{height:.38})}for(let h of[Ue.z0,Ue.z1]){let M=(Ue.x0+Ue.x1)*.5;L(M,-.048,h,Ue.x1-Ue.x0,.22,.22,et),L(M,.064,h,Ue.x1-Ue.x0+.1,.035,.23,Kt),an(Ue.x0+.13,h,Ue.x1-.13,h,{height:.38})}Fd(ii),Jt(_i,Lr);let gc=(_i.z0+_i.z1)/2,C1=_i.z1-_i.z0,hu=18,uu=(_i.x1-_i.x0)/hu;for(let h=0;h<hu;h++){let M=_i.x0+(h+.5)*uu,w=Lr(M,gc),R=Math.atan2(Lr(M+.01,gc)-Lr(M-.01,gc),.02);L(M,w-.18,gc,uu+.016,.31,C1+.21,ht,0,ut,0,R);for(let F of[_i.z0-.077,_i.z1+.077])L(M,w+.27,F,uu+.012,.113,.126,et,0,ut,0,R),(h%4===0||h===hu-1)&&L(M,w+.143,F,.123,.36,.15,ht)}for(let[h,M]of ii.lamps)Ss(h,M);for(let[h,M]of ii.rocks.entries())Lt(M.x,M.h*.39,M.z,M.r,M.h*.71,M.r*.85,h%2?ht:et,h*.86,pc,.19,.28);let Zn=zr,ne=Zn.frame;cn(nr,Ti.z,Math.PI/2,Ti.open,{id:"eastGardenEast",label:Ti.label}),ct.push(...Zn.arms);let R1=[{x0:Ti.x-.14,x1:ne.west+.02,z0:ne.neckNorth-.18,z1:ne.neckSouth+.2},{x0:ne.west-.18,x1:ne.east+.2,z0:ne.north-.14,z1:ne.south+.17}];Qs(R1,4.52,.23,P),Rn(Ti.x,ne.neckNorth,ne.west,ne.neckNorth),Rn(Ti.x,ne.neckSouth,ne.west,ne.neckSouth),Be(ne.south,ne.west,ne.east),He(ne.east,ne.north,ne.south);let xc=ne.south-ne.north,_c=(ne.north+ne.south)/2;L(ne.east,3.54,_c,.265,1.96,xc,Q),L(ne.east-.155,3.94,_c,.128,.21,xc,P),L(ne.east-.18,3.86,_c,.07,.042,xc,Yt),L(ne.east-.16,2.77,_c,.08,.102,xc,A);for(let h=0;h<Zn.bays.length;h++){let M=Zn.bays[h];kt(ne.west,M),h&&wi(ne.west,(M+Zn.bays[h-1])/2,M-Zn.bays[h-1]);let w=[ne.east-.14,M,Math.PI/2];bt(w,0,1.52,.143,1.72,1.79,.154,P),ie(w,1.58,1.27,1.03,!0)}let vc=ne.west+.03,P1=[[ne.north,ne.neckNorth],[ne.neckSouth,ne.south]];for(let[h,M]of P1){if(M-h<.25)continue;let w=(h+M)*.5,R=M-h;L(vc,.143,w,.38,.28,R,ht),L(vc,.8,w,.225,.129,R,A),L(vc,.34,w,.19,.09,R,P);let F=Math.floor(R/.47);for(let N=0;N<F;N++)L(vc,.57,h+(N+.5)*R/F,.1,.46,.104,N%5===0?V:A)}for(let h=0;h<15;h++){let M=ne.north+.54+h*1.22;L(ne.center,4.21,M,3.54,.15,.143,h%3?S:U)}for(let[h,M]of Zn.lanterns.entries())Ge(ne.center,M,31+h);Ge(91.37,Ti.z,30);let fu=ne.south-ne.north+.52,yc=(ne.north+ne.south)/2;for(let h of[-1,1]){let M=ne.center+h*1.03;Lt(M,4.91,yc,2.24,.19,fu,T,0,ut,0,-h*.345),L(ne.center+h*2.087,4.57,yc,.108,.13,fu+.07,it),L(91.91,4.64,Ti.z+h*1.72,4.95,.15,.16,T)}L(ne.center,5.25,yc,.198,.16,fu+.2,it),tt(ne.center,yc,4.343,ne.south-ne.north-.49,ne.east-ne.west-.19),Be(ne.north,ne.west-.05,Zn.end.x-1.42),Be(ne.north,Zn.end.x+1.42,ne.east+.05),cn(Zn.end.x,Zn.end.z,Math.PI,Zn.end.open,{id:"sideGalleryNorth",label:Zn.end.label}),L(92.1,-.07,-74.7,5.32,.14,14.95,J),He(nr,ne.north,Tn.z0-.16),Be(ne.north,nr,ne.west-.04),Yn(106.6,-86.86,7.4,4.1);function Mc(h,M,{room:w=!1,id:R,label:F}={}){for(let[N,G,j,Z,at]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let lt=M.filter(Bt=>Bt.side===N).sort((Bt,ce)=>Bt.axis-ce.axis),It=(Bt,ce)=>{if(!(ce-Bt<.025))if(w){at==="z"?Rn(Bt,G,ce,G):Rn(G,Bt,G,ce);let xe=at==="z",pe=(Bt+ce)*.5;L(xe?pe:G,3.98,xe?G:pe,xe?ce-Bt:.204,.4,xe?.204:ce-Bt,P),L(xe?pe:G,4.11,xe?G:pe,xe?ce-Bt:.234,.046,xe?.234:ce-Bt,Yt)}else at==="z"?Be(G,Bt,ce):He(G,Bt,ce)},Ut=j;for(let Bt of lt){It(Ut,Math.max(j,Bt.axis-1.42)),Ut=Bt.axis+1.42;let ce=at==="z"?Bt.axis:G,xe=at==="z"?G:Bt.axis,pe=N==="n"?Math.PI:N==="s"?0:N==="e"?Math.PI/2:-Math.PI/2;Bt.skip||cn(ce,xe,pe,Bt.open,{id:w?R:R&&`${R}:${N}:${Bt.axis}`,label:Bt.label||F,requires:Bt.requires})}It(Ut,Z)}}function Od(h,M=!1){ct.push(...h.arms),Qs(h.arms,4.32,.22,P);let w=[...new Set(h.arms.flatMap(Z=>[Z.x0,Z.x1]))].sort((Z,at)=>Z-at),R=[...new Set(h.arms.flatMap(Z=>[Z.z0,Z.z1]))].sort((Z,at)=>Z-at),F=(Z,at)=>h.arms.some(lt=>Z>lt.x0&&Z<lt.x1&&at>lt.z0&&at<lt.z1),N=(Z,at,lt)=>[0,h.line.length-1].some(It=>{let[Ut,Bt]=h.line[It],[ce,xe]=h.line[It?It-1:1];return lt==="z"?ce===Ut&&Math.abs(at-Bt)<.6&&Math.abs(Z-Ut)<=h.w:xe===Bt&&Math.abs(Z-Ut)<.6&&Math.abs(at-Bt)<=h.w}),G=(Z,at,lt)=>{if(N((at+lt)/2,Z,"z"))return;let It=Math.ceil((lt-at)/4.3);for(let Ut=0;Ut<It;Ut++)Rn(at+(lt-at)*Ut/It,Z,at+(lt-at)*(Ut+1)/It,Z)},j=(Z,at,lt)=>{if(N(Z,(at+lt)/2,"x"))return;let It=Math.ceil((lt-at)/4.3);for(let Ut=0;Ut<It;Ut++)Rn(Z,at+(lt-at)*Ut/It,Z,at+(lt-at)*(Ut+1)/It)};for(let Z of w)for(let at=1;at<R.length;at++){let lt=R[at-1],It=R[at],Ut=(lt+It)/2;F(Z-.008,Ut)!==F(Z+.008,Ut)&&j(Z,lt,It)}for(let Z of R)for(let at=1;at<w.length;at++){let lt=w[at-1],It=w[at],Ut=(lt+It)/2;F(Ut,Z-.008)!==F(Ut,Z+.008)&&G(Z,lt,It)}for(let Z=1;Z<h.line.length;Z++){let[at,lt]=h.line[Z-1],[It,Ut]=h.line[Z],Bt=Math.hypot(at-It,lt-Ut),ce=Math.max(1,Math.floor(Bt/1.3));for(let pe=0;pe<ce;pe++){let xn=(pe+.5)/ce,on=at+(It-at)*xn,Jn=lt+(Ut-lt)*xn;L(on,4.14,Jn,at===It?h.w*2+.12:.17,.14,at===It?.17:h.w*2+.12,pe%3===0?U:S)}M?ue.segment(at,lt,It,Ut,h.w-.08,4.08,{blush:!0}):Bt>1.4&&tt((at+It)/2,(lt+Ut)/2,4.192,Bt-.39,h.w*2-.21,at!==It);let xe=Math.max(1,Math.floor(Bt/5.6));for(let pe=0;pe<xe;pe++){let xn=(pe+.5)/xe;Ge(at+(It-at)*xn,lt+(Ut-lt)*xn,40+Z+pe)}}}let Bd=y("#53624f",a,.83),kd=y("#765354",a,.87),I1=y("#aa865f",a,.91);function du(h){let{x:M,z:w,w:R,d:F,kind:N}=h;if(N==="bookWall"){L(M,1.05,w,R,1.98,.081,P);for(let G of[-1,0,1])L(M+G*(R*.5-.056),1.01,w,.114,2,F+.06,A);for(let G of[.21,.59,1,1.43,1.89])if(L(M,G,w,R,.071,F+.16,A),G<1.6)for(let j=0;j<11;j++){let Z=M-R*.435+j*R*.086,at=.165+j*7%5*.021;L(Z,G+.04+at*.5,w+F*.13,.16+j%4*.025,at,F*.7,[we,q,A,U][(j+Math.round(G*8))%4])}}else if(N==="rack"){L(M,1.08,w,R,.16,F,P),L(M,2.01,w,R+.12,.14,F+.1,A);for(let G of[-1,1])L(M,1.02,w+G*(F-.11)*.5,R,2.03,.12,P);for(let G of[.23,.61,1.05,1.51])L(M,G,w,R,.072,F,A);for(let G=0;G<8;G++){let j=w-F*.36+G*F*.103;L(M,.84+G%2*.025,j,R*.68,.32,.115,[we,U,A][G%3]),L(M,1.27+G%3*.035,j,R*.6,.29,.135,[we,q,A][G%3])}}else if(N==="chest")L(M,.33,w,R,.64,F,P),L(M,.68,w,R+.07,.11,F+.07,A),L(M,.41,w+F*.52,R*.16,.12,.038,$);else if(N==="bed"){L(M,.23,w,R,.39,F,P),L(M,.46,w,R-.19,.2,F-.17,Bd),L(M-.55,.6,w+.03,R*.64,.12,F*.83,kd);for(let G of[-1,1])for(let j of[-1,1])L(M+G*(R*.5-.07),1.25,w+j*(F*.5-.07),.13,2.5,.13,A);L(M,2.49,w,R+.13,.14,F+.13,A),L(M-R*.46,1.49,w,.08,1.81,F-.02,de)}else if(N==="screen"){L(M,.12,w,R+.2,.19,F+.23,P),L(M,1.06,w,R,1.65,F,A);for(let G=-1;G<=1;G++)ie([M+G*R/3,w+F*.55,Math.PI],R/3-.17,1.25,.44,!0)}else{let G=N==="bench"?.46:.76;L(M,G,w,R+.065,.12,F+.065,A);for(let j of[-1,1])for(let Z of[-1,1])L(M+j*R*.37,G*.48,w+Z*F*.34,.13,G*.98,.13,P);N==="table"&&(L(M+.37,G+.086,w+.04,.73,.041,.33,we),L(M-.67,G+.095,w-.053,.26,.115,.23,ot))}}function L1(h){let M=h.bounds,w=(M.x0+M.x1)/2,R=(M.z0+M.z1)/2,F=M.x1-M.x0,N=M.z1-M.z0;Mc(M,[h.door],{room:!0,id:h.id,label:h.label}),L(w,4.28,R,F+.66,.28,N+.51,P),L(w,4.41,R,F+.98,.16,N+.83,U);for(let G of[-1,1]){let j=(N+1.16)*.5;Lt(w,4.93,R+G*j*.48,F+1.36,.19,j+.24,T,0,ut,G*.26,0),L(w,4.56,R+G*(j+.08),F+1.44,.14,.12,it)}L(w,5.29,R,F+1.53,.145,.16,it),tt(w,R,4.123,F-.57,N-.4,!0);for(let G=M.x0+.95;G<M.x1-.4;G+=1.36)L(G,4.03,R,.145,.15,N+.3,S);for(let G of[w-F*.23,w+F*.23])qn(G,R,Math.round(G)%31);if(h.style!=="guard"){let G=h.style==="private"||h.style==="reading"?Bd:kd;L(w,.004,R,F*.53,.032,N*.54,I1),L(w,.018,R,F*.53-.2,.022,N*.54-.2,G)}for(let G of h.furniture)du(G)}for(let h of qh.links)Od(h);for(let h of qh.courts){let M=h.bounds;ct.push(M),xt.push(...h.lawns);for(let w of h.lawns)Ct(w,-.045,.106,J);Mc(M,h.gates,{id:h.id});for(let[w,R]of h.lamps)Ss(w,R);for(let w of h.rooms)L1(w)}let Re=$s,Sc=y("#564739",c,.91),Gd=y("#6d554b",a,.83);function z1(){ct.push(...Re.arms),Qs(Re.arms,4.33,.231,P);let h=[];for(let N of Re.arms)h.push({x0:N.x0-11.1,x1:N.x1+11.1,z0:N.z0-9.4,z1:N.z1+9.4});Qs(h,-.188,.164,Sc),Be(-30.63,120.4,232.3),Be(-10.35,120.4,234),He(234,-81.4,-30.6),He(255.12,-80.4,-30.4),He(120.41,-29.6,-24.8),Be(-41.12,97.32,114.3),Yn(132.03,-33.95,9.12,4.85),Yn(154.7,-34.86,12.5,5.1),Yn(187.14,-34.7,11.8,5),Yn(218.83,-7.42,12.1,4.9),Yn(260.96,-58.63,9.5,4.9),Yn(228.4,-69.3,10.3,5.5);let M=[...new Set(Re.arms.flatMap(N=>[N.x0,N.x1]))].sort((N,G)=>N-G),w=[...new Set(Re.arms.flatMap(N=>[N.z0,N.z1]))].sort((N,G)=>N-G),R=(N,G)=>Re.arms.some(j=>N>j.x0&&N<j.x1&&G>j.z0&&G<j.z1);function F(N,G,j,Z){let at=G-N,lt=(N+G)*.5;if(at<.015||!Z&&Math.abs(j-Re.line[0][0])<.52&&Math.abs(lt-Re.line[0][1])<=Re.w||Z&&Math.abs(j-Re.line.at(-1)[1])<.62&&Math.abs(lt-Re.line.at(-1)[0])<=Re.w)return;L(Z?lt:j,.68,Z?j:lt,Z?at:.2,1.37,Z?.2:at,Q),L(Z?lt:j,.158,Z?j:lt,Z?at:.3,.3,Z?.3:at,Sc),L(Z?lt:j,1.376,Z?j:lt,Z?at:.33,.12,Z?.33:at,Kt);let It=Math.max(1,Math.ceil(at/3.62)),Ut=at/It;for(let Bt=0;Bt<It;Bt++){let ce=N+(Bt+.5)*Ut,xe=Z?ce:j,pe=Z?j:ce;L(xe,.21,pe,.34,.34,.35,et),Rt(xe,2.07,pe,.132,3.54,V),L(xe,3.96,pe,.47,.23,.47,Gd),L(xe,4.103,pe,.53,.105,.52,U)}L(Z?lt:j,4.09,Z?j:lt,Z?at:.24,.23,Z?.24:at,A),L(Z?lt:j,4.263,Z?j:lt,Z?at+.07:.52,.112,Z?.52:at+.07,T)}for(let N of M)for(let G=1;G<w.length;G++){let j=w[G-1],Z=w[G],at=(j+Z)*.5;R(N-.008,at)!==R(N+.008,at)&&F(j,Z,N,!1)}for(let N of w)for(let G=1;G<M.length;G++){let j=M[G-1],Z=M[G],at=(j+Z)*.5;R(at,N-.008)!==R(at,N+.008)&&F(j,Z,N,!0)}for(let N=1;N<Re.line.length;N++){let[G,j]=Re.line[N-1],[Z,at]=Re.line[N],lt=Math.hypot(Z-G,at-j),It=Math.max(1,Math.ceil(lt/2.42));for(let Bt=0;Bt<It;Bt++){let ce=(Bt+.5)/It,xe=G+(Z-G)*ce,pe=j+(at-j)*ce;L(xe,4.16,pe,G===Z?Re.w*2+.18:.128,.133,G===Z?.128:Re.w*2+.18,Bt%3?S:U)}N===Re.line.length-1&&ue.segment(G,j,Z,at,Re.w-.1,4.09,{blush:!0});let Ut=Math.max(1,Math.round(lt/8.1));for(let Bt=0;Bt<Ut;Bt++){let ce=(Bt+.5)/Ut;Ge(G+(Z-G)*ce,j+(at-j)*ce,60+N*7+Bt)}}for(let N of Re.gates.filter(G=>G.id==="cross"||G.id==="screen")){N.axis==="x"?(He(N.x,N.z-Re.w,N.z-1.42),He(N.x,N.z+1.42,N.z+Re.w)):(Be(N.z,N.x-Re.w,N.x-1.42),Be(N.z,N.x+1.42,N.x+Re.w)),cn(N.x,N.z,N.axis==="x"?Math.PI/2:Math.PI,!0);let G=[N.x,N.z,N.axis==="x"?Math.PI/2:Math.PI];bt(G,0,3.94,-.49,1.87,.3,.103,P),bt(G,0,3.78,-.56,1.91,.039,.096,Yt)}}function D1(){let h=Re.court,M=Re.room,w=Re.gallery,R=Re.threshold;ct.push(h,w),xt.push(...Re.lawns);for(let lt of Re.lawns)Ct(lt,-.045,.106,J);Mc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Re.courtyardEntry,open:!0},{side:"e",axis:Io.line[0][1],open:!0}]);for(let[lt,It]of Re.posts)Ss(lt,It);for(let lt of[w.x0,w.x1])Rn(lt,w.z0,lt,h.z0,!0);let F=(w.x0+w.x1)*.5,N=w.x1-w.x0,G=(M.z0+h.z0)*.5,j=h.z0-M.z0;hc.push({x0:w.x0-.4,x1:w.x1+.4,z0:M.z0-.26,z1:h.z0+.26}),Rn(w.x0,M.z0,w.x1,M.z0,!0),Rn(w.x0,M.z0,w.x0,w.z0,!0),Rn(w.x1,M.z0,w.x1,w.z0,!0);for(let lt of Re.adjacentRooms)Rn(lt.bounds.x1,M.z0,lt.bounds.x1,w.z0,!0);let Z=[...Re.adjacentRooms,{id:"shinRoom",x:R,bounds:M}],at=w.x0;for(let lt of Z){Rn(at,w.z0,lt.x-1.42,w.z0,!0);let It=lt.id==="shinRoom";cn(lt.x,w.z0,0,!1,{id:lt.id,label:It?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),at=lt.x+1.42}Rn(at,w.z0,w.x1,w.z0,!0);for(let lt of[M.z0,w.z0,h.z0])L(F,3.97,lt,N+.075,.43,.186,P),L(F,4.105,lt,N+.11,.051,.23,S);L(F,4.28,G,N+.45,.251,j+.43,P);for(let lt of[-1,1])Lt(F,4.86,G+lt*j*.26,N+.8,.154,j*.547+.33,T,0,ut,lt*.275,0);L(F,5.25,G,N+.9,.138,.146,it),ue.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let lt of[243.68,249.4,254.48])Ge(lt,-105.67,Math.round(lt))}function U1(){let h=Io,M=h.bounds,[w]=h.line.at(-1);Od(h,!0),ct.push(M),xt.push(...h.lawns),Mc(M,[{side:"s",axis:w,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let N of h.lawns)Ct(N,-.045,.106,J);for(let[N,G]of h.lamps)Ss(N,G);for(let[N,G]of h.pillars)kt(N,G,3.54);let R=h.hall;hc.push({x0:R.x-R.w/2-.48,x1:R.x+R.w/2+.48,z0:R.z-R.d/2-.09,z1:R.z+R.d/2+.09}),ue.segment(R.x-R.w/2+.19,R.z,R.x+R.w/2-.19,R.z,R.d*.5-.28,4.045,{blush:!0}),ct.push({x0:R.x-R.w/2,x1:R.x+R.w/2,z0:R.z-R.d/2,z1:R.z+R.d/2});for(let N of[-1,1]){let G=R.z+N*R.d*.47;wi(R.x,G,R.w,!0),L(R.x,3.82,G,R.w+.32,.13,.2,Vt),L(R.x,3.93,G,R.w+.45,.094,.24,U),Lt(R.x,4.52,R.z+N*R.d*.245,R.w+.82,.154,R.d*.525,T,0,ut,N*.275,0),L(R.x,4.1,R.z+N*R.d*.515,R.w+.96,.102,.164,it)}L(R.x,4.99,R.z,R.w+1,.157,.184,it),L(R.x,4.16,R.z,R.w,.183,R.d,P);for(let[N,G]of[[266.04,-128.88],[274.19,-128.88]])Ge(N,G,Math.round(N));for(let N of h.benches)du({...N,kind:"bench"});du({...h.screen,kind:"screen"});for(let[N,G,j,Z]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Lt(N,Z*.24,G,j,Z*.61,j*.74,et,.72,pc,.18,.24);Yn(265.61,-140.97,7.68,3.89),Ct({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,Sc)}z1(),D1(),U1();for(let[h,M]of Ad)Cd(h,M)&&gt(h,.028,M,3.63,l,!0,.77);Ft(),_1();let N1=St.length,Vd=[],F1=Y0({box:L,block:Lt,cyl:Rt,meshPaving:qt,surface:y,stone:c,wood:a,meadowMap:ve,waterMap:pt,boxG:ut,sphere:ft,shutGate:cn,door:ji,streetLamp:Cd,galleryLamp:Ae,ladiesStyle:ue,guardModel:z,red:V,plinth:ht,pavingMat:$t,scene:n,addGardenPondLife:Kh,fullTrees:Vd,rockShape:pc}),pu=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>y(h,null,1)),O1=new Os(1,1),Hd=E.clone();function Vo(h,M,w){re.push([h,M,w]),Rt(h,1.2,M,.115,2.64,Hd);for(let R=0;R<6;R++){let F=R*2.39+w,N=h+Math.cos(F)*(.75+.43*r(R+10)),G=M+Math.sin(F)*(.59+.45*r(R+117)),j=2.42+r(R+1)*1.25,Z=new K(h,1.66+r(R+35)*.7,M),at=new K(N,j,G),lt=at.clone().sub(Z),It=new Se(Mt,E);It.position.copy(Z.clone().addScaledVector(lt,.5)),It.scale.set(.047,lt.length(),.047),It.quaternion.setFromUnitVectors(new K(0,1,0),lt.normalize()),n.add(It),te.push(It);for(let Ut=0;Ut<20;Ut++){let Bt=Ut*2.39,ce=.22+r(Ut+R*37+w*9)*.58,xe=N+Math.sin(Bt)*ce,pe=G+Math.cos(Bt)*ce,xn=j+r(Ut+72+R*59)*.62-.29;Lt(xe,xn,pe,.22+r(Ut+52)*.28,.16+r(Ut+73)*.2,.26+r(Ut+624)*.16,pu[(w+R+Ut)%pu.length],Bt,O1)}}}Vo(92.11,-73.72,1),Vo(92.04,-79.24,2),Vo(5.54,4.9,0),Vo(5.67,-3,1);for(let h of[...un.trees,...wn.trees,...Mn.trees,...sn.trees,...ii.trees,...qh.courts.flatMap(M=>M.trees),...$s.trees,...Io.trees])Vo(h.x,h.z,h.variant);for(let[h,M]of[[5.49,-3],[5.54,4.9]])L(h,-.11,M,1.88,.18,1.63,ht),L(h,-.016,M,1.6,.07,1.35,q);let Wd=new za("#b8bfd5","#755641",1.21),Xd=new Na("#c4aa8d",.25);n.add(Wd,Xd);let ki=new Gs("#a3bedf",1.08);if(ki.position.set(5,12,2),ki.target.position.set(0,0,-3),n.add(ki,ki.target),i){ki.castShadow=!0;let h=ki.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,ki.shadow.mapSize.set(768,768),ki.shadow.bias=-15e-5,ki.shadow.normalBias=.026,mn.shadowMap.autoUpdate=!1,mn.shadowMap.needsUpdate=!0}let mu=new Gs("#ffc284",1.06);mu.position.set(-5,5,9),n.add(mu);let Ho=new Gs("#ebd5af",0);Ho.position.set(-5,12,6),n.add(Ho);let gu=new Gs("#ffad62",.53);gu.position.set(1,2,-14),n.add(gu);let xu=(h,M,w=0)=>h>225-w&&h<273+w&&M>-130-w&&M<-76+w,bc=new Map;for(let h=0;h<St.length;h++){let M=St[h];if(!xu(M.x,M.z,(Math.abs(M.w)+Math.abs(M.d))*.5))continue;M.newGround=h>=N1;let w=M.newGround?68:32,R=(M.newGround?"grounds:":"original:")+Math.floor(M.x/w)+","+Math.floor(M.z/w),F=M.g.id+"-"+M.m.id+"-"+R;bc.has(F)||bc.set(F,[]),bc.get(F).push(M)}let Wo=new _n;for(let h of bc.values()){let M=new co(h[0].g,h[0].m,h.length);h.forEach((w,R)=>{Wo.position.set(w.x,w.y,w.z),Wo.rotation.set(w.rx,w.rot,w.rz,h[0].newGround?"YXZ":"XYZ"),Wo.scale.set(w.w,w.h,w.d),Wo.updateMatrix(),M.setMatrixAt(R,Wo.matrix)}),M.instanceMatrix.needsUpdate=!0,M.computeBoundingSphere(),n.add(M),i&&(M.castShadow=M.material!==rt&&M.material!==ee&&M.material!==$t,M.receiveShadow=!0),(pu.includes(M.material)||M.material===Hd)&&Dt.push(M)}let _u=[];f.load("textures/pine.webp",h=>{h.colorSpace=ze,h.anisotropy=Math.min(5,mn.capabilities.getMaxAnisotropy());let M=new Vn({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:ln,toneMapped:!1});for(let[w,R,F]of re){if(!xu(w,R,3))continue;let N=3.63+F%3*.22,G=h.image.width/h.image.height,j=new Se(Zt,M);j.position.set(w,N*.5-.045,R),j.scale.set(N*G*(F%2?-1:1),N,1),n.add(j),_u.push(j)}for(let[w,R,F,N]of Vd){if(!xu(w,R,3))continue;let G=new Se(Zt,M);G.position.set(w,F*.5-.053,R),G.scale.set(F*(h.image.width/h.image.height)*(N%2?-1:1),F,1),n.add(G),_u.push(G)}for(let w of[...Dt,...te])w.visible=!1;p()},void 0,()=>{}),W(),n.updateMatrixWorld(!0);let{x:ae,z:oe,yaw:tn}=rc.route.spawn,Gi=-.037,ws=!1,Xo=0,qo=0,Yo=0,Vi=null,Gr=null,vu=!1,qd=0,Zo=window.PTASHKA_PROGRESS,Ai=new URLSearchParams(location.search),yu=Zo?.read(),wc=!0;wc&&(ae=208,oe=-394.5,tn=0),Ai.get("preview")==="ring"&&(ae=20,oe=491,tn=Math.PI),Ai.get("preview")==="umen"&&(ae=162,oe=567,tn=0),Ai.get("preview")==="ladies"&&(ae=292,oe=-138,tn=0),Ai.get("preview")==="service"&&(tn=Math.PI,ae=-111.5,oe=121),Ai.get("preview")==="carving"&&(ae=297,oe=-128,tn=0,Gi=.12),Ai.get("preview")==="palace"&&(ae=162,oe=311,tn=0,Gi=.035),Ai.get("preview")==="formal"&&(ae=162,oe=311,tn=0,Gi=.035),ae=248.37,oe=-99.48,tn=.142,Gi=-.11;function B1(){ae=248.37,oe=-99.48,tn=.142,Gi=-.11,ws=!1,Jo()}if(document.getElementById("material-home").onclick=B1,!wc&&Ai.get("start")==="umen"&&(ae=162,oe=514,tn=0),!wc&&Ai.get("from")!=="cabinet"&&(Ai.get("resume")==="1"||yu?.active==="walk")){let h=yu?.walk,M=!!h&&(h.layer==="wall"||h.layer==null&&g0(h.x,h.z))&&gs(h.x,h.z)!==null,w=h&&(i1(h)||(Ks(h.x,h.z,M)?h:M0(me.ladies,h,(R,F)=>Ks(R,F,!1))??T0(me.service,h,(R,F)=>Ks(R,F,!1))??h0(me.formal.ritual,h,(R,F)=>Ks(R,F,!1))??s0(me.residential,h,(R,F)=>Ks(R,F,!1))??l1(h.x,h.z,At)));w&&Ks(w.x,w.z,w===h&&M)&&(ae=w.x,oe=w.z,ws=w===h&&M,tn=w.yaw??h.yaw,Gi=Math.max(-.62,Math.min(.59,w.pitch??h.pitch)))}let Ec=!1,Tc=0,Yd="";function Vr(h=!1){if(wc)return;let M={x:+ae.toFixed(5),z:+oe.toFixed(5),yaw:+Math.atan2(Math.sin(tn),Math.cos(tn)).toFixed(5),pitch:+Gi.toFixed(5),layer:ws?"wall":"ground",label:En("place").textContent},w=JSON.stringify(M);!h&&(!Ec||Yd===w)||Zo?.save("walk",M,{claim:h})&&(Yd=w,Ec=!0)}function Mu(h){for(let M of Bn)M.access=o1(M.gate,h)}Mu(yu),addEventListener("storage",h=>{(h.key===Zo?.key||h.key===null)&&Mu(Zo?.read())}),addEventListener("pageshow",()=>Mu(Zo?.read())),O(ae,oe,0,!0),ri.dataset.doorLayout=JSON.stringify(Bn.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let k1=1.67,Ci=new Set,Su=new Wt,Es=new Wt,ir=new Wt,Zd=new Wt,bu=()=>En("controls").classList.add("faded"),G1=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function Jd(){vu&&(Vr(),location.assign(rc.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Vr()),addEventListener("keydown",h=>{Nr.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&Jd(),G1.includes(h.code)&&(h.preventDefault(),Ci.add(h.code),bu()))}),addEventListener("keyup",h=>Ci.delete(h.code));let Jo=()=>{Ci.clear(),ir.set(0,0),Vi=null,Gr=null,Xo=qo=0,mi.style.setProperty("--jx","0px"),mi.style.setProperty("--jy","0px"),ys.classList.remove("grabbing")};addEventListener("blur",()=>{Vr(),Jo()}),document.addEventListener("visibilitychange",()=>{Yo=0,document.hidden&&(Vr(),Jo())}),ys.addEventListener("pointerdown",h=>{h.button!==0||Vi||(Vi={id:h.pointerId,x:h.clientX,y:h.clientY},ys.setPointerCapture(h.pointerId),ys.classList.add("grabbing"),bu())}),ys.addEventListener("pointermove",h=>{Vi?.id===h.pointerId&&(tn-=(h.clientX-Vi.x)*.0046,Gi=Math.max(-.62,Math.min(.59,Gi-(h.clientY-Vi.y)*.00385)),Vi.x=h.clientX,Vi.y=h.clientY)});let V1=h=>{Vi?.id===h.pointerId&&(Vi=null,ys.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])ys.addEventListener(h,V1);function $d(h){let M=mi.getBoundingClientRect(),w=M.width*.335,R=(h.clientX-(M.left+M.width*.5))/w,F=(h.clientY-(M.top+M.height*.5))/w,N=Math.hypot(R,F);N>1&&(R/=N,F/=N);let G=.13,j=Math.min(1,N);if(j<G)Xo=qo=0;else{let Z=(j-G)/(j*(1-G));Xo=R*Z,qo=F*Z}mi.style.setProperty("--jx",R*w+"px"),mi.style.setProperty("--jy",F*w+"px")}mi.addEventListener("pointerdown",h=>{Gr===null&&(Gr=h.pointerId,mi.setPointerCapture(h.pointerId),$d(h),bu())}),mi.addEventListener("pointermove",h=>{Gr===h.pointerId&&$d(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])mi.addEventListener(h,M=>{Gr===M.pointerId&&(Gr=null,Xo=qo=0,mi.style.setProperty("--jx","0px"),mi.style.setProperty("--jy","0px"))});m1.onclick=Jd,En("help").onclick=()=>{Jo(),Nr.showModal()},En("close").onclick=()=>Nr.close(),Nr.addEventListener("click",h=>{h.target===Nr&&Nr.close()});let wu="",is=null;function Kd(){let h=rc.portals.cabinetDoor;vu=Math.hypot(ae-h.at[0],oe-h.at[2])<2.1&&(Math.cos(tn)<-.22||oe>8.38);let w=sc(ae,oe)||Yh(ae,oe)||(ae>89.21?Wh(ae,oe):null)||(ae>64.38?Hh(ae,oe):null)||(oe<-44.28?Vh(ae,oe):null)||(oe<-24.62?Gh(ae,oe):null)||(ae>34.54?kh(ae,oe):null),R=w||(ae>10.23?_d(ae,oe):null),F=Math.abs(ae)<2.06&&oe>=-15.15&&oe<=9.44||ae>=-2.05&&ae<=10.25&&oe>=-15.05&&oe<=-10.95;is=!R&&!F?Bh(ae,oe,!1,ws):null,is&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),n.fog.density=.0068,Ho.intensity=.84):!is&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),n.fog.density=.0265,Ho.intensity=0);let N=is?.id||($s.labels[w?.id]||gd[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":R?.surface==="bridge"?"bridge":R?.surface==="grass"?"lawn":R?"courtyard":ae>8.04?"gate":ae>1.92||oe<-10.9?"turn":oe>6.1?"cabinet":"gallery");wu!==N&&(wu=N,En("place").textContent=is?.label||{...$s.labels,...gd,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[wu]),m1.hidden=!vu;let G=Bn.filter(Z=>Z.access==="open"?$h(ae,oe,Z.gate,Z.waiting).near:Math.hypot(ae-Z.gate.x,oe-Z.gate.z)<2.1).sort((Z,at)=>Math.hypot(ae-Z.gate.x,oe-Z.gate.z)-Math.hypot(ae-at.gate.x,oe-at.gate.z))[0],j=N==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":G?G.gate.label+(G.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":G.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":G.access==="portal"?"":G.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):N==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":N==="courtyard"&&ae>33.37&&Math.abs(oe-zo.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":N==="privateCourt"&&oe<-43&&Math.abs(ae-Or.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":N==="garden"&&oe<-70.3&&Math.abs(ae-Br.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":N==="eastGarden"&&ae>88.1&&Math.abs(oe-Ti.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":N==="sideGallery"&&oe<Zn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":N==="residence"&&oe<-23.45&&Math.abs(ae-Bo)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":N==="residence"&&ae>60.1&&Math.abs(oe-Uo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":N==="courtyard"&&oe>-5.68&&Math.abs(ae-Fr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";ri.dataset.surface=is?.surface||R?.surface||"stone",ri.dataset.district=is?.id||(N==="eastGardenBridge"?N:w?.id||""),ri.dataset.groundsZone=is?.zone||"",ri.dataset.groundsLabel=is?.label||"",ri.dataset.routeDoors=JSON.stringify(Bn.map(Z=>[Z.gate.id,+Z.open.toFixed(3),Z.guards.length,Z.access])),j!==yd.textContent&&(yd.textContent=j,yd.hidden=!j)}function jd(h){if(requestAnimationFrame(jd),document.hidden){Yo=0;return}let M=Yo?Math.min((h-Yo)/1e3,.12):0;if(Yo=h,!Nr.open){tn+=(Number(Ci.has("ArrowLeft"))-Number(Ci.has("ArrowRight")))*M*1.68;let R=Number(Ci.has("KeyW")||Ci.has("ArrowUp"))-Number(Ci.has("KeyS")||Ci.has("ArrowDown"))-qo,F=Number(Ci.has("KeyD"))-Number(Ci.has("KeyA"))+Xo;Es.set(F,R),Es.lengthSq()>1&&Es.normalize(),Su.set(-Math.sin(tn),-Math.cos(tn)),Zd.set(Su.x*Es.y+Math.cos(tn)*Es.x,Su.y*Es.y-Math.sin(tn)*Es.x).multiplyScalar(3),O(ae,oe,M);let N=Math.max(1,Math.ceil(M/.016)),G=M/N,j=1-Math.exp(-G/(Es.lengthSq()>.001?.085:.05));for(let Z=0;Z<N;Z++){ir.lerp(Zd,j),ir.lengthSq()<2e-5&&ir.set(0,0);let[at,lt,It]=r1(ae,oe,ir.x*G,ir.y*G,X,ws);at>=239.9&&at<=259&&lt>=-108.6&&lt<=-90?(ae=at,oe=lt,ws=It):ir.set(0,0)}if(t.position.set(ae,k1+vd(ae,oe,ws),oe),t.rotation.set(Gi,tn,0,"YXZ"),h>qd)if(qd=h+90,Kd(),ri.dataset.position=[ae,oe,tn].map(Z=>Z.toFixed(3)).join(","),ri.dataset.eyeHeight=t.position.y.toFixed(3),ri.dataset.walkLayer=ws?"wall":"ground",!Ec&&Tc===0){if(Vr(!0),Tc=h+800,Ec&&Ai.get("from")==="cabinet"){let Z=new URL(location.href);Z.searchParams.delete("from"),history.replaceState(null,"",Z)}}else h>=Tc&&(Tc=h+800,Vr())}e.tick();for(let R of _u)R.rotation.y=Math.atan2(t.position.x-R.position.x,t.position.z-R.position.z);for(let[R,F,N]of Ht){let G=jh?0:Math.sin(h*.0029+F)*.01+Math.sin(h*.0057+F)*.005;N?(R.quaternion.copy(t.quaternion),R.material.opacity=.24+G):R.material.emissiveIntensity=1.75+G}let w=jh?null:h;he(w),w1(w,ae,oe),A1(w,ae,oe);for(let R of F1)R(w,ae,oe);jh||(pt.offset.x=h*7e-6%1,pt.offset.y=h*11e-6%1),mn.render(n,t)}ys.addEventListener("webglcontextlost",h=>{h.preventDefault(),Jo(),En("unsupported").hidden=!1},{once:!0});let $o=ue.finish||{};e.ready({paving:[$t,ge,Nd],stone:[nt,ht,Kt,et,ee,Qt,Fe,Oe,Sc,rt,Sd,...$o.stone||[]],plaster:[Q],red:[V,I,Gd,...$o.red||[]],carved:[A,S,...$o.carved||[]],timber:[P,E,Td,k],teal:[U,Y,q,st,...$o.teal||[]],roof:[T],ridge:[it],decoration:[Vt,Yt,ye,...$o.decoration||[]]},{hemi:Wd,ambient:Xd,moon:ki,interior:mu,outdoor:Ho,warm:gu}),Kd(),requestAnimationFrame(jd)}})();
