(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xl="177";var ep=0,ju=1,np=2;var Qu=1,_l=2,Hi=3,rs=0,Gn=1,on=2,cs=0,js=1,io=2,td=3,ed=4,ip=5,Ts=100,sp=101,rp=102,op=103,ap=104,cp=200,lp=201,hp=202,up=203,Bc=204,kc=205,dp=206,fp=207,pp=208,mp=209,gp=210,xp=211,_p=212,vp=213,yp=214,vl=0,yl=1,Ml=2,Qs=3,Sl=4,bl=5,wl=6,El=7,nd=0,Mp=1,Sp=2,ls=0,bp=1,wp=2,Ep=3,Tl=4,Tp=5,Ap=6,Cp=7;var id=300,ar=301,cr=302,so=303,Al=304,Aa=306,gi=1e3,Es=1001,Vc=1002,ti=1003,Rp=1004;var Ca=1005;var Ii=1006,Cl=1007;var Wi=1008;var Di=1009,sd=1010,rd=1011,ro=1012,Rl=1013,zs=1014,zi=1015,oo=1016,Il=1017,Pl=1018,ao=1020,od=35902,ad=1021,cd=1022,vi=1023,Yr=1026,co=1027,Ll=1028,Dl=1029,ld=1030,zl=1031;var Ul=1033,Ra=33776,Ia=33777,Pa=33778,La=33779,Nl=35840,Fl=35841,Ol=35842,Bl=35843,kl=36196,Vl=37492,Gl=37496,Hl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,$l=37815,Kl=37816,jl=37817,Ql=37818,th=37819,eh=37820,nh=37821,Da=36492,ih=36494,sh=36495,hd=36283,rh=36284,oh=36285,ah=36286;var Ko=2300,Gc=2301,Oc=2302,ku=2400,Vu=2401,Gu=2402;var Ip=3200,Pp=3201;var ud=0,Lp=1,hs="",Ge="srgb",tr="srgb-linear",jo="linear",Ve="srgb";var Ks=7680;var Hu=519,Dp=512,zp=513,Up=514,dd=515,Np=516,Fp=517,Op=518,Bp=519,Wu=35044;var fd="300 es",Bi=2e3,Qo=2001;var os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var du=Math.PI/180,Hc=180/Math.PI;function lo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function tg(i,t){return(i%t+t)%t}function fu(i,t,e){return(1-e)*i+e*t}function ko(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},as=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],g=r[o+0],f=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=g,t[e+1]=f,t[e+2]=x,t[e+3]=v;return}if(d!==v||c!==g||l!==f||u!==x){let m=1-a,p=c*g+l*f+u*x+d*v,C=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let F=Math.sqrt(y),R=Math.atan2(F,p*C);m=Math.sin(m*R)/F,a=Math.sin(a*R)/F}let M=a*C;if(c=c*m+g*M,l=l*m+f*M,u=u*m+x*M,d=d*m+v*M,m===1-a){let F=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=F,l*=F,u*=F,d*=F}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],g=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+u*d+c*f-l*g,t[e+1]=c*x+u*g+l*d-a*f,t[e+2]=l*x+u*f+a*g-c*d,t[e+3]=u*x-a*d-c*g-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),g=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*d+l*f*x,this._y=l*f*d-g*u*x,this._z=l*u*x+g*f*d,this._w=l*u*d-g*f*x;break;case"YXZ":this._x=g*u*d+l*f*x,this._y=l*f*d-g*u*x,this._z=l*u*x-g*f*d,this._w=l*u*d+g*f*x;break;case"ZXY":this._x=g*u*d-l*f*x,this._y=l*f*d+g*u*x,this._z=l*u*x+g*f*d,this._w=l*u*d-g*f*x;break;case"ZYX":this._x=g*u*d-l*f*x,this._y=l*f*d+g*u*x,this._z=l*u*x-g*f*d,this._w=l*u*d+g*f*x;break;case"YZX":this._x=g*u*d+l*f*x,this._y=l*f*d+g*u*x,this._z=l*u*x-g*f*d,this._w=l*u*d-g*f*x;break;case"XZY":this._x=g*u*d-l*f*x,this._y=l*f*d-g*u*x,this._z=l*u*x+g*f*d,this._w=l*u*d+g*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],g=n+a+d;if(g>0){let f=.5/Math.sqrt(g+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*d+this._w*g,this._x=n*d+this._x*g,this._y=s*d+this._y*g,this._z=r*d+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new K,Cf=new as,Se=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],g=n[2],f=n[5],x=n[8],v=s[0],m=s[3],p=s[6],C=s[1],y=s[4],M=s[7],F=s[2],R=s[5],L=s[8];return r[0]=o*v+a*C+c*F,r[3]=o*m+a*y+c*R,r[6]=o*p+a*M+c*L,r[1]=l*v+u*C+d*F,r[4]=l*m+u*y+d*R,r[7]=l*p+u*M+d*L,r[2]=g*v+f*C+x*F,r[5]=g*m+f*y+x*R,r[8]=g*p+f*M+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,g=a*c-u*r,f=l*r-o*c,x=e*d+n*g+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=d*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=g*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mu.makeScale(t,e)),this}rotate(t){return this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mu=new Se;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=Zr("canvas");return i.style.display="block",i}var Rf={};function er(i){i in Rf||(Rf[i]=!0,console.warn(i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var If=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?jo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:t,whitePoint:n,transfer:jo,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:If,fromXYZ:Pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var Ne=eg();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,Wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=Zr("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ig=0,xu=new K,In=class i extends os{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Es,s=Es,r=Ii,o=Wi,a=vi,c=Di,l=i.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=lo(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=id;In.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],g=c[1],f=c[5],x=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-g)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(f+1)/2,F=(p+1)/2,R=(u+g)/4,L=(d+v)/4,U=(x+m)/4;return y>M&&y>F?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=L/n):M>F?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=U/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=L/r,s=U/r),this.set(n,s,r,e),this}let C=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(g-u)*(g-u));return Math.abs(C)<.001&&(C=1),this.x=(m-x)/C,this.y=(d-v)/C,this.z=(g-u)/C,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new In(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gc.copy(n.boundingBox)),gc.applyMatrix4(t.matrixWorld),this.union(gc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),xc.subVectors(this.max,Vo),Dr.subVectors(t.a,Vo),zr.subVectors(t.b,Vo),Ur.subVectors(t.c,Vo),_s.subVectors(zr,Dr),vs.subVectors(Ur,zr),Ys.subVectors(Dr,Ur);let e=[0,-_s.z,_s.y,0,-vs.z,vs.y,0,-Ys.z,Ys.y,_s.z,0,-_s.x,vs.z,0,-vs.x,Ys.z,0,-Ys.x,-_s.y,_s.x,0,-vs.y,vs.x,0,-Ys.y,Ys.x,0];return!_u(e,Dr,zr,Ur,xc)||(e=[1,0,0,0,1,0,0,0,1],!_u(e,Dr,zr,Ur,xc))?!1:(_c.crossVectors(_s,vs),e=[_c.x,_c.y,_c.z],_u(e,Dr,zr,Ur,xc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new K,new K,new K,new K,new K,new K,new K,new K],Ai=new K,gc=new Vi,Dr=new K,zr=new K,Ur=new K,_s=new K,vs=new K,Ys=new K,Vo=new K,xc=new K,_c=new K,Zs=new K;function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=t.dot(Zs),l=e.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var sg=new Vi,Go=new K,vu=new K,As=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(vu)),this.expandByPoint(Go.copy(t.center).sub(vu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ts=new K,yu=new K,vc=new K,ys=new K,Mu=new K,yc=new K,Su=new K,Yc=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yu.copy(t).add(e).multiplyScalar(.5),vc.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(yu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vc),a=ys.dot(this.direction),c=-ys.dot(vc),l=ys.lengthSq(),u=Math.abs(1-o*o),d,g,f,x;if(u>0)if(d=o*c-a,g=o*a-c,x=r*u,d>=0)if(g>=-x)if(g<=x){let v=1/u;d*=v,g*=v,f=d*(d+o*g+2*a)+g*(o*d+g+2*c)+l}else g=r,d=Math.max(0,-(o*g+a)),f=-d*d+g*(g+2*c)+l;else g=-r,d=Math.max(0,-(o*g+a)),f=-d*d+g*(g+2*c)+l;else g<=-x?(d=Math.max(0,-(-o*r+a)),g=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+g*(g+2*c)+l):g<=x?(d=0,g=Math.min(Math.max(-r,-c),r),f=g*(g+2*c)+l):(d=Math.max(0,-(o*r+a)),g=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+g*(g+2*c)+l);else g=o>0?-r:r,d=Math.max(0,-(o*g+a)),f=-d*d+g*(g+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yu).addScaledVector(vc,g),f}intersectSphere(t,e){ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,g=this.origin;return l>=0?(n=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(n=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-g.z)*d,c=(t.max.z-g.z)*d):(a=(t.max.z-g.z)*d,c=(t.min.z-g.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){Mu.subVectors(e,t),yc.subVectors(n,t),Su.crossVectors(Mu,yc);let o=this.direction.dot(Su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,t);let c=a*this.direction.dot(yc.crossVectors(ys,yc));if(c<0)return null;let l=a*this.direction.dot(Mu.cross(ys));if(l<0||c+l>o)return null;let u=-a*ys.dot(Su);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,g,f,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,g,f,x,v,m)}set(t,e,n,s,r,o,a,c,l,u,d,g,f,x,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=g,p[3]=f,p[7]=x,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),o=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let g=o*u,f=o*d,x=a*u,v=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=f+x*l,e[5]=g-v*l,e[9]=-a*c,e[2]=v-g*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,f=c*d,x=l*u,v=l*d;e[0]=g+v*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-x,e[6]=v+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,f=c*d,x=l*u,v=l*d;e[0]=g-v*a,e[4]=-o*d,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*u,e[9]=v-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,f=o*d,x=a*u,v=a*d;e[0]=c*u,e[4]=x*l-f,e[8]=g*l+v,e[1]=c*d,e[5]=v*l+g,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,f=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-g*d,e[8]=x*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*d+x,e[10]=g-v*d}else if(t.order==="XZY"){let g=o*c,f=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=g*d+v,e[5]=o*u,e[9]=f*d-x,e[2]=x*d-f,e[6]=a*u,e[10]=v*d+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,og)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Ms.crossVectors(n,ri),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Ms.crossVectors(n,ri)),Ms.normalize(),Mc.crossVectors(ri,Ms),s[0]=Ms.x,s[4]=Mc.x,s[8]=ri.x,s[1]=Ms.y,s[5]=Mc.y,s[9]=ri.y,s[2]=Ms.z,s[6]=Mc.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],g=n[9],f=n[13],x=n[2],v=n[6],m=n[10],p=n[14],C=n[3],y=n[7],M=n[11],F=n[15],R=s[0],L=s[4],U=s[8],T=s[12],b=s[1],k=s[5],$=s[9],q=s[13],tt=s[2],pt=s[6],nt=s[10],Mt=s[14],ot=s[3],xt=s[7],Ct=s[11],Ut=s[15];return r[0]=o*R+a*b+c*tt+l*ot,r[4]=o*L+a*k+c*pt+l*xt,r[8]=o*U+a*$+c*nt+l*Ct,r[12]=o*T+a*q+c*Mt+l*Ut,r[1]=u*R+d*b+g*tt+f*ot,r[5]=u*L+d*k+g*pt+f*xt,r[9]=u*U+d*$+g*nt+f*Ct,r[13]=u*T+d*q+g*Mt+f*Ut,r[2]=x*R+v*b+m*tt+p*ot,r[6]=x*L+v*k+m*pt+p*xt,r[10]=x*U+v*$+m*nt+p*Ct,r[14]=x*T+v*q+m*Mt+p*Ut,r[3]=C*R+y*b+M*tt+F*ot,r[7]=C*L+y*k+M*pt+F*xt,r[11]=C*U+y*$+M*nt+F*Ct,r[15]=C*T+y*q+M*Mt+F*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],g=t[10],f=t[14],x=t[3],v=t[7],m=t[11],p=t[15];return x*(+r*c*d-s*l*d-r*a*g+n*l*g+s*a*f-n*c*f)+v*(+e*c*f-e*l*g+r*o*g-s*o*f+s*l*u-r*c*u)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-e*c*d+e*a*g+s*o*d-n*o*g+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],g=t[10],f=t[11],x=t[12],v=t[13],m=t[14],p=t[15],C=d*m*l-v*g*l+v*c*f-a*m*f-d*c*p+a*g*p,y=x*g*l-u*m*l-x*c*f+o*m*f+u*c*p-o*g*p,M=u*v*l-x*d*l+x*a*f-o*v*f-u*a*p+o*d*p,F=x*d*c-u*v*c-x*a*g+o*v*g+u*a*m-o*d*m,R=e*C+n*y+s*M+r*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=C*L,t[1]=(v*g*r-d*m*r-v*s*f+n*m*f+d*s*p-n*g*p)*L,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*L,t[3]=(d*c*r-a*g*r-d*s*l+n*g*l+a*s*f-n*c*f)*L,t[4]=y*L,t[5]=(u*m*r-x*g*r+x*s*f-e*m*f-u*s*p+e*g*p)*L,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*L,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*f+e*c*f)*L,t[8]=M*L,t[9]=(x*d*r-u*v*r-x*n*f+e*v*f+u*n*p-e*d*p)*L,t[10]=(o*v*r-x*a*r+x*n*l-e*v*l-o*n*p+e*a*p)*L,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*f-e*a*f)*L,t[12]=F*L,t[13]=(u*v*s-x*d*s+x*n*g-e*v*g-u*n*m+e*d*m)*L,t[14]=(x*a*s-o*v*s-x*n*c+e*v*c+o*n*m-e*a*m)*L,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*g+e*a*g)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,g=r*l,f=r*u,x=r*d,v=o*u,m=o*d,p=a*d,C=c*l,y=c*u,M=c*d,F=n.x,R=n.y,L=n.z;return s[0]=(1-(v+p))*F,s[1]=(f+M)*F,s[2]=(x-y)*F,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(g+p))*R,s[6]=(m+C)*R,s[7]=0,s[8]=(x+y)*L,s[9]=(m-C)*L,s[10]=(1-(g+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let l=1/r,u=1/o,d=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,e.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Bi){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),f,x;if(a===Bi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bi){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),g=(e+t)*l,f=(n+s)*u,x,v;if(a===Bi)x=(o+r)*d,v=-2*d;else if(a===Qo)x=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Nr=new K,Ci=new We,rg=new K(0,0,0),og=new K(1,1,1),Ms=new K,Mc=new K,ri=new K,Lf=new We,Df=new as,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],g=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Df.setFromEuler(this),this.setFromQuaternion(Df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ag=0,zf=new K,Fr=new as,es=new We,Sc=new K,Ho=new K,cg=new K,lg=new as,Uf=new K(1,0,0),Nf=new K(0,1,0),Ff=new K(0,0,1),Of={type:"added"},hg={type:"removed"},Or={type:"childadded",child:null},bu={type:"childremoved",child:null},pn=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Pi,n=new as,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Se}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sc.copy(t):Sc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Ho,Sc,this.up):es.lookAt(Sc,Ho,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(es),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Of),Or.child=t,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),bu.child=t,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Of),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),g=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),g.length>0&&(n.skeletons=g),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new K(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new K,ns=new K,wu=new K,is=new K,Br=new K,kr=new K,Bf=new K,Eu=new K,Tu=new K,Au=new K,Cu=new ke,Ru=new ke,Iu=new ke,ws=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),ns.subVectors(n,e),wu.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(ns),c=Ri.dot(wu),l=ns.dot(ns),u=ns.dot(wu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let g=1/d,f=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cu.setScalar(0),Ru.setScalar(0),Iu.setScalar(0),Cu.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,n),Iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cu,r.x),o.addScaledVector(Ru,r.y),o.addScaledVector(Iu,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),ns.subVectors(t,e),Ri.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ri.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),kr.subVectors(r,n),Eu.subVectors(t,n);let c=Br.dot(Eu),l=kr.dot(Eu);if(c<=0&&l<=0)return e.copy(n);Tu.subVectors(t,s);let u=Br.dot(Tu),d=kr.dot(Tu);if(u>=0&&d<=u)return e.copy(s);let g=c*d-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Br,o);Au.subVectors(t,r);let f=Br.dot(Au),x=kr.dot(Au);if(x>=0&&f<=x)return e.copy(r);let v=f*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(kr,a);let m=u*x-f*d;if(m<=0&&d-u>=0&&f-x>=0)return Bf.subVectors(r,s),a=(d-u)/(d-u+(f-x)),e.copy(s).addScaledVector(Bf,a);let p=1/(m+v+g);return o=v*p,a=g*p,e.copy(n).addScaledVector(Br,o).addScaledVector(kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},bc={h:0,s:0,l:0};function Pu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=tg(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pu(o,r,t+1/3),this.g=Pu(o,r,t),this.b=Pu(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Wp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Xr(t.r),this.g=Xr(t.g),this.b=Xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Ne.workingToColorSpace(Cn.copy(this),t),Math.round(Re(Cn.r*255,0,255))*65536+Math.round(Re(Cn.g*255,0,255))*256+Math.round(Re(Cn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Ge){Ne.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(bc);let n=fu(Ss.h,bc.h,e),s=fu(Ss.s,bc.s,e),r=fu(Ss.l,bc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new xe;xe.NAMES=Wp;var ug=0,Cs=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=js,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=kc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==kc&&(n.blendDst=this.blendDst),this.blendEquation!==Ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xi=class extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new K,wc=new Gt,dg=0,Qn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wc.fromBufferAttribute(this,e),wc.applyMatrix3(t),this.setXY(e,wc.x,wc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ko(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ko(e,this.array)),e}setX(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ko(e,this.array)),e}setY(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ko(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ko(e,this.array)),e}setW(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jn(e,this.array),n=jn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=jn(e,this.array),n=jn(n,this.array),s=jn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=jn(e,this.array),n=jn(n,this.array),s=jn(s,this.array),r=jn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wu&&(t.usage=this.usage),t}};var na=class extends Qn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends Qn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Qn{constructor(t,e,n){super(new Float32Array(t),e,n)}},fg=0,mi=new We,Lu=new pn,Vr=new K,oi=new Vi,Wo=new Vi,vn=new K,Ye=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?ia:na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(oi.min,Wo.min),oi.expandByPoint(vn),vn.addVectors(oi.max,Wo.max),oi.expandByPoint(vn)):(oi.expandByPoint(Wo.min),oi.expandByPoint(Wo.max))}oi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(t,l),vn.add(Vr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new K,c[U]=new K;let l=new K,u=new K,d=new K,g=new Gt,f=new Gt,x=new Gt,v=new K,m=new K;function p(U,T,b){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,b),g.fromBufferAttribute(r,U),f.fromBufferAttribute(r,T),x.fromBufferAttribute(r,b),u.sub(l),d.sub(l),f.sub(g),x.sub(g);let k=1/(f.x*x.y-x.x*f.y);isFinite(k)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(k),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(k),a[U].add(v),a[T].add(v),a[b].add(v),c[U].add(m),c[T].add(m),c[b].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let U=0,T=C.length;U<T;++U){let b=C[U],k=b.start,$=b.count;for(let q=k,tt=k+$;q<tt;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let y=new K,M=new K,F=new K,R=new K;function L(U){F.fromBufferAttribute(s,U),R.copy(F);let T=a[U];y.copy(T),y.sub(F.multiplyScalar(F.dot(T))).normalize(),M.crossVectors(R,T);let k=M.dot(c[U])<0?-1:1;o.setXYZW(U,y.x,y.y,y.z,k)}for(let U=0,T=C.length;U<T;++U){let b=C[U],k=b.start,$=b.count;for(let q=k,tt=k+$;q<tt;q+=3)L(t.getX(q+0)),L(t.getX(q+1)),L(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,f=n.count;g<f;g++)n.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,d=new K;if(t)for(let g=0,f=t.count;g<f;g+=3){let x=t.getX(g+0),v=t.getX(g+1),m=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let g=0,f=e.count;g<f;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,g=new l.constructor(c.length*u),f=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)g[x++]=l[f++]}return new Qn(g,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let g=l[u],f=t(g,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,g=l.length;d<g;d++){let f=l[d];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let g=0,f=d.length;g<f;g++)u.push(d[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kf=new We,Js=new Yc,Ec=new As,Vf=new K,Tc=new K,Ac=new K,Cc=new K,Du=new K,Rc=new K,Gf=new K,Ic=new K,Ie=class extends pn{constructor(t=new Ye,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Du.fromBufferAttribute(d,t),o?Rc.addScaledVector(Du,u):Rc.addScaledVector(Du.sub(e),u))}e.add(Rc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Ec.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Ec,Vf)===null||Js.origin.distanceToSquared(Vf)>(t.far-t.near)**2))&&(kf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(kf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,g=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],p=o[m.materialIndex],C=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=C,F=y;M<F;M+=3){let R=a.getX(M),L=a.getX(M+1),U=a.getX(M+2);s=Pc(this,p,t,n,l,u,d,R,L,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let C=a.getX(m),y=a.getX(m+1),M=a.getX(m+2);s=Pc(this,o,t,n,l,u,d,C,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let m=g[x],p=o[m.materialIndex],C=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=C,F=y;M<F;M+=3){let R=M,L=M+1,U=M+2;s=Pc(this,p,t,n,l,u,d,R,L,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=x,p=v;m<p;m+=3){let C=m,y=m+1,M=m+2;s=Pc(this,o,t,n,l,u,d,C,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function pg(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===rs,a),c===null)return null;Ic.copy(a),Ic.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ic);return l<e.near||l>e.far?null:{distance:l,point:Ic.clone(),object:i}}function Pc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Tc),i.getVertexPosition(c,Ac),i.getVertexPosition(l,Cc);let u=pg(i,t,e,n,Tc,Ac,Cc,Gf);if(u){let d=new K;ws.getBarycoord(Gf,Tc,Ac,Cc,d),s&&(u.uv=ws.getInterpolatedAttribute(s,a,c,l,d,new Gt)),r&&(u.uv1=ws.getInterpolatedAttribute(r,a,c,l,d,new Gt)),o&&(u.normal=ws.getInterpolatedAttribute(o,a,c,l,d,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};ws.getNormal(Tc,Ac,Cc,g.normal),u.face=g,u.barycoord=d}return u}var Rs=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],g=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function x(v,m,p,C,y,M,F,R,L,U,T){let b=M/L,k=F/U,$=M/2,q=F/2,tt=R/2,pt=L+1,nt=U+1,Mt=0,ot=0,xt=new K;for(let Ct=0;Ct<nt;Ct++){let Ut=Ct*k-q;for(let re=0;re<pt;re++){let Wt=re*b-$;xt[v]=Wt*C,xt[m]=Ut*y,xt[p]=tt,l.push(xt.x,xt.y,xt.z),xt[v]=0,xt[m]=0,xt[p]=R>0?1:-1,u.push(xt.x,xt.y,xt.z),d.push(re/L),d.push(1-Ct/U),Mt+=1}}for(let Ct=0;Ct<U;Ct++)for(let Ut=0;Ut<L;Ut++){let re=g+Ut+pt*Ct,Wt=g+Ut+pt*(Ct+1),ct=g+(Ut+1)+pt*(Ct+1),At=g+(Ut+1)+pt*Ct;c.push(re,Wt,At),c.push(Wt,ct,At),ot+=6}a.addGroup(f,ot,T),f+=ot,g+=Mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function mg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var Xp={clone:lr,merge:Pn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new K,Hf=new Gt,Wf=new Gt,En=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(du*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Hf,Wf),e.subVectors(Wf,Hf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(du*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gr=-90,Hr=1,Zc=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Gr,Hr,t,e);s.layers=this.layers,this.add(s);let r=new En(Gr,Hr,t,e);r.layers=this.layers,this.add(r);let o=new En(Gr,Hr,t,e);o.layers=this.layers,this.add(o);let a=new En(Gr,Hr,t,e);a.layers=this.layers,this.add(a);let c=new En(Gr,Hr,t,e);c.layers=this.layers,this.add(c);let l=new En(Gr,Hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),g=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,g,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ra=class extends In{constructor(t=[],e=ar,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rs(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:cs});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Ii),new Zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],g=u.position.distanceTo(d.position),f=.02,x=.005;l.inputState.pinching&&g>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},oa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var aa=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $c=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ti,u=ti,d,g){super(null,o,a,c,l,u,s,r,d,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends Qn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new We,Xf=new We,Lc=[],qf=new Vi,vg=new We,Xo=new Ie,qo=new As,Kr=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),qf.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),qo.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(n),t.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Xf.multiplyMatrices(n,Wr),Xo.matrixWorld=Xf,Xo.raycast(t,Lc);for(let o=0,a=Lc.length;o<a;o++){let c=Lc[o];c.instanceId=r,c.object=this,e.push(c)}Lc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $c(new Float32Array(s*this.count),s,this.count,Ll,zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zu=new K,yg=new K,Mg=new Se,Oi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zu.subVectors(n,e).cross(yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(zu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new As,Dc=new K,jr=class{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],g=s[7],f=s[8],x=s[9],v=s[10],m=s[11],p=s[12],C=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,g-l,m-f,M-p).normalize(),n[1].setComponents(c+r,g+l,m+f,M+p).normalize(),n[2].setComponents(c+o,g+u,m+x,M+C).normalize(),n[3].setComponents(c-o,g-u,m-x,M-C).normalize(),n[4].setComponents(c-a,g-d,m-v,M-y).normalize(),e===Bi)n[5].setComponents(c+a,g+d,m+v,M+y).normalize();else if(e===Qo)n[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){return $s.center.set(0,0,0),$s.radius=.7071067811865476,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dc.x=s.normal.x>0?t.max.x:t.min.x,Dc.y=s.normal.y>0?t.max.y:t.min.y,Dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kn=class extends In{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends In{constructor(t,e,n=zs,s,r,o,a=ti,c=ti,l,u=Yr,d=1){if(u!==Yr&&u!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:d};super(g,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ha=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,g=3;d<=e;d++,g+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],g=[],f=[],x=0,v=[],m=n/2,p=0;C(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(f,2));function C(){let M=new K,F=new K,R=0,L=(e-t)/n;for(let U=0;U<=r;U++){let T=[],b=U/r,k=b*(e-t)+t;for(let $=0;$<=s;$++){let q=$/s,tt=q*c+a,pt=Math.sin(tt),nt=Math.cos(tt);F.x=k*pt,F.y=-b*n+m,F.z=k*nt,d.push(F.x,F.y,F.z),M.set(pt,L,nt).normalize(),g.push(M.x,M.y,M.z),f.push(q,1-b),T.push(x++)}v.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let b=v[T][U],k=v[T+1][U],$=v[T+1][U+1],q=v[T][U+1];(t>0||T!==0)&&(u.push(b,k,q),R+=3),(e>0||T!==r-1)&&(u.push(k,$,q),R+=3)}l.addGroup(p,R,0),p+=R}function y(M){let F=x,R=new Gt,L=new K,U=0,T=M===!0?t:e,b=M===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,m*b,0),g.push(0,b,0),f.push(.5,.5),x++;let k=x;for(let $=0;$<=s;$++){let tt=$/s*c+a,pt=Math.cos(tt),nt=Math.sin(tt);L.x=T*nt,L.y=m*b,L.z=T*pt,d.push(L.x,L.y,L.z),g.push(0,b,0),R.x=pt*.5+.5,R.y=nt*.5*b+.5,f.push(R.x,R.y),x++}for(let $=0;$<s;$++){let q=F+$,tt=k+$;M===!0?u.push(tt,tt+1,q):u.push(tt+1,tt,q),U+=3}l.addGroup(p,U,M===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Kc=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let y=new K,M=new K,F=new K;for(let R=0;R<e.length;R+=3)f(e[R+0],y),f(e[R+1],M),f(e[R+2],F),c(y,M,F,C)}function c(C,y,M,F){let R=F+1,L=[];for(let U=0;U<=R;U++){L[U]=[];let T=C.clone().lerp(M,U/R),b=y.clone().lerp(M,U/R),k=R-U;for(let $=0;$<=k;$++)$===0&&U===R?L[U][$]=T:L[U][$]=T.clone().lerp(b,$/k)}for(let U=0;U<R;U++)for(let T=0;T<2*(R-U)-1;T++){let b=Math.floor(T/2);T%2===0?(g(L[U][b+1]),g(L[U+1][b]),g(L[U][b])):(g(L[U][b+1]),g(L[U+1][b+1]),g(L[U+1][b]))}}function l(C){let y=new K;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(C),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let C=new K;for(let y=0;y<r.length;y+=3){C.x=r[y+0],C.y=r[y+1],C.z=r[y+2];let M=m(C)/2/Math.PI+.5,F=p(C)/Math.PI+.5;o.push(M,1-F)}x(),d()}function d(){for(let C=0;C<o.length;C+=6){let y=o[C+0],M=o[C+2],F=o[C+4],R=Math.max(y,M,F),L=Math.min(y,M,F);R>.9&&L<.1&&(y<.2&&(o[C+0]+=1),M<.2&&(o[C+2]+=1),F<.2&&(o[C+4]+=1))}}function g(C){r.push(C.x,C.y,C.z)}function f(C,y){let M=C*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function x(){let C=new K,y=new K,M=new K,F=new K,R=new Gt,L=new Gt,U=new Gt;for(let T=0,b=0;T<r.length;T+=9,b+=6){C.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),R.set(o[b+0],o[b+1]),L.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),F.copy(C).add(y).add(M).divideScalar(3);let k=m(F);v(R,b+0,C,k),v(L,b+2,y,k),v(U,b+4,M,k)}}function v(C,y,M,F){F<0&&C.x===1&&(o[y]=C.x-1),M.x===0&&M.z===0&&(o[y]=F/2/Math.PI+.5)}function m(C){return Math.atan2(C.z,-C.x)}function p(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],g=n[s+1]-u,f=(o-u)/g;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],o=[],a=new K,c=new We;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),g<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),g=c-this.aX,f=l-this.aY;c=g*u-f*d+this.aX,l=g*d+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jc=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;g*=u,f*=u,s(o,a,g,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zc=new K,Uu=new gd,Nu=new gd,Fu=new gd,Qc=class extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(zc.subVectors(s[0],s[1]).add(s[0]),l=zc);let d=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(g),f),m=Math.pow(g.distanceToSquared(u),f);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Uu.initNonuniformCatmullRom(l.x,d.x,g.x,u.x,x,v,m),Nu.initNonuniformCatmullRom(l.y,d.y,g.y,u.y,x,v,m),Fu.initNonuniformCatmullRom(l.z,d.z,g.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,d.x,g.x,u.x,this.tension),Nu.initCatmullRom(l.y,d.y,g.y,u.y,this.tension),Fu.initCatmullRom(l.z,d.z,g.z,u.z,this.tension));return n.set(Uu.calc(c),Nu.calc(c),Fu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Sg(i,t){let e=1-i;return e*e*t}function bg(i,t){return 2*(1-i)*i*t}function wg(i,t){return i*i*t}function Jo(i,t,e,n){return Sg(i,t)+bg(i,e)+wg(i,n)}function Eg(i,t){let e=1-i;return e*e*e*t}function Tg(i,t){let e=1-i;return 3*e*e*i*t}function Ag(i,t){return 3*(1-i)*i*i*t}function Cg(i,t){return i*i*i*t}function $o(i,t,e,n,s){return Eg(i,t)+Tg(i,e)+Ag(i,n)+Cg(i,s)}var ua=class extends ai{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(t,s.x,r.x,o.x,a.x),$o(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends ai{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set($o(t,s.x,r.x,o.x,a.x),$o(t,s.y,r.y,o.y,a.y),$o(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends ai{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends ai{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends ai{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends ai{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y),Jo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Yf(a,c.x,l.x,u.x,d.x),Yf(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Qc,CubicBezierCurve:ua,CubicBezierCurve3:tl,EllipseCurve:Qr,LineCurve:da,LineCurve3:el,QuadraticBezierCurve:fa,QuadraticBezierCurve3:nl,SplineCurve:pa}),il=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zf[s.type]().fromJSON(s))}return this}},nr=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ua(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Qr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},to=class extends nr{constructor(t){super(t),this.uuid=lo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}};function Rg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=qp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=zg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let g=e;g<s;g+=e){let f=i[g],x=i[g+1];f<a&&(a=f),x<c&&(c=x),f>u&&(u=f),x>d&&(d=x)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return ma(r,o,e,a,c,l,0),o}function qp(i,t,e,n,s){let r;if(s===Xg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jf(o/n|0,i[o],i[o+1],r);return r&&eo(r,r.next)&&(xa(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(eo(e,e.next)||tn(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Pg(i,n,s,r):Ig(i)){t.push(c.i,i.i,l.i),xa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Lg(ir(i),t),ma(i,t,e,n,s,r,2)):o===2&&Dg(i,t,e,n,s,r):ma(ir(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),g=Math.max(s,r,o),f=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=d&&x.y<=f&&Zo(s,a,r,c,o,l,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Pg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,g=o.y,f=Math.min(a,c,l),x=Math.min(u,d,g),v=Math.max(a,c,l),m=Math.max(u,d,g),p=Xu(f,x,t,e,n),C=Xu(v,m,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=C;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Zo(a,u,c,d,l,g,y.x,y.y)&&tn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Zo(a,u,c,d,l,g,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Zo(a,u,c,d,l,g,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=C;){if(M.x>=f&&M.x<=v&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Zo(a,u,c,d,l,g,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Lg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!eo(n,s)&&Zp(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function Dg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gg(o,a)){let c=Jp(o,a);o=ir(o,o.next),c=ir(c,c.next),ma(o,t,e,n,s,r,0),ma(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=qp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Vg(l))}s.sort(Ug);for(let r=0;r<s.length;r++)e=Ng(s[r],e);return e}function Ug(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ng(i,t){let e=Fg(i,t);if(!e)return t;let n=Jp(e,i);return ir(n,n.next),ir(e,e.next)}function Fg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(eo(i,e))return e;do{if(eo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Yp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Og(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Og(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Bg(i,t,e,n){let s=i;do s.z===0&&(s.z=Xu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Xu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yp(i,t,e,n,s,r,o,a)}function Gg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hg(i,t)&&(ga(i,t)&&ga(t,i)&&Wg(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||eo(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function eo(i,t){return i.x===t.x&&i.y===t.y}function Zp(i,t,e,n){let s=Nc(tn(i,t,e)),r=Nc(tn(i,t,n)),o=Nc(tn(e,n,i)),a=Nc(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&Uc(i,e,t)||r===0&&Uc(i,n,t)||o===0&&Uc(e,i,n)||a===0&&Uc(e,t,n))}function Uc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nc(i){return i>0?1:i<0?-1:0}function Hg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Wg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jp(i,t){let e=qu(i.i,i.x,i.y),n=qu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jf(i,t,e,n){let s=qu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Yu=class{static triangulate(t,e,n=2){return Rg(t,e,n)}},qr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$f(t),Kf(n,t);let o=t.length;e.forEach($f);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Kf(n,e[c]);let a=Yu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $f(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Is=class i extends Kc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _i=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,g=e/c,f=[],x=[],v=[],m=[];for(let p=0;p<u;p++){let C=p*g-o;for(let y=0;y<l;y++){let M=y*d-r;x.push(M,-C,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<a;C++){let y=C+l*p,M=C+l*(p+1),F=C+1+l*(p+1),R=C+1+l*p;f.push(y,M,R),f.push(M,F,R)}this.setIndex(f),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class i extends Ye{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,g=(e-t)/s,f=new K,x=new Gt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,u.push(x.x,x.y)}d+=g}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let C=p+m,y=C,M=C+n+1,F=C+n+2,R=C+1;a.push(y,M,R),a.push(M,F,R)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},va=class i extends Ye{constructor(t=new to([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(o,2));function l(u){let d=s.length/3,g=u.extractPoints(e),f=g.shape,x=g.holes;qr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=x.length;m<p;m++){let C=x[m];qr.isClockWise(C)===!0&&(x[m]=C.reverse())}let v=qr.triangulateShape(f,x);for(let m=0,p=x.length;m<p;m++){let C=x[m];f=f.concat(C)}for(let m=0,p=f.length;m<p;m++){let C=f[m];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let m=0,p=v.length;m<p;m++){let C=v[m],y=C[0]+d,M=C[1]+d,F=C[2]+d;n.push(y,M,F),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function qg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Gi=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new K,g=new K,f=[],x=[],v=[],m=[];for(let p=0;p<=n;p++){let C=[],y=p/n,M=0;p===0&&o===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let F=0;F<=e;F++){let R=F/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),x.push(d.x,d.y,d.z),g.copy(d).normalize(),v.push(g.x,g.y,g.z),m.push(R+M,1-y),C.push(l++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<e;C++){let y=u[p][C+1],M=u[p][C],F=u[p+1][C],R=u[p+1][C+1];(p!==0||o>0)&&f.push(y,M,R),(p!==n-1||c<Math.PI)&&f.push(M,F,R)}this.setIndex(f),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ya=class i extends Ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,d=new K,g=new K;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let v=x/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let v=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,C=(s+1)*f+x;o.push(v,m,C),o.push(m,p,C)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sr=class extends Cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ud,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var sl=class extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vu:r=t,a=2*e-n;break;case Gu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vu:o=t,c=2*n-e;break;case Gu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,p=-g*m+2*g*v-g*x,C=(1+g)*m+(-1.5-2*g)*v+(-.5+g)*x+1,y=(-1-f)*m+(1.5+f)*v+.5*x,M=f*m-f*v;for(let F=0;F!==a;++F)r[F]=p*o[u+F]+C*o[l+F]+y*o[c+F]+M*o[d+F];return r}},al=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*d+o[c+g]*u;return r}},cl=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fc(e,this.TimeBufferType),this.values=Fc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fc(t.times,Array),values:Fc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case Oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Yg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,g=d-n,f=d+n;for(let x=0;x!==n;++x){let v=e[d+x];if(v!==e[g+x]||v!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,g=o*n;for(let f=0;f!==n;++f)e[g+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Gc;var Ps=class extends ci{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ko;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="color";var hl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)as.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ma=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ci{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ko;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var Zu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},fl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,g=l.length;d<g;d+=2){let f=l[d],x=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null}}},$p=new fl,no=class{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var pl=class extends no{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Zu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Zr("img");function c(){u(),Zu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Sa=class extends no{constructor(t){super(t)}load(t,e,n,s){let r=new In,o=new pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},or=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ba=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ou=new We,jf=new K,Qf=new K,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jr,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(jf),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var tp=new We,Yo=new K,Bu=new K,Ju=class extends ml{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Yo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yo),Bu.copy(n.position),Bu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bu),n.updateMatrixWorld(),s.makeTranslation(-Yo.x,-Yo.y,-Yo.z),tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp)}},wa=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ea=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$u=class extends ml{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ta=class extends or{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xd="\\[\\]\\.:\\/",Zg=new RegExp("["+xd+"]","g"),_d="[^"+xd+"]",Jg="[^"+xd.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",_d),Kg=/(WCOD+)?/.source.replace("WCOD",Jg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),t1=new RegExp("^"+$g+Kg+jg+Qg+"$"),e1=["material","materials","bones","map"],Ku=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(t){let e=t1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Ku;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c2=new Float32Array(1);function vd(i,t,e,n){let s=n1(n);switch(e){case ad:return i*t;case Ll:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case ld:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case cd:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Nl:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case kl:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Da:case ih:case sh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hd:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n1(i){switch(i){case Di:case sd:return{byteLength:1,components:1};case ro:case rd:case oo:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case zs:case Rl:case zi:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ym(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function i1(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,x)=>f.start-x.start);let g=0;for(let f=1;f<d.length;f++){let x=d[g],v=d[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++g,d[g]=v)}d.length=g+1;for(let f=0,x=d.length;f<x;f++){let v=d[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r1=`#ifdef USE_ALPHAHASH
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
#endif`,o1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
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
#endif`,u1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d1=`#ifdef USE_BATCHING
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
#endif`,f1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,C1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X1=`#ifdef USE_GRADIENTMAP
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
}`,q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J1=`uniform bool receiveShadow;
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
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,nx=`struct PhysicalMaterial {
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
}`,ix=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,h_=`#if DEPTH_PACKING == 3200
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
}`,u_=`#define DISTANCE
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
}`,d_=`#define DISTANCE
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`uniform float scale;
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,M_=`#define MATCAP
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
}`,S_=`#define MATCAP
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
}`,b_=`#define NORMAL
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
}`,w_=`#define NORMAL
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
}`,E_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,C_=`#define STANDARD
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
}`,R_=`#define TOON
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
}`,I_=`#define TOON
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
}`,P_=`uniform float size;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,N_=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:s1,alphahash_pars_fragment:r1,alphamap_fragment:o1,alphamap_pars_fragment:a1,alphatest_fragment:c1,alphatest_pars_fragment:l1,aomap_fragment:h1,aomap_pars_fragment:u1,batching_pars_vertex:d1,batching_vertex:f1,begin_vertex:p1,beginnormal_vertex:m1,bsdfs:g1,iridescence_fragment:x1,bumpmap_pars_fragment:_1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:S1,color_fragment:b1,color_pars_fragment:w1,color_pars_vertex:E1,color_vertex:T1,common:A1,cube_uv_reflection_fragment:C1,defaultnormal_vertex:R1,displacementmap_pars_vertex:I1,displacementmap_vertex:P1,emissivemap_fragment:L1,emissivemap_pars_fragment:D1,colorspace_fragment:z1,colorspace_pars_fragment:U1,envmap_fragment:N1,envmap_common_pars_fragment:F1,envmap_pars_fragment:O1,envmap_pars_vertex:B1,envmap_physical_pars_fragment:$1,envmap_vertex:k1,fog_vertex:V1,fog_pars_vertex:G1,fog_fragment:H1,fog_pars_fragment:W1,gradientmap_pars_fragment:X1,lightmap_pars_fragment:q1,lights_lambert_fragment:Y1,lights_lambert_pars_fragment:Z1,lights_pars_begin:J1,lights_toon_fragment:K1,lights_toon_pars_fragment:j1,lights_phong_fragment:Q1,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:rx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:lx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:dx,map_particle_pars_fragment:fx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:xx,morphnormal_vertex:_x,morphtarget_pars_vertex:vx,morphtarget_vertex:yx,normal_fragment_begin:Mx,normal_fragment_maps:Sx,normal_pars_fragment:bx,normal_pars_vertex:wx,normal_vertex:Ex,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Ix,opaque_fragment:Px,packing:Lx,premultiplied_alpha_fragment:Dx,project_vertex:zx,dithering_fragment:Ux,dithering_pars_fragment:Nx,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:kx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Hx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:Zx,tonemapping_fragment:Jx,tonemapping_pars_fragment:$x,transmission_fragment:Kx,transmission_pars_fragment:jx,uv_pars_fragment:Qx,uv_pars_vertex:t_,uv_vertex:e_,worldpos_vertex:n_,background_vert:i_,background_frag:s_,backgroundCube_vert:r_,backgroundCube_frag:o_,cube_vert:a_,cube_frag:c_,depth_vert:l_,depth_frag:h_,distanceRGBA_vert:u_,distanceRGBA_frag:d_,equirect_vert:f_,equirect_frag:p_,linedashed_vert:m_,linedashed_frag:g_,meshbasic_vert:x_,meshbasic_frag:__,meshlambert_vert:v_,meshlambert_frag:y_,meshmatcap_vert:M_,meshmatcap_frag:S_,meshnormal_vert:b_,meshnormal_frag:w_,meshphong_vert:E_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:C_,meshtoon_vert:R_,meshtoon_frag:I_,points_vert:P_,points_frag:L_,shadow_vert:D_,shadow_frag:z_,sprite_vert:U_,sprite_frag:N_},Ot={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Xi={basic:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Pn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Pn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Pn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Pn([Ot.points,Ot.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Pn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Pn([Ot.common,Ot.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Pn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Pn([Ot.sprite,Ot.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distanceRGBA:{uniforms:Pn([Ot.common,Ot.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distanceRGBA_vert,fragmentShader:Ee.distanceRGBA_frag},shadow:{uniforms:Pn([Ot.lights,Ot.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Xi.physical={uniforms:Pn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var ch={r:0,b:0,g:0},hr=new Pi,F_=new We;function O_(i,t,e,n,s,r,o){let a=new xe(0),c=r===!0?0:1,l,u,d=null,g=0,f=null;function x(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1,F=x(y);F===null?p(a,c):F&&F.isColor&&(p(F,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let F=x(M);F&&(F.isCubeTexture||F.mapping===Aa)?(u===void 0&&(u=new Ie(new Rs(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:lr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hr.copy(M.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),u.material.uniforms.envMap.value=F,u.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(F_.makeRotationFromEuler(hr)),u.material.toneMapped=Ne.getTransfer(F.colorSpace)!==Ve,(d!==F||g!==F.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=F,g=F.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):F&&F.isTexture&&(l===void 0&&(l=new Ie(new _i(2,2),new Li({name:"BackgroundMaterial",uniforms:lr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=F,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(F.colorSpace)!==Ve,F.matrixAutoUpdate===!0&&F.updateMatrix(),l.material.uniforms.uvTransform.value.copy(F.matrix),(d!==F||g!==F.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=F,g=F.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(ch,md(i)),n.buffers.color.setClear(ch.r,ch.g,ch.b,M,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:C}}function B_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function a(b,k,$,q,tt){let pt=!1,nt=d(q,$,k);r!==nt&&(r=nt,l(r.object)),pt=f(b,q,$,tt),pt&&x(b,q,$,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(pt||o)&&(o=!1,M(b,k,$,q),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,k,$){let q=$.wireframe===!0,tt=n[b.id];tt===void 0&&(tt={},n[b.id]=tt);let pt=tt[k.id];pt===void 0&&(pt={},tt[k.id]=pt);let nt=pt[q];return nt===void 0&&(nt=g(c()),pt[q]=nt),nt}function g(b){let k=[],$=[],q=[];for(let tt=0;tt<e;tt++)k[tt]=0,$[tt]=0,q[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:$,attributeDivisors:q,object:b,attributes:{},index:null}}function f(b,k,$,q){let tt=r.attributes,pt=k.attributes,nt=0,Mt=$.getAttributes();for(let ot in Mt)if(Mt[ot].location>=0){let Ct=tt[ot],Ut=pt[ot];if(Ut===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Ut=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Ut=b.instanceColor)),Ct===void 0||Ct.attribute!==Ut||Ut&&Ct.data!==Ut.data)return!0;nt++}return r.attributesNum!==nt||r.index!==q}function x(b,k,$,q){let tt={},pt=k.attributes,nt=0,Mt=$.getAttributes();for(let ot in Mt)if(Mt[ot].location>=0){let Ct=pt[ot];Ct===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor));let Ut={};Ut.attribute=Ct,Ct&&Ct.data&&(Ut.data=Ct.data),tt[ot]=Ut,nt++}r.attributes=tt,r.attributesNum=nt,r.index=q}function v(){let b=r.newAttributes;for(let k=0,$=b.length;k<$;k++)b[k]=0}function m(b){p(b,0)}function p(b,k){let $=r.newAttributes,q=r.enabledAttributes,tt=r.attributeDivisors;$[b]=1,q[b]===0&&(i.enableVertexAttribArray(b),q[b]=1),tt[b]!==k&&(i.vertexAttribDivisor(b,k),tt[b]=k)}function C(){let b=r.newAttributes,k=r.enabledAttributes;for(let $=0,q=k.length;$<q;$++)k[$]!==b[$]&&(i.disableVertexAttribArray($),k[$]=0)}function y(b,k,$,q,tt,pt,nt){nt===!0?i.vertexAttribIPointer(b,k,$,tt,pt):i.vertexAttribPointer(b,k,$,q,tt,pt)}function M(b,k,$,q){v();let tt=q.attributes,pt=$.getAttributes(),nt=k.defaultAttributeValues;for(let Mt in pt){let ot=pt[Mt];if(ot.location>=0){let xt=tt[Mt];if(xt===void 0&&(Mt==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),Mt==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){let Ct=xt.normalized,Ut=xt.itemSize,re=t.get(xt);if(re===void 0)continue;let Wt=re.buffer,ct=re.type,At=re.bytesPerElement,Xt=ct===i.INT||ct===i.UNSIGNED_INT||xt.gpuType===Rl;if(xt.isInterleavedBufferAttribute){let Nt=xt.data,Ht=Nt.stride,ce=xt.offset;if(Nt.isInstancedInterleavedBuffer){for(let ee=0;ee<ot.locationSize;ee++)p(ot.location+ee,Nt.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let ee=0;ee<ot.locationSize;ee++)m(ot.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ee=0;ee<ot.locationSize;ee++)y(ot.location+ee,Ut/ot.locationSize,ct,Ct,Ht*At,(ce+Ut/ot.locationSize*ee)*At,Xt)}else{if(xt.isInstancedBufferAttribute){for(let Nt=0;Nt<ot.locationSize;Nt++)p(ot.location+Nt,xt.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Nt=0;Nt<ot.locationSize;Nt++)m(ot.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Nt=0;Nt<ot.locationSize;Nt++)y(ot.location+Nt,Ut/ot.locationSize,ct,Ct,Ut*At,Ut/ot.locationSize*Nt*At,Xt)}}else if(nt!==void 0){let Ct=nt[Mt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(ot.location,Ct);break;case 3:i.vertexAttrib3fv(ot.location,Ct);break;case 4:i.vertexAttrib4fv(ot.location,Ct);break;default:i.vertexAttrib1fv(ot.location,Ct)}}}}C()}function F(){U();for(let b in n){let k=n[b];for(let $ in k){let q=k[$];for(let tt in q)u(q[tt].object),delete q[tt];delete k[$]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let k=n[b.id];for(let $ in k){let q=k[$];for(let tt in q)u(q[tt].object),delete q[tt];delete k[$]}delete n[b.id]}function L(b){for(let k in n){let $=n[k];if($[b.id]===void 0)continue;let q=$[b.id];for(let tt in q)u(q[tt].object),delete q[tt];delete $[b.id]}}function U(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:C}}function k_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];e.update(f,n,1)}function c(l,u,d,g){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,g,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v]*g[v];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==vi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let U=L===oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Di&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==zi&&!U)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:g,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:F,maxSamples:R}}function G_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Oi,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let f=d.length!==0||g||n!==0||s;return s=g,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,g){e=u(d,g,0)},this.setState=function(d,g,f){let x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let C=r?0:n,y=C*4,M=p.clippingState||null;c.value=M,M=u(x,g,y,f);for(let F=0;F!==y;++F)M[F]=e[F];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,g,f,x){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let p=f+v*4,C=g.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,M=f;y!==v;++y,M+=4)o.copy(d[y]).applyMatrix4(C,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function H_(i){let t=new WeakMap;function e(o,a){return a===so?o.mapping=ar:a===Al&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===so||a===Al)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var uo=4,Kp=[.125,.215,.35,.446,.526,.582],fr=20,yd=new Ea,jp=new xe,Md=null,Sd=0,bd=0,wd=!1,dr=(1+Math.sqrt(5))/2,ho=1/dr,Qp=[new K(-dr,ho,0),new K(dr,ho,0),new K(-ho,0,dr),new K(ho,0,dr),new K(0,dr,-ho),new K(0,dr,ho),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],W_=new K,uh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=W_}=r;Md=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Md,Sd,bd),this._renderer.xr.enabled=wd,t.scissorTest=!1,lh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Md=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),bd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:oo,format:vi,colorSpace:tr,depthBuffer:!1},s=tm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X_(r)),this._blurMaterial=q_(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,yd)}_sceneToCubeUV(t,e,n,s,r){let c=new En(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,g=d.autoClear,f=d.toneMapping;d.getClearColor(jp),d.toneMapping=ls,d.autoClear=!1;let x=new xi({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),v=new Ie(new Rs,x),m=!1,p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,m=!0):(x.color.copy(jp),m=!0);for(let C=0;C<6;C++){let y=C%3;y===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[C],r.y,r.z)):y===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[C]));let M=this._cubeSize;lh(s,y*M,C>2?M:0,M,M),d.setRenderTarget(s),m&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=f,d.autoClear=g,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ar||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;lh(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,yd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Qp[(s-r-1)%Qp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ie(this._lodPlanes[s],l),g=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fr-1),v=r/x,m=isFinite(r)?1+Math.floor(u*v):fr;m>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fr}`);let p=[],C=0;for(let L=0;L<fr;++L){let U=L/v,T=Math.exp(-U*U/2);p.push(T),L===0?C+=T:L<m&&(C+=2*T)}for(let L=0;L<p.length;L++)p[L]=p[L]/C;g.envMap.value=t.texture,g.samples.value=m,g.weights.value=p,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:y}=this;g.dTheta.value=x,g.mipInt.value=y-n;let M=this._sizeLods[s],F=3*M*(s>y-uo?s-y+uo:0),R=4*(this._cubeSize-M);lh(e,F,R,3*M,2*M),c.setRenderTarget(e),c.render(d,yd)}};function X_(i){let t=[],e=[],n=[],s=i,r=i-uo+1+Kp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-uo?c=Kp[o-i+uo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,g=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,x=6,v=3,m=2,p=1,C=new Float32Array(v*x*f),y=new Float32Array(m*x*f),M=new Float32Array(p*x*f);for(let R=0;R<f;R++){let L=R%3*2/3-1,U=R>2?0:-1,T=[L,U,0,L+2/3,U,0,L+2/3,U+1,0,L,U,0,L+2/3,U+1,0,L,U+1,0];C.set(T,v*x*R),y.set(g,m*x*R);let b=[R,R,R,R,R,R];M.set(b,p*x*R)}let F=new Ye;F.setAttribute("position",new Qn(C,v)),F.setAttribute("uv",new Qn(y,m)),F.setAttribute("faceIndex",new Qn(M,p)),t.push(F),s>uo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tm(i,t,e){let n=new ki(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function q_(i,t,e){let n=new Float32Array(fr),s=new K(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zd(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function em(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zd(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function nm(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function zd(){return`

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
	`}function Y_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===so||c===Al,u=c===ar||c===cr;if(l||u){let d=t.get(a),g=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new uh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new uh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Z_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){let s={},r=new WeakMap;function o(d){let g=d.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let f=r.get(g);f&&(t.remove(f),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(d,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(d){let g=d.attributes;for(let f in g)t.update(g[f],i.ARRAY_BUFFER)}function l(d){let g=[],f=d.index,x=d.attributes.position,v=0;if(f!==null){let C=f.array;v=f.version;for(let y=0,M=C.length;y<M;y+=3){let F=C[y+0],R=C[y+1],L=C[y+2];g.push(F,R,R,L,L,F)}}else if(x!==void 0){let C=x.array;v=x.version;for(let y=0,M=C.length/3-1;y<M;y+=3){let F=y+0,R=y+1,L=y+2;g.push(F,R,R,L,L,F)}}else return;let m=new(pd(g)?ia:na)(g,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function u(d){let g=r.get(d);if(g){let f=d.index;f!==null&&g.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function $_(i,t,e){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,f){i.drawElements(n,f,r,g*o),e.update(f,n,1)}function l(g,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,g*o,x),e.update(f,n,x))}function u(g,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function d(g,f,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g.length;p++)l(g[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,g,0,v,0,x);let p=0;for(let C=0;C<x;C++)p+=f[C]*v[C];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function K_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j_(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,g=n.get(a);if(g===void 0||g.count!==d){let T=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",T)};g!==void 0&&g.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],y=0;f===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,F=1;M>t.maxTextureSize&&(F=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*F*4*d),L=new ta(R,M,F,d);L.type=zi,L.needsUpdate=!0;let U=y*4;for(let b=0;b<d;b++){let k=m[b],$=p[b],q=C[b],tt=M*F*4*b;for(let pt=0;pt<k.count;pt++){let nt=pt*U;f===!0&&(s.fromBufferAttribute(k,pt),R[tt+nt+0]=s.x,R[tt+nt+1]=s.y,R[tt+nt+2]=s.z,R[tt+nt+3]=0),x===!0&&(s.fromBufferAttribute($,pt),R[tt+nt+4]=s.x,R[tt+nt+5]=s.y,R[tt+nt+6]=s.z,R[tt+nt+7]=0),v===!0&&(s.fromBufferAttribute(q,pt),R[tt+nt+8]=s.x,R[tt+nt+9]=s.y,R[tt+nt+10]=s.z,R[tt+nt+11]=q.itemSize===4?s.w:1)}}g={count:d,texture:L,size:new Gt(M,F)},n.set(a,g),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Q_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Mm=new In,im=new la(1,1),Sm=new ta,bm=new qc,wm=new ra,sm=[],rm=[],om=new Float32Array(16),am=new Float32Array(9),cm=new Float32Array(4);function po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fh(i,t){let e=rm[t];e===void 0&&(e=new Int32Array(t),rm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;cm.set(n),i.uniformMatrix2fv(this.addr,!1,cm),gn(e,n)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),gn(e,n)}}function ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;om.set(n),i.uniformMatrix4fv(this.addr,!1,om),gn(e,n)}}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(im.compareFunction=dd,r=im):r=Mm,e.setTexture2D(t||r,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bm,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wm,s)}function _v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sm,s)}function vv(i){switch(i){case 5126:return tv;case 35664:return ev;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return hv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}function yv(i,t){i.uniform1fv(this.addr,t)}function Mv(i,t){let e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function Sv(i,t){let e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function bv(i,t){let e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function wv(i,t){let e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ev(i,t){let e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tv(i,t){let e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Av(i,t){i.uniform1iv(this.addr,t)}function Cv(i,t){i.uniform2iv(this.addr,t)}function Rv(i,t){i.uniform3iv(this.addr,t)}function Iv(i,t){i.uniform4iv(this.addr,t)}function Pv(i,t){i.uniform1uiv(this.addr,t)}function Lv(i,t){i.uniform2uiv(this.addr,t)}function Dv(i,t){i.uniform3uiv(this.addr,t)}function zv(i,t){i.uniform4uiv(this.addr,t)}function Uv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Mm,r[o])}function Nv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bm,r[o])}function Fv(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wm,r[o])}function Ov(i,t,e){let n=this.cache,s=t.length,r=fh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sm,r[o])}function Bv(i){switch(i){case 5126:return yv;case 35664:return Mv;case 35665:return Sv;case 35666:return bv;case 35674:return wv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Iv;case 5125:return Pv;case 36294:return Lv;case 36295:return Dv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}var Td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}},Ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bv(e.type)}},Cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ed=/(\w+)(\])?(\[|\.)?/g;function lm(i,t){i.seq.push(t),i.map[t.id]=t}function kv(i,t,e){let n=i.name,s=n.length;for(Ed.lastIndex=0;;){let r=Ed.exec(n),o=Ed.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lm(e,l===void 0?new Td(a,i,t):new Ad(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Cd(a),lm(e,d)),e=d}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vv=37297,Gv=0;function Hv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var um=new Se;function Wv(i){Ne._getMatrix(um,Ne.workingColorSpace,i);let t=`mat3( ${um.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case jo:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hv(i.getShaderSource(t),o)}else return s}function Xv(i,t){let e=Wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qv(i,t){let e;switch(t){case bp:e="Linear";break;case wp:e="Reinhard";break;case Ep:e="Cineon";break;case Tl:e="ACESFilmic";break;case Ap:e="AgX";break;case Cp:e="Neutral";break;case Tp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hh=new K;function Yv(){Ne.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),t=hh.y.toFixed(4),e=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Jv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $v(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function za(i){return i!==""}function fm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(i){return i.replace(Kv,Qv)}var jv=new Map;function Qv(i,t){let e=Ee[t];if(e===void 0){let n=jv.get(t);if(n!==void 0)e=Ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rd(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(i){return i.replace(ty,ey)}function ey(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ny(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function iy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case cr:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function ry(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case Sp:t="ENVMAP_BLENDING_ADD";break}return t}function oy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function ay(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ny(e),l=iy(e),u=sy(e),d=ry(e),g=oy(e),f=Zv(e),x=Jv(r),v=s.createProgram(),m,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(za).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(za).join(`
`),p.length>0&&(p+=`
`)):(m=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),p=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?Ee.tonemapping_pars_fragment:"",e.toneMapping!==ls?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,Xv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(za).join(`
`)),o=Rd(o),o=fm(o,e),o=pm(o,e),a=Rd(a),a=fm(a,e),a=pm(a,e),o=mm(o),a=mm(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=C+m+o,M=C+p+a,F=hm(s,s.VERTEX_SHADER,y),R=hm(s,s.FRAGMENT_SHADER,M);s.attachShader(v,F),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(k){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(v).trim(),q=s.getShaderInfoLog(F).trim(),tt=s.getShaderInfoLog(R).trim(),pt=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(pt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,F,R);else{let Mt=dm(s,F,"vertex"),ot=dm(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+$+`
`+Mt+`
`+ot)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(q===""||tt==="")&&(nt=!1);nt&&(k.diagnostics={runnable:pt,programLog:$,vertexShader:{log:q,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(F),s.deleteShader(R),U=new fo(s,v),T=$v(s,v)}let U;this.getUniforms=function(){return U===void 0&&L(this),U};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Vv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=R,this}var cy=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pd(t),e.set(t,n)),n}},Pd=class{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}};function ly(i,t,e,n,s,r,o){let a=new ea,c=new Id,l=new Set,u=[],d=s.logarithmicDepthBuffer,g=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,b,k,$,q){let tt=$.fog,pt=q.geometry,nt=T.isMeshStandardMaterial?$.environment:null,Mt=(T.isMeshStandardMaterial?e:t).get(T.envMap||nt),ot=Mt&&Mt.mapping===Aa?Mt.image.height:null,xt=x[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));let Ct=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Ut=Ct!==void 0?Ct.length:0,re=0;pt.morphAttributes.position!==void 0&&(re=1),pt.morphAttributes.normal!==void 0&&(re=2),pt.morphAttributes.color!==void 0&&(re=3);let Wt,ct,At,Xt;if(xt){let ye=Xi[xt];Wt=ye.vertexShader,ct=ye.fragmentShader}else Wt=T.vertexShader,ct=T.fragmentShader,c.update(T),At=c.getVertexShaderID(T),Xt=c.getFragmentShaderID(T);let Nt=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),ce=q.isInstancedMesh===!0,ee=q.isBatchedMesh===!0,Te=!!T.map,ze=!!T.matcap,kt=!!Mt,Y=!!T.aoMap,$e=!!T.lightMap,Ae=!!T.bumpMap,we=!!T.normalMap,Zt=!!T.displacementMap,ve=!!T.emissiveMap,Jt=!!T.metalnessMap,fe=!!T.roughnessMap,ne=T.anisotropy>0,B=T.clearcoat>0,E=T.dispersion>0,et=T.iridescence>0,_t=T.sheen>0,vt=T.transmission>0,mt=ne&&!!T.anisotropyMap,jt=B&&!!T.clearcoatMap,Pt=B&&!!T.clearcoatNormalMap,$t=B&&!!T.clearcoatRoughnessMap,qt=et&&!!T.iridescenceMap,wt=et&&!!T.iridescenceThicknessMap,Vt=_t&&!!T.sheenColorMap,oe=_t&&!!T.sheenRoughnessMap,ie=!!T.specularMap,yt=!!T.specularColorMap,H=!!T.specularIntensityMap,Z=vt&&!!T.transmissionMap,Lt=vt&&!!T.thicknessMap,gt=!!T.gradientMap,Yt=!!T.alphaMap,Et=T.alphaTest>0,dt=!!T.alphaHash,Bt=!!T.extensions,ue=ls;T.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ue=i.toneMapping);let Ue={shaderID:xt,shaderType:T.type,shaderName:T.name,vertexShader:Wt,fragmentShader:ct,defines:T.defines,customVertexShaderID:At,customFragmentShaderID:Xt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:ee,batchingColor:ee&&q._colorsTexture!==null,instancing:ce,instancingColor:ce&&q.instanceColor!==null,instancingMorph:ce&&q.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:tr,alphaToCoverage:!!T.alphaToCoverage,map:Te,matcap:ze,envMap:kt,envMapMode:kt&&Mt.mapping,envMapCubeUVHeight:ot,aoMap:Y,lightMap:$e,bumpMap:Ae,normalMap:we,displacementMap:g&&Zt,emissiveMap:ve,normalMapObjectSpace:we&&T.normalMapType===Lp,normalMapTangentSpace:we&&T.normalMapType===ud,metalnessMap:Jt,roughnessMap:fe,anisotropy:ne,anisotropyMap:mt,clearcoat:B,clearcoatMap:jt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:$t,dispersion:E,iridescence:et,iridescenceMap:qt,iridescenceThicknessMap:wt,sheen:_t,sheenColorMap:Vt,sheenRoughnessMap:oe,specularMap:ie,specularColorMap:yt,specularIntensityMap:H,transmission:vt,transmissionMap:Z,thicknessMap:Lt,gradientMap:gt,opaque:T.transparent===!1&&T.blending===js&&T.alphaToCoverage===!1,alphaMap:Yt,alphaTest:Et,alphaHash:dt,combine:T.combine,mapUv:Te&&v(T.map.channel),aoMapUv:Y&&v(T.aoMap.channel),lightMapUv:$e&&v(T.lightMap.channel),bumpMapUv:Ae&&v(T.bumpMap.channel),normalMapUv:we&&v(T.normalMap.channel),displacementMapUv:Zt&&v(T.displacementMap.channel),emissiveMapUv:ve&&v(T.emissiveMap.channel),metalnessMapUv:Jt&&v(T.metalnessMap.channel),roughnessMapUv:fe&&v(T.roughnessMap.channel),anisotropyMapUv:mt&&v(T.anisotropyMap.channel),clearcoatMapUv:jt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:oe&&v(T.sheenRoughnessMap.channel),specularMapUv:ie&&v(T.specularMap.channel),specularColorMapUv:yt&&v(T.specularColorMap.channel),specularIntensityMapUv:H&&v(T.specularIntensityMap.channel),transmissionMapUv:Z&&v(T.transmissionMap.channel),thicknessMapUv:Lt&&v(T.thicknessMap.channel),alphaMapUv:Yt&&v(T.alphaMap.channel),vertexTangents:!!pt.attributes.tangent&&(we||ne),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!pt.attributes.uv&&(Te||Yt),fog:!!tt,useFog:T.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ht,skinning:q.isSkinnedMesh===!0,morphTargets:pt.morphAttributes.position!==void 0,morphNormals:pt.morphAttributes.normal!==void 0,morphColors:pt.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Te&&T.map.isVideoTexture===!0&&Ne.getTransfer(T.map.colorSpace)===Ve,decodeVideoTextureEmissive:ve&&T.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(T.emissiveMap.colorSpace)===Ve,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===on,flipSided:T.side===Gn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Bt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&T.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function p(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let k in T.defines)b.push(k),b.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(C(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function C(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function M(T){let b=x[T.type],k;if(b){let $=Xi[b];k=Xp.clone($.uniforms)}else k=T.uniforms;return k}function F(T,b){let k;for(let $=0,q=u.length;$<q;$++){let tt=u[$];if(tt.cacheKey===b){k=tt,++k.usedTimes;break}}return k===void 0&&(k=new ay(i,b,T,r),u.push(k)),k}function R(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function L(T){c.remove(T)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:F,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:U}}function hy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _m(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,g,f,x,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:g,material:f,groupOrder:x,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=g,p.material=f,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,g,f,x,v,m){let p=o(d,g,f,x,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,g,f,x,v,m){let p=o(d,g,f,x,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,g){e.length>1&&e.sort(d||uy),n.length>1&&n.sort(g||xm),s.length>1&&s.sort(g||xm)}function u(){for(let d=t,g=i.length;d<g;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function dy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new _m,i.set(n,[o])):s>=r.length?(o=new _m,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new xe};break;case"SpotLight":e={position:new K,direction:new K,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){let t=new fy,e=py(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new We,o=new We;function a(l){let u=0,d=0,g=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,x=0,v=0,m=0,p=0,C=0,y=0,M=0,F=0,R=0,L=0;l.sort(gy);for(let T=0,b=l.length;T<b;T++){let k=l[T],$=k.color,q=k.intensity,tt=k.distance,pt=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=$.r*q,d+=$.g*q,g+=$.b*q;else if(k.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(k.sh.coefficients[nt],q);L++}else if(k.isDirectionalLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Mt=k.shadow,ot=e.get(k);ot.shadowIntensity=Mt.intensity,ot.shadowBias=Mt.bias,ot.shadowNormalBias=Mt.normalBias,ot.shadowRadius=Mt.radius,ot.shadowMapSize=Mt.mapSize,n.directionalShadow[f]=ot,n.directionalShadowMap[f]=pt,n.directionalShadowMatrix[f]=k.shadow.matrix,C++}n.directional[f]=nt,f++}else if(k.isSpotLight){let nt=t.get(k);nt.position.setFromMatrixPosition(k.matrixWorld),nt.color.copy($).multiplyScalar(q),nt.distance=tt,nt.coneCos=Math.cos(k.angle),nt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),nt.decay=k.decay,n.spot[v]=nt;let Mt=k.shadow;if(k.map&&(n.spotLightMap[F]=k.map,F++,Mt.updateMatrices(k),k.castShadow&&R++),n.spotLightMatrix[v]=Mt.matrix,k.castShadow){let ot=e.get(k);ot.shadowIntensity=Mt.intensity,ot.shadowBias=Mt.bias,ot.shadowNormalBias=Mt.normalBias,ot.shadowRadius=Mt.radius,ot.shadowMapSize=Mt.mapSize,n.spotShadow[v]=ot,n.spotShadowMap[v]=pt,M++}v++}else if(k.isRectAreaLight){let nt=t.get(k);nt.color.copy($).multiplyScalar(q),nt.halfWidth.set(k.width*.5,0,0),nt.halfHeight.set(0,k.height*.5,0),n.rectArea[m]=nt,m++}else if(k.isPointLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),nt.distance=k.distance,nt.decay=k.decay,k.castShadow){let Mt=k.shadow,ot=e.get(k);ot.shadowIntensity=Mt.intensity,ot.shadowBias=Mt.bias,ot.shadowNormalBias=Mt.normalBias,ot.shadowRadius=Mt.radius,ot.shadowMapSize=Mt.mapSize,ot.shadowCameraNear=Mt.camera.near,ot.shadowCameraFar=Mt.camera.far,n.pointShadow[x]=ot,n.pointShadowMap[x]=pt,n.pointShadowMatrix[x]=k.shadow.matrix,y++}n.point[x]=nt,x++}else if(k.isHemisphereLight){let nt=t.get(k);nt.skyColor.copy(k.color).multiplyScalar(q),nt.groundColor.copy(k.groundColor).multiplyScalar(q),n.hemi[p]=nt,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=g;let U=n.hash;(U.directionalLength!==f||U.pointLength!==x||U.spotLength!==v||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==C||U.numPointShadows!==y||U.numSpotShadows!==M||U.numSpotMaps!==F||U.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+F-R,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,U.directionalLength=f,U.pointLength=x,U.spotLength=v,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=C,U.numPointShadows=y,U.numSpotShadows=M,U.numSpotMaps=F,U.numLightProbes=L,n.version=my++)}function c(l,u){let d=0,g=0,f=0,x=0,v=0,m=u.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){let y=l[p];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let M=n.point[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function vm(i){let t=new xy(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _y(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vm(i),t.set(s,[a])):r>=o.length?(a=new vm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;function My(i,t,e){let n=new jr,s=new Gt,r=new Gt,o=new ke,a=new sl({depthPacking:Pp}),c=new rl,l={},u=e.maxTextureSize,d={[rs]:Gn,[Gn]:rs,[on]:on},g=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:vy,fragmentShader:yy}),f=g.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(x,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let p=this.type;this.render=function(R,L,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),$=i.state;$.setBlending(cs),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let q=p!==Hi&&this.type===Hi,tt=p===Hi&&this.type!==Hi;for(let pt=0,nt=R.length;pt<nt;pt++){let Mt=R[pt],ot=Mt.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",Mt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let xt=ot.getFrameExtents();if(s.multiply(xt),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,ot.mapSize.y=r.y)),ot.map===null||q===!0||tt===!0){let Ut=this.type!==Hi?{minFilter:ti,magFilter:ti}:{};ot.map!==null&&ot.map.dispose(),ot.map=new ki(s.x,s.y,Ut),ot.map.texture.name=Mt.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let Ct=ot.getViewportCount();for(let Ut=0;Ut<Ct;Ut++){let re=ot.getViewport(Ut);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),$.viewport(o),ot.updateMatrices(Mt,Ut),n=ot.getFrustum(),M(L,U,ot.camera,Mt,this.type)}ot.isPointLightShadow!==!0&&this.type===Hi&&C(ot,U),ot.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,b,k)};function C(R,L){let U=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ki(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,U,g,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,U,f,v,null)}function y(R,L,U,T){let b=null,k=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(k!==void 0)b=k;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let $=b.uuid,q=L.uuid,tt=l[$];tt===void 0&&(tt={},l[$]=tt);let pt=tt[q];pt===void 0&&(pt=b.clone(),tt[q]=pt,L.addEventListener("dispose",F)),b=pt}if(b.visible=L.visible,b.wireframe=L.wireframe,T===Hi?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:d[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let $=i.properties.get(b);$.light=U}return b}function M(R,L,U,T,b){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Hi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let q=t.update(R),tt=R.material;if(Array.isArray(tt)){let pt=q.groups;for(let nt=0,Mt=pt.length;nt<Mt;nt++){let ot=pt[nt],xt=tt[ot.materialIndex];if(xt&&xt.visible){let Ct=y(R,xt,T,b);R.onBeforeShadow(i,R,L,U,q,Ct,ot),i.renderBufferDirect(U,null,q,Ct,R,ot),R.onAfterShadow(i,R,L,U,q,Ct,ot)}}}else if(tt.visible){let pt=y(R,tt,T,b);R.onBeforeShadow(i,R,L,U,q,pt,null),i.renderBufferDirect(U,null,q,pt,R,null),R.onAfterShadow(i,R,L,U,q,pt,null)}}let $=R.children;for(let q=0,tt=$.length;q<tt;q++)M($[q],L,U,T,b)}function F(R){R.target.removeEventListener("dispose",F);for(let U in l){let T=l[U],b=R.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Sy={[vl]:yl,[Ml]:wl,[Sl]:El,[Qs]:bl,[yl]:vl,[wl]:Ml,[El]:Sl,[bl]:Qs};function by(i,t){function e(){let Z=!1,Lt=new ke,gt=null,Yt=new ke(0,0,0,0);return{setMask:function(Et){gt!==Et&&!Z&&(i.colorMask(Et,Et,Et,Et),gt=Et)},setLocked:function(Et){Z=Et},setClear:function(Et,dt,Bt,ue,Ue){Ue===!0&&(Et*=ue,dt*=ue,Bt*=ue),Lt.set(Et,dt,Bt,ue),Yt.equals(Lt)===!1&&(i.clearColor(Et,dt,Bt,ue),Yt.copy(Lt))},reset:function(){Z=!1,gt=null,Yt.set(-1,0,0,0)}}}function n(){let Z=!1,Lt=!1,gt=null,Yt=null,Et=null;return{setReversed:function(dt){if(Lt!==dt){let Bt=t.get("EXT_clip_control");dt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Lt=dt;let ue=Et;Et=null,this.setClear(ue)}},getReversed:function(){return Lt},setTest:function(dt){dt?Nt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(dt){gt!==dt&&!Z&&(i.depthMask(dt),gt=dt)},setFunc:function(dt){if(Lt&&(dt=Sy[dt]),Yt!==dt){switch(dt){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Yt=dt}},setLocked:function(dt){Z=dt},setClear:function(dt){Et!==dt&&(Lt&&(dt=1-dt),i.clearDepth(dt),Et=dt)},reset:function(){Z=!1,gt=null,Yt=null,Et=null,Lt=!1}}}function s(){let Z=!1,Lt=null,gt=null,Yt=null,Et=null,dt=null,Bt=null,ue=null,Ue=null;return{setTest:function(ye){Z||(ye?Nt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(ye){Lt!==ye&&!Z&&(i.stencilMask(ye),Lt=ye)},setFunc:function(ye,Qe,ln){(gt!==ye||Yt!==Qe||Et!==ln)&&(i.stencilFunc(ye,Qe,ln),gt=ye,Yt=Qe,Et=ln)},setOp:function(ye,Qe,ln){(dt!==ye||Bt!==Qe||ue!==ln)&&(i.stencilOp(ye,Qe,ln),dt=ye,Bt=Qe,ue=ln)},setLocked:function(ye){Z=ye},setClear:function(ye){Ue!==ye&&(i.clearStencil(ye),Ue=ye)},reset:function(){Z=!1,Lt=null,gt=null,Yt=null,Et=null,dt=null,Bt=null,ue=null,Ue=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},g=new WeakMap,f=[],x=null,v=!1,m=null,p=null,C=null,y=null,M=null,F=null,R=null,L=new xe(0,0,0),U=0,T=!1,b=null,k=null,$=null,q=null,tt=null,pt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,Mt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),nt=Mt>=1):ot.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),nt=Mt>=2);let xt=null,Ct={},Ut=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Wt=new ke().fromArray(Ut),ct=new ke().fromArray(re);function At(Z,Lt,gt,Yt){let Et=new Uint8Array(4),dt=i.createTexture();i.bindTexture(Z,dt),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<gt;Bt++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,Yt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(Lt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return dt}let Xt={};Xt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Nt(i.DEPTH_TEST),o.setFunc(Qs),Ae(!1),we(ju),Nt(i.CULL_FACE),Y(cs);function Nt(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function Ht(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function ce(Z,Lt){return d[Z]!==Lt?(i.bindFramebuffer(Z,Lt),d[Z]=Lt,Z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),Z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function ee(Z,Lt){let gt=f,Yt=!1;if(Z){gt=g.get(Lt),gt===void 0&&(gt=[],g.set(Lt,gt));let Et=Z.textures;if(gt.length!==Et.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=Et.length;dt<Bt;dt++)gt[dt]=i.COLOR_ATTACHMENT0+dt;gt.length=Et.length,Yt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Yt=!0);Yt&&i.drawBuffers(gt)}function Te(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}let ze={[Ts]:i.FUNC_ADD,[sp]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};ze[op]=i.MIN,ze[ap]=i.MAX;let kt={[cp]:i.ZERO,[lp]:i.ONE,[hp]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[gp]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[dp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[kc]:i.ONE_MINUS_SRC_ALPHA,[mp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[xp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[vp]:i.CONSTANT_ALPHA,[yp]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(Z,Lt,gt,Yt,Et,dt,Bt,ue,Ue,ye){if(Z===cs){v===!0&&(Ht(i.BLEND),v=!1);return}if(v===!1&&(Nt(i.BLEND),v=!0),Z!==ip){if(Z!==m||ye!==T){if((p!==Ts||M!==Ts)&&(i.blendEquation(i.FUNC_ADD),p=Ts,M=Ts),ye)switch(Z){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ed:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}C=null,y=null,F=null,R=null,L.set(0,0,0),U=0,m=Z,T=ye}return}Et=Et||Lt,dt=dt||gt,Bt=Bt||Yt,(Lt!==p||Et!==M)&&(i.blendEquationSeparate(ze[Lt],ze[Et]),p=Lt,M=Et),(gt!==C||Yt!==y||dt!==F||Bt!==R)&&(i.blendFuncSeparate(kt[gt],kt[Yt],kt[dt],kt[Bt]),C=gt,y=Yt,F=dt,R=Bt),(ue.equals(L)===!1||Ue!==U)&&(i.blendColor(ue.r,ue.g,ue.b,Ue),L.copy(ue),U=Ue),m=Z,T=!1}function $e(Z,Lt){Z.side===on?Ht(i.CULL_FACE):Nt(i.CULL_FACE);let gt=Z.side===Gn;Lt&&(gt=!gt),Ae(gt),Z.blending===js&&Z.transparent===!1?Y(cs):Y(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Yt=Z.stencilWrite;a.setTest(Yt),Yt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ve(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(Z){b!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),b=Z)}function we(Z){Z!==ep?(Nt(i.CULL_FACE),Z!==k&&(Z===ju?i.cullFace(i.BACK):Z===np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),k=Z}function Zt(Z){Z!==$&&(nt&&i.lineWidth(Z),$=Z)}function ve(Z,Lt,gt){Z?(Nt(i.POLYGON_OFFSET_FILL),(q!==Lt||tt!==gt)&&(i.polygonOffset(Lt,gt),q=Lt,tt=gt)):Ht(i.POLYGON_OFFSET_FILL)}function Jt(Z){Z?Nt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function fe(Z){Z===void 0&&(Z=i.TEXTURE0+pt-1),xt!==Z&&(i.activeTexture(Z),xt=Z)}function ne(Z,Lt,gt){gt===void 0&&(xt===null?gt=i.TEXTURE0+pt-1:gt=xt);let Yt=Ct[gt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Ct[gt]=Yt),(Yt.type!==Z||Yt.texture!==Lt)&&(xt!==gt&&(i.activeTexture(gt),xt=gt),i.bindTexture(Z,Lt||Xt[Z]),Yt.type=Z,Yt.texture=Lt)}function B(){let Z=Ct[xt];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Pt(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function $t(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function qt(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function wt(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Vt(Z){Wt.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),Wt.copy(Z))}function oe(Z){ct.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),ct.copy(Z))}function ie(Z,Lt){let gt=l.get(Lt);gt===void 0&&(gt=new WeakMap,l.set(Lt,gt));let Yt=gt.get(Z);Yt===void 0&&(Yt=i.getUniformBlockIndex(Lt,Z.name),gt.set(Z,Yt))}function yt(Z,Lt){let Yt=l.get(Lt).get(Z);c.get(Lt)!==Yt&&(i.uniformBlockBinding(Lt,Yt,Z.__bindingPointIndex),c.set(Lt,Yt))}function H(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xt=null,Ct={},d={},g=new WeakMap,f=[],x=null,v=!1,m=null,p=null,C=null,y=null,M=null,F=null,R=null,L=new xe(0,0,0),U=0,T=!1,b=null,k=null,$=null,q=null,tt=null,Wt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Nt,disable:Ht,bindFramebuffer:ce,drawBuffers:ee,useProgram:Te,setBlending:Y,setMaterial:$e,setFlipSided:Ae,setCullFace:we,setLineWidth:Zt,setPolygonOffset:ve,setScissorTest:Jt,activeTexture:fe,bindTexture:ne,unbindTexture:B,compressedTexImage2D:E,compressedTexImage3D:et,texImage2D:qt,texImage3D:wt,updateUBOMapping:ie,uniformBlockBinding:yt,texStorage2D:Pt,texStorage3D:$t,texSubImage2D:_t,texSubImage3D:vt,compressedTexSubImage2D:mt,compressedTexSubImage3D:jt,scissor:Vt,viewport:oe,reset:H}}function wy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,d,g=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(B,E){return f?new OffscreenCanvas(B,E):Zr("canvas")}function v(B,E,et){let _t=1,vt=ne(B);if((vt.width>et||vt.height>et)&&(_t=et/Math.max(vt.width,vt.height)),_t<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let mt=Math.floor(_t*vt.width),jt=Math.floor(_t*vt.height);d===void 0&&(d=x(mt,jt));let Pt=E?x(mt,jt):d;return Pt.width=mt,Pt.height=jt,Pt.getContext("2d").drawImage(B,0,0,mt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+mt+"x"+jt+")."),Pt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function C(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(B,E,et,_t,vt=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let mt=E;if(E===i.RED&&(et===i.FLOAT&&(mt=i.R32F),et===i.HALF_FLOAT&&(mt=i.R16F),et===i.UNSIGNED_BYTE&&(mt=i.R8)),E===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(mt=i.R8UI),et===i.UNSIGNED_SHORT&&(mt=i.R16UI),et===i.UNSIGNED_INT&&(mt=i.R32UI),et===i.BYTE&&(mt=i.R8I),et===i.SHORT&&(mt=i.R16I),et===i.INT&&(mt=i.R32I)),E===i.RG&&(et===i.FLOAT&&(mt=i.RG32F),et===i.HALF_FLOAT&&(mt=i.RG16F),et===i.UNSIGNED_BYTE&&(mt=i.RG8)),E===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(mt=i.RG8UI),et===i.UNSIGNED_SHORT&&(mt=i.RG16UI),et===i.UNSIGNED_INT&&(mt=i.RG32UI),et===i.BYTE&&(mt=i.RG8I),et===i.SHORT&&(mt=i.RG16I),et===i.INT&&(mt=i.RG32I)),E===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),et===i.UNSIGNED_INT&&(mt=i.RGB32UI),et===i.BYTE&&(mt=i.RGB8I),et===i.SHORT&&(mt=i.RGB16I),et===i.INT&&(mt=i.RGB32I)),E===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),et===i.UNSIGNED_INT&&(mt=i.RGBA32UI),et===i.BYTE&&(mt=i.RGBA8I),et===i.SHORT&&(mt=i.RGBA16I),et===i.INT&&(mt=i.RGBA32I)),E===i.RGB&&et===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),E===i.RGBA){let jt=vt?jo:Ne.getTransfer(_t);et===i.FLOAT&&(mt=i.RGBA32F),et===i.HALF_FLOAT&&(mt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(mt=jt===Ve?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function M(B,E){let et;return B?E===null||E===zs||E===ao?et=i.DEPTH24_STENCIL8:E===zi?et=i.DEPTH32F_STENCIL8:E===ro&&(et=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===zs||E===ao?et=i.DEPTH_COMPONENT24:E===zi?et=i.DEPTH_COMPONENT32F:E===ro&&(et=i.DEPTH_COMPONENT16),et}function F(B,E){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==ti&&B.minFilter!==Ii?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function R(B){let E=B.target;E.removeEventListener("dispose",R),U(E),E.isVideoTexture&&u.delete(E)}function L(B){let E=B.target;E.removeEventListener("dispose",L),b(E)}function U(B){let E=n.get(B);if(E.__webglInit===void 0)return;let et=B.source,_t=g.get(et);if(_t){let vt=_t[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&T(B),Object.keys(_t).length===0&&g.delete(et)}n.remove(B)}function T(B){let E=n.get(B);i.deleteTexture(E.__webglTexture);let et=B.source,_t=g.get(et);delete _t[E.__cacheKey],o.memory.textures--}function b(B){let E=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let vt=0;vt<E.__webglFramebuffer[_t].length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[_t][vt]);else i.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[_t]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=B.textures;for(let _t=0,vt=et.length;_t<vt;_t++){let mt=n.get(et[_t]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),o.memory.textures--),n.remove(et[_t])}n.remove(B)}let k=0;function $(){k=0}function q(){let B=k;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),k+=1,B}function tt(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function pt(B,E){let et=n.get(B);if(B.isVideoTexture&&Jt(B),B.isRenderTargetTexture===!1&&B.version>0&&et.__version!==B.version){let _t=B.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(et,B,E);return}}e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+E)}function nt(B,E){let et=n.get(B);if(B.version>0&&et.__version!==B.version){Xt(et,B,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+E)}function Mt(B,E){let et=n.get(B);if(B.version>0&&et.__version!==B.version){Xt(et,B,E);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+E)}function ot(B,E){let et=n.get(B);if(B.version>0&&et.__version!==B.version){Nt(et,B,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+E)}let xt={[gi]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},Ct={[ti]:i.NEAREST,[Rp]:i.NEAREST_MIPMAP_NEAREST,[Ca]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Dp]:i.NEVER,[Bp]:i.ALWAYS,[zp]:i.LESS,[dd]:i.LEQUAL,[Up]:i.EQUAL,[Op]:i.GEQUAL,[Np]:i.GREATER,[Fp]:i.NOTEQUAL};function re(B,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ii||E.magFilter===Cl||E.magFilter===Ca||E.magFilter===Wi||E.minFilter===Ii||E.minFilter===Cl||E.minFilter===Ca||E.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,xt[E.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,xt[E.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,xt[E.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Ct[E.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Ct[E.minFilter]),E.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ti||E.minFilter!==Ca&&E.minFilter!==Wi||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(B,E){let et=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",R));let _t=E.source,vt=g.get(_t);vt===void 0&&(vt={},g.set(_t,vt));let mt=tt(E);if(mt!==B.__cacheKey){vt[mt]===void 0&&(vt[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),vt[mt].usedTimes++;let jt=vt[B.__cacheKey];jt!==void 0&&(vt[B.__cacheKey].usedTimes--,jt.usedTimes===0&&T(E)),B.__cacheKey=mt,B.__webglTexture=vt[mt].texture}return et}function ct(B,E,et){return Math.floor(Math.floor(B/et)/E)}function At(B,E,et,_t){let mt=B.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,et,_t,E.data);else{mt.sort((wt,Vt)=>wt.start-Vt.start);let jt=0;for(let wt=1;wt<mt.length;wt++){let Vt=mt[jt],oe=mt[wt],ie=Vt.start+Vt.count,yt=ct(oe.start,E.width,4),H=ct(Vt.start,E.width,4);oe.start<=ie+1&&yt===H&&ct(oe.start+oe.count-1,E.width,4)===yt?Vt.count=Math.max(Vt.count,oe.start+oe.count-Vt.start):(++jt,mt[jt]=oe)}mt.length=jt+1;let Pt=i.getParameter(i.UNPACK_ROW_LENGTH),$t=i.getParameter(i.UNPACK_SKIP_PIXELS),qt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let wt=0,Vt=mt.length;wt<Vt;wt++){let oe=mt[wt],ie=Math.floor(oe.start/4),yt=Math.ceil(oe.count/4),H=ie%E.width,Z=Math.floor(ie/E.width),Lt=yt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,H),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,H,Z,Lt,gt,et,_t,E.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function Xt(B,E,et){let _t=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=i.TEXTURE_3D);let vt=Wt(B,E),mt=E.source;e.bindTexture(_t,B.__webglTexture,i.TEXTURE0+et);let jt=n.get(mt);if(mt.version!==jt.__version||vt===!0){e.activeTexture(i.TEXTURE0+et);let Pt=Ne.getPrimaries(Ne.workingColorSpace),$t=E.colorSpace===hs?null:Ne.getPrimaries(E.colorSpace),qt=E.colorSpace===hs||Pt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let wt=v(E.image,!1,s.maxTextureSize);wt=fe(E,wt);let Vt=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ie=y(E.internalFormat,Vt,oe,E.colorSpace,E.isVideoTexture);re(_t,E);let yt,H=E.mipmaps,Z=E.isVideoTexture!==!0,Lt=jt.__version===void 0||vt===!0,gt=mt.dataReady,Yt=F(E,wt);if(E.isDepthTexture)ie=M(E.format===co,E.type),Lt&&(Z?e.texStorage2D(i.TEXTURE_2D,1,ie,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,ie,wt.width,wt.height,0,Vt,oe,null));else if(E.isDataTexture)if(H.length>0){Z&&Lt&&e.texStorage2D(i.TEXTURE_2D,Yt,ie,H[0].width,H[0].height);for(let Et=0,dt=H.length;Et<dt;Et++)yt=H[Et],Z?gt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,yt.width,yt.height,Vt,oe,yt.data):e.texImage2D(i.TEXTURE_2D,Et,ie,yt.width,yt.height,0,Vt,oe,yt.data);E.generateMipmaps=!1}else Z?(Lt&&e.texStorage2D(i.TEXTURE_2D,Yt,ie,wt.width,wt.height),gt&&At(E,wt,Vt,oe)):e.texImage2D(i.TEXTURE_2D,0,ie,wt.width,wt.height,0,Vt,oe,wt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Z&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,ie,H[0].width,H[0].height,wt.depth);for(let Et=0,dt=H.length;Et<dt;Et++)if(yt=H[Et],E.format!==vi)if(Vt!==null)if(Z){if(gt)if(E.layerUpdates.size>0){let Bt=vd(yt.width,yt.height,E.format,E.type);for(let ue of E.layerUpdates){let Ue=yt.data.subarray(ue*Bt/yt.data.BYTES_PER_ELEMENT,(ue+1)*Bt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,ue,yt.width,yt.height,1,Vt,Ue)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,yt.width,yt.height,wt.depth,Vt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,ie,yt.width,yt.height,wt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,yt.width,yt.height,wt.depth,Vt,oe,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,ie,yt.width,yt.height,wt.depth,0,Vt,oe,yt.data)}else{Z&&Lt&&e.texStorage2D(i.TEXTURE_2D,Yt,ie,H[0].width,H[0].height);for(let Et=0,dt=H.length;Et<dt;Et++)yt=H[Et],E.format!==vi?Vt!==null?Z?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,yt.width,yt.height,Vt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,ie,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?gt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,yt.width,yt.height,Vt,oe,yt.data):e.texImage2D(i.TEXTURE_2D,Et,ie,yt.width,yt.height,0,Vt,oe,yt.data)}else if(E.isDataArrayTexture)if(Z){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,ie,wt.width,wt.height,wt.depth),gt)if(E.layerUpdates.size>0){let Et=vd(wt.width,wt.height,E.format,E.type);for(let dt of E.layerUpdates){let Bt=wt.data.subarray(dt*Et/wt.data.BYTES_PER_ELEMENT,(dt+1)*Et/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,wt.width,wt.height,1,Vt,oe,Bt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Vt,oe,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,wt.width,wt.height,wt.depth,0,Vt,oe,wt.data);else if(E.isData3DTexture)Z?(Lt&&e.texStorage3D(i.TEXTURE_3D,Yt,ie,wt.width,wt.height,wt.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Vt,oe,wt.data)):e.texImage3D(i.TEXTURE_3D,0,ie,wt.width,wt.height,wt.depth,0,Vt,oe,wt.data);else if(E.isFramebufferTexture){if(Lt)if(Z)e.texStorage2D(i.TEXTURE_2D,Yt,ie,wt.width,wt.height);else{let Et=wt.width,dt=wt.height;for(let Bt=0;Bt<Yt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,ie,Et,dt,0,Vt,oe,null),Et>>=1,dt>>=1}}else if(H.length>0){if(Z&&Lt){let Et=ne(H[0]);e.texStorage2D(i.TEXTURE_2D,Yt,ie,Et.width,Et.height)}for(let Et=0,dt=H.length;Et<dt;Et++)yt=H[Et],Z?gt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Vt,oe,yt):e.texImage2D(i.TEXTURE_2D,Et,ie,Vt,oe,yt);E.generateMipmaps=!1}else if(Z){if(Lt){let Et=ne(wt);e.texStorage2D(i.TEXTURE_2D,Yt,ie,Et.width,Et.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,oe,wt)}else e.texImage2D(i.TEXTURE_2D,0,ie,Vt,oe,wt);m(E)&&p(_t),jt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function Nt(B,E,et){if(E.image.length!==6)return;let _t=Wt(B,E),vt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+et);let mt=n.get(vt);if(vt.version!==mt.__version||_t===!0){e.activeTexture(i.TEXTURE0+et);let jt=Ne.getPrimaries(Ne.workingColorSpace),Pt=E.colorSpace===hs?null:Ne.getPrimaries(E.colorSpace),$t=E.colorSpace===hs||jt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let qt=E.isCompressedTexture||E.image[0].isCompressedTexture,wt=E.image[0]&&E.image[0].isDataTexture,Vt=[];for(let dt=0;dt<6;dt++)!qt&&!wt?Vt[dt]=v(E.image[dt],!0,s.maxCubemapSize):Vt[dt]=wt?E.image[dt].image:E.image[dt],Vt[dt]=fe(E,Vt[dt]);let oe=Vt[0],ie=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),H=y(E.internalFormat,ie,yt,E.colorSpace),Z=E.isVideoTexture!==!0,Lt=mt.__version===void 0||_t===!0,gt=vt.dataReady,Yt=F(E,oe);re(i.TEXTURE_CUBE_MAP,E);let Et;if(qt){Z&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,H,oe.width,oe.height);for(let dt=0;dt<6;dt++){Et=Vt[dt].mipmaps;for(let Bt=0;Bt<Et.length;Bt++){let ue=Et[Bt];E.format!==vi?ie!==null?Z?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,ue.width,ue.height,ie,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,H,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,0,0,ue.width,ue.height,ie,yt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt,H,ue.width,ue.height,0,ie,yt,ue.data)}}}else{if(Et=E.mipmaps,Z&&Lt){Et.length>0&&Yt++;let dt=ne(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,H,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(wt){Z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Vt[dt].width,Vt[dt].height,ie,yt,Vt[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,H,Vt[dt].width,Vt[dt].height,0,ie,yt,Vt[dt].data);for(let Bt=0;Bt<Et.length;Bt++){let Ue=Et[Bt].image[dt].image;Z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,Ue.width,Ue.height,ie,yt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,H,Ue.width,Ue.height,0,ie,yt,Ue.data)}}else{Z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ie,yt,Vt[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,H,ie,yt,Vt[dt]);for(let Bt=0;Bt<Et.length;Bt++){let ue=Et[Bt];Z?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,0,0,ie,yt,ue.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Bt+1,H,ie,yt,ue.image[dt])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),mt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function Ht(B,E,et,_t,vt,mt){let jt=r.convert(et.format,et.colorSpace),Pt=r.convert(et.type),$t=y(et.internalFormat,jt,Pt,et.colorSpace),qt=n.get(E),wt=n.get(et);if(wt.__renderTarget=E,!qt.__hasExternalTextures){let Vt=Math.max(1,E.width>>mt),oe=Math.max(1,E.height>>mt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,mt,$t,Vt,oe,E.depth,0,jt,Pt,null):e.texImage2D(vt,mt,$t,Vt,oe,0,jt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,vt,wt.__webglTexture,0,Zt(E)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,vt,wt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(B,E,et){if(i.bindRenderbuffer(i.RENDERBUFFER,B),E.depthBuffer){let _t=E.depthTexture,vt=_t&&_t.isDepthTexture?_t.type:null,mt=M(E.stencilBuffer,vt),jt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=Zt(E);ve(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,mt,E.width,E.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,B)}else{let _t=E.textures;for(let vt=0;vt<_t.length;vt++){let mt=_t[vt],jt=r.convert(mt.format,mt.colorSpace),Pt=r.convert(mt.type),$t=y(mt.internalFormat,jt,Pt,mt.colorSpace),qt=Zt(E);et&&ve(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,$t,E.width,E.height):ve(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,$t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$t,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(B,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=n.get(E.depthTexture);_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),pt(E.depthTexture,0);let vt=_t.__webglTexture,mt=Zt(E);if(E.depthTexture.format===Yr)ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(E.depthTexture.format===co)ve(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Te(B){let E=n.get(B),et=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let _t=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){let vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",vt)};_t.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=_t}if(B.depthTexture&&!E.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");let _t=B.texture.mipmaps;_t&&_t.length>0?ee(E.__webglFramebuffer[0],B):ee(E.__webglFramebuffer,B)}else if(et){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=i.createRenderbuffer(),ce(E.__webglDepthbuffer[_t],B,!1);else{let vt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,mt)}}else{let _t=B.texture.mipmaps;if(_t&&_t.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ce(E.__webglDepthbuffer,B,!1);else{let vt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,mt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(B,E,et){let _t=n.get(B);E!==void 0&&Ht(_t.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Te(B)}function kt(B){let E=B.texture,et=n.get(B),_t=n.get(E);B.addEventListener("dispose",L);let vt=B.textures,mt=B.isWebGLCubeRenderTarget===!0,jt=vt.length>1;if(jt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=E.version,o.memory.textures++),mt){et.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[Pt]=[];for(let $t=0;$t<E.mipmaps.length;$t++)et.__webglFramebuffer[Pt][$t]=i.createFramebuffer()}else et.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)et.__webglFramebuffer[Pt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(jt)for(let Pt=0,$t=vt.length;Pt<$t;Pt++){let qt=n.get(vt[Pt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ve(B)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Pt=0;Pt<vt.length;Pt++){let $t=vt[Pt];et.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[Pt]);let qt=r.convert($t.format,$t.colorSpace),wt=r.convert($t.type),Vt=y($t.internalFormat,qt,wt,$t.colorSpace,B.isXRRenderTarget===!0),oe=Zt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Vt,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,et.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(et.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let $t=0;$t<E.mipmaps.length;$t++)Ht(et.__webglFramebuffer[Pt][$t],B,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,$t);else Ht(et.__webglFramebuffer[Pt],B,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let Pt=0,$t=vt.length;Pt<$t;Pt++){let qt=vt[Pt],wt=n.get(qt);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),re(i.TEXTURE_2D,qt),Ht(et.__webglFramebuffer,B,qt,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Pt=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,_t.__webglTexture),re(Pt,E),E.mipmaps&&E.mipmaps.length>0)for(let $t=0;$t<E.mipmaps.length;$t++)Ht(et.__webglFramebuffer[$t],B,E,i.COLOR_ATTACHMENT0,Pt,$t);else Ht(et.__webglFramebuffer,B,E,i.COLOR_ATTACHMENT0,Pt,0);m(E)&&p(Pt),e.unbindTexture()}B.depthBuffer&&Te(B)}function Y(B){let E=B.textures;for(let et=0,_t=E.length;et<_t;et++){let vt=E[et];if(m(vt)){let mt=C(B),jt=n.get(vt).__webglTexture;e.bindTexture(mt,jt),p(mt),e.unbindTexture()}}}let $e=[],Ae=[];function we(B){if(B.samples>0){if(ve(B)===!1){let E=B.textures,et=B.width,_t=B.height,vt=i.COLOR_BUFFER_BIT,mt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,jt=n.get(B),Pt=E.length>1;if(Pt)for(let qt=0;qt<E.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer);let $t=B.texture.mipmaps;$t&&$t.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let qt=0;qt<E.length;qt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,jt.__webglColorRenderbuffer[qt]);let wt=n.get(E[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,wt,0)}i.blitFramebuffer(0,0,et,_t,0,0,et,_t,vt,i.NEAREST),c===!0&&($e.length=0,Ae.length=0,$e.push(i.COLOR_ATTACHMENT0+qt),B.depthBuffer&&B.resolveDepthBuffer===!1&&($e.push(mt),Ae.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let qt=0;qt<E.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,jt.__webglColorRenderbuffer[qt]);let wt=n.get(E[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let E=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Zt(B){return Math.min(s.maxSamples,B.samples)}function ve(B){let E=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Jt(B){let E=o.render.frame;u.get(B)!==E&&(u.set(B,E),B.update())}function fe(B,E){let et=B.colorSpace,_t=B.format,vt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||et!==tr&&et!==hs&&(Ne.getTransfer(et)===Ve?(_t!==vi||vt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),E}function ne(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=$,this.setTexture2D=pt,this.setTexture2DArray=nt,this.setTexture3D=Mt,this.setTextureCube=ot,this.rebindTextures=ze,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ve}function Ey(i,t){function e(n,s=hs){let r,o=Ne.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===od)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===zs)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===oo)return i.HALF_FLOAT;if(n===ad)return i.ALPHA;if(n===cd)return i.RGB;if(n===vi)return i.RGBA;if(n===Yr)return i.DEPTH_COMPONENT;if(n===co)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===ld)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Ra||n===Ia||n===Pa||n===La)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Vl)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th||n===eh||n===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===th)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nh)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===ih||n===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hd||n===rh||n===oh||n===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends os{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,g=null,f=null,x=null,v=new Ld,m=e.getContextAttributes(),p=null,C=null,y=[],M=[],F=new Gt,R=null,L=new En;L.viewport=new ke;let U=new En;U.viewport=new ke;let T=[L,U],b=new gl,k=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let At=y[ct];return At===void 0&&(At=new $r,y[ct]=At),At.getTargetRaySpace()},this.getControllerGrip=function(ct){let At=y[ct];return At===void 0&&(At=new $r,y[ct]=At),At.getGripSpace()},this.getHand=function(ct){let At=y[ct];return At===void 0&&(At=new $r,y[ct]=At),At.getHandSpace()};function q(ct){let At=M.indexOf(ct.inputSource);if(At===-1)return;let Xt=y[At];Xt!==void 0&&(Xt.update(ct.inputSource,ct.frame,l||o),Xt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function tt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",pt);for(let ct=0;ct<y.length;ct++){let At=M[ct];At!==null&&(M[ct]=null,y[ct].disconnect(At))}k=null,$=null,v.reset(),t.setRenderTarget(p),f=null,g=null,d=null,s=null,C=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return g!==null?g:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",pt),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,Nt=null,Ht=null;m.depth&&(Ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=m.stencil?co:Yr,Nt=m.stencil?ao:zs);let ce={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};d=new XRWebGLBinding(s,e),g=d.createProjectionLayer(ce),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),C=new ki(g.textureWidth,g.textureHeight,{format:vi,type:Di,depthTexture:new la(g.textureWidth,g.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new ki(f.framebufferWidth,f.framebufferHeight,{format:vi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function pt(ct){for(let At=0;At<ct.removed.length;At++){let Xt=ct.removed[At],Nt=M.indexOf(Xt);Nt>=0&&(M[Nt]=null,y[Nt].disconnect(Xt))}for(let At=0;At<ct.added.length;At++){let Xt=ct.added[At],Nt=M.indexOf(Xt);if(Nt===-1){for(let ce=0;ce<y.length;ce++)if(ce>=M.length){M.push(Xt),Nt=ce;break}else if(M[ce]===null){M[ce]=Xt,Nt=ce;break}if(Nt===-1)break}let Ht=y[Nt];Ht&&Ht.connect(Xt)}}let nt=new K,Mt=new K;function ot(ct,At,Xt){nt.setFromMatrixPosition(At.matrixWorld),Mt.setFromMatrixPosition(Xt.matrixWorld);let Nt=nt.distanceTo(Mt),Ht=At.projectionMatrix.elements,ce=Xt.projectionMatrix.elements,ee=Ht[14]/(Ht[10]-1),Te=Ht[14]/(Ht[10]+1),ze=(Ht[9]+1)/Ht[5],kt=(Ht[9]-1)/Ht[5],Y=(Ht[8]-1)/Ht[0],$e=(ce[8]+1)/ce[0],Ae=ee*Y,we=ee*$e,Zt=Nt/(-Y+$e),ve=Zt*-Y;if(At.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(ve),ct.translateZ(Zt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Ht[10]===-1)ct.projectionMatrix.copy(At.projectionMatrix),ct.projectionMatrixInverse.copy(At.projectionMatrixInverse);else{let Jt=ee+Zt,fe=Te+Zt,ne=Ae-ve,B=we+(Nt-ve),E=ze*Te/fe*Jt,et=kt*Te/fe*Jt;ct.projectionMatrix.makePerspective(ne,B,E,et,Jt,fe),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function xt(ct,At){At===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(At.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let At=ct.near,Xt=ct.far;v.texture!==null&&(v.depthNear>0&&(At=v.depthNear),v.depthFar>0&&(Xt=v.depthFar)),b.near=U.near=L.near=At,b.far=U.far=L.far=Xt,(k!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,$=b.far),L.layers.mask=ct.layers.mask|2,U.layers.mask=ct.layers.mask|4,b.layers.mask=L.layers.mask|U.layers.mask;let Nt=ct.parent,Ht=b.cameras;xt(b,Nt);for(let ce=0;ce<Ht.length;ce++)xt(Ht[ce],Nt);Ht.length===2?ot(b,L,U):b.projectionMatrix.copy(L.projectionMatrix),Ct(ct,b,Nt)};function Ct(ct,At,Xt){Xt===null?ct.matrix.copy(At.matrixWorld):(ct.matrix.copy(Xt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(At.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(At.projectionMatrix),ct.projectionMatrixInverse.copy(At.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Hc*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(g===null&&f===null))return c},this.setFoveation=function(ct){c=ct,g!==null&&(g.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Ut=null;function re(ct,At){if(u=At.getViewerPose(l||o),x=At,u!==null){let Xt=u.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let Nt=!1;Xt.length!==b.cameras.length&&(b.cameras.length=0,Nt=!0);for(let ee=0;ee<Xt.length;ee++){let Te=Xt[ee],ze=null;if(f!==null)ze=f.getViewport(Te);else{let Y=d.getViewSubImage(g,Te);ze=Y.viewport,ee===0&&(t.setRenderTargetTextures(C,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(C))}let kt=T[ee];kt===void 0&&(kt=new En,kt.layers.enable(ee),kt.viewport=new ke,T[ee]=kt),kt.matrix.fromArray(Te.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Te.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ze.x,ze.y,ze.width,ze.height),ee===0&&(b.matrix.copy(kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Nt===!0&&b.cameras.push(kt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let ee=d.getDepthInformation(Xt[0]);ee&&ee.isValid&&ee.texture&&v.init(t,ee,s.renderState)}}for(let Xt=0;Xt<y.length;Xt++){let Nt=M[Xt],Ht=y[Xt];Nt!==null&&Ht!==void 0&&Ht.update(Nt,At,l||o)}Ut&&Ut(ct,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),x=null}let Wt=new ym;Wt.setAnimationLoop(re),this.setAnimationLoop=function(ct){Ut=ct},this.dispose=function(){}}},ur=new Pi,Cy=new We;function Ry(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,md(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,C,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),g(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,C,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let C=t.get(p),y=C.envMap,M=C.envMapRotation;y&&(m.envMap.value=y,ur.copy(M),ur.x*=-1,ur.y*=-1,ur.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(ur)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,C,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function g(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let C=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,y){let M=y.program;n.uniformBlockBinding(C,M)}function l(C,y){let M=s[C.id];M===void 0&&(x(C),M=u(C),s[C.id]=M,C.addEventListener("dispose",m));let F=y.program;n.updateUBOMapping(C,F);let R=t.render.frame;r[C.id]!==R&&(g(C),r[C.id]=R)}function u(C){let y=d();C.__bindingPointIndex=y;let M=i.createBuffer(),F=C.__size,R=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,F,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){let y=s[C.id],M=C.uniforms,F=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,L=M.length;R<L;R++){let U=Array.isArray(M[R])?M[R]:[M[R]];for(let T=0,b=U.length;T<b;T++){let k=U[T];if(f(k,R,T,F)===!0){let $=k.__offset,q=Array.isArray(k.value)?k.value:[k.value],tt=0;for(let pt=0;pt<q.length;pt++){let nt=q[pt],Mt=v(nt);typeof nt=="number"||typeof nt=="boolean"?(k.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,$+tt,k.__data)):nt.isMatrix3?(k.__data[0]=nt.elements[0],k.__data[1]=nt.elements[1],k.__data[2]=nt.elements[2],k.__data[3]=0,k.__data[4]=nt.elements[3],k.__data[5]=nt.elements[4],k.__data[6]=nt.elements[5],k.__data[7]=0,k.__data[8]=nt.elements[6],k.__data[9]=nt.elements[7],k.__data[10]=nt.elements[8],k.__data[11]=0):(nt.toArray(k.__data,tt),tt+=Mt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,y,M,F){let R=C.value,L=y+"_"+M;if(F[L]===void 0)return typeof R=="number"||typeof R=="boolean"?F[L]=R:F[L]=R.clone(),!0;{let U=F[L];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return F[L]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function x(C){let y=C.uniforms,M=0,F=16;for(let L=0,U=y.length;L<U;L++){let T=Array.isArray(y[L])?y[L]:[y[L]];for(let b=0,k=T.length;b<k;b++){let $=T[b],q=Array.isArray($.value)?$.value:[$.value];for(let tt=0,pt=q.length;tt<pt;tt++){let nt=q[tt],Mt=v(nt),ot=M%F,xt=ot%Mt.boundary,Ct=ot+xt;M+=xt,Ct!==0&&F-Ct<Mt.storage&&(M+=F-Ct),$.__data=new Float32Array(Mt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=M,M+=Mt.storage}}}let R=M%F;return R>0&&(M+=F-R),C.__size=M,C.__cache={},this}function v(C){let y={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(y.boundary=4,y.storage=4):C.isVector2?(y.boundary=8,y.storage=8):C.isVector3||C.isColor?(y.boundary=16,y.storage=12):C.isVector4?(y.boundary=16,y.storage=16):C.isMatrix3?(y.boundary=48,y.storage=48):C.isMatrix4?(y.boundary=64,y.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),y}function m(C){let y=C.target;y.removeEventListener("dispose",m);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var dh=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,C=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,F=!1;this._outputColorSpace=Ge;let R=0,L=0,U=null,T=-1,b=null,k=new ke,$=new ke,q=null,tt=new xe(0),pt=0,nt=e.width,Mt=e.height,ot=1,xt=null,Ct=null,Ut=new ke(0,0,nt,Mt),re=new ke(0,0,nt,Mt),Wt=!1,ct=new jr,At=!1,Xt=!1,Nt=new We,Ht=new We,ce=new K,ee=new ke,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function kt(){return U===null?ot:1}let Y=n;function $e(w,O){return e.getContext(w,O)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",dt,!1),Y===null){let O="webgl2";if(Y=$e(O,w),Y===null)throw $e(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ae,we,Zt,ve,Jt,fe,ne,B,E,et,_t,vt,mt,jt,Pt,$t,qt,wt,Vt,oe,ie,yt,H,Z;function Lt(){Ae=new Z_(Y),Ae.init(),yt=new Ey(Y,Ae),we=new V_(Y,Ae,t,yt),Zt=new by(Y,Ae),we.reverseDepthBuffer&&g&&Zt.buffers.depth.setReversed(!0),ve=new K_(Y),Jt=new hy,fe=new wy(Y,Ae,Zt,Jt,we,yt,ve),ne=new H_(M),B=new Y_(M),E=new i1(Y),H=new B_(Y,E),et=new J_(Y,E,ve,H),_t=new Q_(Y,et,E,ve),Vt=new j_(Y,we,fe),$t=new G_(Jt),vt=new ly(M,ne,B,Ae,we,H,$t),mt=new Ry(M,Jt),jt=new dy,Pt=new _y(Ae),wt=new O_(M,ne,B,Zt,_t,f,c),qt=new My(M,_t,we),Z=new Iy(Y,ve,we,Zt),oe=new k_(Y,Ae,ve),ie=new $_(Y,Ae,ve),ve.programs=vt.programs,M.capabilities=we,M.extensions=Ae,M.properties=Jt,M.renderLists=jt,M.shadowMap=qt,M.state=Zt,M.info=ve}Lt();let gt=new Dd(M,Y);this.xr=gt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let w=Ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w!==void 0&&(ot=w,this.setSize(nt,Mt,!1))},this.getSize=function(w){return w.set(nt,Mt)},this.setSize=function(w,O,J=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=w,Mt=O,e.width=Math.floor(w*ot),e.height=Math.floor(O*ot),J===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(nt*ot,Mt*ot).floor()},this.setDrawingBufferSize=function(w,O,J){nt=w,Mt=O,ot=J,e.width=Math.floor(w*J),e.height=Math.floor(O*J),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(k)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,O,J,W){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,O,J,W),Zt.viewport(k.copy(Ut).multiplyScalar(ot).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,O,J,W){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,O,J,W),Zt.scissor($.copy(re).multiplyScalar(ot).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){Zt.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){xt=w},this.setTransparentSort=function(w){Ct=w},this.getClearColor=function(w){return w.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,J=!0){let W=0;if(w){let V=!1;if(U!==null){let rt=U.texture.format;V=rt===Ul||rt===zl||rt===Dl}if(V){let rt=U.texture.type,lt=rt===Di||rt===zs||rt===ro||rt===ao||rt===Il||rt===Pl,ut=wt.getClearColor(),ft=wt.getClearAlpha(),Tt=ut.r,It=ut.g,Dt=ut.b;lt?(x[0]=Tt,x[1]=It,x[2]=Dt,x[3]=ft,Y.clearBufferuiv(Y.COLOR,0,x)):(v[0]=Tt,v[1]=It,v[2]=Dt,v[3]=ft,Y.clearBufferiv(Y.COLOR,0,v))}else W|=Y.COLOR_BUFFER_BIT}O&&(W|=Y.DEPTH_BUFFER_BIT),J&&(W|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),wt.dispose(),jt.dispose(),Pt.dispose(),Jt.dispose(),ne.dispose(),B.dispose(),_t.dispose(),H.dispose(),Z.dispose(),vt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Hn),gt.removeEventListener("sessionend",Nn),bn.stop()};function Yt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let w=ve.autoReset,O=qt.enabled,J=qt.autoUpdate,W=qt.needsUpdate,V=qt.type;Lt(),ve.autoReset=w,qt.enabled=O,qt.autoUpdate=J,qt.needsUpdate=W,qt.type=V}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let O=w.target;O.removeEventListener("dispose",Bt),ue(O)}function ue(w){Ue(w),Jt.remove(w)}function Ue(w){let O=Jt.get(w).programs;O!==void 0&&(O.forEach(function(J){vt.releaseProgram(J)}),w.isShaderMaterial&&vt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,J,W,V,rt){O===null&&(O=Te);let lt=V.isMesh&&V.matrixWorld.determinant()<0,ut=G(w,O,J,W,V);Zt.setMaterial(W,lt);let ft=J.index,Tt=1;if(W.wireframe===!0){if(ft=et.getWireframeAttribute(J),ft===void 0)return;Tt=2}let It=J.drawRange,Dt=J.attributes.position,te=It.start*Tt,pe=(It.start+It.count)*Tt;rt!==null&&(te=Math.max(te,rt.start*Tt),pe=Math.min(pe,(rt.start+rt.count)*Tt)),ft!==null?(te=Math.max(te,0),pe=Math.min(pe,ft.count)):Dt!=null&&(te=Math.max(te,0),pe=Math.min(pe,Dt.count));let ae=pe-te;if(ae<0||ae===1/0)return;H.setup(V,W,ut,J,ft);let Kt,me=oe;if(ft!==null&&(Kt=E.get(ft),me=ie,me.setIndex(Kt)),V.isMesh)W.wireframe===!0?(Zt.setLineWidth(W.wireframeLinewidth*kt()),me.setMode(Y.LINES)):me.setMode(Y.TRIANGLES);else if(V.isLine){let Qt=W.linewidth;Qt===void 0&&(Qt=1),Zt.setLineWidth(Qt*kt()),V.isLineSegments?me.setMode(Y.LINES):V.isLineLoop?me.setMode(Y.LINE_LOOP):me.setMode(Y.LINE_STRIP)}else V.isPoints?me.setMode(Y.POINTS):V.isSprite&&me.setMode(Y.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Qt=V._multiDrawStarts,Pe=V._multiDrawCounts,be=V._multiDrawCount,Xn=ft?E.get(ft).bytesPerElement:1,ps=Jt.get(W).currentProgram.getUniforms();for(let Fn=0;Fn<be;Fn++)ps.setValue(Y,"_gl_DrawID",Fn),me.render(Qt[Fn]/Xn,Pe[Fn])}else if(V.isInstancedMesh)me.renderInstances(te,ae,V.count);else if(J.isInstancedBufferGeometry){let Qt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,Qt);me.renderInstances(te,ae,Pe)}else me.render(te,ae)};function ye(w,O,J){w.transparent===!0&&w.side===on&&w.forceSinglePass===!1?(w.side=Gn,w.needsUpdate=!0,ii(w,O,J),w.side=rs,w.needsUpdate=!0,ii(w,O,J),w.side=on):ii(w,O,J)}this.compile=function(w,O,J=null){J===null&&(J=w),p=Pt.get(J),p.init(O),y.push(p),J.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),w!==J&&w.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let W=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let rt=V.material;if(rt)if(Array.isArray(rt))for(let lt=0;lt<rt.length;lt++){let ut=rt[lt];ye(ut,J,V),W.add(ut)}else ye(rt,J,V),W.add(rt)}),p=y.pop(),W},this.compileAsync=function(w,O,J=null){let W=this.compile(w,O,J);return new Promise(V=>{function rt(){if(W.forEach(function(lt){Jt.get(lt).currentProgram.isReady()&&W.delete(lt)}),W.size===0){V(w);return}setTimeout(rt,10)}Ae.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Qe=null;function ln(w){Qe&&Qe(w)}function Hn(){bn.stop()}function Nn(){bn.start()}let bn=new ym;bn.setAnimationLoop(ln),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(w){Qe=w,gt.setAnimationLoop(w),w===null?bn.stop():bn.start()},gt.addEventListener("sessionstart",Hn),gt.addEventListener("sessionend",Nn),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(O),O=gt.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,O,U),p=Pt.get(w,y.length),p.init(O),y.push(p),Ht.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),ct.setFromProjectionMatrix(Ht),Xt=this.localClippingEnabled,At=$t.init(this.clippingPlanes,Xt),m=jt.get(w,C.length),m.init(),C.push(m),gt.enabled===!0&&gt.isPresenting===!0){let rt=M.xr.getDepthSensingMesh();rt!==null&&Yi(rt,O,-1/0,M.sortObjects)}Yi(w,O,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(xt,Ct),ze=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ze&&wt.addToRenderList(m,w),this.info.render.frame++,At===!0&&$t.beginShadows();let J=p.state.shadowsArray;qt.render(J,w,O),At===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,V=m.transmissive;if(p.setupLights(),O.isArrayCamera){let rt=O.cameras;if(V.length>0)for(let lt=0,ut=rt.length;lt<ut;lt++){let ft=rt[lt];Wn(W,V,w,ft)}ze&&wt.render(w);for(let lt=0,ut=rt.length;lt<ut;lt++){let ft=rt[lt];Zi(m,w,ft,ft.viewport)}}else V.length>0&&Wn(W,V,w,O),ze&&wt.render(w),Zi(m,w,O);U!==null&&L===0&&(fe.updateMultisampleRenderTarget(U),fe.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(M,w,O),H.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],At===!0&&$t.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function Yi(w,O,J,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ct.intersectsSprite(w)){W&&ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ht);let lt=_t.update(w),ut=w.material;ut.visible&&m.push(w,lt,ut,J,ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ct.intersectsObject(w))){let lt=_t.update(w),ut=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ee.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ee.copy(lt.boundingSphere.center)),ee.applyMatrix4(w.matrixWorld).applyMatrix4(Ht)),Array.isArray(ut)){let ft=lt.groups;for(let Tt=0,It=ft.length;Tt<It;Tt++){let Dt=ft[Tt],te=ut[Dt.materialIndex];te&&te.visible&&m.push(w,lt,te,J,ee.z,Dt)}}else ut.visible&&m.push(w,lt,ut,J,ee.z,null)}}let rt=w.children;for(let lt=0,ut=rt.length;lt<ut;lt++)Yi(rt[lt],O,J,W)}function Zi(w,O,J,W){let V=w.opaque,rt=w.transmissive,lt=w.transparent;p.setupLightsView(J),At===!0&&$t.setGlobalState(M.clippingPlanes,J),W&&Zt.viewport(k.copy(W)),V.length>0&&di(V,O,J),rt.length>0&&di(rt,O,J),lt.length>0&&di(lt,O,J),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Wn(w,O,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ki(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?oo:Di,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let rt=p.state.transmissionRenderTarget[W.id],lt=W.viewport||k;rt.setSize(lt.z*M.transmissionResolutionScale,lt.w*M.transmissionResolutionScale);let ut=M.getRenderTarget();M.setRenderTarget(rt),M.getClearColor(tt),pt=M.getClearAlpha(),pt<1&&M.setClearColor(16777215,.5),M.clear(),ze&&wt.render(J);let ft=M.toneMapping;M.toneMapping=ls;let Tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),At===!0&&$t.setGlobalState(M.clippingPlanes,W),di(w,J,W),fe.updateMultisampleRenderTarget(rt),fe.updateRenderTargetMipmap(rt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Dt=0,te=O.length;Dt<te;Dt++){let pe=O[Dt],ae=pe.object,Kt=pe.geometry,me=pe.material,Qt=pe.group;if(me.side===on&&ae.layers.test(W.layers)){let Pe=me.side;me.side=Gn,me.needsUpdate=!0,Ni(ae,J,W,Kt,me,Qt),me.side=Pe,me.needsUpdate=!0,It=!0}}It===!0&&(fe.updateMultisampleRenderTarget(rt),fe.updateRenderTargetMipmap(rt))}M.setRenderTarget(ut),M.setClearColor(tt,pt),Tt!==void 0&&(W.viewport=Tt),M.toneMapping=ft}function di(w,O,J){let W=O.isScene===!0?O.overrideMaterial:null;for(let V=0,rt=w.length;V<rt;V++){let lt=w[V],ut=lt.object,ft=lt.geometry,Tt=lt.group,It=lt.material;It.allowOverride===!0&&W!==null&&(It=W),ut.layers.test(J.layers)&&Ni(ut,O,J,ft,It,Tt)}}function Ni(w,O,J,W,V,rt){w.onBeforeRender(M,O,J,W,V,rt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(M,O,J,W,w,rt),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=Gn,V.needsUpdate=!0,M.renderBufferDirect(J,O,W,V,w,rt),V.side=rs,V.needsUpdate=!0,M.renderBufferDirect(J,O,W,V,w,rt),V.side=on):M.renderBufferDirect(J,O,W,V,w,rt),w.onAfterRender(M,O,J,W,V,rt)}function ii(w,O,J){O.isScene!==!0&&(O=Te);let W=Jt.get(w),V=p.state.lights,rt=p.state.shadowsArray,lt=V.state.version,ut=vt.getParameters(w,V.state,rt,O,J),ft=vt.getProgramCacheKey(ut),Tt=W.programs;W.environment=w.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(w.isMeshStandardMaterial?B:ne).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Tt===void 0&&(w.addEventListener("dispose",Bt),Tt=new Map,W.programs=Tt);let It=Tt.get(ft);if(It!==void 0){if(W.currentProgram===It&&W.lightsStateVersion===lt)return N(w,ut),It}else ut.uniforms=vt.getUniforms(w),w.onBeforeCompile(ut,M),It=vt.acquireProgram(ut,ft),Tt.set(ft,It),W.uniforms=ut.uniforms;let Dt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Dt.clippingPlanes=$t.uniform),N(w,ut),W.needsLights=st(w),W.lightsStateVersion=lt,W.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.lightProbe.value=V.state.probe,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.directionalShadowMap.value=V.state.directionalShadowMap,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotShadowMap.value=V.state.spotShadowMap,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMap.value=V.state.pointShadowMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),W.currentProgram=It,W.uniformsList=null,It}function P(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=fo.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function N(w,O){let J=Jt.get(w);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function G(w,O,J,W,V){O.isScene!==!0&&(O=Te),fe.resetTextureUnits();let rt=O.fog,lt=W.isMeshStandardMaterial?O.environment:null,ut=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:tr,ft=(W.isMeshStandardMaterial?B:ne).get(W.envMap||lt),Tt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,It=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!J.morphAttributes.position,te=!!J.morphAttributes.normal,pe=!!J.morphAttributes.color,ae=ls;W.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ae=M.toneMapping);let Kt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,me=Kt!==void 0?Kt.length:0,Qt=Jt.get(W),Pe=p.state.lights;if(At===!0&&(Xt===!0||w!==b)){let nn=w===b&&W.id===T;$t.setState(W,w,nn)}let be=!1;W.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Pe.state.version||Qt.outputColorSpace!==ut||V.isBatchedMesh&&Qt.batching===!1||!V.isBatchedMesh&&Qt.batching===!0||V.isBatchedMesh&&Qt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Qt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Qt.instancing===!1||!V.isInstancedMesh&&Qt.instancing===!0||V.isSkinnedMesh&&Qt.skinning===!1||!V.isSkinnedMesh&&Qt.skinning===!0||V.isInstancedMesh&&Qt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Qt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Qt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Qt.instancingMorph===!1&&V.morphTexture!==null||Qt.envMap!==ft||W.fog===!0&&Qt.fog!==rt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==$t.numPlanes||Qt.numIntersection!==$t.numIntersection)||Qt.vertexAlphas!==Tt||Qt.vertexTangents!==It||Qt.morphTargets!==Dt||Qt.morphNormals!==te||Qt.morphColors!==pe||Qt.toneMapping!==ae||Qt.morphTargetsCount!==me)&&(be=!0):(be=!0,Qt.__version=W.version);let Xn=Qt.currentProgram;be===!0&&(Xn=ii(W,O,V));let ps=!1,Fn=!1,Vs=!1,Xe=Xn.getUniforms(),qn=Qt.uniforms;if(Zt.useProgram(Xn.program)&&(ps=!0,Fn=!0,Vs=!0),W.id!==T&&(T=W.id,Fn=!0),ps||b!==w){Zt.buffers.depth.getReversed()?(Nt.copy(w.projectionMatrix),Gp(Nt),Hp(Nt),Xe.setValue(Y,"projectionMatrix",Nt)):Xe.setValue(Y,"projectionMatrix",w.projectionMatrix),Xe.setValue(Y,"viewMatrix",w.matrixWorldInverse);let Le=Xe.map.cameraPosition;Le!==void 0&&Le.setValue(Y,ce.setFromMatrixPosition(w.matrixWorld)),we.logarithmicDepthBuffer&&Xe.setValue(Y,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Xe.setValue(Y,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Fn=!0,Vs=!0)}if(V.isSkinnedMesh){Xe.setOptional(Y,V,"bindMatrix"),Xe.setOptional(Y,V,"bindMatrixInverse");let nn=V.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Xe.setValue(Y,"boneTexture",nn.boneTexture,fe))}V.isBatchedMesh&&(Xe.setOptional(Y,V,"batchingTexture"),Xe.setValue(Y,"batchingTexture",V._matricesTexture,fe),Xe.setOptional(Y,V,"batchingIdTexture"),Xe.setValue(Y,"batchingIdTexture",V._indirectTexture,fe),Xe.setOptional(Y,V,"batchingColorTexture"),V._colorsTexture!==null&&Xe.setValue(Y,"batchingColorTexture",V._colorsTexture,fe));let Yn=J.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&Vt.update(V,J,Xn),(Fn||Qt.receiveShadow!==V.receiveShadow)&&(Qt.receiveShadow=V.receiveShadow,Xe.setValue(Y,"receiveShadow",V.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(qn.envMap.value=ft,qn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(qn.envMapIntensity.value=O.environmentIntensity),Fn&&(Xe.setValue(Y,"toneMappingExposure",M.toneMappingExposure),Qt.needsLights&&Q(qn,Vs),rt&&W.fog===!0&&mt.refreshFogUniforms(qn,rt),mt.refreshMaterialUniforms(qn,W,ot,Mt,p.state.transmissionRenderTarget[w.id]),fo.upload(Y,P(Qt),qn,fe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(fo.upload(Y,P(Qt),qn,fe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Xe.setValue(Y,"center",V.center),Xe.setValue(Y,"modelViewMatrix",V.modelViewMatrix),Xe.setValue(Y,"normalMatrix",V.normalMatrix),Xe.setValue(Y,"modelMatrix",V.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let nn=W.uniformsGroups;for(let Le=0,bi=nn.length;Le<bi;Le++){let Ji=nn[Le];Z.update(Ji,Xn),Z.bind(Ji,Xn)}}return Xn}function Q(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function st(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,O,J){let W=Jt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Jt.get(w.texture).__webglTexture=O,Jt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let J=Jt.get(w);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0};let at=Y.createFramebuffer();this.setRenderTarget=function(w,O=0,J=0){U=w,R=O,L=J;let W=!0,V=null,rt=!1,lt=!1;if(w){let ft=Jt.get(w);if(ft.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer(Y.FRAMEBUFFER,null),W=!1;else if(ft.__webglFramebuffer===void 0)fe.setupRenderTarget(w);else if(ft.__hasExternalTextures)fe.rebindTextures(w,Jt.get(w.texture).__webglTexture,Jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Dt=w.depthTexture;if(ft.__boundDepthTexture!==Dt){if(Dt!==null&&Jt.has(Dt)&&(w.width!==Dt.image.width||w.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(lt=!0);let It=Jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[O])?V=It[O][J]:V=It[O],rt=!0):w.samples>0&&fe.useMultisampledRTT(w)===!1?V=Jt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[J]:V=It,k.copy(w.viewport),$.copy(w.scissor),q=w.scissorTest}else k.copy(Ut).multiplyScalar(ot).floor(),$.copy(re).multiplyScalar(ot).floor(),q=Wt;if(J!==0&&(V=at),Zt.bindFramebuffer(Y.FRAMEBUFFER,V)&&W&&Zt.drawBuffers(w,V),Zt.viewport(k),Zt.scissor($),Zt.setScissorTest(q),rt){let ft=Jt.get(w.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,J)}else if(lt){let ft=Jt.get(w.texture),Tt=O;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ft.__webglTexture,J,Tt)}else if(w!==null&&J!==0){let ft=Jt.get(w.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ft.__webglTexture,J)}T=-1},this.readRenderTargetPixels=function(w,O,J,W,V,rt,lt,ut=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){Zt.bindFramebuffer(Y.FRAMEBUFFER,ft);try{let Tt=w.textures[ut],It=Tt.format,Dt=Tt.type;if(!we.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&J>=0&&J<=w.height-V&&(w.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ut),Y.readPixels(O,J,W,V,yt.convert(It),yt.convert(Dt),rt))}finally{let Tt=U!==null?Jt.get(U).__webglFramebuffer:null;Zt.bindFramebuffer(Y.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(w,O,J,W,V,rt,lt,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft)if(O>=0&&O<=w.width-W&&J>=0&&J<=w.height-V){Zt.bindFramebuffer(Y.FRAMEBUFFER,ft);let Tt=w.textures[ut],It=Tt.format,Dt=Tt.type;if(!we.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,te),Y.bufferData(Y.PIXEL_PACK_BUFFER,rt.byteLength,Y.STREAM_READ),w.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ut),Y.readPixels(O,J,W,V,yt.convert(It),yt.convert(Dt),0);let pe=U!==null?Jt.get(U).__webglFramebuffer:null;Zt.bindFramebuffer(Y.FRAMEBUFFER,pe);let ae=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Vp(Y,ae,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,te),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,rt),Y.deleteBuffer(te),Y.deleteSync(ae),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,J=0){let W=Math.pow(2,-J),V=Math.floor(w.image.width*W),rt=Math.floor(w.image.height*W),lt=O!==null?O.x:0,ut=O!==null?O.y:0;fe.setTexture2D(w,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,J,0,0,lt,ut,V,rt),Zt.unbindTexture()};let bt=Y.createFramebuffer(),St=Y.createFramebuffer();this.copyTextureToTexture=function(w,O,J=null,W=null,V=0,rt=null){rt===null&&(V!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=V,V=0):rt=0);let lt,ut,ft,Tt,It,Dt,te,pe,ae,Kt=w.isCompressedTexture?w.mipmaps[rt]:w.image;if(J!==null)lt=J.max.x-J.min.x,ut=J.max.y-J.min.y,ft=J.isBox3?J.max.z-J.min.z:1,Tt=J.min.x,It=J.min.y,Dt=J.isBox3?J.min.z:0;else{let Yn=Math.pow(2,-V);lt=Math.floor(Kt.width*Yn),ut=Math.floor(Kt.height*Yn),w.isDataArrayTexture?ft=Kt.depth:w.isData3DTexture?ft=Math.floor(Kt.depth*Yn):ft=1,Tt=0,It=0,Dt=0}W!==null?(te=W.x,pe=W.y,ae=W.z):(te=0,pe=0,ae=0);let me=yt.convert(O.format),Qt=yt.convert(O.type),Pe;O.isData3DTexture?(fe.setTexture3D(O,0),Pe=Y.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(fe.setTexture2DArray(O,0),Pe=Y.TEXTURE_2D_ARRAY):(fe.setTexture2D(O,0),Pe=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,O.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,O.unpackAlignment);let be=Y.getParameter(Y.UNPACK_ROW_LENGTH),Xn=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),ps=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Fn=Y.getParameter(Y.UNPACK_SKIP_ROWS),Vs=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Kt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Kt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Tt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,It),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Dt);let Xe=w.isDataArrayTexture||w.isData3DTexture,qn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Yn=Jt.get(w),nn=Jt.get(O),Le=Jt.get(Yn.__renderTarget),bi=Jt.get(nn.__renderTarget);Zt.bindFramebuffer(Y.READ_FRAMEBUFFER,Le.__webglFramebuffer),Zt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Ji=0;Ji<ft;Ji++)Xe&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Jt.get(w).__webglTexture,V,Dt+Ji),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Jt.get(O).__webglTexture,rt,ae+Ji)),Y.blitFramebuffer(Tt,It,lt,ut,te,pe,lt,ut,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Zt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Jt.has(w)){let Yn=Jt.get(w),nn=Jt.get(O);Zt.bindFramebuffer(Y.READ_FRAMEBUFFER,bt),Zt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,St);for(let Le=0;Le<ft;Le++)Xe?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Yn.__webglTexture,V,Dt+Le):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Yn.__webglTexture,V),qn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,nn.__webglTexture,rt,ae+Le):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,nn.__webglTexture,rt),V!==0?Y.blitFramebuffer(Tt,It,lt,ut,te,pe,lt,ut,Y.COLOR_BUFFER_BIT,Y.NEAREST):qn?Y.copyTexSubImage3D(Pe,rt,te,pe,ae+Le,Tt,It,lt,ut):Y.copyTexSubImage2D(Pe,rt,te,pe,Tt,It,lt,ut);Zt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else qn?w.isDataTexture||w.isData3DTexture?Y.texSubImage3D(Pe,rt,te,pe,ae,lt,ut,ft,me,Qt,Kt.data):O.isCompressedArrayTexture?Y.compressedTexSubImage3D(Pe,rt,te,pe,ae,lt,ut,ft,me,Kt.data):Y.texSubImage3D(Pe,rt,te,pe,ae,lt,ut,ft,me,Qt,Kt):w.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,rt,te,pe,lt,ut,me,Qt,Kt.data):w.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,rt,te,pe,Kt.width,Kt.height,me,Kt.data):Y.texSubImage2D(Y.TEXTURE_2D,rt,te,pe,lt,ut,me,Qt,Kt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,be),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Xn),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,ps),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Fn),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Vs),rt===0&&O.generateMipmaps&&Y.generateMipmap(Pe),Zt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,J=null,W=null,V=0){return er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,J,W,V)},this.initRenderTarget=function(w){Jt.get(w).__webglFramebuffer===void 0&&fe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?fe.setTextureCube(w,0):w.isData3DTexture?fe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?fe.setTexture2DArray(w,0):fe.setTexture2D(w,0),Zt.unbindTexture()},this.resetState=function(){R=0,L=0,U=null,Zt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Py="#38575b",ph="#527875",pr="#cfb286",Us="#e6d3ac",mh="#b77f6d",Ly="#495975";function Ud(i=!1,t=!1){let e=document.createElement("canvas"),n=i?768:512,s=i?256:512;e.width=n,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Ly:Py,r.fillRect(0,0,n,s);let o=(f,x,v=2)=>{r.strokeStyle=x,r.lineWidth=v,r.strokeRect(f,f,n-f*2,s-f*2)};for(let[f,x,v]of[[4,Us,3],[11,pr,5],[19,ph,10],[28,mh,4],[33,Us,1.8],[39,pr,2],[49,Us,1.2]])o(f,x,v);function a(f,x,v,m,p,C=0){r.beginPath(),r.ellipse(f,x,v,m,0,0,Math.PI*2),r.fillStyle=p,r.fill(),C&&(r.strokeStyle=pr,r.lineWidth=C,r.stroke())}function c(f,x,v,m,p){r.save(),r.translate(f,x),r.rotate(v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-m*.88,-m*.85,-m*.69,-m*1.72,0,-m*1.97),r.bezierCurveTo(m*.76,-m*1.67,m*.8,-m*.67,0,0),r.fillStyle=p,r.fill(),r.lineWidth=1.5,r.strokeStyle=pr,r.stroke(),r.beginPath(),r.moveTo(0,-m*.4),r.quadraticCurveTo(m*.13,-m,m*.025,-m*1.65),r.strokeStyle=Us,r.lineWidth=1,r.stroke(),r.restore()}function l(f,x,v){for(let m=0;m<8;m++)c(f,x,m*Math.PI/4,v,[Us,ph,mh,ph][m%4]);for(let m=0;m<6;m++)c(f,x,m*Math.PI/3+.15,v*.63,m%2?mh:pr);a(f,x,v*.24,v*.24,pr,1.7),a(f,x,v*.1,v*.1,Us)}function u(f,x,v,m=1){r.save(),r.translate(f,x),r.rotate(v),r.scale(m,m),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=pr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,ph),c(55,4,2.4,10,mh),c(23,23,2.2,10,Us),r.restore()}let d=(f,x,v,m,p=23)=>{r.beginPath(),r.roundRect(f,x,v,m,[p,p,p,p]),r.strokeStyle=Us,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(i){d(88,56,n-176,s-112,42),u(136,128,-.18,1.7),u(n-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(n-239,136,Math.PI+.72,.92),l(n/2,s/2,36);for(let f of[70,n-70])for(let x of[81,s-81])l(f,x,9.5)}else{d(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let f=0;f<4;f++){let x=f*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let f of[75,437])for(let x of[75,437])l(f,x,12)}for(let f=0;f<11e3;f++){let x=Math.sin(f*51.41+4.2)*9754.012%1,v=Math.sin(f*13.8+9)*5347.58%1;r.fillStyle=f%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*n,Math.abs(v)*s,f%4*.52+.36,f%3*.65+.55)}let g=new kn(e);return g.colorSpace=Ge,g.anisotropy=4,g}function Dy(){let i=[],t=(r,o,a,c)=>i.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,d=c-o,g=Math.hypot(u,d);if(g<5e-4)return;let f=-d/g,x=u/g,v=5,m=(p,C,y)=>{let M=p*2*Math.PI/v;return[C+f*l*Math.cos(M),y+x*l*Math.cos(M),l*Math.sin(M)]};for(let p=0;p<v;p++)t(m(p,r,o),m(p+1,r,o),m(p,a,c),m(p+1,a,c))},n=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};n([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}n(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}n(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];n([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ye;return s.setAttribute("position",new ge(i,3)),s.computeVertexNormals(),s}function Em({box:i,block:t,cyl:e,surface:n,wood:s,stone:r,boxG:o}){let a=Ud(!0),c=Ud(),l=Ud(!1,!0),u=[c,l].map(F=>n("#eadcc4",F,.83,.03,{emissive:"#d6c6ab",emissiveMap:F,emissiveIntensity:.42})),d=n("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=n("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),f=n("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=n("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),v=n("#b7b7a3",r,.9),m=n("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),p=n("#9f826b",s,.86),C=Dy();function y(F,R,L,U,T,b=3.35,{trim:k=!0,steps:$=!0,blush:q=!1}={}){let tt=Math.hypot(L-F,U-R);if(tt<2.1)return;let pt=Math.atan2(R-U,L-F),nt=Math.cos(pt),Mt=Math.sin(pt),ot=(Wt,ct)=>[F+nt*Wt+Mt*ct,R-Mt*Wt+nt*ct],xt=(Wt,ct,At,Xt,Nt,Ht,ce)=>{let[ee,Te]=ot(Wt,At);i(ee,ct,Te,Xt,Nt,Ht,ce,pt)},Ct=Math.max(1,Math.ceil(tt/2.83)),Ut=tt/Ct,re=T*2;for(let Wt=0;Wt<Ct;Wt++){let ct=(Wt+.5)*Ut;xt(ct,b-.032,0,Ut-.062,.053,re-.08,u[Wt%2]),xt(Wt*Ut+.046,b-.13,0,.146,.212,re+.12,x),xt(Wt*Ut+.046,b-.237,0,.093,.037,re+.1,m);for(let At of[-1,1]){let Xt=At*(T-.094),Nt=Math.min(.59,(Ut-.35)*.27);xt(ct,b-.2,Xt,Ut-.17,.225,.07,d);for(let Ht of[-1,1])xt(ct+Ht*(Ut*.5-.176),b-.36,Xt,.103,.38,.2,f),xt(ct+Ht*(Ut*.5-.176),b-.503,Xt,.168,.085,.23,m);if(k)for(let Ht of[-1,0,1]){let[ce,ee]=ot(ct+Ht*Nt,Xt);t(ce,b-.495,ee,Nt*.89,.158,.52,m,pt,C)}}}for(let Wt of[-1,1]){let ct=Wt*(T+.006);xt(tt/2,b-.087,ct,tt-.08,.075,.103,m),xt(tt/2,b-.34,ct,tt-.1,.076,.112,q?g:x),k&&xt(tt/2,b-.598,ct,tt-.16,.053,.088,p)}}function M(F,R,L=3.38,U=!1){i(F,.133,R,.39,.244,.39,v),e(F,(L+.24)*.5,R,.124,L-.24,U?f:g),i(F,L-.16,R,.31,.167,.35,x),i(F,L-.035,R,.39,.085,.42,m)}return{segment:y,column:M}}function Tm({block:i,surface:t,stone:e,wood:n}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,m,p)=>s[x].push(...v,...m,...p),o=(x,v,m,p,C)=>{r(x,v,m,p),r(x,p,m,C)},a=Math.PI*2,c=(x,v,m)=>[Math.cos(v)*x,m,Math.sin(v)*x];function l(x,v,m=6,p=Math.PI/6){for(let C=1;C<v.length;C++)for(let y=0;y<m;y++){let M=y*a/m+p,F=(y+1)*a/m+p,[R,L]=v[C-1],[U,T]=v[C];o(x,c(L,M,R),c(T,M,U),c(L,F,R),c(T,F,U))}for(let[C,[y,M]]of v.entries())if(C===0||C===v.length-1)for(let F=0;F<m;F++){let R=c(M,F*a/m+p,y),L=c(M,(F+1)*a/m+p,y);C===0?r(x,[0,y,0],R,L):r(x,[0,y,0],L,R)}}function u(x,v,m,p,C=5){let y=m.map((k,$)=>k-v[$]),M=Math.hypot(...y);if(M<1e-4)return;for(let k=0;k<3;k++)y[k]/=M;let F=Math.abs(y[1])<.9?[0,1,0]:[1,0,0],R=(k,$)=>[k[1]*$[2]-k[2]*$[1],k[2]*$[0]-k[0]*$[2],k[0]*$[1]-k[1]*$[0]],L=R(y,F),U=Math.hypot(...L);for(let k=0;k<3;k++)L[k]/=U;let T=R(y,L),b=(k,$)=>$.map((q,tt)=>q+p*(L[tt]*Math.cos(k*a/C)+T[tt]*Math.sin(k*a/C)));for(let k=0;k<C;k++)o(x,b(k,v),b(k+1,v),b(k,m),b(k+1,m))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let d=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let p=(C,y)=>{let M=c(d,v,y),F=c(d,m,y),R=M.map((L,U)=>L+(F[U]-L)*C);return R[0]*=1.006,R[2]*=1.006,R};for(let[C,y]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let M=(C+y)/2;u("metal",p(C,2.84),p(M,2.97),.009,4),u("metal",p(M,2.97),p(y,2.84),.009,4),u("metal",p(C,2.84),p(M,2.74),.009,4),u("metal",p(M,2.74),p(y,2.84),.009,4)}for(let[C,y,M]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",p(C,2.24),p(C,M),.009,4),u("metal",p(C,M),p(y,2.24),.009,4);for(let[C,y,M,F]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(M,v,C),c(F,v+.12,y),.049),u("metal",c(M-.014,v,C+.022),c(F-.017,v+.12,y+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,m=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let p=1;p<m.length;p++){let[C,y]=m[p],[M,F]=m[p-1];u("gold",c(M,v,F),c(C,v,y),p<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",n,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},f=Object.entries(s).map(([x,v])=>{let m=new Ye,p=[];for(let C=0;C<v.length;C+=3)p.push(v[C]+v[C+2],v[C+1]);return m.setAttribute("position",new ge(v,3)),m.setAttribute("uv",new ge(p,2)),m.computeVertexNormals(),[m,g[x]]});return(x,v,m=0)=>{for(let[p,C]of f)i(x,m,v,.86,.86,.86,C,0,p)}}function Am({block:i,surface:t,wood:e}){let n={frame:[],gilt:[],pane:[],thread:[]},s=(d,g,f,x,v)=>n[d].push(...g,...f,...x,...x,...f,...v),r=(d,g,f)=>[Math.cos(g)*d,f,Math.sin(g)*d],o=Math.PI*2;function a(d,g,f=6,x=Math.PI/6){for(let v=1;v<g.length;v++)for(let m=0;m<f;m++){let p=m*o/f+x,C=(m+1)*o/f+x,[y,M]=g[v-1],[F,R]=g[v];s(d,r(M,p,y),r(R,p,F),r(M,C,y),r(R,C,F))}}function c(d,g,f,x,v=5){let m=f.map((U,T)=>U-g[T]),p=Math.hypot(...m);if(p<1e-4)return;for(let U=0;U<3;U++)m[U]/=p;let C=Math.abs(m[1])<.9?[0,1,0]:[1,0,0],y=(U,T)=>[U[1]*T[2]-U[2]*T[1],U[2]*T[0]-U[0]*T[2],U[0]*T[1]-U[1]*T[0]],M=y(m,C),F=Math.hypot(...M);for(let U=0;U<3;U++)M[U]/=F;let R=y(m,M),L=(U,T)=>T.map((b,k)=>b+x*(M[k]*Math.cos(U*o/v)+R[k]*Math.sin(U*o/v)));for(let U=0;U<v;U++)s(d,L(U,g),L(U+1,g),L(U,f),L(U+1,f))}for(let d=0;d<5;d++)for(let g=0;g<8;g++){let f=g*o/8,x=(g+1)*o/8,v=m=>[d%2?0:Math.cos(m)*.018,-.028-d*.049+Math.sin(m)*.033,d%2?Math.cos(m)*.018:0];c("frame",v(f),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let d=0;d<6;d++){let g=d*o/6+Math.PI/6,f=(d+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(M,F,R=.324)=>{let L=r(R,g,F),U=r(R,f,F);return L.map((T,b)=>T+(U[b]-T)*M)};for(let[M,F]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(M+F)*.5;c("gilt",x(M,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(F,-.345),.006,4),c("gilt",x(M,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(F,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let M=1;M<v.length;M++)c("gilt",r(v[M-1][0],g,v[M-1][1]),r(v[M][0],g,v[M][1]),.015,5);let[m,p,C]=r(.423,g,-.383),y=M=>[m,M,C];c("thread",y(p),y(-1.04),.007,5),c("gilt",y(-.735),y(-.695),.015,6),c("thread",y(-.891),y(-.73),.022,6),c("gilt",y(-1.022),y(-.985),.015,6),c("thread",y(-1.283),y(-1.015),.023,8);for(let M=0;M<5;M++)c("thread",[m+Math.cos(M*o/5)*.021,-1.272,C+Math.sin(M*o/5)*.021],[m+Math.cos(M*o/5)*.024,-1.309,C+Math.sin(M*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(n).map(([d,g])=>{let f=new Ye,x=[];for(let v=0;v<g.length;v+=3)x.push(g[v]+g[v+2],g[v+1]);return f.setAttribute("position",new ge(g,3)),f.setAttribute("uv",new ge(x,2)),f.computeVertexNormals(),[f,l[d]]});return(d,g,f=3.98)=>{for(let[x,v]of u)i(d,f,g,.89,.89,.89,v,0,x)}}var gh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),yi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var Cm=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Nd=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?gh(t,r,e,o):gh(r,t,o,e)},Fd=Cm.map(i=>({...i,b:Nd(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),Rm=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:gh(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Ua=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=Cm.find(r=>r.id===i);return{...s,t,id:e,label:n,run:Nd(s,t-1.94,t+1.94,3.74,23.74),landing:Nd(s,t-1.94,t+1.94,1.3,3.76)}}),zy=gh(193.25,-426.38,501.5,-423.51),Od={level:8.77,half:1.44,segments:Fd,corners:Rm,stairs:Ua};function us(i,t){for(let e of Fd)if(yi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Ua){if(yi(n,i,t))return 8.77;if(yi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function Im(i,t){return yi(zy,i,t)||Ua.slice(0,2).some(e=>yi(e.run,i,t)||yi(e.landing,i,t))}function Pm(i,t){for(let e of Rm)if(yi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Fd)if(yi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Ua)if(yi(e,i,t)||yi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Bd=(i,t)=>Ua.some(e=>yi(e.run,i,t)||yi(e.landing,i,t));var mo=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Lm=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Uy=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Dm(i,t,e,{wall:n,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:d,rockeries:g,water:f,keypoints:x},v,m){let p=+i.split("-").at(-1),C=i.startsWith("east"),[y,M]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],F=p%2?"w":"e",R=p%2?"e":"w",L=F==="w"?1:-1,U=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,b=M+.4,k=R==="w"?e.x0:e.x1,$={id:i,name:t,b:e,wing:C?"east-palaces":"west-palaces",frontZ:U,backZ:T,entryX:F==="w"?e.x0:e.x1,wx:k,mid:b,theme:Uy[p]};v.push($);let q=e.x1-e.x0;o(i+":main",mo(y-q*.255,e.z0+2.68,y+q*.255,e.z0+8.13),"ladies","s",!0),o(i+":chamber",mo(y+L*q*.13-3.1,e.z1-5,y+L*q*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,b,e.x1,b,[{at:y,half:1.43}],2.19,.42),r(i+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",y,b,"z",1,!1);let tt=[[$.entryX,U],[y,U],[y,b],[y,T],[k,T]];a(tt,1.34,"residence"),a([[y,e.z0+8.14],[y,T]],1.18,"residence");let pt=y-L*q*.3,nt=b-1.44;a([[pt,e.z0+3.7],[pt,nt]],1.35,"ladies",!0),a([[pt,nt],[y,nt]],.98,"residence");let Mt=mo(y-q*.26,b+.94,y-q*.1,U-1.43),ot=mo(y+q*.1,b+.94,y+q*.26,U-1.43);for(let re of[Mt,ot])re.z1-re.z0>.55&&c(re,0);let xt=y+L*q*.3,Ct=b-2.85,Ut=mo(xt-3.3,Ct-2.2,xt+3.3,Ct+2);if(c(Ut,0),m.plots.push({x:xt,z:Ct,kind:p===3?"bamboo":p===1?"rock":p===2||p===5?"pond":p===4?"pavilion":"peony",n:p,wing:$.wing}),p===2||p===5){let re=mo(xt-3.04,Ct-1.84,xt+3.04,Ct+1.57);f.push({id:i+":pond",b:re})}else p===4?d.push({x:xt-2.2,z:Ct,a:xt+2.2,b:Ct,w:1.45,pavilion:!0,carved:!0}):p===1?g.push({x:xt+.7,z:Ct,r:1.32,h:1.27},{x:xt-1.43,z:Ct+.35,r:.61,h:.58}):p===0&&l.push({x:xt+1.8,z:Ct+.68,s:.68});for(let re of[-1,1]){let Wt=y+re*q*.25;m.benches.push({x:Wt,z:e.z1-2,w:1.9,d:.56}),u.push([y+re*2.35,b-1.55],[y+re*2.43,e.z0+8.8])}return x.push({id:i+":forecourt",x:y,z:U},{id:i+":back-garden",x:y,z:T}),$}function zm(i,t,e){let n=i.find(r=>Lm(r.b,t,e));if(!n)return null;let s=e<n.mid;return{id:n.id+(s?":garden":":courtyard"),zone:n.wing,label:n.name+" \xB7 "+(s?n.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Um(i,t,e){if(!t||!i.some(n=>Lm(n.b,t.x,t.z)))return null;for(let n=.25;n<12;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}var xh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),kd=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Nm={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Fm=Object.keys(Nm);function Om(i,t,{hall:e,track:n,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[d,g,f,x]=Nm[i],v=t.x1-t.x0,m=t.z1-t.z0,p=(t.x0+t.x1)*.5,C=(t.z0+t.z1)*.5,y=Math.min(11,m*.21),M=Math.min(23,v*.32),F=t.z0+2.9,R=t.z1-2.9,L=p-v*.27,U=p+v*.27;e(i+":store",xh(L-M*.5,F,L+M*.5,F+y),"service","s",!0),e(i+":work",xh(U-M*.5,R-y,U+M*.5,R),"service","n",!0);let T=[p,t.z1-6.1],b={id:i,b:t,front:d,back:g,x:p,z:C,entry:T};l.push(b),n([[p,t.z0],[p,t.z1]],Math.min(v*.09,3.8),"service"),n([[t.x0,t.z1-Math.min(11,m*.25)],[t.x1,t.z1-Math.min(11,m*.25)]],1.49,"service");for(let[$,q]of[[L,1],[U,-1]]){let tt=$+($<p?-1:1)*M*.42,pt=q===1?F+y+3.3:t.z0+4,nt=q===1?t.z1-12:R-y-3.3;nt-pt>6.1&&(n([[tt,pt],[tt,nt]],1.63,"service",!0),n([[tt,(pt+nt)/2],[p,(pt+nt)/2]],1.37,"service"))}let k=[[L,C+m*.095,f],[U,C-m*.095,x]];for(let[$,q,tt]of k){let pt=xh($-3.05,q-2.02,$+3.05,q+2.02);u.push({kind:tt,x:$,z:q,b:pt}),a.push([$-3.47,q+2.2],[$+3.47,q-2.23])}if(m>45)for(let $ of[-1,1]){let q=p+$*v*.12,tt=t.z0+m*.22;r(xh(q-2.2,tt-2.05,q+2.2,tt+2.05),0),o.push({x:q,z:tt,s:.73})}c.push({id:i+":service-front",x:p,z:t.z1-6.1},{id:i+":service-back",x:p,z:t.z0+6.1})}function Bm(i,t,e){let n=i.find(s=>kd(s.b,t,e));return n?{id:n.id+(e<n.z?":back":":front"),label:e<n.z?n.back:n.front,zone:n.id==="east-service-small"?"east-palaces":n.id}:null}function km(i,t,e){if(!t||!i.some(s=>kd(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let n=i.find(s=>kd(s.b,t.x,t.z));return{...t,x:n.entry[0],z:n.entry[1]}}var _h=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Vm=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],Gm=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],an={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:Vm,side:Gm,portals:[...Vm,...Gm],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:_h(109,522,215,550),inner:_h(115,464,209,514),bridgeLandings:[_h(124,431,200,440.9),_h(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var Hm=[229,432];var Xm={x0:-338,x1:633,z0:-541,z1:638},Fs=([i,t])=>[i-Hm[0],t-Hm[1]],Fe=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),xo=(i,t,e,n)=>Fe(i-229,t-432,e-229,n-432),li=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,Vd=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],Ny=(i,t,e,n,s)=>Fe(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var qm=[Fe(-14,-103,119,24),Fe(108,-32,255,-9),Fe(231,-144,286,-18)],Gd=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],gr=[],vh=[],Fa=[],Ym=[],Ns=[],vo=[],Hd=[],yo=[],Ba=[],xr=[],Si=[],_o=[],Zm=[],yh=[],Mh=[],Ui={},qi=[],ka=[],Wd={plots:[],benches:[]},Sh=[],Xd=[];function yn(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=Ny(o,a,c,l,t);Ns.push(u),s.push(u),n&&_o.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&Zm.push({line:i,kind:e}),s}var Ze=(i,t,e="street",n=!1)=>yn(i.map(Fs),t,e,n);function Na(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Fe(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Fe(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));gr.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function Oa(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return vh.push(c),c}function Mi(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((d,g)=>d.at-g.at))a?Na(c,t,l-u,t,r,o):Na(i,c,i,l-u,r,o),c=l+u;a?Na(c,t,e,t,r,o):Na(i,c,i,n,r,o)}function mr(i,t,e="residence",n="s",s=!0){let[r,o]=Vd(t),a=t.x1-t.x0,c=t.z1-t.z0;Fa.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&Ym.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function go(i,t=3){Hd.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;xr.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Va(i,t,e,n="sn",s="residence"){let r=xo(...e);Ui[i]=t,vo.push({id:i,b:r,style:s});let[o,a]=Vd(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(M,F,R,L,U,T)=>n.includes(M)?(Oa(i+":"+M,t,R,L,U,T,M==="s"),yn(U==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:F,half:1.43}]):[],d=i==="imperial-garden"?162:o,g=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),f=s==="ladies",x=f&&!n.includes("w")?r.z0+10.2:g,v=f&&!n.includes("e")?r.z0+10.2:g,m=()=>u("w",x,r.x0,x,"x",1),p=()=>u("e",v,r.x1,v,"x",-1);if(f&&(n+="we"),Mi(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),Mi(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),Mi(r.x0,r.z0,r.x0,r.z1,m()),Mi(r.x1,r.z0,r.x1,r.z1,p()),f)return Dm(i,t,r,{wall:Na,edge:Mi,gate:Oa,hall:mr,track:yn,lawn:go,trees:xr,lanterns:Si,galleries:_o,rockeries:Mh,water:yo,keypoints:qi},ka,Wd),r;if(Fm.includes(i))return Om(i,r,{hall:mr,track:yn,galleries:_o,lawn:go,trees:xr,lanterns:Si,keypoints:qi},Sh,Xd),r;if(qi.push({id:i,x:o,z:r.z1-4}),s==="garden"||s==="plaza")return r;let C=Math.min(c*.57,45),y=Math.min(l*.25,16);if(mr(i+":main",Fe(o-C/2,r.z0+5,o+C/2,r.z0+5+y),s),c>28&&l>27){let M=Math.min(l*.44,30),F=Math.min(8,c*.17),R=a+1,L=n.includes("w")?4.6:3,U=n.includes("e")?4.6:3;mr(i+":west",Fe(r.x0+L,R-M/2,r.x0+L+F,R+M/2),s,"s",!1),mr(i+":east",Fe(r.x1-U-F,R-M/2,r.x1-U,R+M/2),s,"s",!1)}if(c>38&&l>36)for(let M of[-1,1]){let F=o+M*c*.23,R=Fe(F-c*.105,r.z1-l*.32,F+c*.105,r.z1-4);go(R,3)}return Si.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function Fy(i,t,e=null){yo.push({id:i,b:t,span:e}),e&&(Ba.push({id:i+":bridge",b:e}),Ns.push(e))}function bh(i,t,e,n="sn",s=!1){let r=Va(i,t,e,n,"garden"),[o,a]=Vd(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",d=u?162:o;yn([[d,r.z0],[d,r.z1]],7*.5,"garden");let f=u?o-c*.13:d+(s?-1:1)*c*.22,x=c*.142,v=l*.18,m=Fe(f-x,a-v,f+x,a+v);Fy(i+":pond",m,Fe(m.x0-2,a-1.6,m.x1+2,a+1.6)),yn([[d,a],[f+Math.sign(f-d)*(x+4),a]],1.6,"garden");for(let C of[-1,1]){let y=o+C*c*.24;go(Fe(y-c*.16,r.z0+4,y+c*.16,a-v-2),5),go(Fe(y-c*.16,a+v+2,y+c*.16,r.z1-4),5),Si.push([d+C*4.4,a-l*.32],[d+C*4.4,a+l*.32])}let p=u?d+21:d-(s?-1:1)*c*.22;return yn([[d,a],[p,a]],1.5,"garden"),_o.push({x:p-3,z:a,a:p+3,b:a,w:2.25,pavilion:!0}),r}var Ln=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=xo(Ln-n/2,e-s/2,Ln+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Fe(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:Fe(Ln-229-u,d.z1,Ln-229+u,d.z1+l)},{face:"n",b:Fe(Ln-229-u,d.z0-l,Ln-229+u,d.z0)}];yh.push({id:i,top:d,ramps:g,h:a}),mr(i,o,"royal","s",!1),Fa.at(-1).base=a,Fa.at(-1).monument=!0;let f=xo(Ln-n/2-14,e-s/2-15,Ln+n/2+14,e+s/2+15);vo.push({id:r?"imperial-family":i,b:f,style:"plaza"}),Ui[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,qi.push({id:i,x:Ln-229,z:e+s/2+4-432})}Va("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=gr.length-4;i<gr.length;i++)i>=0&&(gr[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=Fs([Ln,t]);Oa(i,e,n,s,"z",-1,!0),Mi(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),vo.push({id:i,b:xo(Ln-48,t-8,Ln+48,t+8),style:"plaza"}),Ui[i]=e,qi.push({id:i,x:n,z:s+3})}Ze([[Ln,950],[Ln,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])Si.push(Fs([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=Fs([i,t]);xr.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])Si.push(Fs([i,t]));Ze([[Ln,44],[Ln,9]],5.8,"axis");Ze([[280,728],[280,793]],2.45,"gallery",!0);Ze([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])Ze([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])Ze([[35,i],[714,i]],2.6,"cross");Ze([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])Ze([[i,38],[i,916]],2.25,"cross");var Oy=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"se","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"sw","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"sn","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"sw","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"sw","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"sn","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of Oy)Va(...i);var Jm=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let i of Jm)yn(i,2.14,"service-lane");for(let i of Sh)for(let t of vh.filter(e=>e.id.startsWith(i.id+":")&&e.axis==="x")){let e=t.x<i.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;yn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&_o.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var By=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;Va("west-palaces-"+i,By[i],[t,e,t+62,e+35],i%2?"w":"e","ladies")}Ze([[259,166],[259,319]],3.25,"ladies",!0);Ze([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Ze([[259,161],[242,156],[242,112]],1.65,"garden");for(let i of ka.filter(t=>t.wing==="west-palaces"))yn([[i.wx,i.backZ],[i.wx<30?-54:110,i.backZ]],1.32,"residence");var ky=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;Va("east-palaces-"+i,ky[i],[t,e,t+40,e+30],i%2?"w":"e","ladies")}Ze([[521,163],[521,339]],3.4,"east");Ze([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Ze([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let i of ka.filter(t=>t.wing==="east-palaces"))yn([[i.wx,i.backZ],[i.wx<292?234:347,i.backZ]],1.32,"residence");Ze([[521,338],[521,357],[475,357]],2.1,"cross",!0);Ze([[516,171],[516,265]],1.25,"ladies",!0);Ze([[526,273],[526,335]],1.25,"ladies",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])Si.push(Fs([t,i]));bh("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=Fs([i,t]);Mh.push({x:s,z:r,r:e,h:n})}Ze([[331,61],[331,75],[302,75]],1.5,"garden");bh("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);bh("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"sn");bh("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Ze([[391,143],[391,169]],2.75,"garden");Ze([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Ze([[665,245],[665,278]],2.15,"garden",!0);Ze([[101,451],[101,466]],2.25,"garden",!0);Ze([[159,414],[169,414],[169,501],[152,501]],2.1,"garden");Ze([[581,417],[607,417],[607,475]],2.25,"cross",!0);var Vy=xo(42,875,711,892);yo.push({id:"bridges",b:Vy});for(let i of[362,376.5,391,405.5,420]){let t=i===391?3.72:2.8,e=xo(i-t,872,i+t,895);Ba.push({id:"golden-water-"+i,b:e,axis:"z"}),Ns.push(e)}Ze([[31,870],[721,870]],2.6,"riverbank");Ze([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=Fs([t,e]),o=Oa(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,i==="south-gate"&&Object.assign(o,an.fronts[1],{monument:"umen"}),qi.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}Mi(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Mi(-222,521,an.base.x0,521,[],8.7,4.2);Mi(an.base.x1,521,517,521,[],8.7,4.2);function $m(...i){let t=gr.length;Mi(...i);for(let e of gr.slice(t))e.umen=!0}$m(an.base.x0,521,an.base.x1,521,an.fronts.map(i=>({at:i.x,half:1.43})),8.77,an.base.d);for(let i of an.side)$m(i.x,an.wing.z0,i.x,an.wing.z1,[{at:i.z,half:1.43}],8.77,an.wing.d);for(let i of[...an.fronts.filter(t=>t.id!=="south-gate"),...an.side]){let t=Oa(i.id,i.label,i.x,i.z,i.axis,i.axis==="x"?i.x<162?-1:1:-1,!0);t.monument="umen",qi.push({id:i.id,x:i.x,z:i.axis==="z"?i.z-8:i.z})}Ns.push(an.apron,an.inner,...an.bridgeLandings);for(let i of an.bridgeXs){yn([[i,429],[i,443]],1.35,"ceremonial"),yn([[i,460],[i,475]],1.35,"ceremonial");for(let t of[-1,1])Si.push([i+t*3.14,439.3],[i+t*3.14,463.6])}vo.push({id:"umen-court",b:an.inner,style:"plaza"},{id:"umen-approach",b:an.apron,style:"plaza"});Ui["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ui["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Mi(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Mi(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])mr("wall-tower",Fe(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])yo.push({id:"moat",b:Fe(i,t,e,n)});var Gy=Fe(-305,-508,600,605),Km=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];yn(Km,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Fe(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Fe(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Fe(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Fe(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Ba.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),Ns.push(r),yn([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Fe(n-10,s-5,n+10,s+5):Fe(n-5,s-10,n+5,s+10);Ns.push(a);for(let c of[-1,1]){let l=c*4.4;Si.push(o==="z"?[n+l,s-2]:[n-2,s+l]),Si.push(o==="z"?[n+l,s+2]:[n+2,s+l])}qi.push({id:"embankment-"+i,x:n,z:s})}var jm=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of jm){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,d=t===n?t<0?-5:5:0;xr.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])go(Fe(i,t,e,n),5);for(let i of Gd)yn(i.line,1.34,i.id.startsWith("waiting")?"ladies":"original",!0);Ui.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ui["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of Od.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);qi.push({id:s,x:o,z:a}),yn([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),Si.push(r(-3.52,26.5),r(3.52,26.5))}Ui.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ui["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var Qm=gr.filter(i=>!i.remove),Wm=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,Hy=Gd.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Fe(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Fe(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),Wy=Qm.map(i=>i.area).concat(Fa.map(i=>i.b),Xd.map(i=>i.b),Wd.benches.map(({x:i,z:t,w:e,d:n})=>Fe(i-e/2,t-n/2,i+e/2,t+n/2)),Mh.map(({x:i,z:t,r:e})=>Fe(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function wh(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var Xy=wh(Wy),qy=wh(Ns),Yy=wh(vo.map(i=>({...i.b,zone:i}))),Zy=wh(xr.map(i=>({...Fe(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),t0=Gy;function Eh(i,t,e=!1,n){let s=n!==!1&&Pm(i,t);if(s)return e?!0:s;if(!li(t0,i,t)||Xy(i,t).some(f=>li(f,i,t,.14)))return null;for(let f of yh){let x=f.top;if(!li(x,i,t,.23))continue;if((i<x.x0+.37||i>x.x1-.37||t<x.z0+.37||t>x.z1-.37)&&!f.ramps.some(m=>li(m.b,i,t,.51)))return null}let r=Hy.some(f=>li(f,i,t));if(!r&&qm.some(f=>li(f,i,t))||Zy(i,t).some(({t:f})=>Math.hypot(f.x-i,f.z-t)<.38))return null;let o=Ba.find(f=>li(f.b,i,t));if(!o&&yo.some(f=>li(f.b,i,t,.22)))return null;if(e)return!0;let a=Yy(i,t).find(f=>li(f,i,t))?.zone;if(o?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(o)return{id:o.id.startsWith("golden-")?"bridges":a?.id??"grounds",zone:o.id.startsWith("golden-")?"bridges":Wm(a?.id??"grounds"),label:o.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let c=zm(ka,i,t)||Bm(Sh,i,t);if(c)return{...c,surface:Hd.some(f=>li(f,i,t))?"grass":"stone"};let l=vh.find(f=>Math.hypot(f.x-i,f.z-t)<8),u=Math.min(i+222,517-i,t+425,521-t)<16,d=i<-222||i>517||t<-425||t>521,g=a?.id??(d?"embankment":l?.id.includes("-gate")?l.id:t>467&&Math.abs(i-162)<58?"south-gate":u?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:g,zone:g.startsWith("umen-")?"south-gate":Wm(g==="east-avenue"?"east-palaces":g),label:Ui[g]??l?.label??(g==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":r?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:qy(i,t).some(f=>li(f,i,t))||a?.style==="plaza"?"stone":"grass"}}function e0(i,t,e){let n=e===!1?null:us(i,t);if(n!==null)return n;for(let s of yh){if(li(s.top,i,t))return s.h;for(let r of s.ramps)if(li(r.b,i,t)){let o=(t-r.b.z0)/(r.b.z1-r.b.z0);return s.h*(r.face==="s"?1-o:o)}}return 0}var Ce={umen:an,patrol:Od,ladies:ka,ladiesDecor:Wd,service:Sh,serviceProps:Xd,serviceLanes:Jm,terraces:yh,rockeries:Mh,reserves:qm,thresholds:Gd,playable:t0,borderWater:jm,outerWalk:Km,paths:Ns,courts:vo,lawns:Hd,water:yo,bridges:Ba,walls:Qm,gates:vh,halls:Fa,doors:Ym,trees:xr,lanterns:Si,galleries:_o,branches:Zm,keypoints:qi,labels:Ui};function Ga(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,g=null;for(let f=1;f<=s.length;f++){let x=(s[f-1]+s[f])/2,v=f<s.length&&i.some(m=>a(x,d,m))&&!t.some(m=>a(x,d,m));v&&g===null&&(g=s[f-1]),!v&&g!==null&&(o.push({x0:g,x1:s[f-1],z0:l,z1:u}),g=null)}}return o}function n0(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:g,door:f,streetLamp:x,galleryLamp:v,ladiesStyle:m,guardModel:p,red:C,plinth:y,pavingMat:M,scene:F,addGardenPondLife:R,fullTrees:L,rockShape:U}=i,T=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),b=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),k=M,$=r("#aa9f89",o,.89),q=r("#d0c3a6",o,.86),tt=r("#874e42",o,.96),pt=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),nt=r("#bb674a",a,.76),Mt=r("#534731",o,.86),ot=r("#8e7042",a,.72),xt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Ct=r("#8f7045",o,.84),Ut=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),re=r("#2d2424",a,.96),Wt=r("#674d3d",a,.92),ct=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),At=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Xt=r("#4d4438",a,1),Nt=["#455c45","#54684c","#69765a","#747851"].map(P=>r(P,null,1)),Ht=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ce=(P,N,G,Q)=>{let st=[],at=[];for(let bt of Ga(P,N)){let St=st.length/3;st.push(bt.x0,G,bt.z0,bt.x0,G,bt.z1,bt.x1,G,bt.z0,bt.x1,G,bt.z1),at.push(St,St+1,St+2,St+1,St+3,St+2)}st.length&&s(st,at,Q)},ee=Ce.water.map(P=>P.b),Te=Ce.paths.concat(Ce.courts.filter(P=>P.style!=="garden").map(P=>P.b)),ze=Ga(Te,[...Ce.reserves,...ee,...Ce.lawns]);ce(ze,[],-.008,k),ce(Ce.thresholds.flatMap(P=>P.line.slice(1).map(([N,G],Q)=>{let[st,at]=P.line[Q];return{x0:Math.min(N,st)-(N===st?1.31:0),x1:Math.max(N,st)+(N===st?1.31:0),z0:Math.min(G,at)-(G===at?1.31:0),z1:Math.max(G,at)+(G===at?1.31:0)}})),[],.001,k),ce(Ce.lawns,Ce.reserves,-.017,b),ce([Xm],[...Ce.reserves,...ee],-.057,T);let kt=(P,N,G,Q,st,at,bt,St)=>{let w=Math.hypot(G-P,Q-N);w>.005&&t((P+G)/2,bt+st/2,(N+Q)/2,w,st,at,St,Math.atan2(N-Q,G-P))};function Y(P){let N=P.h>5,G=P.h,Q=P.d;if(kt(P.x,P.z,P.a,P.b,G-.5,Q,.02,tt),kt(P.x,P.z,P.a,P.b,N?1.16:.65,Q+.18,.02,$),kt(P.x,P.z,P.a,P.b,.13,Q+.26,G-.61,Wt),kt(P.x,P.z,P.a,P.b,N?.38:.19,Q+.49,G-.45,Mt),N){let st=Math.max(1,Math.ceil(Math.hypot(P.a-P.x,P.b-P.z)/18));for(let at=0;at<st;at++){let bt=(at+.52)/st,St=P.x+(P.a-P.x)*bt,w=P.z+(P.b-P.z)*bt;t(St,G-.16,w,.94,.33,.94,tt)}}}for(let P of Ce.walls)P.umen||Y(P);let $e=Ce.reserves,Ae=[...new Set($e.flatMap(P=>[P.x0,P.x1]))].sort((P,N)=>P-N),we=[...new Set($e.flatMap(P=>[P.z0,P.z1]))].sort((P,N)=>P-N),Zt=(P,N)=>$e.some(G=>P>G.x0&&P<G.x1&&N>G.z0&&N<G.z1);function ve(P,N,G,Q){let st=[];for(let{line:bt}of Ce.thresholds)for(let St=1;St<bt.length;St++){let[w,O]=bt[St-1],[J,W]=bt[St];Q&&w===J&&Math.min(O,W)<=P&&Math.max(O,W)>=P&&st.push(w),!Q&&O===W&&Math.min(w,J)<=P&&Math.max(w,J)>=P&&st.push(O)}let at=N;for(let bt of st.filter(St=>St>N-1.6&&St<G+1.6).sort((St,w)=>St-w)){let St=Math.min(G,bt-1.72);St>at&&(Q?kt(at,P,St,P,2.4,.51,0,tt):kt(P,at,P,St,2.4,.51,0,tt)),at=Math.max(at,bt+1.72)}G>at&&(Q?(kt(at,P,G,P,2.4,.51,0,tt),kt(at,P,G,P,.17,.73,2.42,Mt)):(kt(P,at,P,G,2.4,.51,0,tt),kt(P,at,P,G,.17,.73,2.42,Mt)))}for(let P of Ae)for(let N=1;N<we.length;N++){let G=we[N-1],Q=we[N],st=(G+Q)/2;Zt(P-.01,st)!==Zt(P+.01,st)&&ve(P,G,Q,!1)}for(let P of we)for(let N=1;N<Ae.length;N++){let G=Ae[N-1],Q=Ae[N],st=(G+Q)/2;Zt(st,P-.01)!==Zt(st,P+.01)&&ve(P,G,Q,!0)}function Jt(P,N,G,Q,st,at,bt,St=0,w=!1){let O=Q*.5;for(let J of[-1,1]){let W=O+.67,V=O*.44,rt=(Kt,me)=>[P+Math.sin(St)*J*Kt,me,N+Math.cos(St)*J*Kt],[lt,ut,ft]=rt((W+V)/2,st+at*.26),[Tt,It,Dt]=rt(V/2,st+at*.76);e(lt,ut,ft,G+1.6,.24,Math.hypot(W-V,at*.52)+.08,bt,St,u,J*Math.atan2(at*.52,W-V)),e(Tt,It,Dt,G+.98,.24,Math.hypot(V,at*.48)+.09,bt,St,u,J*Math.atan2(at*.48,V));let[te,pe,ae]=rt(W-.03,st+.045);if(t(te,pe,ae,G+1.63,.18,.17,ot,St),w){let Kt=Math.max(8,Math.min(96,Math.ceil(G/1.05)));for(let me=0;me<Kt;me++){let Qt=(me+.5-Kt/2)*(G+.7)/Kt,Pe=Math.cos(St)*Qt,be=-Math.sin(St)*Qt;e(lt+Pe,ut+.13,ft+be,.055,.04,Math.hypot(W-V,at*.52),Ct,St,u,J*Math.atan2(at*.52,W-V)),e(Tt+Pe,st+at*.76+.13,Dt+be,.055,.04,Math.hypot(V,at*.48),Ct,St,u,J*Math.atan2(at*.48,V))}}for(let Kt of[-1,1]){let me=te+Kt*(G+.98)*.5*Math.cos(St),Qt=ae-Kt*(G+.98)*.5*Math.sin(St);e(me,st+.225,Qt,.52,.22,.33,ot,St,u,0,.24*Kt)}}t(P,st+at+.12,N,G+1.12,.24,.25,ot,St)}function fe(P,N,G,Q,st){kt(P,N,G,Q,.16,.28,st+.71,q),kt(P,N,G,Q,.14,.27,st+.1,$);let at=Math.max(1,Math.ceil(Math.hypot(G-P,Q-N)/3.2));for(let bt=0;bt<=at;bt++){let St=bt/at,w=P+(G-P)*St,O=N+(Q-N)*St;t(w,st+.43,O,.21,.84,.21,q),t(w,st+.88,O,.28,.14,.28,$)}}for(let P of Ce.terraces){let{top:N,h:G,ramps:Q}=P,st=(N.x0+N.x1)/2,at=(N.z0+N.z1)/2,bt=N.x1-N.x0,St=N.z1-N.z0;for(let w=0;w<3;w++){let O=(2-w)*.32;t(st,(w+.5)*G/3,at,bt+O,G/3-.016,St+O,w===1?q:$)}ce([N],[],G+.012,k);for(let w of[N.x0+.14,N.x1-.14])fe(w,N.z0+.12,w,N.z1-.12,G);for(let{face:w,b:O}of Q){let J=w==="s"?N.z1-.13:N.z0+.13;fe(N.x0+.13,J,O.x0-.15,J,G),fe(O.x1+.15,J,N.x1-.13,J,G);let W=O.z1-O.z0,V=Math.ceil(G/.155);for(let lt=0;lt<V;lt++){let ut=(lt+.5)/V,ft=(lt+1)*G/V,Tt=w==="s"?O.z1-ut*W:O.z0+ut*W;t(st,ft/2,Tt,O.x1-O.x0,ft,W/V-.014,q)}for(let lt of[O.x0+.09,O.x1-.09]){let ut=(w==="s"?1:-1)*Math.atan2(G,W);e(lt,G/2+.63,(O.z0+O.z1)/2,.23,.17,Math.hypot(G,W),q,0,u,ut);for(let ft=0;ft<5;ft++){let Tt=ft/5,It=w==="s"?O.z1-Tt*W:O.z0+Tt*W;t(lt,Tt*G+.29,It,.21,.6,.21,$)}}let rt=w==="s"?O.z1+1.5:O.z0-1.5;p([st,rt,w==="s"?0:Math.PI,1],-1),p([st,rt,w==="s"?0:Math.PI,1],1)}}let{level:ne,segments:B,stairs:E,corners:et}=Ce.patrol,_t=r("#a78369",o,.91),vt=r("#b7a08a",o,.82),mt=(P,N,G,Q,st,at=.31)=>kt(P,N,G,Q,.128,at,st,vt),jt=(P,N,G)=>P.axis==="x"?[N,P.wall+P.inward*G]:[P.wall+P.inward*G,N],Pt=(P,N,G,Q)=>t((P.x0+P.x1)*.5,N,(P.z0+P.z1)*.5,P.x1-P.x0,G,P.z1-P.z0,Q),$t=(P,N,G,Q,st=!1)=>{if(G-N<.08)return;let at=jt(P,N,Q),bt=jt(P,G,Q);kt(...at,...bt,st?.68:.76,st?.44:.35,ne,tt),mt(...at,...bt,ne+(st?.68:.76),st?.57:.43)};for(let P of B){let{lo:N,hi:G,b:Q}=P;Pt(Q,ne-.12,.237,_t),$t(P,N-1.58,G+1.58,-1.55,!0);for(let at=N+1.8;at<G-.6;at+=3.05){let[bt,St]=jt(P,at,-1.55),w=P.axis==="x";t(bt,ne+.91,St,w?1.26:.51,.46,w?.51:1.26,tt),t(bt,ne+1.16,St,w?1.35:.6,.105,w?.6:1.35,vt)}let st=N+1.56;for(let at of E.filter(bt=>bt.wall===P.wall&&bt.axis===P.axis).sort((bt,St)=>bt.t-St.t))$t(P,st,at.t-2.13,1.55),st=at.t+2.13;$t(P,st,G-1.56,1.55);for(let at=N+11;at<G-6;at+=29){let[bt,St]=jt(P,at,1.53);x(bt,St,ne)}}ce(B.map(P=>P.b),[],ne+.012,k);for(let P of E){let{t:N,axis:G,inward:Q,run:st,landing:at}=P,bt=(ft,Tt)=>jt(P,N+ft,Tt),St=G==="x";Pt(at,ne/2-.022,ne,tt),ce([at],[...B.map(ft=>ft.b)],ne+.012,k);let w=58,O=20/w,J=ne/w;for(let ft=0;ft<w;ft++){let Tt=J*(ft+1),It=23.74-(ft+.5)*O,[Dt,te]=bt(0,It),[pe,ae]=bt(0,It+O*.4);t(Dt,Tt*.5-.041,te,St?4.25:O-.004,Tt+.08,St?O-.004:4.25,_t),t(pe,Tt-.022,ae,St?4.255:.059,.059,St?.059:4.255,vt)}for(let ft of[-2.08,2.08]){let[Tt,It]=bt(ft,13.74),Dt=Math.atan2(ne,20)*Q,te=St?0:Math.PI/2;e(Tt,ne*.5+.39,It,.39,.73,Math.hypot(20,ne)+.12,tt,te,u,Dt),e(Tt,ne*.5+.78,It,.5,.13,Math.hypot(20,ne)+.12,vt,te,u,Dt);let pe=bt(ft,1.31),ae=bt(ft,3.75);kt(...pe,...ae,.76,.37,ne,tt),mt(...pe,...ae,ne+.76,.47);for(let[Kt,me]of[[23.78,0],[3.74,ne]]){let[Qt,Pe]=bt(ft,Kt);t(Qt,me+.54,Pe,.6,1.07,.59,q),t(Qt,me+1.102,Pe,.7,.136,.69,vt)}}let[W,V]=bt(0,25.25),rt=St?Q>0?0:Math.PI:Q>0?Math.PI/2:-Math.PI/2;p([W,V,rt,1],-1),p([W,V,rt,1],1);let[lt,ut]=bt(0,27.5);ce([{x0:lt-(St?5:3.75),z0:ut-(St?3.75:5),x1:lt+(St?5:3.75),z1:ut+(St?3.75:5)}],[],.018,k)}for(let{x:P,z:N}of et){for(let G of[-2.11,2.11])for(let Q of[-2.11,2.11])t(P+G,ne+.22,N+Q,.66,.42,.66,q),n(P+G,ne+1.85,N+Q,.21,3.37,nt);t(P,ne+3.46,N,5.25,.25,5.25,ot),Jt(P,N,5.98,5.52,ne+3.65,1.33,Ut,0,!0),Jt(P,N,4,3.76,ne+4.9,1.21,Ut,Math.PI/2)}for(let P of Ce.halls){let{x:N,z:G,w:Q,d:st,kind:at}=P,bt=at==="royal",St=at==="tower",w=at==="ladies",O=P.base||0,J=O+(bt?1.05:St?3.5:w?.43:.32);if(St){t(N,3.36,G,Q,6.73,st,tt),t(N,.45,G,Q+.32,.91,st+.32,$);continue}let W=P.monument?9.8:bt?5.1:St?5:3.34;t(N,(J+O)*.5-.04,G,Q+1.56,J-O,st+1.55,$),t(N,J+W*.5,G,Q-.95,W,st-.95,pt);let V=Math.min(15,Math.max(3,Math.floor(Q/(P.monument?8:bt?5.5:3.5)))|1);for(let rt of[-1,1]){let lt=G+rt*st*.497,ut=(Q-.8)/V;for(let ft=0;ft<=V;ft++){let Tt=N+(ft-V*.5)*ut;if(n(Tt,J+W*.49,lt,bt?.25:.14,W,nt),t(Tt,J+.16,lt,.52,.31,.52,q),ft===V)continue;let It=Tt+ut*.5;t(It,J+W*.56,lt-rt*.1,ut-.47,W*.59,.16,Wt);for(let Dt of[-.25,.25])t(It+ut*Dt,J+W*.56,lt-rt*.194,.057,W*.56,.045,nt);(P.monument||w)&&ft%2===0&&(t(It,J+W*.2,lt-rt*.055,ut-.28,.1,.08,q),t(It,J+W*.86,lt-rt*.035,ut-.24,.23,.24,ot));for(let Dt of[.28,.58,.82])t(It,J+W*Dt,lt-rt*.205,ut-.39,.064,.045,nt)}t(N,J+W-.09,lt,Q+.42,.23,.27,ot)}if(P.monument)for(let rt of[-1,1]){let lt=G+rt*(st*.5+.15),ut=J+W-.52;t(N,ut,lt,Q+.3,.39,.45,ct),t(N,ut+.22,lt,Q+.36,.088,.47,ot);for(let ft=0;ft<V;ft++){let Tt=N+(ft-(V-1)*.5)*Q/V;t(Tt,ut-.24,lt,.52,.33,.62,ot);for(let It of[-.26,0,.26])t(Tt+It,ut+.03,lt+.31*rt,.075,.22,.11,ct);ft%2===0&&(n(Tt,ut-.87,lt+rt*.29,.14,.56,ot),t(Tt,ut-1.11,lt+rt*.29,.4,.48,.39,At))}}if(Jt(N,G,Q,st,J+W+.12,P.monument?4.4:bt?2.45:1.55,bt||St?Ut:w?ct:Mt,0,!!P.monument||w),bt||St){let rt=J+W+(P.monument?4.78:bt?1.87:1.27);P.monument&&t(N,rt-.92,G,Q*.78,1.85,st*.68,pt),Jt(N,G,Q*.82,st*(P.monument?.72:.62),rt,bt?3.25:1.64,Ut,0,!!P.monument)}if(bt)for(let rt=0;rt<4;rt++)t(N,O+.105+rt*.198,G+st/2+1.4-rt*.26,Math.min(Q*.31,23),.24+rt*.15,.36,q)}for(let P of Ce.galleries){let{x:N,z:G,a:Q,b:st,w:at,pavilion:bt,carved:St}=P,w=Math.hypot(Q-N,st-G);if(w<2.2)continue;let O=Math.atan2(G-st,Q-N),J=(Q+N)/2,W=(st+G)/2;Jt(J,W,w,bt?5.3:at*2+.15,3.54,bt?1.14:.68,St?ct:Mt,O),t(J,3.43,W,w+.04,.16,at*2+.37,xt,O),St&&m.segment(N,G,Q,st,at,3.35,{blush:N%2>1});for(let rt of[-1,1]){let lt=(at+.11)*rt;t(J+Math.sin(O)*lt,3.31,W+Math.cos(O)*lt,w+.23,.17,.22,nt,O)}let V=Math.max(1,Math.ceil(w/(bt?2.8:5.7)));for(let rt=0;rt<=V;rt++){let lt=(rt+.07)/(V+.14),ut=N+(Q-N)*lt,ft=G+(st-G)*lt;if(St||t(ut,3.32,ft,.17,.21,at*2+.38,ot,O),rt%2===0&&rt!==V){let Tt=1.77/w;v(ut+(Q-N)*Tt,ft+(st-G)*Tt,3.35)}for(let Tt of[-1,1]){let It=(at+.11)*Tt,Dt=N+(Q-N)*lt+Math.sin(O)*It,te=G+(st-G)*lt+Math.cos(O)*It;St?m.column(Dt,te,3.39,G<-175):(n(Dt,1.73,te,.112,3.4,nt),t(Dt,.15,te,.32,.28,.32,$))}}}let qt=Ce.umen,wt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Vt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),oe=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),ie=r("#c59756",a,.69);for(let P of Ce.walls.filter(N=>N.umen))kt(P.x,P.z,P.a,P.b,8.52,P.d,0,wt),kt(P.x,P.z,P.a,P.b,.64,P.d+.3,-.025,$),kt(P.x,P.z,P.a,P.b,.115,P.d+.32,.62,q),kt(P.x,P.z,P.a,P.b,.34,P.d+.4,8.43,vt);for(let P of qt.portals){let N=P.axis==="z",G=N?qt.base.d:qt.wing.d,Q=1.43,st=3.54,at=18,bt=[],St=[],w=[],O=(W,V,rt)=>[P.x+(N?W:rt),V,P.z+(N?rt:W)],J=(W,V,rt=!1)=>{let lt=bt.length/3;for(let ut of W)bt.push(...ut),w.push(ut[N?0:2]/4.24,(rt?ut[N?2:0]:ut[1])/4.24);St.push(...V?[lt,lt+2,lt+1,lt+1,lt+2,lt+3]:[lt,lt+1,lt+2,lt+1,lt+3,lt+2])};for(let W=0;W<at;W++){let V=-Q*Math.cos(Math.PI*W/at),rt=-Q*Math.cos(Math.PI*(W+1)/at),lt=st+Math.sqrt(Math.max(0,Q*Q-V*V)),ut=st+Math.sqrt(Math.max(0,Q*Q-rt*rt)),ft=G*.5;for(let Tt of[-1,1])J([O(V,lt,Tt*ft),O(rt,ut,Tt*ft),O(V,8.77,Tt*ft),O(rt,8.77,Tt*ft)],Tt<0===N);J([O(V,lt,-ft),O(rt,ut,-ft),O(V,lt,ft),O(rt,ut,ft)],!N,!0)}s(bt,St,wt,w);for(let W of[-1,1]){let V=W*(G*.5+.011);for(let ut of[-1,1]){let ft=P.x+(N?ut*1.57:V),Tt=P.z+(N?V:ut*1.57);t(ft,1.8,Tt,.28,3.54,N?.23:.33,Vt),t(ft,3.51,Tt,.39,.19,.39,q)}for(let ut=0;ut<15;ut++){let ft=(ut+.5)*Math.PI/15,Tt=Q+.16,It=Tt*Math.cos(ft),Dt=st+Tt*Math.sin(ft),te=P.x+(N?It:V),pe=P.z+(N?V:It);e(te,Dt,pe,.312,.329,.205,ut===7?q:Vt,N?0:-Math.PI/2,u,0,ft)}let rt=P.z+(N?V*1.027:0),lt=P.x+(N?0:V*1.03);for(let ut of[-2.4,2.4])t(lt+(N?ut:0),3.49,rt+(N?0:ut),.35,.48,.35,At),t(lt+(N?ut:0),3.77,rt+(N?0:ut),.46,.079,.46,ot)}f([P.x,P.z,N?0:Math.PI/2],{outer:!0,open:!0})}function yt(P,N,G,Q,st,at=0,bt=!1){let St=(J,W)=>[P+Math.cos(at)*J+Math.sin(at)*W,N-Math.sin(at)*J+Math.cos(at)*W],w=bt?11:5,O=bt?5.3:3.85;t(P,st+.1,N,G+.7,.21,Q+.55,$,at),t(P,st+O+.035,N,G+.57,.21,Q+.52,xt,at);for(let J of[-1,1])for(let W=0;W<=w;W++){let V=(W/w-.5)*G,[rt,lt]=St(V,J*Q*.44);n(rt,st+O*.5,lt,bt?.21:.16,O,oe),t(rt,st+.17,lt,.66,.29,.66,q,at);let ut=J*Q*.453;if(W===0)for(let[ft,Tt]of[[O-.22,ct],[O+.105,ie],[O+.28,ot]]){let[It,Dt]=St(0,ut);t(It,st+ft,Dt,G+.47,.135,.32,Tt,at)}for(let ft of[-.22,.22]){let[Tt,It]=St(V+ft,J*(Q*.45+.09));t(Tt,st+O-.38,It,.185,.34,.52,ct,at)}if(W%2===1&&W!==w||!bt&&W===2){let[ft,Tt]=St(V+.77,J*Q*.44);t(ft,st+O-1.11,Tt,.32,.49,.32,At,at),t(ft,st+O-.815,Tt,.37,.09,.38,ot,at)}}if(Jt(P,N,G,Q,st+O+.31,bt?2.36:1.55,Ut,at,!0),bt){t(P,st+O+1.66,N,G*.82,1.68,Q*.66,pt,at),Jt(P,N,G*.88,Q*.73,st+O+2.42,2.19,Ut,at,!0);let[J,W]=St(0,Q*.47);t(J,st+O-.52,W,4,.83,.31,ct,at),t(J,st+O-.52,W+.17,3.44,.52,.06,ie,at)}}yt(162,521,48.8,12.42,8.79,0,!0);for(let P of[122,202])yt(P,528,19.5,6.45,8.77,Math.PI/2),yt(P,543,12.1,10.48,8.77,0),Jt(P,543,10.2,8.8,14.4,1.8,Ut,Math.PI/2,!0);let H=qt.apron;for(let[P,N,G,Q]of[[H.x0,529,H.x0,H.z1],[H.x1,529,H.x1,H.z1],[H.x0,H.z1,159.55,H.z1],[164.45,H.z1,H.x1,H.z1]])kt(P,N,G,Q,.56,.47,-.29,$);for(let P of[442.3,460.7]){let N=124;for(let G of qt.bridgeXs){let Q=G===162?4.04:3.1;G-Q>N&&fe(N,P,G-Q,P,.015),N=G+Q}fe(N,P,200,P,.015)}for(let P of[473,484,495,505])for(let N of[132.2,191.8])x(N,P);for(let P of Ce.gates){if(P.monument==="umen")continue;let N=P.axis==="x"?Math.PI/2:0;if(g(P.x,P.z,N,P.connected,{id:P.id,label:P.label,requires:P.requires||[]}),P.id==="taihe-gate"||P.id==="inner-gate"){t(P.x,4.52,P.z,23.5,.27,5.6,ot),Jt(P.x,P.z,22.9,5,4.68,1.85,Ut);for(let G of[-9,-5,5,9])n(P.x+G,2.24,P.z-1.48,.18,4.43,nt),t(P.x+G,3.55,P.z-1.5,.38,.48,.37,At)}if(P.perimeter){let G=P.axis==="x",Q=G?13:15;Jt(P.x,P.z,Q,7.2,12.25,2.1,Ut,N),t(P.x,7.699,P.z,G?5.55:Q-.9,2.1,G?Q-.9:5.55,pt);for(let st of[-1,1])for(let at of[-1,1]){let bt=P.x+(G?at*2.83:st*5.28),St=P.z+(G?st*5.28:at*2.83);n(bt,ne+1.71,St,.22,3.45,nt)}}}for(let{x:P,z:N,face:G}of Ce.doors)p([P,N+(G==="s"?.42:-.42),G==="s"?0:Math.PI,1],1);let Z=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],Lt=r("#586745",null,.94),gt=r("#76625a",o,.9);function Yt(P,N,G,Q){n(P,G*.5,N,.026,G,Lt);for(let st=0;st<5;st++){let at=st*Math.PI*.4;e(P+Math.cos(at)*Q*.45,G+Math.sin(at)*Q*.2,N+Math.sin(at)*Q*.45,Q*.49,Q*.39,Q*.47,Z[st%3],at,U,.19,.11)}e(P,G,N,Q*.26,Q*.24,Q*.27,q,0,U)}for(let P of Ce.ladiesDecor.benches){let{x:N,z:G,w:Q,d:st}=P;t(N,.49,G,Q,.16,st+.18,q);for(let at of[-1,1])t(N+at*(Q*.5-.34),.231,G,.43,.45,st,$)}for(let{x:P,z:N,kind:G,n:Q}of Ce.ladiesDecor.plots){if(G==="bamboo")for(let st=0;st<14;st++){let at=2.399*st,bt=.21+1.63*Math.sqrt(st/14),St=P+Math.cos(at)*bt,w=N+Math.sin(at)*bt*.77,O=1.86+st%5*.24;n(St,O*.5,w,.038,O,Lt);for(let J=0;J<4;J++){let W=at+J*1.73,V=O*(.51+.115*J);e(St+Math.cos(W)*.21,V,w+Math.sin(W)*.21,.56,.052,.18,Lt,W,U,.12,.19)}}else if(G==="peony"||G==="pavilion")for(let st=0;st<10;st++){let at=2.399*st,bt=.45+.21*st,St=P+Math.cos(at)*bt,w=N+Math.sin(at)*bt*.67;e(St,.24,w,.47,.45,.39,Lt,at,U),Yt(St,w,.52+st%3*.07,.23)}if(G!=="pond")for(let st of[-1,1]){let at=P+st*2.85,bt=N+1.93;n(at,.24,bt,.29,.45,gt),n(at,.45,bt,.34,.11,$),Yt(at,bt,.79,.27)}}for(let[P,N]of Ce.rockeries.entries()){let G=P%3===0?q:$;e(N.x,N.h*.42,N.z,N.r,N.h,N.r*.82,G,P*1.12,U,.19,.15);for(let Q=0;Q<3;Q++){let st=P+Q*2.39,at=N.r*(Q*.16+.32);e(N.x+Math.cos(st)*N.r*.48,N.h*(.19+Q*.105),N.z+Math.sin(st)*N.r*.42,at,N.h*(.47+Q*.055),at*.77,G,st,U,.17,-.28)}}for(let[P,N]of Ce.trees.entries())if(L.push([N.x,N.z,4.35*N.s+P%5*.24,P]),P%4===0)for(let G=0;G<3;G++){let Q=G*2.39+P,st=.37+G*.29;e(N.x+Math.cos(Q)*1.24,.15+st*.21,N.z+Math.sin(Q)*1.24,st,.29+st*.3,st*.82,$,Q,U,.19,.12)}for(let[P,N]of Ce.lanterns)x(P,N);let Et=r("#99704f",a,.88),dt=r("#624634",a,.93),Bt=r("#95654b",o,.9),ue=r("#6c796d",o,.82),Ue=r("#9a8b69",null,.94),ye=r("#665747",null,.92);function Qe(P,N,G,Q=.84,st=.6,at=.53){t(P,G+at/2,N,Q,at,st,Et);for(let bt of[-1,1])t(P+bt*Q*.383,G+at*.51,N,.09,at+.04,st+.045,dt),t(P,G+at+.018,N+bt*st*.37,Q+.04,.047,.096,dt);for(let bt of[-1,0,1])t(P+bt*Q*.21,G+at*.52,N+st*.501,.014,at*.92,.012,dt)}function ln(P,N,G=1,Q=Bt){let st=[.64,.81,.95,1,.95,.77,.48,.52];for(let at=0;at<st.length;at++)n(P,G*(.064+at*.113),N,st[at]*.32*G,.124*G,at===st.length-1?dt:Q);n(P,G*.876,N,.122*G,.025,Wt)}function Hn(P,N,G,Q=.76){e(P,Q*.38,N,Q,Q*.8,Q*.8,Ue,G,U,.1,.11),n(P,Q*.71,N,.146*Q,.11,ye)}function Nn(P,N,G,Q){t(P,.52,N,G,.16,Q,bn);for(let st of[-1,1])t(P+st*(G*.5-.24),.232,N,.23,.47,Q*.79,dt)}let bn=r("#77543d",a,.81);function Yi(P,N){t(P,.6,N,2.1,.19,1.18,Et),t(P,.45,N,.34,.19,1.68,dt);for(let G of[-1,1]){let Q=N+G*.75;n(P,.44,Q,.49,.14,dt,"z"),n(P,.44,Q+G*.08,.37,.075,Et,"z");for(let st=0;st<6;st++)e(P,.44,Q+G*.13,.065,.66,.067,dt,0,u,0,st*Math.PI/6);n(P,.44,Q+G*.15,.107,.081,ie,"z"),t(P+.93,.69,N+G*.34,2.85,.075,.09,dt)}Qe(P-.62,N,.71,.64,.56,.47)}for(let{kind:P,x:N,z:G}of Ce.serviceProps)if(P==="cargo"||P==="food"){Qe(N-1.42,G-.59,0,1.17,.82,.62),Qe(N-.21,G-.52,0,.98,.79,.51),Qe(N-1.45,G-.59,.62,.75,.66,.47);for(let Q=0;Q<3;Q++)Hn(N+Q*.56,G+.55,Q*.71,.81-.07*Q);P==="food"&&(ln(N+1.6,G-.61,.91,ue),ln(N+2.25,G-.47,.65),Hn(N+1.6,G+.57,1.32,.68))}else if(P==="jar"){let Q=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let st=0;st<Q.length;st++){let[at,bt,St]=Q[st];ln(N+at,G+bt,St,st%3?Bt:ue)}for(let st of[-2.27,2.24])Qe(N+st,G+.65,0,.64,.61,.41)}else if(P==="cart")Yi(N,G),Hn(N-1.68,G+.71,.81,.79),Hn(N-2.27,G+.63,.36,.78);else if(P==="records")Nn(N,G,3.8,1.01),Qe(N-1.13,G,.6,.84,.69,.32),Qe(N+.21,G,.6,.91,.72,.28),Hn(N+1.18,G,.12,.58),t(N,.5,G-1.18,4.2,.15,.37,dt);else if(P==="timber"){for(let Q=0;Q<8;Q++)t(N+Q%2*.11,.22+Math.floor(Q/2)*.135,G-1.04+Q%2*.26,4.45,.133,.24,Et);for(let Q of[-1,1])t(N+Q*1.45,.13,G-.88,.22,.21,.77,dt);Nn(N,G+.69,3.8,.66)}else if(P==="workbench"){Nn(N,G,4.65,.91),t(N-1.3,.65,G-.16,1.75,.083,.32,Et),Qe(N+.82,G,.61,.68,.54,.27);for(let Q of[-2.42,2.32])Hn(N+Q,G+.71,Q,.72)}else Nn(N-.22,G-.59,4.4,.74),Nn(N-.22,G+.51,4.4,.74),Qe(N+2.5,G,0,.68,.58,.4);let Zi=[];for(let P of Ce.water){let{b:N,id:G}=P,Q=N.x1-N.x0,st=N.z1-N.z0,at=(N.x0+N.x1)/2,bt=(N.z0+N.z1)/2;if(G.endsWith(":pond")){let St=Q/2,w=st/2;ce([N],[],-.57,Ht),Zi.push(R(F,{x:at,z:bt,rx:St,rz:w,y:-.18,clusters:[[-St*.65,-w*.54,.76,0],[St*.48,w*.5,.69,1]],lanes:[[0,0,St*.57,w*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[O,J,W,V]of[[N.x0,N.z0,N.x1,N.z0],[N.x0,N.z1,N.x1,N.z1],[N.x0,N.z0,N.x0,N.z1],[N.x1,N.z0,N.x1,N.z1]])kt(O,J,W,V,.13,.24,-.05,q)}else if(ce([N],[],-.34,Ht),G==="bridges")for(let St of[N.z0,N.z1])kt(N.x0,St,N.x1,St,.38,.32,-.28,$)}for(let[P,N,G,Q]of Ce.borderWater){let st=P===G,at=st?183:162;st?(kt(P,N,G,at-2.38,.29,.45,-.04,$),kt(G,at+2.38,G,Q,.29,.45,-.04,$)):(kt(P,N,at-2.38,Q,.29,.45,-.04,$),kt(at+2.38,Q,G,Q,.29,.45,-.04,$))}let{x0:Wn,x1:di,z0:Ni,z1:ii}=Ce.playable;for(let[P,N,G,Q]of[[Wn,Ni,di,Ni],[di,Ni,di,ii],[Wn,ii,di,ii],[Wn,Ni,Wn,ii]]){kt(P,N,G,Q,.47,.59,-.04,$);let st=Math.ceil(Math.hypot(G-P,Q-N)/8);for(let at=0;at<=st;at++){let bt=at/st,St=P+(G-P)*bt,w=N+(Q-N)*bt;t(St,.33,w,.52,.73,.52,q)}kt(P,N,G,Q,.095,.24,.68,q)}for(let{b:P,axis:N,overMoat:G,id:Q}of Ce.bridges){let st=(P.x0+P.x1)/2,at=(P.z0+P.z1)/2,bt=P.x1-P.x0,St=P.z1-P.z0;t(st,-.17,at,bt,.36,St,$),ce([P],[],.023,k);for(let w of[-1,1])if(N==="z"){let O=st+w*(bt*.5-.14),J=Q.startsWith("golden-water-");kt(O,P.z0,O,P.z1,J?.145:.12,J?.24:.17,.57,q),J&&kt(O,P.z0,O,P.z1,.16,.28,.05,Vt);let W=G?Math.ceil(St/2.5):J?11:7;for(let V=0;V<W;V++){let rt=P.z0+(V+.5)*St/W;t(O,.287,rt,J?.26:.22,.58,J?.24:.22,q),J&&(t(O,.695,rt,.3,.15,.29,q),(V===0||V===W-1)&&(t(O,.52,rt,.39,1.05,.4,$),n(O,1.1,rt,.18,.2,q)))}}else{let O=at+w*(St*.5-.13);kt(P.x0,O,P.x1,O,.12,.17,.57,q);let J=G?Math.ceil(bt/2.5):7;for(let W=0;W<J;W++)t(P.x0+(W+.5)*bt/J,.28,O,.22,.57,.22,q)}}return Zi}var cn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),je=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Jy={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},i0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function s0(i,t){if(!je(cn.bounds,i,t)&&!je(i0,i,t)||i<10.58&&!je(i0,i,t)||cn.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||cn.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=cn.bridges.find(s=>je(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(je(Jy,i,t))return null;let n=cn.lawns.find(s=>je(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Os(i,t){let e=cn.bridges.find(s=>je(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var Mn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Th(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=Mn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var xn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Ah(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=xn;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var _r={x:60.39,z:-61.95,r:1.88},en=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{..._r,columns:Array.from({length:6},(i,t)=>[_r.x+Math.cos(t*Math.PI/3+Math.PI/6)*_r.r,_r.z+Math.sin(t*Math.PI/3+Math.PI/6)*_r.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function qd(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function Ch(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=en;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-_r.x,t-_r.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>qd(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var r0=en.eastGate,ei=Object.freeze({approach:{x0:64.39,x1:68.35,z0:r0.z-1.11,z1:r0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Mo=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function Rh(i,t){let e=ei,n=e.bridge;if(!Mo(e.bounds,i,t))return Mo(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!Mo(e.approach,e.approach.x1,t))return null;if(Mo(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Mo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>qd(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function vr(i,t){let e=ei.bridge;if(!Mo(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var $y=ei.eastGate,c0=94.46,l0=97.42,Yd=-82.52,o0=-64.22,a0=(c0+l0)/2,yr=Object.freeze({entry:$y,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Yd+.12,z1:o0-.12}],frame:{west:c0,east:l0,north:Yd,south:o0,center:a0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:a0,z:Yd,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Ih(i,t){let e=yr;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Je=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Dn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),zn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function Bs(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let f=Math.sign(o-l);return Je(r-n,r+n,Math.min(l-f*u,o+f*d),Math.max(l-f*u,o+f*d))}let g=Math.sign(r-c);return Je(Math.min(c-g*u,r+g*d),Math.max(c-g*u,r+g*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var Ph=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Je(16.7,48.2,-.68,17.92),gates:[Dn("n",26.92),Dn("e",4.25),Dn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Je(18.14,23.93,1.3,7.85),Je(35.35,45.55,1.12,3),Je(33.8,45.55,6.35,9.2)],trees:[zn(20.3,5.08,1),zn(38.57,2,2),zn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Je(19.2,31.72,10,16.62),door:Dn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Je(36.03,45.51,11.02,16.53),door:Dn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Je(9.84,40.02,-43.96,-25.34),gates:[Dn("s",18.25),Dn("e",-36.73),Dn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Je(11.98,15.92,-32.95,-26.96),Je(21.05,28.42,-32.67,-27.14),Je(33,38.67,-34.51,-27.22),Je(27.5,35.86,-42.42,-38.76)],trees:[zn(13.71,-29.3,3),zn(26.45,-29.53,0),zn(35.29,-31.32,2),zn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Je(11.53,25.24,-42.35,-34.62),door:Dn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Je(68.22,93.49,-49.76,-11.72),gates:[Dn("w",-17.44),Dn("w",-36.73),Dn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Je(70.14,76.37,-48.12,-39.42),Je(79.8,91.74,-47.62,-38.86),Je(69.53,72.19,-32.22,-22.05),Je(80.04,91.09,-18.96,-13.02)],trees:[zn(72.57,-44.12,1),zn(87.87,-43.83,0),zn(70.69,-27.49,4),zn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Je(79.03,91.63,-29.82,-20.3),door:Dn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Je(53.03,100.29,-94.76,-85.35),gates:[Dn("s",54.34),Dn("s",95.94),Dn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Je(57.28,69.94,-93.47,-90.96),Je(79.25,92.89,-93.47,-90.96),Je(61.35,71.22,-88.16,-86.29),Je(78.81,91.72,-88.16,-86.29)],trees:[zn(60.32,-92.05,4),zn(67.59,-92.07,0),zn(82.57,-92.06,2),zn(90.03,-92.03,3),zn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Zd=[Bs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Bs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Bs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Bs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Bs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Bs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Bs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Bs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Lh=Object.freeze({courts:Ph,links:Zd}),Jd=Object.fromEntries([...Ph,...Zd,...Ph.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),h0=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),Ky=(i,t,e)=>i==="w"||i==="e"?e:t,u0=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(Ky(i,e,n)-t.axis)<1.13;function Dh(i,t){for(let e of Zd)if(e.arms.some(n=>je(n,i,t)))return{id:e.id,surface:"stone"};for(let e of Ph){let n=e.bounds;if(je(n,i,t)){if(h0(n,i,t,.32).some(s=>!e.gates.some(r=>u0(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(je(Je(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!h0(r,i,t,.21).every(a=>u0(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>je(s,i,t))?"grass":"stone"}}}return null}var Un=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Wa=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Mr=2.16,jy=Wa.slice(1).map(([i,t],e)=>{let[n,s]=Wa[e],r=e===0?.34:Mr,o=e===Wa.length-2?.34:Mr;if(i===n){let c=Math.sign(t-s);return Un(i-Mr,i+Mr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return Un(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-Mr,t+Mr)}),$d=Un(240.13,258.53,-104.05,-91.35),Qy=Un(241.37,257.24,-112.24,-103.98),t2=Un(240.94,258.05,-107.08,-103.98),Uh=Un(252.56,257.86,-112.33,-107.08),zh=249.34,Ha=254.48,e2=[{id:"juniorRoomWest",x:243.68,bounds:Un(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Un(246.43,252.56,-112.33,-107.08)}],ni=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),n2=1.51,So=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:n2,arms:[Un(258.18,275.51,-102.51,-99.49),Un(272.49,275.51,-114.34,-99.49)],bounds:Un(260,285,-134,-114),lawns:[Un(261.12,269.02,-126.44,-115.6),Un(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function i2(i,t){let e=So;if(e.arms.some(s=>je(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!je(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>je(s,i,t))?"grass":"stone"}}var ks=Object.freeze({line:Wa,arms:jy,w:Mr,court:$d,room:Uh,threshold:Ha,gallery:t2,courtyardEntry:zh,adjacentRooms:e2,lawns:[Un(241.66,246.31,-101.98,-94.48),Un(252.03,257.07,-102.72,-101.78),Un(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ni("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ni("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ni("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ni("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ni("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ni("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ni("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ni("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ni("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ni("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ni("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",zh,$d.z0,"z",1),{...ni("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ha,Uh.z1,"z",0),portal:"quarters"},ni("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ni("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Wa,[244.7,-95.12],[249.34,-99.7],[zh,$d.z0],[zh,-105.65],[Ha,-105.65],[Ha,Uh.z1]]});function Xa(i,t){let e=ks;if(e.arms.some(r=>je(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return je(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:je(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-So.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>je(r,i,t))?"grass":"stone"}:i2(i,t)}function d0(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!je(Qy,t,e)&&!je(Uh,t,e)?null:!Xa(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ha,z:-105.74,yaw:0,pitch:-.04}:null}function Nh(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function f0(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var qa={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:Mn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:Mn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:xn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:en.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:en.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:yr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[cn.exits.east.x,0,cn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[Mn.entries.toCourt.x,0,Mn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[xn.entry.x,0,xn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[en.entry.x,0,en.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[en.eastGate.x,0,en.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[yr.entry.x,0,yr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},s2=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,Kd=s0;var p0=(i,t,e)=>Os(i,t)+vr(i,t)+e0(i,t,e);function bo(i,t,e){return e===!0?us(i,t)!==null:e===!1&&Bd(i,t)&&(us(i,t)??0)>.19?!1:!!Xa(i,t)||!!Dh(i,t)||!!Ih(i,t)||!!Rh(i,t)||!!Ch(i,t)||!!Ah(i,t)||!!Th(i,t)||!!Kd(i,t)||qa.rooms.gallery.walkable.some(n=>s2(n,i,t))||!!Eh(i,t,!0,e)}function m0(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=us(a,c),u=r?us(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&Bd(a,c)){i=a,t=c,r=!0;return}bo(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function g0(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function x0(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var _0={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function v0(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<_0.z0||t>_0.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function r2(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var ds=(i,t={})=>new sr({color:i,roughness:.84,...t});function Sr(i,t,e,n){let s=new Ye;return s.setIndex(t),s.setAttribute("position",new ge(i,3)),n&&s.setAttribute("color",new ge(n,3)),s.computeVertexNormals(),new Ie(s,e)}function y0(i={}){let t=new Rn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new xe(i.base??"#f4dec2"),c=new xe(i.spots??"#e57432"),l=new xe("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[m,p,C]=e[x],y=v/o*Math.PI*2;n.push(m,Math.cos(y)*p,Math.sin(y)*C);let M=4;for(let[L,U,T,b]of u){let k=Math.atan2(Math.sin(y-U),Math.cos(y-U));M=Math.min(M,Math.hypot((m-L)/T,k/b)+Math.sin(y*7+m*51)*.066+Math.cos(y*4-m*28)*.06)}let F=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-M)*8))),R=Math.sin(m*193+Math.sin(y*7)*.49)*Math.sin(y*51+m*66);if(F.multiplyScalar(.98+.053*R),m>.19&&m<.25&&Math.cos(y)>.94&&F.lerp(l,.2),r.push(F.r,F.g,F.b),x){let L=(x-1)*o+v,U=(x-1)*o+(v+1)%o;s.push(L,L+o,U,U,L+o,U+o)}}let d=Sr(n,s,ds("#fff",{vertexColors:!0,side:on,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let g=ds("#d6a177",{side:on,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),f=new Rn;f.position.x=-.37,f.add(Sr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(f);for(let x of[-1,1]){let v=Sr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(v);let m=new Ie(new Gi(.016,10,7),ds("#31211d",{roughness:.57}));m.position.set(.248,.038,x*.081),t.add(m)}return t.add(Sr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:f}}function M0(i,t,e){let n=new Rn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new xe(e%2?"#3e623d":"#557747"),d=new xe("#87a36e"),g=new xe("#7d7250"),f=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let m=x/l,p=t+a+f*v/c,C=i*m*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),y=.004+.012*m*m*Math.sin(v*.25)-.004*m;s.push(Math.cos(p)*C,y,Math.sin(p)*C);let M=u.clone().lerp(g,m**8*.27),F=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+m*.47)),30)*(.4+m*.6);if(M.lerp(d,F*.27+Math.sin(v*.3+m*7)**2*.093),o.push(M.r,M.g,M.b),x&&v){let R=x*(c+1)+v,L=(x-1)*(c+1)+v;r.push(L-1,L,R-1,L,R,R-1)}}return n.add(Sr(s,r,ds("#fff",{vertexColors:!0,side:on,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function S0(i="#d68698"){let t=new Rn,e=new Rn,n=ds("#fff",{vertexColors:!0,side:on,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=ds("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ie(new Gi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),g=new Ie(new Gi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(g)}let o=new xe("#f6e5cb"),a=new xe(i),c=new xe("#e9b69f");for(let[l,u,d,g,f]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],m=[];for(let y=0;y<l;y++){let M=f+y/l*Math.PI*2+.046*Math.sin(y*2.3),F=x.length/3,R=Math.cos(M),L=Math.sin(M),U=1+.088*Math.sin(y*2.41);for(let T=0;T<=12;T++){let b=T/12,k=.025+u*b*U,$=d*(.036+.964*Math.sin(Math.PI*b)**.73);for(let q=0;q<=6;q++){let tt=q/6*2-1,pt=.017+g*b**1.18+tt*tt*.021*Math.sin(b*Math.PI)-.017*Math.pow(b,6);x.push(R*k-L*$*tt,pt,L*k+R*$*tt);let nt=Math.exp(-tt*tt*62)*.07,Mt=o.clone().lerp(c,(1-b)**3*.52).lerp(a,.06+.4*Math.pow(b,2.1)+Math.abs(tt)**3*.25+nt);if(m.push(Mt.r,Mt.g,Mt.b),T&&q){let ot=F+T*7+q,xt=ot-7;v.push(xt-1,xt,ot-1,xt,ot,ot-1)}}}}e.add(Sr(x,v,n,m))}return t.add(e),t}function o2(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new kn(n);o.colorSpace=Ge,o.minFilter=Wi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,g],f)=>{let x=new Ie(new _i(d,g),new xi({map:o,color:f%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(f-1.42),x.renderOrder=3,i.add(x),x});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function b0(i,t,e,n,s,r,o){let a=new Ie(t(),ds("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new Ie(t(),ds("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function w0(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;b0(i,()=>new _i(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=o2(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([f,x,v,m],p)=>{let C=M0(v,m,p);return C.position.set(f,o+.012,x),i.add(C),C}),u=S0();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:g}=y0();return i.add(d),f=>{let x=f===null,v=f??0,m=r2(v,x);d.position.set(m.x,m.y,m.z),d.rotation.y=m.yaw,g.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let p=0;p<l.length;p++)l[p].position.y=o+.013+(x?0:Math.sin(v*.0012+p)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function Fh(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;b0(i,()=>{let R=l?new ha(1,72):new _i(2,2);return R.scale(o,a,1),R},s,r,c,e,n);let f=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[R,L]of f)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<f.length;R++){let L=2*R,U=2*((R+1)%f.length);v.push(L,L+1,U,U,L+1,U+1)}let m=Sr(x,v,ds("#3c4642",{side:on,emissive:"#122326",emissiveIntensity:.31}));i.add(m);let p=[],C=[],y=[];for(let[R,L]of u.entries()){let[U,T,b,k]=L;for(let[q,tt]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[pt,nt,Mt]=tt,ot=M0(Mt*b,1.3*(R+q),R+q);ot.position.set(s+U+pt*b,c+.012,r+T+nt*b),i.add(ot),p.push(ot)}let $=S0(k);$.scale.setScalar(b),$.position.set(s+U,c+.035,r+T),i.add($),C.push($)}let M=new _a(.91,1,44);for(let[R,L]of d.entries()){let U=y0(R%2?{base:"#e4b466",spots:"#c75d38"}:{});U.fish.scale.setScalar(L[4]),i.add(U.fish);let T=new Ie(M,new xi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:on}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,i.add(T),y.push({...U,lane:L,wake:T})}let F=!1;return(R,L=s,U=r)=>{if(F&&Math.hypot(L-s,U-r)>34)return;F=!0;let T=R===null,b=R??0;for(let[k,{fish:$,tail:q,wake:tt,lane:pt}]of y.entries()){let[nt,Mt,ot,xt,Ct,Ut,re]=pt,Wt=Ut+b*re,ct=Math.cos(Wt),At=Math.sin(Wt);$.position.set(s+nt+ot*ct,c-.133+Math.sin(Wt*2)*.012,r+Mt+xt*At),$.rotation.y=Math.atan2(-xt*ct,-ot*At),q.rotation.y=T?.08:Math.sin(b*.0069+k*1.1)*.29;let Xt=(b*7e-4+k*.37)%1;tt.position.x=$.position.x,tt.position.z=$.position.z,tt.scale.setScalar((.12+.22*Xt)*Ct),tt.material.opacity=(1-Xt)*.19}for(let[k,$]of p.entries())$.position.y=c+.013+(T?0:Math.sin(b*.0012+k)*.005);for(let[k,$]of C.entries())$.position.y=c+.035+(T?0:Math.sin(b*.00135+k*.7)*.006)}}var Sn=i=>document.getElementById(i),fs=Sn("view"),hi=Sn("walk"),br=Sn("guide"),ui=Sn("stick"),jd=Sn("portal"),E0=Sn("enter"),Oh=matchMedia("(prefers-reduced-motion: reduce)").matches,_n;try{_n=new dh({canvas:fs,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{Sn("unsupported").hidden=!1,Sn("controls").hidden=!0,Sn("help").hidden=!0,ui.style.display="none"}if(_n)try{a2()}catch(i){Sn("unsupported").hidden=!1,Sn("controls").hidden=!0,Sn("help").hidden=!0,ui.style.display="none",console.error(i)}function a2(){let i=new aa;i.background=new xe("#425064"),i.fog=new oa("#425064",.0265);let t=new En(65,1,.065,70);t.rotation.order="YXZ",_n.outputColorSpace=Ge,_n.toneMapping=Tl,_n.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(_n.shadowMap.enabled=!0,_n.shadowMap.type=_l);let n=()=>{let h=hi.clientWidth,_=hi.clientHeight;!h||!_||(t.aspect=h/_,t.fov=h<_?74:61,t.updateProjectionMatrix(),_n.setPixelRatio(Math.min(devicePixelRatio,h<_?1.5:1.55)),_n.setSize(h,_,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let _=document.createElement("canvas");_.width=_.height=256;let S=_.getContext("2d");if(h==="wood"){S.fillStyle="#98644d",S.fillRect(0,0,256,256);for(let D=0;D<520;D++){let I=s(D)*256,z=s(D+100)*256;S.strokeStyle=D%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",S.lineWidth=.25+s(D+65)*1.25,S.beginPath(),S.moveTo(I,z),S.bezierCurveTo(I-3,z+50,I+4,z+125,I-1,z+210),S.stroke()}for(let D=0;D<3800;D++)S.fillStyle=D%2?"#25140b0d":"#fff0c20c",S.fillRect(s(D+1e3)*256,s(D+1943)*256,s(D+19)*5+1,s(D+83)*2+1)}else if(h==="stone"){S.fillStyle="#8c8a83",S.fillRect(0,0,256,256);for(let D=0;D<7e3;D++){let I=s(D+583)*.1;S.fillStyle=D%2?"rgba(25,27,34,"+I+")":"rgba(255,235,204,"+I+")";let z=1+s(D+443)*5;S.fillRect(s(D+1e3)*256,s(D+1943)*256,z,z*.77)}for(let D=0;D<14;D++){let I=S.createRadialGradient(s(D+14)*256,s(D+21)*256,0,s(D+14)*256,s(D+21)*256,45);I.addColorStop(0,D%2?"#f7dab821":"#181f2a2a"),I.addColorStop(1,"#71666f00"),S.fillStyle=I,S.fillRect(0,0,256,256)}}else{let D=S.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),D.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),D.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),S.fillStyle=D,S.fillRect(0,0,256,256)}let A=new kn(_);return A.colorSpace=Ge,A.wrapS=A.wrapT=gi,A.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy()),A}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Sa,d=0;hi.dataset.artCount="0";function g(){e&&(_n.shadowMap.needsUpdate=!0),hi.dataset.artCount=String(++d)}function f(h,_,{bump:S=0,repeatX:A=1,repeatY:D=1}={}){return u.load("textures/"+h,I=>{I.colorSpace=Ge,I.wrapS=I.wrapT=gi,I.repeat.set(A,D),I.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());for(let z of _)z.map=I,S>0&&(z.bumpMap=I,z.bumpScale=S),z.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let _=h.getContext("2d"),S=_.createRadialGradient(63,132,5,63,132,132);S.addColorStop(0,"#fff2cb"),S.addColorStop(.44,"#eec18b"),S.addColorStop(.78,"#b27650"),S.addColorStop(1,"#754027"),_.fillStyle=S,_.fillRect(0,0,128,256);for(let D=0;D<3900;D++)_.fillStyle=D%3?"#5e3a221d":"#fff4d818",_.fillRect(s(D+700)*128,s(D+21)*256,.6+s(D+38)*1.3,1+s(D+447)*5);let A=new kn(h);return A.colorSpace=Ge,A.wrapS=gi,A}let v=document.createElement("canvas");v.width=1024,v.height=512;let m=v.getContext("2d"),p=m.createLinearGradient(0,0,0,512);for(let[h,_]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])p.addColorStop(h,_);m.fillStyle=p,m.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let _=s(h+518)*1024,S=165+s(h+701)*100,A=12+s(h+629)*84,D=m.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),D.addColorStop(1,"#51596400"),m.save(),m.translate(_,S),m.scale(A,3+s(h+859)*7),m.fillStyle=D,m.fillRect(-1,-1,2,2),m.restore()}let C=new kn(v);C.colorSpace=Ge,C.mapping=so,i.background=C;let y=(h,_=null,S=.76,A=0,D={})=>new sr({color:h,map:_,roughness:S,metalness:A,...D}),M=y("#d6b3ab",o,.47),F=y("#e0b7a0",o,.54),R=y("#66504a",o,.57),L=y("#d7b092",o,.49),U=y("#58483b",o,.61),T=y("#91735b",o,.59),b=y("#427575",o,.73),k=y("#3d515e",o),$=y("#748d6a",o,.75),q=y("#cf9849",null,.51,.32),tt=y("#5d513d",null,.44,.49),pt=y("#c4bcb0",a,.73),nt=y("#9f9690",a,.74),Mt=y("#8e7770",a,.89),ot=document.createElement("canvas");ot.width=ot.height=512;let xt=ot.getContext("2d");xt.fillStyle="#a5a29a",xt.fillRect(0,0,512,512),xt.globalAlpha=.34,xt.drawImage(a.image,0,0,512,512),xt.globalAlpha=1;for(let h=0;h<24;h++){let _=s(h+307)*512,S=s(h+408)*512,A=22+s(h+587)*65,D=xt.createRadialGradient(_,S,0,_,S,A);D.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),D.addColorStop(1,"#00000000"),xt.fillStyle=D,xt.fillRect(_-A,S-A,A*2,A*2)}for(let h=0;h<4;h++){let _=h*128,S=h%2?128:0;for(let A=-1;A<2;A++){let D=A*256+S,I=h*2+(A+2)%2+2e3;xt.fillStyle=s(I)>.5?"#d9d3c712":"#635f5816",xt.fillRect(D,_,256,128),xt.fillStyle="#46423b34",xt.fillRect(D,_,256,2),xt.fillRect(D,_,2,128),xt.fillStyle="#e7ded124",xt.fillRect(D,_+2,256,1),xt.fillRect(D+2,_,1,128)}}let Ct=new kn(ot);Ct.colorSpace=Ge,Ct.wrapS=Ct.wrapT=gi,Ct.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());let Ut=y("#c6c1b6",Ct,.94),re=y("#bcb7aa",Ct,.92),Wt=[],ct=[];function At(h,_,S=Ut,A=null){let D=new Ye,I=A||[];if(!A)for(let j=0;j<h.length;j+=3)I.push(h[j]/4.24,-h[j+2]/4.24);D.setIndex(_),D.setAttribute("position",new ge(h,3)),D.setAttribute("uv",new ge(I,2)),D.computeVertexNormals();let z=new Ie(D,S);z.receiveShadow=e,i.add(z)}function Xt(){let h=[],_=[];for(let S of Ga(Wt,ct)){let A=h.length/3,D=.004;h.push(S.x0,D,S.z0,S.x0,D,S.z1,S.x1,D,S.z0,S.x1,D,S.z1),_.push(A,A+1,A+2,A+1,A+3,A+2)}At(h,_)}function Nt(h,_){let S=[],A=[];for(let I=0;I<=32;I++){let z=h.x0+(h.x1-h.x0)*I/32,j=(h.z0+h.z1)/2,X=_(z,j)+.032;if(S.push(z,X,h.z0,z,X,h.z1),I){let it=I*2;A.push(it-2,it-1,it,it-1,it+1,it)}}At(S,A,re)}let Ht=y("#777878",a,.84),ce=y("#777d80",a,.86),ee=document.createElement("canvas");ee.width=ee.height=256;let Te=ee.getContext("2d");Te.fillStyle="#46533b",Te.fillRect(0,0,256,256);for(let h=0;h<26;h++){let _=s(h+871)*256,S=s(h+187)*256,A=21+s(h+31)*26,D=Te.createRadialGradient(_,S,0,_,S,A);D.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),D.addColorStop(1,"#0000"),Te.fillStyle=D,Te.fillRect(_-A,S-A,A*2,A*2)}for(let h=0;h<3600;h++){let _=s(h+100)*256,S=s(h+1387)*256;Te.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Te.lineWidth=.6+s(h+57)*.8,Te.beginPath(),Te.moveTo(_,S),Te.lineTo(_+s(h+11)*3-1.6,S+s(h+576)*3.9),Te.stroke()}let ze=new kn(ee);ze.colorSpace=Ge,ze.wrapS=ze.wrapT=gi,ze.repeat.set(3.1,2.4),ze.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy());let kt=y("#aab78e",ze,1),Y=x(),$e=y("#b9a184",Y,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:Y}),Ae=y("#e9c78e",Y,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:Y}),we=y("#f3d9b8",null,.52,.09),Zt=y("#f4d0a6",null,.62,.08),ve=y("#e5b97c",null,.53,.13);f("lacquer.webp",[M,F,L],{bump:.02}),f("stone.webp",[pt,nt],{bump:.019}),f("plaster.webp",[Mt],{bump:.014}),f("filigree.webp",[we,ve,Zt],{bump:.01});let Jt=y("#843a2b",null,.88),fe=y("#813d42",o,.88),ne=y("#af8852",null,.62,.18),B=y("#343e46",null,.83),E=y("#6e6445",null,.79),et=new Rs(1,1,1),_t=new Vn(1,1,1,16),vt=new Gi(1,16,10),mt=new _i(1,1),jt=new Vn(.226,.315,1,6),Pt=new Vn(.245,.224,1,6),$t=new Vn(.208,.177,.455,6),qt=[],wt=[],Vt=[],oe=[],ie=[];function yt(h,_,S,A,D,I,z,j=0,X=et,it=0,ht=0){qt.push({x:h,y:_,z:S,w:A,h:D,d:I,m:z,rot:j,g:X,rx:it,rz:ht})}function H(...h){yt(...h)}function Z(h,_,S,A,D,I,z="y"){yt(h,_,S,A,D,A,I,0,_t,z==="z"?Math.PI/2:0,z==="x"?Math.PI/2:0)}function Lt(h,_,S){let[A,D,I]=h;return[A+Math.cos(I)*_+Math.sin(I)*S,D-Math.sin(I)*_+Math.cos(I)*S]}function gt(h,_,S,A,D,I,z,j,X=0){let[it,ht]=Lt(h,_,A);H(it,S,ht,D,I,z,j,h[2]+X)}function Yt(h,_,S,A,D,I,z=0){let j=new Ie(new ya(A,D,5,20),I);return j.position.set(h,_,S),j.rotation.y=z,i.add(j),j}function Et(h,_,S,A,D,I=!1,z=1,j=0){let X=new xi({map:D,transparent:!0,opacity:I?.37:.56,color:I?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...I?{blending:io}:{}}),it=new Ie(mt,X);it.position.set(h,_,S),it.rotation.x=-Math.PI/2,it.rotation.z=j,it.scale.set(A*z,A,1),it.renderOrder=I?2:1,i.add(it)}function dt(h,_,S=4.03){H(h,.119,_,.66,.23,.66,nt),H(h,.255,_,.57,.1,.57,pt),Z(h,.385,_,.268,.17,tt),Z(h,2.1,_,.223,3.54,M),Z(h,3.78,_,.238,.14,L),H(h,3.98,_,.67,.26,.67,F);for(let[A,D,I]of[[.78,4.12,b],[.63,4.23,$],[.87,4.32,R]])H(h,D,_,A,.12,A,I);Et(h,.014,_,1.42,l),Z(h,.422,_,.252,.04,q),Z(h,3.719,_,.253,.034,q);for(let A of[.552,3.64]){let D=new Ie(new Vn(.226,.226,.143,23,1,!0),we);D.position.set(h,A,_),i.add(D)}}function Bt(h,_,S,A,D=!0){let I=Math.min(.072,_*.092,S*.095),z=I*.72;D&&gt(h,0,A+S/2,.055,_,S,.05,$e);for(let X of[A,A+S])gt(h,0,X,0,_+I,.072,.097,R),gt(h,0,X,-.054,_-I,.012,.014,ve);for(let X of[-1,1])gt(h,X*_*.5,A+S*.5,0,I,S,.096,L),gt(h,X*_*.5,A+S*.5,-.053,I*.19,S-.07,.014,ve);let j=_>1.75?7:_>1.04?5:3;for(let X=1;X<=j;X++){let it=_*(X/(j+1)-.5);gt(h,it,A+S*.5,0,z*.58,S-.066,.059,L)}for(let X of[.205,.795])gt(h,0,A+S*X,-.013,_-I,z*.7,.091,R)}let ue=Am({block:yt,surface:y,wood:o}),Ue=Em({box:H,block:yt,cyl:Z,surface:y,wood:o,stone:a,boxG:et});function ye(h,_,S){ue(h,_,3.98),Et(h-.12,.022,_,3.52,c,!0,.86)}function Qe(h,_,S){let D=S*.77;Z(h,3.88,_,.015,.55,tt),yt(h,3.14+.3,_,1,.125,1,R,.26,jt),yt(h,3.14-.265,_,.91,.086,.91,R,.26,Pt);let I=new Ie($t,Ae.clone());I.position.set(h,3.14,_),I.rotation.y=.26,i.add(I),wt.push([I,D]),yt(h,3.14+.215,_,1.02,.049,1.02,ne,.26,Pt),yt(h,3.14-.224,_,.87,.037,.87,ne,.26,Pt);for(let j=0;j<6;j++){let X=j*Math.PI/3+.26;Z(h+Math.sin(X)*.214,3.14,_+Math.cos(X)*.214,.014,.47,L)}Z(h,3.14+.39,_,.065,.09,ne),Z(h,3.14-.34,_,.052,.09,ne),Z(h,3.14-.43,_,.034,.14,Jt),Z(h,3.14-.545,_,.031,.13,fe),Z(h,3.14-.625,_,.023,.079,ne);let z=new Ie(new _i(1.09,1.09),new xi({map:c,transparent:!0,opacity:.27,blending:io,depthWrite:!1}));z.position.set(h,3.14,_),i.add(z),wt.push([z,D,!0]),Et(h-.12,.022,_,3.72,c,!0,.86)}function ln(h,_,S,A=!1){for(let[D,I,z]of[[3.89,.13,q],[4.01,.26,R],[4.17,.102,b],[4.26,.085,$],[4.39,.2,M]])H(h,D,_,A?S:I,.1,A?I:S,z);for(let D of[-1,1]){let I=D*.137;H(h+(A?0:I),4.082,_+(A?I:0),A?S-.16:.035,.194,A?.035:S-.16,we),H(h+(A?0:I*1.12),4.225,_+(A?I*1.12:0),A?S-.16:.022,.048,A?.022:S-.16,ve)}}function Hn(h,_={}){let{outer:S=!1}=_;Ce.thresholds.find(z=>Math.hypot(h[0]-z.x,h[1]-z.z)<.09)&&(_={..._,open:!0});let D=x0(h,_,w(h[0],h[1])),I=S?M:L;for(let z of[-1,1])gt(h,z*1.41,1.77,0,.2,3.54,.34,I),gt(h,z*1.41,.2,0,.37,.31,.39,nt);gt(h,0,3.38,0,3.03,.22,.41,I),gt(h,0,3.54,0,3.26,.145,.49,q),gt(h,0,3.71,0,3.3,.155,.48,b),gt(h,0,.065,0,2.64,.12,.43,T),at(h,D)}H(0,-.17,-2.61,4.52,.27,24.76,Ht),H(5.22,-.171,-12.95,10.48,.27,4.57,Ht),Wt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),H(-2.27,.005,-2.64,.13,.025,24.5,ce),H(2.27,.005,-.59,.13,.025,20.56,ce),H(4.1,.005,-15.19,12.76,.025,.13,ce),H(6.34,.005,-10.71,8.2,.025,.13,ce);let Nn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Nn)dt(-2.2,h),h>=-9.08&&dt(2.2,h);dt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])dt(h,-15.18),h>2.2&&dt(h,-10.73);for(let h=0;h<Nn.length-1;h++){let _=(Nn[h]+Nn[h+1])/2,S=Nn[h]-Nn[h+1];if(H(-2.32,1.88,_,.19,3.7,S,Mt),H(-2.31,4.082,_,.2,.727,S,R),H(-2.19,.47,_,.11,.73,S-.19,M),H(-2.15,.85,_,.13,.1,S-.28,L),Bt([-2.16,_,-Math.PI/2],S-.62,1.88,1.04,!0),H(-2.086,3.112,_,.077,.32,S-.37,we),H(-2.082,3.289,_,.067,.039,S-.34,q),Et(-.65,.018,_+.035,3.1,c,!0,1.06,.08),ln(-2.16,_,S),_>-10.4){ln(2.16,_,S),H(2.21,.5,_,.22,.11,S-.3,L),H(2.21,.14,_,.22,.12,S-.28,nt);for(let A=-2;A<=2;A++)H(2.21,.34,_+A*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let _=h<-14?2.16:2.28,S=10.14;for(let A=0;A<3;A++){let D=_+(S-_)*A/3,I=_+(S-_)*(A+1)/3,z=(D+I)/2,j=I-D;if(ln(z,h,j,!0),h<-14)H(z,1.9,h,j,3.72,.17,Mt),H(z,.44,h,j-.2,.72,.15,M),Bt([z,h+.17,Math.PI],j-.58,1.78,1.04,!0);else{H(z,.51,h,j-.24,.12,.24,L),H(z,.12,h,j-.27,.12,.22,nt);for(let X=-2;X<=2;X++)H(z+X*.43,.33,h,.083,.32,.083,R)}}}H(0,1.84,-15.22,4.51,3.68,.22,Mt),Bt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),H(0,4.054,-15.16,4.51,.79,.18,R),H(0,3.814,-15.03,4.22,.216,.104,we),H(0,3.971,-14.99,4.43,.04,.06,q);for(let h of[-1,1])H(h*1.8,1.67,9.47,.94,3.34,.2,M),H(h*1.43,1.65,10.1,.19,3.3,1.34,L);H(0,3.9,9.47,4.51,1.46,.2,R),H(0,-.074,10.16,2.88,.15,1.52,Ht),H(0,3.33,10.16,2.88,.17,1.52,L),H(0,1.64,10.94,2.89,3.31,.16,R),Bt([0,10.79,0],2.42,1.78,1.03,!0);let bn=[],Yi=new Map,Zi=y("#474954",o,.88),Wn=y("#4b2824",o,.79),di=y("#534a41",null,.59,.16),Ni=y("#a7836f",null,.91),ii=y("#846650",null,.91),P=y("#261d1e",null,.93),N=new Vn(.91,.7,1,7),G=new Vn(.79,1,1,9),Q=new Set;function st(h,_){let[S,A]=Lt(h,_*1.93,h[3]*.71),D=[S,A,h[2]+(h[3]<0?Math.PI:0)],I=(j,X,it,ht,Rt,zt,Ft)=>gt(D,j,X,it,ht,Rt,zt,Ft),z=(j,X,it,ht,Rt,zt,Ft,le=vt,Me=0,_e=0)=>{let[fn,sn]=Lt(D,j,it);yt(fn,X,sn,ht,Rt,zt,Ft,D[2],le,Me,_e)};for(let j of[-1,1])I(j*.105,.042,.032,.136,.075,.237,tt),z(j*.105,.114,.055,.076,.092,.139,Zi),z(j*.108,.199,-.026,.061,.14,.066,tt);I(-.117,.295,0,.123,.064,.148,ne),I(.117,.295,0,.123,.064,.148,ne),z(0,.64,-.006,.288,.68,.193,Zi,N),z(0,1.08,-.012,.33,.52,.201,Wn,N);for(let j=0;j<6;j++)for(let X of[-.178,.175]){let it=.891+j*.068,ht=.266+.012*j;I(0,it,X,ht,.049,.044,j%2?di:Wn);for(let Rt of[-1,1])I(Rt*ht*.34,it,X+Math.sign(X)*.027,.023,.024,.016,ne)}for(let j of[-1,1])z(j*.192,1.25,-.004,.113,.139,.151,Wn),z(j*.216,1.254,.064,.088,.072,.089,di),z(j*.202,1.025,.06,.094,.212,.086,Zi,vt,0,j*.26),z(j*.109,.848,.178,.043,.066,.059,Ni);I(0,.871,.035,.347,.091,.315,Wn),I(0,.876,.199,.092,.057,.032,ne),z(0,1.357,.004,.064,.074,.061,ii),z(0,1.515,.03,.106,.133,.105,Ni),z(0,1.48,.112,.032,.049,.036,ii);for(let j of[-1,1])z(j*.107,1.512,.031,.023,.037,.026,ii),I(j*.041,1.537,.126,.026,.008,.013,P);return z(0,1.616,.023,.116,.112,.114,P),z(0,1.658,.025,.129,.125,.125,Wn,G),I(0,1.611,.042,.26,.034,.251,tt),z(0,1.733,.024,.047,.065,.044,Wn),I(0,1.65,.145,.041,.046,.017,ne),[S,A]}function at(h,_){if(Q.has(_.id))return;Q.add(_.id);let S=new Rn,A=[],D=[],I=[];S.position.set(_.x,0,_.z),S.rotation.y=h[2];let z=(j,X,it,ht,Rt,zt,Ft,le)=>{let Me=new pn;Me.position.set(X,it,ht),Me.scale.set(Rt,zt,Ft),j.add(Me);let _e=Ce.gates.some(Kn=>Kn.id===_.id)?Math.floor(_.x/66)+","+Math.floor(_.z/66):"legacy",fn=le.id+"|"+_e,sn=Yi.get(fn);sn||(sn={mat:le,parts:[],mesh:null},Yi.set(fn,sn));let $n={node:Me,batch:sn,i:sn.parts.length};sn.parts.push($n),I.push($n)};for(let j of[-1,1]){let X=new Rn;X.position.x=j*1.28,S.add(X),A.push({pivot:X,side:j});let it=-j*.64;z(X,it,1.657,0,1.267,2.994,.119,M),_.portal&&j===1&&z(X,-1.279,1.657,0,.061,2.994,.142,L);for(let ht of[-1,1]){let Rt=ht*.068;z(X,it,1,Rt,1.046,1.015,.026,L),z(X,it,2.43,Rt,1.046,1.007,.026,L);for(let zt of[1.5,1.69,2.92])z(X,it,zt,Rt,1.206,.047,.081,R);for(let zt of[-1,1])z(X,it+zt*.503,2.43,Rt,.031,1.02,.051,ve),z(X,it+zt*.491,1,Rt,.025,.99,.047,T);for(let zt of[-.31,0,.31])z(X,it+zt,2.43,Rt,.031,.896,.051,R);z(X,-j*1.03,1.387,Rt,.126,.163,.052,ne),z(X,-j*1.036,1.347,ht*.107,.059,.071,.047,tt)}}if(_.guardSide)for(let j of _.pair?[-1,1]:[1])D.push(st([...h,_.guardSide],j));S.updateMatrixWorld(!0),bn.push({gate:_,group:S,parts:I,angle:h[2],hinges:A,guards:D,open:0,waiting:!1,swing:1,access:"unbuilt"})}function bt(){for(let h of Yi.values()){let _=new Kr(et,h.mat,h.parts.length);for(let S of h.parts)_.setMatrixAt(S.i,S.node.matrixWorld);_.receiveShadow=e,_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),_.boundingSphere.radius+=1.55,h.mesh=_,i.add(_)}}function St(h){for(let{pivot:_,side:S}of h.hinges)_.rotation.y=S*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:_,batch:S,i:A}of h.parts)S.mesh.setMatrixAt(A,_.matrixWorld),S.mesh.instanceMatrix.needsUpdate=!0}function w(h,_){return ks.gates.find(S=>Math.hypot(h-S.x,_-S.z)<.15)||Ce.gates.find(S=>Math.hypot(h-S.x,_-S.z)<.1)||Ce.thresholds.filter(S=>Math.hypot(h-S.x,_-S.z)<.1).map(S=>({...S,label:S.name,guardSide:1,pair:!0}))[0]}function O(h,_,S,A=!1){for(let D of bn){if(!D.open&&!D.waiting&&Math.abs(D.gate.x-h)>4.4&&D.access!=="portal"||!D.open&&!D.waiting&&Math.abs(D.gate.z-_)>4.4&&D.access!=="portal")continue;let I=Nh(h,_,D.gate,D.waiting),z=D.access==="open"&&(I.near||!I.clear&&D.open>.55);if(z&&!D.waiting&&D.open<.02){let X=(h-D.gate.x)*Math.sin(D.angle)+(_-D.gate.z)*Math.cos(D.angle);D.swing=D.gate.id==="cabinet"||X<=0?1:-1}D.waiting=z;let j=f0(D.open,z,S,Oh||A);D.open!==j&&(D.open=j,St(D))}}function J(h,_){return bn.every(S=>{let A=S.gate;if(Math.abs(A.x-h)>3.2||Math.abs(A.z-_)>3.2)return!0;let D=Nh(h,_,A);return(A.id==="cross"||A.id==="screen")&&Math.abs(D.along)<.19&&Math.abs(D.cross)>1.23&&Math.abs(D.cross)<ks.w+.06?!1:(S.access==="open"&&S.open>=.78||D.clear)&&S.guards.every(([z,j])=>Math.hypot(h-z,_-j)>.27)})}Hn([0,9.3,0]),Hn([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])ye(-.1,h,h+8);ye(4.3,-12.95,6),ye(8.35,-12.95,7);let W=y("#625e57",o,.86),V=y("#536a69",o,.86);function rt(h,_,S,A,D,I=!1){if(A<.33||D<.44)return;let z=(X,it,ht,Rt,zt,Ft,le=0)=>H(h+(I?it:X),S+le,_+(I?X:it),I?zt:Rt,ht,I?Rt:zt,Ft);z(0,0,.048,D*.64,A,W);for(let X of[-1,1])z(X*D*.33,0,.071,.085,A,V,-.014),z(X*D*.371,0,.094,.035,A,ve,-.022);let j=Math.max(1,Math.floor(A/2.8));for(let X=0;X<j;X++){let it=(X+.5)*A/j-A*.5;z(0,it,.088,D*.71,.175,R,-.017),z(0,it,.096,D*.59,.047,V,-.021)}}H(0,4.56,-2.66,4.7,.26,24.8,R),H(6.26,4.56,-12.95,8.1,.26,4.6,R),rt(0,-2.57,4.404,23.72,4.4),rt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let _=9.18-.714*h;H(0,4.35,_,4.66,.136,.105,h%4===0?b:T),h%4===0&&H(0,4.22,_,4.68,.07,.25,R)}for(let h=0;h<12;h++){let _=2.24+h*.707;H(_,4.35,-12.95,.1,.133,4.64,h%4===0?b:T),h%4===0&&H(_,4.24,-12.95,.19,.09,4.56,R)}let lt=y("#737d81",a);f("stone.webp",[lt],{bump:.012,repeatX:8,repeatY:8}),H(6.8,-.52,3.6,8.9,.61,20.5,lt),H(6.77,-.534,-8.7,8.91,.54,4.35,lt);let ut=y("#aeaa9b",a,.61),ft=y("#686c6c",a,.8),Tt=document.createElement("canvas");Tt.width=256,Tt.height=128;let It=Tt.getContext("2d"),Dt=It.createLinearGradient(0,0,256,128);Dt.addColorStop(0,"#1c3032"),Dt.addColorStop(.52,"#304448"),Dt.addColorStop(1,"#243c40"),It.fillStyle=Dt,It.fillRect(0,0,256,128);for(let h=0;h<320;h++){let _=s(h+4)*256,S=s(h+25)*128,A=6+s(h+378)*26;It.strokeStyle=h%4?"#99bbc115":"#e7d4a924",It.lineWidth=.25+s(h+51)*.65,It.beginPath(),It.moveTo(_,S),It.quadraticCurveTo(_+A*.6,S+1.6,_+A,S-.47),It.stroke()}let te=new kn(Tt);te.colorSpace=Ge,te.wrapS=te.wrapT=gi,te.repeat.set(2.2,1.8);let pe=(h,_,S,A)=>H((h.x0+h.x1)*.5,_,(h.z0+h.z1)*.5,h.x1-h.x0,S,h.z1-h.z0,A),ae=cn.bounds,Kt=cn.pool,me={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...me,x1:Kt.x0},{...me,x0:Kt.x1},{x0:Kt.x0,x1:Kt.x1,z0:me.z0,z1:Kt.z0},{x0:Kt.x0,x1:Kt.x1,z0:Kt.z1,z1:me.z1}])pe(h,-.34,.34,lt);Wt.push(ae),ct.push(Kt,...cn.lawns);for(let h of cn.lawns)pe(h,-.045,.106,kt);let Qt=w0(i,Kt,te,{lit:e}),Pe=y("#c0b9ab",a,.77),be=y("#928773",a,.83),Xn=y("#a1865f",a,.71,.13),ps=y("#8b7c65",a,.89),Fn=new Vn(.093,.099,1,16),Vs=new Gi(1,8,6);function Xe(h,_,S,A){yt(h,_,S,.99,.029,.99,ps,0,Fn,Math.PI/2),yt(h,_,S+A*.021,.027,.03,.023,Xn,0,vt);for(let D=0;D<5;D++){let I=D*Math.PI*2/5;yt(h+Math.cos(I)*.045,_+Math.sin(I)*.045,S+A*.022,.028,.015,.016,Xn,0,Vs,0,I)}}let qn=new Vn(.071,.109,1,6),Yn=new Vn(.087,.054,1,8);function nn(h,_,S,A,{bridge:D=!1,height:I=.43,finish:z=()=>0}={}){let j=S-h,X=A-_,it=Math.hypot(j,X);if(it<.075)return;let ht=-Math.atan2(X,j),Rt=j/it,zt=X/it,Ft=D?.5:.65,le=Math.max(1,Math.round(it/Ft)),Me=it/le,_e=(I-.119)/.311,fn=sn=>.119+(sn-.119)*_e;for(let sn=0;sn<le;sn++){let $n=(sn+.5)*Me,Kn=h+$n*Rt,Ti=_+$n*zt,lu=z(Kn,Ti),hu=D?Math.atan2(z(Kn+.015,Ti)-z(Kn-.015,Ti),.03):0;yt(Kn,lu+I,Ti,Me+(D?.012:.003),.101,.129,Pe,ht,et,0,hu),yt(Kn,lu+I-.067,Ti,Me-.009,.035,.109,be,ht,et,0,hu),yt(Kn,lu+.119,Ti,Me-.011,.059,.139,ut,ht,et,0,hu);for(let Q0 of[-1,1]){let Af=$n+Q0*Me*.24,pc=h+Af*Rt,mc=_+Af*zt,uu=z(pc,mc);yt(pc,uu+fn(.204),mc,.98,.131*_e,.98,Pe,ht,qn),yt(pc,uu+fn(.284),mc,1,.088*_e,1,be,ht,Yn),H(pc,uu+fn(.352),mc,.111,.075*_e,.111,ut,ht)}}for(let sn of[0,it]){let $n=h+sn*Rt,Kn=_+sn*zt,Ti=z($n,Kn);H($n,Ti+.096,Kn,.24,.14,.24,ut,ht),H($n,Ti+I*.56,Kn,.183,I*.76,.183,Pe,ht),H($n,Ti+I+.032,Kn,.235,.079,.235,be,ht),yt($n,Ti+I+.113,Kn,.106,.074,.106,Pe,ht,vt)}}let Le=cn.bridges[0],bi=(Le.z0+Le.z1)/2,Ji=Le.z1-Le.z0;for(let h of[Kt.x0,Kt.x1]){let _=(Kt.z0+Kt.z1)/2,S=Kt.z1-Kt.z0,A=h===Kt.x0?.062:-.062;H(h,-.258,_,.29,.61,S+.13,ft),H(h,.056,_,.291,.113,S+.18,ut),H(h,.118,_,.326,.047,S+.18,be);for(let[D,I]of[[Kt.z0+.2,Le.z0-.43],[Le.z1+.39,-10.51],[-9.21,Kt.z1-.21]])nn(h+A,D,h+A,I)}for(let h of[Kt.z0,Kt.z1]){let _=(Kt.x0+Kt.x1)*.5,S=Kt.x1-Kt.x0,A=h===Kt.z0?.073:-.073;H(_,-.258,h,S,.6,.24,ft),H(_,.057,h,S-.19,.112,.29,ut),H(_,.116,h,S-.23,.047,.31,be),nn(Kt.x0+.24,h+A,Kt.x1-.24,h+A)}Nt(Le,Os);let Qd=21,Ya=(Le.x1-Le.x0)/Qd;for(let h=0;h<Qd;h++){let _=Le.x0+(h+.5)*Ya,S=Os(_,bi),A=Math.atan2(Os(_+.01,bi)-Os(_-.01,bi),.02);yt(_,S-.209,bi,Ya+.022,.362,Ji+.3,ft,0,et,0,A);for(let D of[Le.z0-.155,Le.z1+.155])yt(_,S-.062,D,Ya-.013,.173,.129,h%4?ut:Pe,0,et,0,A),yt(_,S+.028,D,Ya+.004,.044,.159,be,0,et,0,A),h%3===1&&Xe(_,S-.033,D+(D>bi?.071:-.071),D>bi?1:-1)}for(let h of[Le.z0-.106,Le.z1+.106]){let _=A=>Os(A,bi),S=[Le.x0+.05,Le.x0+1.5,(Le.x0+Le.x1)*.5,Le.x1-1.5,Le.x1-.05];nn(S[0],h,S.at(-1),h,{bridge:!0,height:.69,finish:_});for(let A of S.slice(1,-1)){let D=_(A);H(A,D+.379,h,.162,.757,.206,Pe),H(A,D+.749,h,.224,.098,.253,be),yt(A,D+.831,h,.122,.109,.122,Pe,0,vt)}}function Zn(h,_,S,A){H(h,-.05,_,S+.6,.42,A+.75,nt),H(h,1.53,_,S,2.7,A,Mt);let D=_+A/2+.065;for(let z=-Math.floor(S/2);z<=Math.floor(S/2);z+=2)H(h+z,1.43,D,.15,2.63,.18,M),Bt([h+z+.82,D,Math.PI],1.28,1.71,.76,!0);let I=Math.atan2(1.06,A/2);for(let z of[-1,1])yt(h,3.34,_+z*A*.26,S+.85,.16,Math.hypot(A/2,1.06)+.65,B,0,et,z*I),H(h,2.83,_+z*(A/2+.35),S+.94,.16,.17,E);H(h,3.91,_,S+.46,.17,.15,E)}let Za=document.createElement("canvas");Za.width=512,Za.height=128;let fi=Za.getContext("2d");fi.fillStyle="#938e80",fi.fillRect(0,0,512,128),fi.globalAlpha=.38,fi.drawImage(a.image,0,0,512,128),fi.globalAlpha=1;for(let h=0;h<2;h++){let _=h*64,S=h*64;for(let A=-1;A<4;A++){let D=A*128+S;fi.fillStyle=A%3?"#615b5015":"#e0d7b921",fi.fillRect(D,_,128,64),fi.fillStyle="#504b413e",fi.fillRect(D,_,128,2),fi.fillRect(D,_,2,64),fi.fillStyle="#d5cec01f",fi.fillRect(D+2,_,1,64)}}let wo=new kn(Za);wo.colorSpace=Ge,wo.wrapS=wo.wrapT=gi,wo.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());let T0=y("#ada99e",wo,.94,0,{side:on}),Ja=[],tf=[],ef=[];function A0(h,_,S,A){for(let D of[-1,1]){let I=D*.218,z=.035,j=.375,X=S*.5,it=Ja.length/3,ht=A?h-X:_-X,Rt=ht+S;A?Ja.push(ht,z,_+I,Rt,z,_+I,ht,j,_+I,Rt,j,_+I):Ja.push(h+I,z,ht,h+I,z,Rt,h+I,j,ht,h+I,j,Rt),tf.push(ht/2.86,0,Rt/2.86,0,ht/2.86,1,Rt/2.86,1),ef.push(it,it+1,it+2,it+2,it+1,it+3)}}function C0(){let h=new Ye;h.setIndex(ef),h.setAttribute("position",new ge(Ja,3)),h.setAttribute("uv",new ge(tf,2)),h.computeVertexNormals();let _=new Ie(h,T0);_.receiveShadow=e,i.add(_)}function nf(h,_,S,A){if(S<.08)return;let D=(z,j,X,it,ht,Rt)=>H(h+(A?z:0),j,_+(A?0:z),A?X:ht,it,A?ht:X,Rt);D(0,.202,S,.4,.408,nt),A0(h,_,S,A),D(0,.415,S,.087,.445,ut),D(0,2.38,S,.051,.365,L),D(0,2.528,S+.035,.073,.485,T);for(let z of[-1,1])H(h+(A?0:z*.255),2.581,_+(A?z*.255:0),A?S+.04:.14,.07,A?.14:S+.04,E);let I=Math.floor(S/3.25);for(let z=1;z<=I;z++)D((z/(I+1)-.5)*S,.21,.115,.38,.451,ut)}function He(h,_,S){let A=(_+S)/2,D=S-_;H(h,1.18,A,.29,2.52,D,Mt),nf(h,A,D,!1),H(h,2.52,A,.53,.17,D+.12,B),H(h-.13,2.43,A,.17,.061,D+.1,E)}function Be(h,_,S){let A=(_+S)/2,D=S-_;H(A,1.18,h,D,2.52,.29,Mt),nf(A,h,D,!0),H(A,2.52,h,D+.12,.17,.53,B),H(A,2.42,h+.13,D+.1,.058,.17,E)}let Eo=cn.exits.east,wr=cn.exits.south,To=cn.exits.north;He(ae.x1+.3,ae.z0,Eo.z-1.42),He(ae.x1+.3,Eo.z+1.42,ae.z1),Be(ae.z1-.24,ae.x0,wr.x-1.42),Be(ae.z1-.24,wr.x+1.42,ae.x1+.34),Be(ae.z0-.23,ae.x0,To.x-1.42),Be(ae.z0-.23,To.x+1.42,ae.x1+.34),He(ae.x0+.225,ae.z0,-14.91),He(ae.x0+.225,-10.97,ae.z1);function rn(h,_,S,A=!1,D={}){let I=[h,_,S];Hn(I,{outer:!0,open:A,...D});let z=Math.cos(S),j=-Math.sin(S);for(let X of[-1,1])dt(h+X*1.76*z,_+X*1.76*j,4.03);for(let X=-2;X<=2;X++){let it=X*.22;gt(I,0,4.512-Math.abs(X)*.123,it,4.31+Math.abs(X)*.14,.122,.277,B)}gt(I,0,4.67,0,4.48,.082,.15,E),gt(I,0,4.09,0,4.1,.15,.916,b)}rn(ae.x1+.26,Eo.z,Math.PI/2,!0),rn(wr.x,ae.z1-.17,0,wr.open,{id:"yardSouth",label:wr.label}),rn(To.x,ae.z0-.16,Math.PI,To.open,{id:"yardNorth",label:To.label});let $i=[ae.x1+.26,Eo.z,Math.PI/2],$a=y("#a78350",null,.61,.29),R0=y("#4e382c",o,.69);gt($i,0,3.98,-.53,2.038,.78,.145,R0),gt($i,0,3.982,-.61,1.77,.753,.032,Zt);for(let h of[3.59,4.37])gt($i,0,h,-.608,2.11,.039,.096,$a);for(let h of[-1,1]){let _=h*1.196;gt($i,_,3.945,-.57,.246,.63,.089,M),gt($i,_,4.31,-.567,.332,.07,.155,$a),gt($i,h*1.56,4.22,-.427,.294,.13,.28,b),gt($i,h*1.56,4.13,-.431,.225,.06,.237,$a),gt($i,h*1.57,3.65,-.396,.401,.12,.27,L)}for(let h=0;h<12;h++){let _=(h-5.5)*.291;gt($i,_,4.315,-.654,.093,.083,.05,[b,$a,T][h%3])}let Bh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,_,S]of e?Bh:[Bh[0],Bh[3]]){let A=new wa("#ffbb78",S,5.6,2);A.position.set(h,1.71,_),i.add(A),Et(h+.38,.012,_,1.24,l,!1,.73,.11)}let I0=new Is(1,1),P0=y("#4e5441",a,.99),L0=y("#5c584c",a,.96);for(let h of cn.trees){for(let _=0;_<7;_++){let S=_*2.399+h.variant*.58,A=.14+s(_+h.variant*27)*.11,D=h.x+Math.cos(S)*A,I=h.z+Math.sin(S)*A;yt(D,.038,I,.093+s(_+19)*.043,.071+s(_+10)*.055,.084,_%3?L0:P0,S,I0,.16,.22)}Et(h.x,.019,h.z,2.14,l,!1,.67,.34)}let sf=Tm({block:yt,surface:y,stone:a,wood:o});function ms(h,_){sf(h,_),Et(h,.028,_,3.63,c,!0,.77)}for(let[h,_]of cn.posts)ms(h,_);let On=Mn.bounds,kh=On.x1+.19,Vh=On.z0-.18,Gh=On.z1+.18;function Tn(h,_,S,A,D=!1){let I=_===A,z=I?S-h:A-_,j=(h+S)*.5,X=(_+A)*.5;H(j,1.9,X,I?z:.185,3.8,I?.185:z,Mt),H(j,.49,X,I?z:.214,.78,I?.214:z,R),H(j,.91,X,I?z:.227,.084,I?.227:z,L);let it=Math.max(1,Math.floor(z/1.13));if(z>.39)for(let ht=0;ht<it;ht++)for(let Rt of[-.118,.118]){let zt=((ht+.5)/it-.5)*z,Ft=z/it-.091;H(j+(I?zt:Rt),.47,X+(I?Rt:zt),I?Ft:.043,.47,I?.043:Ft,L),H(j+(I?zt:Rt*1.22),.47,X+(I?Rt*1.22:zt),I?Ft-.068:.018,.36,I?.018:Ft-.068,R)}for(let ht of[3.51,3.65,3.87])H(j,ht,X,I?z:.22,.075,I?.22:z,ht===3.65?we:L);if(!D)for(let[ht,Rt]of[[.23,1],[.77,-1]]){let zt=I?h+z*ht:h,Ft=I?_:_+z*ht,le=Math.min(1.05,z*.36);H(zt,2.035,Ft,I?le:.226,1.35,I?.226:le,R);let Me=I?[zt,Ft+.173,Math.PI]:[zt+.173,Ft,-Math.PI/2],_e=I?[zt,Ft-.173,0]:[zt-.173,Ft,Math.PI/2];Bt(Me,le-.11,1.29,1.39,!0),Bt(_e,le-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Tn(...h);function Gs(h,_,S,A){let D=j=>Array.from(new Set(h.flatMap(X=>[X[j+"0"],X[j+"1"]]))).sort((X,it)=>X-it),I=D("x"),z=D("z");for(let j=1;j<I.length;j++)for(let X=1;X<z.length;X++){let[it,ht,Rt,zt]=[I[j-1],I[j],z[X-1],z[X]],Ft=(it+ht)*.5,le=(Rt+zt)*.5;h.some(Me=>je(Me,Ft,le))&&pe({x0:it,x1:ht,z0:Rt,z1:zt},_,S,A)}}let rf=Mn.approach.slice(0,4);Wt.push(...Mn.approach),Gs(rf,4.14,.28,R),rt(37.22,-12.95,4.017,4.77,2.45,!0),rt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let _=0;_<8;_++){let S=34.55+(h+.5)*1.01,A=-19.12+(_+.5)*1;if(!rf.some(I=>je(I,S,A)))continue;H(S,4,A,1.02,.105,.17,(_+h)%4===0?M:T)}for(let[h,_,S]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])ye(h,_,S);Wt.push(On),ct.push(...Mn.lawns);for(let h of Mn.lawns)pe(h,-.045,.106,kt);He(On.x0-.16,On.z0,-18.8),He(On.x0-.16,-16.08,On.z1),rn(On.x0-.13,Mn.entries.toCourt.z,Math.PI/2,!0);let Ao=Mn.exits.east,Co=Mn.exits.north,Ro=Mn.exits.south;He(kh,On.z0,Ao.z-1.42),He(kh,Ao.z+1.42,On.z1),Be(Vh,On.x0,Co.x-1.42),Be(Vh,Co.x+1.42,On.x1+.19),Be(Gh,On.x0,Ro.x-1.42),Be(Gh,Ro.x+1.42,On.x1+.19),rn(kh,Ao.z,Math.PI/2,Ao.open),rn(Co.x,Vh,Math.PI,Co.open,{id:"residenceNorth",label:Co.label}),rn(Ro.x,Gh,0,Ro.open,{id:"residenceSouth",label:Ro.label}),Zn(47.22,-28.54,8.63,3.71),Zn(60.35,-4.75,6.65,3.66);for(let[h,_]of Mn.posts)ms(h,_);let si=xn.bounds,Er=xn.northGate,Io=xn.eastGate,Hh=si.z0-.18,Wh=si.z1+.18,Xh=si.x1+.18,qh=si.x0-.15,Po=54.34,of=52.92,af=55.76;Wt.push(...xn.approach),Gs(xn.approach,4.18,.24,R),rt(Po,-28.05,4.061,5.27,2.67);for(let h of[of,af])Tn(h,-31,h,-24.83);for(let h=0;h<6;h++){let _=-30.61+h*1.03;H(Po,4.03,_,2.91,.132,.179,h%2?T:b)}ye(Po,-28.16,18),Wt.push(si),ct.push(...xn.lawns);for(let h of xn.lawns)pe(h,-.045,.106,kt);Be(Wh,si.x0,of),Be(Wh,af,si.x1),rn(Po,Wh,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Be(Hh,si.x0,Er.x-1.42),Be(Hh,Er.x+1.42,si.x1),He(Xh,si.z0,Io.z-1.42),He(Xh,Io.z+1.42,si.z1),rn(Er.x,Hh,Math.PI,Er.open,{id:"northCourtNorth",label:Er.label}),rn(Xh,Io.z,Math.PI/2,Io.open,{id:"northCourtEast",label:Io.label});let Lo=xn.westGate;He(qh,si.z0,Lo.z-1.42),He(qh,Lo.z+1.42,si.z1),rn(qh,Lo.z,-Math.PI/2,Lo.open,{id:"northCourtWest",label:Lo.label});for(let h=0;h<xn.arcade.length;h++){let _=xn.arcade[h];if(dt(46.1,_,3.81),dt(47.24,_,3.81),xn.arcade[h+1]-_<2.1){let S=_+.98;ln(46.14,S,1.96),H(46.64,4.35,S,1.73,.27,2,R),H(46.64,4.52,S,2.06,.17,2.05,B)}}Zn(47.47,-47.33,8.95,3.92),Zn(60.49,-48.16,8.48,3.89);for(let[h,_]of xn.posts)ms(h,_);let qe=en.bounds,hn=en.pond,Tr=en.northGate,Hs=en.eastGate,Ka=en.entry.x,cf=52.88,lf=55.8;Wt.push(...en.approach),Gs(en.approach,4.23,.23,R),rt(Ka,-48.46,4.114,6.37,2.63);for(let h of[cf,lf])Tn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let _=-50.94+h*1.03;H(Ka,4.07,_,2.87,.135,.178,h%3?T:b)}ye(Ka,-48.23,21),Be(qe.z1+.15,qe.x0,cf),Be(qe.z1+.15,lf,qe.x1),rn(Ka,qe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Be(qe.z0-.18,qe.x0,Tr.x-1.42),Be(qe.z0-.18,Tr.x+1.42,qe.x1+.19),He(qe.x1+.18,qe.z0,Hs.z-1.42),He(qe.x1+.18,Hs.z+1.42,qe.z1),He(qe.x0-.16,qe.z0,qe.z1),rn(Tr.x,qe.z0-.18,Math.PI,Tr.open,{id:"gardenNorth",label:Tr.label}),rn(qe.x1+.18,Hs.z,Math.PI/2,Hs.open,{id:"gardenEast",label:Hs.label});let Ws=new to;Ws.moveTo(qe.x0,-qe.z0),Ws.lineTo(qe.x1,-qe.z0),Ws.lineTo(qe.x1,-qe.z1),Ws.lineTo(qe.x0,-qe.z1),Ws.closePath();let hf=new nr;hf.absellipse(hn.x,-hn.z,hn.rx+.08,hn.rz+.08,0,Math.PI*2,!0),Ws.holes.push(hf);let uf=new va(Ws,42),ja=uf.attributes.uv;for(let h=0;h<ja.count;h++)ja.setXY(h,ja.getX(h)*.12,ja.getY(h)*.12);let Qa=new Ie(uf,kt);Qa.rotation.x=-Math.PI*.5,Qa.position.y=.008,Qa.receiveShadow=e,i.add(Qa);let D0=Fh(i,{x:hn.x,z:hn.z,rx:hn.rx+.045,rz:hn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},te,{lit:e}),z0=new Is(1,1);for(let[h,_,S]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let A=hn.x+Math.cos(h)*(hn.rx-.22),D=hn.z+Math.sin(h)*(hn.rz-.27);yt(A,S*.27-.077,D,_,S*.68,_*.81,h>2&&h<3?nt:ut,h,z0,.12,.34)}for(let h=0;h<56;h++){let _=h/56*Math.PI*2,S=(h+1)/56*Math.PI*2,A=hn.x+Math.cos(_)*(hn.rx+.105),D=hn.x+Math.cos(S)*(hn.rx+.105),I=hn.z+Math.sin(_)*(hn.rz+.105),z=hn.z+Math.sin(S)*(hn.rz+.105),j=Math.hypot(D-A,z-I),X=-Math.atan2(z-I,D-A),it=(A+D)*.5,ht=(I+z)*.5;H(it,-.163,ht,j+.02,.25,.174,nt,X),H(it,-.029,ht,j+.009,.132,.197,h%5===0?nt:ut,X),H(it,.043,ht,j+.004,.031,.15,Pe,X)}let U0=y("#c0bcab",Ct,.94,0,{side:on});function df(h){for(let _ of h.paths){let S=[],A=[],D=[];for(let j=0;j<_.length;j++){let[X,it]=_[j],[ht,Rt]=_[Math.max(0,j-1)],[zt,Ft]=_[Math.min(_.length-1,j+1)],le=Math.hypot(zt-ht,Ft-Rt),Me=h.pathHalfWidth;for(let _e of[-1,1]){let fn=X+(Ft-Rt)/le*Me*_e,sn=it-(zt-ht)/le*Me*_e;S.push(fn,.026,sn),A.push(fn/4.24,-sn/4.24)}if(j>0){let _e=j*2;D.push(_e-2,_e-1,_e,_e,_e-1,_e+1)}}let I=new Ye;I.setIndex(D),I.setAttribute("position",new ge(S,3)),I.setAttribute("uv",new ge(A,2)),I.computeVertexNormals();let z=new Ie(I,U0);z.receiveShadow=e,i.add(z)}}df(en);let Yh=en.pavilion,Zh=Yh.x,Jh=Yh.z,gs=(h,_,S,A,D)=>{let I=new Ie(new Vn(_,S,A,6),D);I.rotation.y=Math.PI/6,I.position.set(Zh,h,Jh),I.castShadow=e,I.receiveShadow=e,i.add(I)};gs(-.04,2.38,2.41,.1,ut),gs(.01,2.35,2.39,.06,nt);for(let[h,_]of Yh.columns)dt(h,_);gs(4.24,2.61,2.62,.16,we),gs(4.38,2.86,2.89,.12,E),gs(4.55,2.98,3.12,.213,B),gs(4.89,2.35,2.98,.49,B),gs(5.34,1.08,2.36,.41,B),gs(5.62,.4,1.08,.22,E),Z(Zh,5.88,Jh,.115,.39,q),ye(Zh,Jh,26);for(let[h,_]of en.lamps)ms(h,_);let tc=new Is(1,1);for(let[h,_]of en.rocks.entries())yt(_.x,_.h*.34,_.z,_.r,_.h*.67,_.r*.77,h%2?nt:ut,h*.86,tc,.19,.28);Zn(48.05,-75.25,8.8,4),Zn(60.16,-75.14,8.9,3.85);let wn=ei.bounds,N0=ei.approach,Oe=ei.water,pi=ei.bridge,Ar=wn.x0-.16,Xs=wn.x1+.18,Do=Hs.z;Wt.push(N0);for(let h of[Do-1.41,Do+1.41])Be(h,Hs.x,Ar);He(Ar,wn.z0,Do-1.42),He(Ar,Do+1.42,wn.z1),rn(Ar,Do,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Be(wn.z0-.16,Ar,Xs),Be(wn.z1+.16,Ar,Xs);let wi=ei.eastGate;He(Xs,wn.z0,wi.z-1.42),He(Xs,wi.z+1.42,wn.z1);let ec=(h,_,S,A)=>H((h+_)/2,-.019,(S+A)/2,_-h,.052,A-S,kt);ec(wn.x0,Oe.x0,wn.z0,wn.z1),ec(Oe.x1,wn.x1,wn.z0,wn.z1),ec(Oe.x0,Oe.x1,wn.z0,Oe.z0),ec(Oe.x0,Oe.x1,Oe.z1,wn.z1);let F0=Fh(i,{x:(Oe.x0+Oe.x1)*.5,z:(Oe.z0+Oe.z1)*.5,rx:(Oe.x1-Oe.x0)*.5,rz:(Oe.z1-Oe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},te,{lit:e});for(let h of[Oe.x0,Oe.x1])for(let[_,S]of[[Oe.z0,pi.z0],[pi.z1,Oe.z1]]){let A=Math.ceil((S-_)/.76),D=(S-_)/A,I=h===Oe.x0?1:-1;for(let j=0;j<A;j++){let X=_+(j+.5)*D;H(h,-.137,X,.22,.21,D+.005,nt),H(h+I*.025,-.03,X,.215,.164,D-.013,j%4?ut:nt),H(h+I*.025,.06,X,.235,.034,D-.006,Pe)}let z=h+I*.09;nn(z,_+.23,z,_+Math.min(1.63,(S-_)*.41),{height:.38}),nn(z,S-Math.min(1.74,(S-_)*.42),z,S-.24,{height:.38})}for(let h of[Oe.z0,Oe.z1]){let _=(Oe.x0+Oe.x1)*.5;H(_,-.048,h,Oe.x1-Oe.x0,.22,.22,ut),H(_,.064,h,Oe.x1-Oe.x0+.1,.035,.23,Pe),nn(Oe.x0+.13,h,Oe.x1-.13,h,{height:.38})}df(ei),Nt(pi,vr);let nc=(pi.z0+pi.z1)/2,O0=pi.z1-pi.z0,$h=18,Kh=(pi.x1-pi.x0)/$h;for(let h=0;h<$h;h++){let _=pi.x0+(h+.5)*Kh,S=vr(_,nc),A=Math.atan2(vr(_+.01,nc)-vr(_-.01,nc),.02);H(_,S-.18,nc,Kh+.016,.31,O0+.21,nt,0,et,0,A);for(let D of[pi.z0-.077,pi.z1+.077])H(_,S+.27,D,Kh+.012,.113,.126,ut,0,et,0,A),(h%4===0||h===$h-1)&&H(_,S+.143,D,.123,.36,.15,nt)}for(let[h,_]of ei.lamps)ms(h,_);for(let[h,_]of ei.rocks.entries())yt(_.x,_.h*.39,_.z,_.r,_.h*.71,_.r*.85,h%2?nt:ut,h*.86,tc,.19,.28);let Jn=yr,se=Jn.frame;rn(Xs,wi.z,Math.PI/2,wi.open,{id:"eastGardenEast",label:wi.label}),Wt.push(...Jn.arms);let B0=[{x0:wi.x-.14,x1:se.west+.02,z0:se.neckNorth-.18,z1:se.neckSouth+.2},{x0:se.west-.18,x1:se.east+.2,z0:se.north-.14,z1:se.south+.17}];Gs(B0,4.52,.23,R),Tn(wi.x,se.neckNorth,se.west,se.neckNorth),Tn(wi.x,se.neckSouth,se.west,se.neckSouth),Be(se.south,se.west,se.east),He(se.east,se.north,se.south);let ic=se.south-se.north,sc=(se.north+se.south)/2;H(se.east,3.54,sc,.265,1.96,ic,Mt),H(se.east-.155,3.94,sc,.128,.21,ic,R),H(se.east-.18,3.86,sc,.07,.042,ic,ve),H(se.east-.16,2.77,sc,.08,.102,ic,L);for(let h=0;h<Jn.bays.length;h++){let _=Jn.bays[h];dt(se.west,_),h&&ln(se.west,(_+Jn.bays[h-1])/2,_-Jn.bays[h-1]);let S=[se.east-.14,_,Math.PI/2];gt(S,0,1.52,.143,1.72,1.79,.154,R),Bt(S,1.58,1.27,1.03,!0)}let rc=se.west+.03,k0=[[se.north,se.neckNorth],[se.neckSouth,se.south]];for(let[h,_]of k0){if(_-h<.25)continue;let S=(h+_)*.5,A=_-h;H(rc,.143,S,.38,.28,A,nt),H(rc,.8,S,.225,.129,A,L),H(rc,.34,S,.19,.09,A,R);let D=Math.floor(A/.47);for(let I=0;I<D;I++)H(rc,.57,h+(I+.5)*A/D,.1,.46,.104,I%5===0?M:L)}for(let h=0;h<15;h++){let _=se.north+.54+h*1.22;H(se.center,4.21,_,3.54,.15,.143,h%3?T:b)}for(let[h,_]of Jn.lanterns.entries())ye(se.center,_,31+h);ye(91.37,wi.z,30);let jh=se.south-se.north+.52,oc=(se.north+se.south)/2;for(let h of[-1,1]){let _=se.center+h*1.03;yt(_,4.91,oc,2.24,.19,jh,B,0,et,0,-h*.345),H(se.center+h*2.087,4.57,oc,.108,.13,jh+.07,E),H(91.91,4.64,wi.z+h*1.72,4.95,.15,.16,B)}H(se.center,5.25,oc,.198,.16,jh+.2,E),rt(se.center,oc,4.343,se.south-se.north-.49,se.east-se.west-.19),Be(se.north,se.west-.05,Jn.end.x-1.42),Be(se.north,Jn.end.x+1.42,se.east+.05),rn(Jn.end.x,Jn.end.z,Math.PI,Jn.end.open,{id:"sideGalleryNorth",label:Jn.end.label}),H(92.1,-.07,-74.7,5.32,.14,14.95,kt),He(Xs,se.north,wn.z0-.16),Be(se.north,Xs,se.west-.04),Zn(106.6,-86.86,7.4,4.1);function ac(h,_,{room:S=!1,id:A,label:D}={}){for(let[I,z,j,X,it]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ht=_.filter(Ft=>Ft.side===I).sort((Ft,le)=>Ft.axis-le.axis),Rt=(Ft,le)=>{if(!(le-Ft<.025))if(S){it==="z"?Tn(Ft,z,le,z):Tn(z,Ft,z,le);let Me=it==="z",_e=(Ft+le)*.5;H(Me?_e:z,3.98,Me?z:_e,Me?le-Ft:.204,.4,Me?.204:le-Ft,R),H(Me?_e:z,4.11,Me?z:_e,Me?le-Ft:.234,.046,Me?.234:le-Ft,ve)}else it==="z"?Be(z,Ft,le):He(z,Ft,le)},zt=j;for(let Ft of ht){Rt(zt,Math.max(j,Ft.axis-1.42)),zt=Ft.axis+1.42;let le=it==="z"?Ft.axis:z,Me=it==="z"?z:Ft.axis,_e=I==="n"?Math.PI:I==="s"?0:I==="e"?Math.PI/2:-Math.PI/2;Ft.skip||rn(le,Me,_e,Ft.open,{id:S?A:A&&`${A}:${I}:${Ft.axis}`,label:Ft.label||D,requires:Ft.requires})}Rt(zt,X)}}function ff(h,_=!1){Wt.push(...h.arms),Gs(h.arms,4.32,.22,R);let S=[...new Set(h.arms.flatMap(X=>[X.x0,X.x1]))].sort((X,it)=>X-it),A=[...new Set(h.arms.flatMap(X=>[X.z0,X.z1]))].sort((X,it)=>X-it),D=(X,it)=>h.arms.some(ht=>X>ht.x0&&X<ht.x1&&it>ht.z0&&it<ht.z1),I=(X,it,ht)=>[0,h.line.length-1].some(Rt=>{let[zt,Ft]=h.line[Rt],[le,Me]=h.line[Rt?Rt-1:1];return ht==="z"?le===zt&&Math.abs(it-Ft)<.6&&Math.abs(X-zt)<=h.w:Me===Ft&&Math.abs(X-zt)<.6&&Math.abs(it-Ft)<=h.w}),z=(X,it,ht)=>{if(I((it+ht)/2,X,"z"))return;let Rt=Math.ceil((ht-it)/4.3);for(let zt=0;zt<Rt;zt++)Tn(it+(ht-it)*zt/Rt,X,it+(ht-it)*(zt+1)/Rt,X)},j=(X,it,ht)=>{if(I(X,(it+ht)/2,"x"))return;let Rt=Math.ceil((ht-it)/4.3);for(let zt=0;zt<Rt;zt++)Tn(X,it+(ht-it)*zt/Rt,X,it+(ht-it)*(zt+1)/Rt)};for(let X of S)for(let it=1;it<A.length;it++){let ht=A[it-1],Rt=A[it],zt=(ht+Rt)/2;D(X-.008,zt)!==D(X+.008,zt)&&j(X,ht,Rt)}for(let X of A)for(let it=1;it<S.length;it++){let ht=S[it-1],Rt=S[it],zt=(ht+Rt)/2;D(zt,X-.008)!==D(zt,X+.008)&&z(X,ht,Rt)}for(let X=1;X<h.line.length;X++){let[it,ht]=h.line[X-1],[Rt,zt]=h.line[X],Ft=Math.hypot(it-Rt,ht-zt),le=Math.max(1,Math.floor(Ft/1.3));for(let _e=0;_e<le;_e++){let fn=(_e+.5)/le,sn=it+(Rt-it)*fn,$n=ht+(zt-ht)*fn;H(sn,4.14,$n,it===Rt?h.w*2+.12:.17,.14,it===Rt?.17:h.w*2+.12,_e%3===0?b:T)}_?Ue.segment(it,ht,Rt,zt,h.w-.08,4.08,{blush:!0}):Ft>1.4&&rt((it+Rt)/2,(ht+zt)/2,4.192,Ft-.39,h.w*2-.21,it!==Rt);let Me=Math.max(1,Math.floor(Ft/5.6));for(let _e=0;_e<Me;_e++){let fn=(_e+.5)/Me;ye(it+(Rt-it)*fn,ht+(zt-ht)*fn,40+X+_e)}}}let pf=y("#53624f",o,.83),mf=y("#765354",o,.87),V0=y("#aa865f",o,.91);function Qh(h){let{x:_,z:S,w:A,d:D,kind:I}=h;if(I==="bookWall"){H(_,1.05,S,A,1.98,.081,R);for(let z of[-1,0,1])H(_+z*(A*.5-.056),1.01,S,.114,2,D+.06,L);for(let z of[.21,.59,1,1.43,1.89])if(H(_,z,S,A,.071,D+.16,L),z<1.6)for(let j=0;j<11;j++){let X=_-A*.435+j*A*.086,it=.165+j*7%5*.021;H(X,z+.04+it*.5,S+D*.13,.16+j%4*.025,it,D*.7,[$e,$,L,b][(j+Math.round(z*8))%4])}}else if(I==="rack"){H(_,1.08,S,A,.16,D,R),H(_,2.01,S,A+.12,.14,D+.1,L);for(let z of[-1,1])H(_,1.02,S+z*(D-.11)*.5,A,2.03,.12,R);for(let z of[.23,.61,1.05,1.51])H(_,z,S,A,.072,D,L);for(let z=0;z<8;z++){let j=S-D*.36+z*D*.103;H(_,.84+z%2*.025,j,A*.68,.32,.115,[$e,b,L][z%3]),H(_,1.27+z%3*.035,j,A*.6,.29,.135,[$e,$,L][z%3])}}else if(I==="chest")H(_,.33,S,A,.64,D,R),H(_,.68,S,A+.07,.11,D+.07,L),H(_,.41,S+D*.52,A*.16,.12,.038,q);else if(I==="bed"){H(_,.23,S,A,.39,D,R),H(_,.46,S,A-.19,.2,D-.17,pf),H(_-.55,.6,S+.03,A*.64,.12,D*.83,mf);for(let z of[-1,1])for(let j of[-1,1])H(_+z*(A*.5-.07),1.25,S+j*(D*.5-.07),.13,2.5,.13,L);H(_,2.49,S,A+.13,.14,D+.13,L),H(_-A*.46,1.49,S,.08,1.81,D-.02,Jt)}else if(I==="screen"){H(_,.12,S,A+.2,.19,D+.23,R),H(_,1.06,S,A,1.65,D,L);for(let z=-1;z<=1;z++)Bt([_+z*A/3,S+D*.55,Math.PI],A/3-.17,1.25,.44,!0)}else{let z=I==="bench"?.46:.76;H(_,z,S,A+.065,.12,D+.065,L);for(let j of[-1,1])for(let X of[-1,1])H(_+j*A*.37,z*.48,S+X*D*.34,.13,z*.98,.13,R);I==="table"&&(H(_+.37,z+.086,S+.04,.73,.041,.33,$e),H(_-.67,z+.095,S-.053,.26,.115,.23,tt))}}function G0(h){let _=h.bounds,S=(_.x0+_.x1)/2,A=(_.z0+_.z1)/2,D=_.x1-_.x0,I=_.z1-_.z0;ac(_,[h.door],{room:!0,id:h.id,label:h.label}),H(S,4.28,A,D+.66,.28,I+.51,R),H(S,4.41,A,D+.98,.16,I+.83,b);for(let z of[-1,1]){let j=(I+1.16)*.5;yt(S,4.93,A+z*j*.48,D+1.36,.19,j+.24,B,0,et,z*.26,0),H(S,4.56,A+z*(j+.08),D+1.44,.14,.12,E)}H(S,5.29,A,D+1.53,.145,.16,E),rt(S,A,4.123,D-.57,I-.4,!0);for(let z=_.x0+.95;z<_.x1-.4;z+=1.36)H(z,4.03,A,.145,.15,I+.3,T);for(let z of[S-D*.23,S+D*.23])Qe(z,A,Math.round(z)%31);if(h.style!=="guard"){let z=h.style==="private"||h.style==="reading"?pf:mf;H(S,.004,A,D*.53,.032,I*.54,V0),H(S,.018,A,D*.53-.2,.022,I*.54-.2,z)}for(let z of h.furniture)Qh(z)}for(let h of Lh.links)ff(h);for(let h of Lh.courts){let _=h.bounds;Wt.push(_),ct.push(...h.lawns);for(let S of h.lawns)pe(S,-.045,.106,kt);ac(_,h.gates,{id:h.id});for(let[S,A]of h.lamps)ms(S,A);for(let S of h.rooms)G0(S)}let De=ks,tu=y("#564739",a,.91),H0=y("#6d554b",o,.83);function W0(){Wt.push(...De.arms),Gs(De.arms,4.33,.231,R);let h=[];for(let I of De.arms)h.push({x0:I.x0-11.1,x1:I.x1+11.1,z0:I.z0-9.4,z1:I.z1+9.4});Gs(h,-.188,.164,tu),Be(-30.63,120.4,232.3),Be(-10.35,120.4,234),He(234,-81.4,-30.6),He(255.12,-80.4,-30.4),He(120.41,-29.6,-24.8),Be(-41.12,97.32,114.3),Zn(132.03,-33.95,9.12,4.85),Zn(154.7,-34.86,12.5,5.1),Zn(187.14,-34.7,11.8,5),Zn(218.83,-7.42,12.1,4.9),Zn(260.96,-58.63,9.5,4.9),Zn(228.4,-69.3,10.3,5.5);let _=[...new Set(De.arms.flatMap(I=>[I.x0,I.x1]))].sort((I,z)=>I-z),S=[...new Set(De.arms.flatMap(I=>[I.z0,I.z1]))].sort((I,z)=>I-z),A=(I,z)=>De.arms.some(j=>I>j.x0&&I<j.x1&&z>j.z0&&z<j.z1);function D(I,z,j,X){let it=z-I,ht=(I+z)*.5;if(it<.015||!X&&Math.abs(j-De.line[0][0])<.52&&Math.abs(ht-De.line[0][1])<=De.w||X&&Math.abs(j-De.line.at(-1)[1])<.62&&Math.abs(ht-De.line.at(-1)[0])<=De.w)return;H(X?ht:j,.68,X?j:ht,X?it:.2,1.37,X?.2:it,Mt),H(X?ht:j,.158,X?j:ht,X?it:.3,.3,X?.3:it,tu),H(X?ht:j,1.376,X?j:ht,X?it:.33,.12,X?.33:it,Pe);let Rt=Math.max(1,Math.ceil(it/3.62)),zt=it/Rt;for(let Ft=0;Ft<Rt;Ft++){let le=I+(Ft+.5)*zt,Me=X?le:j,_e=X?j:le;H(Me,.21,_e,.34,.34,.35,ut),Z(Me,2.07,_e,.132,3.54,M),H(Me,3.96,_e,.47,.23,.47,H0),H(Me,4.103,_e,.53,.105,.52,b)}H(X?ht:j,4.09,X?j:ht,X?it:.24,.23,X?.24:it,L),H(X?ht:j,4.263,X?j:ht,X?it+.07:.52,.112,X?.52:it+.07,B)}for(let I of _)for(let z=1;z<S.length;z++){let j=S[z-1],X=S[z],it=(j+X)*.5;A(I-.008,it)!==A(I+.008,it)&&D(j,X,I,!1)}for(let I of S)for(let z=1;z<_.length;z++){let j=_[z-1],X=_[z],it=(j+X)*.5;A(it,I-.008)!==A(it,I+.008)&&D(j,X,I,!0)}for(let I=1;I<De.line.length;I++){let[z,j]=De.line[I-1],[X,it]=De.line[I],ht=Math.hypot(X-z,it-j),Rt=Math.max(1,Math.ceil(ht/2.42));for(let Ft=0;Ft<Rt;Ft++){let le=(Ft+.5)/Rt,Me=z+(X-z)*le,_e=j+(it-j)*le;H(Me,4.16,_e,z===X?De.w*2+.18:.128,.133,z===X?.128:De.w*2+.18,Ft%3?T:b)}I===De.line.length-1&&Ue.segment(z,j,X,it,De.w-.1,4.09,{blush:!0});let zt=Math.max(1,Math.round(ht/8.1));for(let Ft=0;Ft<zt;Ft++){let le=(Ft+.5)/zt;ye(z+(X-z)*le,j+(it-j)*le,60+I*7+Ft)}}for(let I of De.gates.filter(z=>z.id==="cross"||z.id==="screen")){I.axis==="x"?(He(I.x,I.z-De.w,I.z-1.42),He(I.x,I.z+1.42,I.z+De.w)):(Be(I.z,I.x-De.w,I.x-1.42),Be(I.z,I.x+1.42,I.x+De.w)),rn(I.x,I.z,I.axis==="x"?Math.PI/2:Math.PI,!0);let z=[I.x,I.z,I.axis==="x"?Math.PI/2:Math.PI];gt(z,0,3.94,-.49,1.87,.3,.103,R),gt(z,0,3.78,-.56,1.91,.039,.096,ve)}}function X0(){let h=De.court,_=De.room,S=De.gallery,A=De.threshold;Wt.push(h,S),ct.push(...De.lawns);for(let ht of De.lawns)pe(ht,-.045,.106,kt);ac(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:De.courtyardEntry,open:!0},{side:"e",axis:So.line[0][1],open:!0}]);for(let[ht,Rt]of De.posts)ms(ht,Rt);for(let ht of[S.x0,S.x1])Tn(ht,S.z0,ht,h.z0,!0);let D=(S.x0+S.x1)*.5,I=S.x1-S.x0,z=(_.z0+h.z0)*.5,j=h.z0-_.z0;Tn(S.x0,_.z0,S.x1,_.z0,!0),Tn(S.x0,_.z0,S.x0,S.z0,!0),Tn(S.x1,_.z0,S.x1,S.z0,!0);for(let ht of De.adjacentRooms)Tn(ht.bounds.x1,_.z0,ht.bounds.x1,S.z0,!0);let X=[...De.adjacentRooms,{id:"shinRoom",x:A,bounds:_}],it=S.x0;for(let ht of X){Tn(it,S.z0,ht.x-1.42,S.z0,!0);let Rt=ht.id==="shinRoom";rn(ht.x,S.z0,0,!1,{id:ht.id,label:Rt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),it=ht.x+1.42}Tn(it,S.z0,S.x1,S.z0,!0);for(let ht of[_.z0,S.z0,h.z0])H(D,3.97,ht,I+.075,.43,.186,R),H(D,4.105,ht,I+.11,.051,.23,T);H(D,4.28,z,I+.45,.251,j+.43,R);for(let ht of[-1,1])yt(D,4.86,z+ht*j*.26,I+.8,.154,j*.547+.33,B,0,et,ht*.275,0);H(D,5.25,z,I+.9,.138,.146,E),Ue.segment(S.x0+.14,-105.6,S.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ht of[243.68,249.4,254.48])ye(ht,-105.67,Math.round(ht))}function q0(){let h=So,_=h.bounds,[S]=h.line.at(-1);ff(h,!0),Wt.push(_),ct.push(...h.lawns),ac(_,[{side:"s",axis:S,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let I of h.lawns)pe(I,-.045,.106,kt);for(let[I,z]of h.lamps)ms(I,z);for(let[I,z]of h.pillars)dt(I,z,3.54);let A=h.hall;Ue.segment(A.x-A.w/2+.19,A.z,A.x+A.w/2-.19,A.z,A.d*.5-.28,4.045,{blush:!0}),Wt.push({x0:A.x-A.w/2,x1:A.x+A.w/2,z0:A.z-A.d/2,z1:A.z+A.d/2});for(let I of[-1,1]){let z=A.z+I*A.d*.47;ln(A.x,z,A.w,!0),H(A.x,3.82,z,A.w+.32,.13,.2,we),H(A.x,3.93,z,A.w+.45,.094,.24,b),yt(A.x,4.52,A.z+I*A.d*.245,A.w+.82,.154,A.d*.525,B,0,et,I*.275,0),H(A.x,4.1,A.z+I*A.d*.515,A.w+.96,.102,.164,E)}H(A.x,4.99,A.z,A.w+1,.157,.184,E),H(A.x,4.16,A.z,A.w,.183,A.d,R);for(let[I,z]of[[266.04,-128.88],[274.19,-128.88]])ye(I,z,Math.round(I));for(let I of h.benches)Qh({...I,kind:"bench"});Qh({...h.screen,kind:"screen"});for(let[I,z,j,X]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])yt(I,X*.24,z,j,X*.61,j*.74,ut,.72,tc,.18,.24);Zn(265.61,-140.97,7.68,3.89),pe({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,tu)}W0(),X0(),q0(),Xt(),C0();let Y0=qt.length,gf=[],Z0=n0({box:H,block:yt,cyl:Z,meshPaving:At,surface:y,stone:a,wood:o,meadowMap:ze,waterMap:te,boxG:et,sphere:vt,shutGate:rn,door:Hn,streetLamp:sf,galleryLamp:ue,ladiesStyle:Ue,guardModel:st,red:M,plinth:nt,pavingMat:Ut,scene:i,addGardenPondLife:Fh,fullTrees:gf,rockShape:tc}),eu=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>y(h,null,1)),J0=new Is(1,1),xf=U.clone();function zo(h,_,S){Vt.push([h,_,S]),Z(h,1.2,_,.115,2.64,xf);for(let A=0;A<6;A++){let D=A*2.39+S,I=h+Math.cos(D)*(.75+.43*s(A+10)),z=_+Math.sin(D)*(.59+.45*s(A+117)),j=2.42+s(A+1)*1.25,X=new K(h,1.66+s(A+35)*.7,_),it=new K(I,j,z),ht=it.clone().sub(X),Rt=new Ie(_t,U);Rt.position.copy(X.clone().addScaledVector(ht,.5)),Rt.scale.set(.047,ht.length(),.047),Rt.quaternion.setFromUnitVectors(new K(0,1,0),ht.normalize()),i.add(Rt),oe.push(Rt);for(let zt=0;zt<20;zt++){let Ft=zt*2.39,le=.22+s(zt+A*37+S*9)*.58,Me=I+Math.sin(Ft)*le,_e=z+Math.cos(Ft)*le,fn=j+s(zt+72+A*59)*.62-.29;yt(Me,fn,_e,.22+s(zt+52)*.28,.16+s(zt+73)*.2,.26+s(zt+624)*.16,eu[(S+A+zt)%eu.length],Ft,J0)}}}zo(92.11,-73.72,1),zo(92.04,-79.24,2),zo(5.54,4.9,0),zo(5.67,-3,1);for(let h of[...cn.trees,...Mn.trees,...xn.trees,...en.trees,...ei.trees,...Lh.courts.flatMap(_=>_.trees),...ks.trees,...So.trees])zo(h.x,h.z,h.variant);for(let[h,_]of[[5.49,-3],[5.54,4.9]])H(h,-.11,_,1.88,.18,1.63,nt),H(h,-.016,_,1.6,.07,1.35,$);i.add(new ba("#b8bfd5","#755641",1.21),new Ta("#c4aa8d",.25));let Ki=new Ds("#a3bedf",1.08);if(Ki.position.set(5,12,2),Ki.target.position.set(0,0,-3),i.add(Ki,Ki.target),e){Ki.castShadow=!0;let h=Ki.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Ki.shadow.mapSize.set(1024,1024),Ki.shadow.bias=-15e-5,Ki.shadow.normalBias=.026,_n.shadowMap.autoUpdate=!1,_n.shadowMap.needsUpdate=!0}let _f=new Ds("#ffc284",1.06);_f.position.set(-5,5,9),i.add(_f);let cc=new Ds("#ebd5af",0);cc.position.set(-5,12,6),i.add(cc);let vf=new Ds("#ffad62",.53);vf.position.set(1,2,-14),i.add(vf);let lc=new Map;for(let h=0;h<qt.length;h++){let _=qt[h];_.newGround=h>=Y0;let S=_.newGround?Math.floor(_.x/68)+","+Math.floor(_.z/68):"original",A=_.g.id+"-"+_.m.id+"-"+S;lc.has(A)||lc.set(A,[]),lc.get(A).push(_)}let Uo=new pn;for(let h of lc.values()){let _=new Kr(h[0].g,h[0].m,h.length);h.forEach((S,A)=>{Uo.position.set(S.x,S.y,S.z),Uo.rotation.set(S.rx,S.rot,S.rz,h[0].newGround?"YXZ":"XYZ"),Uo.scale.set(S.w,S.h,S.d),Uo.updateMatrix(),_.setMatrixAt(A,Uo.matrix)}),_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),i.add(_),e&&(_.castShadow=_.material!==lt&&_.material!==Ht&&_.material!==Ut,_.receiveShadow=!0),(eu.includes(_.material)||_.material===xf)&&ie.push(_)}let nu=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ge,h.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy());let _=new xi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:on,toneMapped:!1});for(let[S,A,D]of Vt){let I=3.63+D%3*.22,z=h.image.width/h.image.height,j=new Ie(mt,_);j.position.set(S,I*.5-.045,A),j.scale.set(I*z*(D%2?-1:1),I,1),i.add(j),nu.push(j)}for(let[S,A,D,I]of gf){let z=new Ie(mt,_);z.position.set(S,D*.5-.053,A),z.scale.set(D*(h.image.width/h.image.height)*(I%2?-1:1),D,1),i.add(z),nu.push(z)}for(let S of[...ie,...oe])S.visible=!1;g()},void 0,()=>{}),bt(),i.updateMatrixWorld(!0);let{x:de,z:he,yaw:dn}=qa.route.spawn,Cr=-.037,qs=!1,No=0,Fo=0,Oo=0,Fi=null,Rr=null,iu=!1,yf=0,Bo=window.PTASHKA_PROGRESS,Bn=new URLSearchParams(location.search),su=Bo?.read(),hc=Bn.get("preview")==="patrol"||Bn.get("preview")==="ring"||Bn.get("preview")==="umen"||Bn.get("preview")==="ladies"||Bn.get("preview")==="service"||Bn.get("preview")==="carving";if(hc&&(de=208,he=-394.5,dn=0),Bn.get("preview")==="ring"&&(de=20,he=491,dn=Math.PI),Bn.get("preview")==="umen"&&(de=162,he=567,dn=0),Bn.get("preview")==="ladies"&&(de=292,he=-138,dn=0),Bn.get("preview")==="service"&&(dn=Math.PI,de=-111.5,he=121),Bn.get("preview")==="carving"&&(de=297,he=-128,dn=0,Cr=.12),!hc&&Bn.get("start")==="umen"&&(de=162,he=514,dn=0),!hc&&Bn.get("from")!=="cabinet"&&(Bn.get("resume")==="1"||su?.active==="walk")){let h=su?.walk,_=!!h&&(h.layer==="wall"||h.layer==null&&Im(h.x,h.z))&&us(h.x,h.z)!==null,S=h&&(d0(h)||(bo(h.x,h.z,_)?h:Um(Ce.ladies,h,(A,D)=>bo(A,D,!1))??km(Ce.service,h,(A,D)=>bo(A,D,!1))??v0(h.x,h.z,Kt)));S&&bo(S.x,S.z,S===h&&_)&&(de=S.x,he=S.z,qs=S===h&&_,dn=S.yaw??h.yaw,Cr=Math.max(-.62,Math.min(.59,S.pitch??h.pitch)))}let uc=!1,dc=0,Mf="";function Ir(h=!1){if(hc)return;let _={x:+de.toFixed(5),z:+he.toFixed(5),yaw:+Math.atan2(Math.sin(dn),Math.cos(dn)).toFixed(5),pitch:+Cr.toFixed(5),layer:qs?"wall":"ground",label:Sn("place").textContent},S=JSON.stringify(_);!h&&(!uc||Mf===S)||Bo?.save("walk",_,{claim:h})&&(Mf=S,uc=!0)}function ru(h){for(let _ of bn)_.access=g0(_.gate,h)}ru(su),addEventListener("storage",h=>{(h.key===Bo?.key||h.key===null)&&ru(Bo?.read())}),addEventListener("pageshow",()=>ru(Bo?.read())),O(de,he,0,!0),hi.dataset.doorLayout=JSON.stringify(bn.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let $0=1.67,Ei=new Set,ou=new Gt,xs=new Gt,Pr=new Gt,Sf=new Gt,au=()=>Sn("controls").classList.add("faded"),K0=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function bf(){iu&&(Ir(),location.assign(qa.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Ir()),addEventListener("keydown",h=>{br.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&bf(),K0.includes(h.code)&&(h.preventDefault(),Ei.add(h.code),au()))}),addEventListener("keyup",h=>Ei.delete(h.code));let fc=()=>{Ei.clear(),Pr.set(0,0),Fi=null,Rr=null,No=Fo=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"),fs.classList.remove("grabbing")};addEventListener("blur",()=>{Ir(),fc()}),document.addEventListener("visibilitychange",()=>{Oo=0,document.hidden&&(Ir(),fc())}),fs.addEventListener("pointerdown",h=>{h.button!==0||Fi||(Fi={id:h.pointerId,x:h.clientX,y:h.clientY},fs.setPointerCapture(h.pointerId),fs.classList.add("grabbing"),au())}),fs.addEventListener("pointermove",h=>{Fi?.id===h.pointerId&&(dn-=(h.clientX-Fi.x)*.0046,Cr=Math.max(-.62,Math.min(.59,Cr-(h.clientY-Fi.y)*.00385)),Fi.x=h.clientX,Fi.y=h.clientY)});let j0=h=>{Fi?.id===h.pointerId&&(Fi=null,fs.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])fs.addEventListener(h,j0);function wf(h){let _=ui.getBoundingClientRect(),S=_.width*.335,A=(h.clientX-(_.left+_.width*.5))/S,D=(h.clientY-(_.top+_.height*.5))/S,I=Math.hypot(A,D);I>1&&(A/=I,D/=I);let z=.13,j=Math.min(1,I);if(j<z)No=Fo=0;else{let X=(j-z)/(j*(1-z));No=A*X,Fo=D*X}ui.style.setProperty("--jx",A*S+"px"),ui.style.setProperty("--jy",D*S+"px")}ui.addEventListener("pointerdown",h=>{Rr===null&&(Rr=h.pointerId,ui.setPointerCapture(h.pointerId),wf(h),au())}),ui.addEventListener("pointermove",h=>{Rr===h.pointerId&&wf(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])ui.addEventListener(h,_=>{Rr===_.pointerId&&(Rr=null,No=Fo=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"))});E0.onclick=bf,Sn("help").onclick=()=>{fc(),br.showModal()},Sn("close").onclick=()=>br.close(),br.addEventListener("click",h=>{h.target===br&&br.close()});let cu="",ji=null;function Ef(){let h=qa.portals.cabinetDoor;iu=Math.hypot(de-h.at[0],he-h.at[2])<2.1&&(Math.cos(dn)<-.22||he>8.38);let S=Xa(de,he)||Dh(de,he)||(de>89.21?Ih(de,he):null)||(de>64.38?Rh(de,he):null)||(he<-44.28?Ch(de,he):null)||(he<-24.62?Ah(de,he):null)||(de>34.54?Th(de,he):null),A=S||(de>10.23?Kd(de,he):null),D=Math.abs(de)<2.06&&he>=-15.15&&he<=9.44||de>=-2.05&&de<=10.25&&he>=-15.05&&he<=-10.95;ji=!A&&!D?Eh(de,he,!1,qs):null,ji&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,cc.intensity=.84):!ji&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,cc.intensity=0);let I=ji?.id||(ks.labels[S?.id]||Jd[S?.id]?S.id:S?.id==="sideGallery"?"sideGallery":S?.id==="eastGardenPassage"?"eastGardenPassage":S?.id==="eastGarden"?S.surface==="bridge"?"eastGardenBridge":"eastGarden":S?.id==="gardenPassage"?"gardenPassage":S?.id==="gardenPavilion"?"gardenPavilion":S?.id==="garden"?"garden":S?.id==="northPassage"?"northPassage":S?.id==="privateCourt"?"privateCourt":S?.id==="eastPassage"?"eastPassage":S?.id==="residence"?"residence":A?.surface==="bridge"?"bridge":A?.surface==="grass"?"lawn":A?"courtyard":de>8.04?"gate":de>1.92||he<-10.9?"turn":he>6.1?"cabinet":"gallery");cu!==I&&(cu=I,Sn("place").textContent=ji?.label||{...ks.labels,...Jd,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[cu]),E0.hidden=!iu;let z=bn.filter(X=>X.access==="open"?Nh(de,he,X.gate,X.waiting).near:Math.hypot(de-X.gate.x,he-X.gate.z)<2.1).sort((X,it)=>Math.hypot(de-X.gate.x,he-X.gate.z)-Math.hypot(de-it.gate.x,he-it.gate.z))[0],j=I==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":z?z.gate.label+(z.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":z.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":z.access==="portal"?"":z.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):I==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":I==="courtyard"&&de>33.37&&Math.abs(he-Eo.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":I==="privateCourt"&&he<-43&&Math.abs(de-Er.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":I==="garden"&&he<-70.3&&Math.abs(de-Tr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":I==="eastGarden"&&de>88.1&&Math.abs(he-wi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":I==="sideGallery"&&he<Jn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":I==="residence"&&he<-23.45&&Math.abs(de-Po)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":I==="residence"&&de>60.1&&Math.abs(he-Ao.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":I==="courtyard"&&he>-5.68&&Math.abs(de-wr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";hi.dataset.surface=ji?.surface||A?.surface||"stone",hi.dataset.district=ji?.id||(I==="eastGardenBridge"?I:S?.id||""),hi.dataset.groundsZone=ji?.zone||"",hi.dataset.groundsLabel=ji?.label||"",hi.dataset.routeDoors=JSON.stringify(bn.map(X=>[X.gate.id,+X.open.toFixed(3),X.guards.length,X.access])),j!==jd.textContent&&(jd.textContent=j,jd.hidden=!j)}function Tf(h){if(requestAnimationFrame(Tf),document.hidden){Oo=0;return}let _=Oo?Math.min((h-Oo)/1e3,.12):0;if(Oo=h,!br.open){dn+=(Number(Ei.has("ArrowLeft"))-Number(Ei.has("ArrowRight")))*_*1.68;let A=Number(Ei.has("KeyW")||Ei.has("ArrowUp"))-Number(Ei.has("KeyS")||Ei.has("ArrowDown"))-Fo,D=Number(Ei.has("KeyD"))-Number(Ei.has("KeyA"))+No;xs.set(D,A),xs.lengthSq()>1&&xs.normalize(),ou.set(-Math.sin(dn),-Math.cos(dn)),Sf.set(ou.x*xs.y+Math.cos(dn)*xs.x,ou.y*xs.y-Math.sin(dn)*xs.x).multiplyScalar(3),O(de,he,_);let I=Math.max(1,Math.ceil(_/.016)),z=_/I,j=1-Math.exp(-z/(xs.lengthSq()>.001?.085:.05));for(let X=0;X<I;X++){Pr.lerp(Sf,j),Pr.lengthSq()<2e-5&&Pr.set(0,0);let[it,ht,Rt]=m0(de,he,Pr.x*z,Pr.y*z,J,qs);de=it,he=ht,qs=Rt}if(t.position.set(de,$0+p0(de,he,qs),he),t.rotation.set(Cr,dn,0,"YXZ"),h>yf)if(yf=h+90,Ef(),hi.dataset.position=[de,he,dn].map(X=>X.toFixed(3)).join(","),hi.dataset.eyeHeight=t.position.y.toFixed(3),hi.dataset.walkLayer=qs?"wall":"ground",!uc&&dc===0){if(Ir(!0),dc=h+800,uc&&Bn.get("from")==="cabinet"){let X=new URL(location.href);X.searchParams.delete("from"),history.replaceState(null,"",X)}}else h>=dc&&(dc=h+800,Ir())}for(let A of nu)A.rotation.y=Math.atan2(t.position.x-A.position.x,t.position.z-A.position.z);for(let[A,D,I]of wt){let z=Oh?0:Math.sin(h*.0029+D)*.01+Math.sin(h*.0057+D)*.005;I?(A.quaternion.copy(t.quaternion),A.material.opacity=.24+z):A.material.emissiveIntensity=1.75+z}let S=Oh?null:h;Qt(S),D0(S,de,he),F0(S,de,he);for(let A of Z0)A(S,de,he);Oh||(te.offset.x=h*7e-6%1,te.offset.y=h*11e-6%1),_n.render(i,t)}fs.addEventListener("webglcontextlost",h=>{h.preventDefault(),fc(),Sn("unsupported").hidden=!1},{once:!0}),Ef(),requestAnimationFrame(Tf)}})();
