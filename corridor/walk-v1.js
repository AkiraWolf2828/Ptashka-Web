(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ml="177";var Jf=0,Zu=1,$f=2;var Ju=1,gl=2,Xi=3,ss=0,Vn=1,cn=2,as=0,$s=1,Qr=2,$u=3,Ku=4,Kf=5,Es=100,jf=101,Qf=102,tp=103,ep=104,np=200,ip=201,sp=202,rp=203,Fc=204,Oc=205,op=206,ap=207,cp=208,lp=209,hp=210,up=211,dp=212,fp=213,pp=214,xl=0,_l=1,yl=2,Ks=3,vl=4,Ml=5,Sl=6,bl=7,ju=0,mp=1,gp=2,cs=0,xp=1,_p=2,yp=3,wl=4,vp=5,Mp=6,Sp=7;var Qu=300,rr=301,or=302,to=303,El=304,Ea=306,gi=1e3,ws=1001,Bc=1002,Jn=1003,bp=1004;var Ta=1005;var Ii=1006,Tl=1007;var qi=1008;var Di=1009,td=1010,ed=1011,eo=1012,Al=1013,Ds=1014,zi=1015,no=1016,Cl=1017,Rl=1018,io=1020,nd=35902,id=1021,sd=1022,yi=1023,Hr=1026,so=1027,Il=1028,Pl=1029,rd=1030,Ll=1031;var Dl=1033,Aa=33776,Ca=33777,Ra=33778,Ia=33779,zl=35840,Ul=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,kl=37496,Vl=37808,Gl=37809,Hl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,$l=37817,Kl=37818,jl=37819,Ql=37820,th=37821,Pa=36492,eh=36494,nh=36495,od=36283,ih=36284,sh=36285,rh=36286;var Jo=2300,kc=2301,Nc=2302,Nu=2400,Fu=2401,Ou=2402;var wp=3200,Ep=3201;var ad=0,Tp=1,ls="",Ze="srgb",js="srgb-linear",$o="linear",Ve="srgb";var Js=7680;var Bu=519,Ap=512,Cp=513,Rp=514,cd=515,Ip=516,Pp=517,Lp=518,Dp=519,ku=35044;var ld="300 es",Vi=2e3,Ko=2001;var rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cu=Math.PI/180,Vc=180/Math.PI;function ro(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Y0(i,t){return(i%t+t)%t}function lu(i,t,e){return(1-e)*i+e*t}function Oo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},os=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],m=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=m,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(d!==v||c!==m||l!==p||u!==x){let g=1-a,f=c*m+l*p+u*x+d*v,C=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let B=Math.sqrt(y),R=Math.atan2(B,f*C);g=Math.sin(g*R)/B,a=Math.sin(a*R)/B}let M=a*C;if(c=c*g+m*M,l=l*g+p*M,u=u*g+x*M,d=d*g+v*M,g===1-a){let B=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=B,l*=B,u*=B,d*=B}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],m=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+u*d+c*p-l*m,t[e+1]=c*x+u*m+l*d-a*p,t[e+2]=l*x+u*p+a*m-c*d,t[e+3]=u*x-a*d-c*m-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),m=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*u*d+l*p*x,this._y=l*p*d-m*u*x,this._z=l*u*x+m*p*d,this._w=l*u*d-m*p*x;break;case"YXZ":this._x=m*u*d+l*p*x,this._y=l*p*d-m*u*x,this._z=l*u*x-m*p*d,this._w=l*u*d+m*p*x;break;case"ZXY":this._x=m*u*d-l*p*x,this._y=l*p*d+m*u*x,this._z=l*u*x+m*p*d,this._w=l*u*d-m*p*x;break;case"ZYX":this._x=m*u*d-l*p*x,this._y=l*p*d+m*u*x,this._z=l*u*x-m*p*d,this._w=l*u*d+m*p*x;break;case"YZX":this._x=m*u*d+l*p*x,this._y=l*p*d+m*u*x,this._z=l*u*x-m*p*d,this._w=l*u*d-m*p*x;break;case"XZY":this._x=m*u*d-l*p*x,this._y=l*p*d-m*u*x,this._z=l*u*x+m*p*d,this._w=l*u*d+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],m=n+a+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,m=Math.sin(e*u)/l;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hu.copy(this).projectOnVector(t),this.sub(hu)}reflect(t){return this.sub(hu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hu=new K,Sf=new os,ve=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],m=n[2],p=n[5],x=n[8],v=s[0],g=s[3],f=s[6],C=s[1],y=s[4],M=s[7],B=s[2],R=s[5],L=s[8];return r[0]=o*v+a*C+c*B,r[3]=o*g+a*y+c*R,r[6]=o*f+a*M+c*L,r[1]=l*v+u*C+d*B,r[4]=l*g+u*y+d*R,r[7]=l*f+u*M+d*L,r[2]=m*v+p*C+x*B,r[5]=m*g+p*y+x*R,r[8]=m*f+p*M+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,m=a*c-u*r,p=l*r-o*c,x=e*d+n*m+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=d*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=m*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(uu.makeScale(t,e)),this}rotate(t){return this.premultiply(uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uu=new ve;function hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=Wr("canvas");return i.style.display="block",i}var bf={};function Qs(i){i in bf||(bf[i]=!0,console.warn(i))}function Up(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Np(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var wf=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?$o:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:$o,toXYZ:wf,fromXYZ:Ef,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:wf,fromXYZ:Ef,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Ue=Z0();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Wr("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},J0=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(du(s[o].image)):r.push(du(s[o]))}else r=du(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function du(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $0=0,fu=new K,In=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ws,s=ws,r=Ii,o=qi,a=yi,c=Di,l=i.DEFAULT_ANISOTROPY,u=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ro(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fu).x}get height(){return this.source.getSize(fu).y}get depth(){return this.source.getSize(fu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Qu;In.DEFAULT_ANISOTROPY=1;var ke=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],m=c[1],p=c[5],x=c[9],v=c[2],g=c[6],f=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+v)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(p+1)/2,B=(f+1)/2,R=(u+m)/4,L=(d+v)/4,N=(x+g)/4;return y>M&&y>B?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=L/n):M>B?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=N/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=L/r,s=N/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-x)*(g-x)+(d-v)*(d-v)+(m-u)*(m-u));return Math.abs(C)<.001&&(C=1),this.x=(g-x)/C,this.y=(d-v)/C,this.z=(m-u)/C,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new In(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Hc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),mc.subVectors(this.max,Bo),Rr.subVectors(t.a,Bo),Ir.subVectors(t.b,Bo),Pr.subVectors(t.c,Bo),xs.subVectors(Ir,Rr),_s.subVectors(Pr,Ir),Xs.subVectors(Rr,Pr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Xs.z,Xs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Xs.z,0,-Xs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Xs.y,Xs.x,0];return!pu(e,Rr,Ir,Pr,mc)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Rr,Ir,Pr,mc))?!1:(gc.crossVectors(xs,_s),e=[gc.x,gc.y,gc.z],pu(e,Rr,Ir,Pr,mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new K,new K,new K,new K,new K,new K,new K,new K],Ai=new K,pc=new Hi,Rr=new K,Ir=new K,Pr=new K,xs=new K,_s=new K,Xs=new K,Bo=new K,mc=new K,gc=new K,qs=new K;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=t.dot(qs),l=e.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var K0=new Hi,ko=new K,mu=new K,Ts=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):K0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ko.subVectors(t,this.center);let e=ko.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ko,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ko.copy(t.center).add(mu)),this.expandByPoint(ko.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qi=new K,gu=new K,xc=new K,ys=new K,xu=new K,_c=new K,_u=new K,Xc=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gu.copy(t).add(e).multiplyScalar(.5),xc.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xc),a=ys.dot(this.direction),c=-ys.dot(xc),l=ys.lengthSq(),u=Math.abs(1-o*o),d,m,p,x;if(u>0)if(d=o*c-a,m=o*a-c,x=r*u,d>=0)if(m>=-x)if(m<=x){let v=1/u;d*=v,m*=v,p=d*(d+o*m+2*a)+m*(o*d+m+2*c)+l}else m=r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;else m=-r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;else m<=-x?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+l):m<=x?(d=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+l):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+l);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gu).addScaledVector(xc,m),p}intersectSphere(t,e){Qi.subVectors(t.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,s=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,s=(t.min.x-m.x)*l),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-m.z)*d,c=(t.max.z-m.z)*d):(a=(t.max.z-m.z)*d,c=(t.min.z-m.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,n,s,r){xu.subVectors(e,t),_c.subVectors(n,t),_u.crossVectors(xu,_c);let o=this.direction.dot(_u),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,t);let c=a*this.direction.dot(_c.crossVectors(ys,_c));if(c<0)return null;let l=a*this.direction.dot(xu.cross(ys));if(l<0||c+l>o)return null;let u=-a*ys.dot(_u);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(t,e,n,s,r,o,a,c,l,u,d,m,p,x,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,d,m,p,x,v,g)}set(t,e,n,s,r,o,a,c,l,u,d,m,p,x,v,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=m,f[3]=p,f[7]=x,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let m=o*u,p=o*d,x=a*u,v=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+x*l,e[5]=m-v*l,e[9]=-a*c,e[2]=v-m*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let m=c*u,p=c*d,x=l*u,v=l*d;e[0]=m+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=v+m*a,e[10]=o*c}else if(t.order==="ZXY"){let m=c*u,p=c*d,x=l*u,v=l*d;e[0]=m-v*a,e[4]=-o*d,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=v-m*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let m=o*u,p=o*d,x=a*u,v=a*d;e[0]=c*u,e[4]=x*l-p,e[8]=m*l+v,e[1]=c*d,e[5]=v*l+m,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let m=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-m*d,e[8]=x*d+p,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*d+x,e[10]=m-v*d}else if(t.order==="XZY"){let m=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=m*d+v,e[5]=o*u,e[9]=p*d-x,e[2]=x*d-p,e[6]=a*u,e[10]=v*d+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),vs.crossVectors(n,ni),vs.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),vs.crossVectors(n,ni)),vs.normalize(),yc.crossVectors(ni,vs),s[0]=vs.x,s[4]=yc.x,s[8]=ni.x,s[1]=vs.y,s[5]=yc.y,s[9]=ni.y,s[2]=vs.z,s[6]=yc.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],m=n[9],p=n[13],x=n[2],v=n[6],g=n[10],f=n[14],C=n[3],y=n[7],M=n[11],B=n[15],R=s[0],L=s[4],N=s[8],A=s[12],w=s[1],F=s[5],J=s[9],j=s[13],et=s[2],ut=s[6],nt=s[10],_t=s[14],at=s[3],wt=s[7],Tt=s[11],Kt=s[15];return r[0]=o*R+a*w+c*et+l*at,r[4]=o*L+a*F+c*ut+l*wt,r[8]=o*N+a*J+c*nt+l*Tt,r[12]=o*A+a*j+c*_t+l*Kt,r[1]=u*R+d*w+m*et+p*at,r[5]=u*L+d*F+m*ut+p*wt,r[9]=u*N+d*J+m*nt+p*Tt,r[13]=u*A+d*j+m*_t+p*Kt,r[2]=x*R+v*w+g*et+f*at,r[6]=x*L+v*F+g*ut+f*wt,r[10]=x*N+v*J+g*nt+f*Tt,r[14]=x*A+v*j+g*_t+f*Kt,r[3]=C*R+y*w+M*et+B*at,r[7]=C*L+y*F+M*ut+B*wt,r[11]=C*N+y*J+M*nt+B*Tt,r[15]=C*A+y*j+M*_t+B*Kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],m=t[10],p=t[14],x=t[3],v=t[7],g=t[11],f=t[15];return x*(+r*c*d-s*l*d-r*a*m+n*l*m+s*a*p-n*c*p)+v*(+e*c*p-e*l*m+r*o*m-s*o*p+s*l*u-r*c*u)+g*(+e*l*d-e*a*p-r*o*d+n*o*p+r*a*u-n*l*u)+f*(-s*a*u-e*c*d+e*a*m+s*o*d-n*o*m+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],m=t[10],p=t[11],x=t[12],v=t[13],g=t[14],f=t[15],C=d*g*l-v*m*l+v*c*p-a*g*p-d*c*f+a*m*f,y=x*m*l-u*g*l-x*c*p+o*g*p+u*c*f-o*m*f,M=u*v*l-x*d*l+x*a*p-o*v*p-u*a*f+o*d*f,B=x*d*c-u*v*c-x*a*m+o*v*m+u*a*g-o*d*g,R=e*C+n*y+s*M+r*B;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=C*L,t[1]=(v*m*r-d*g*r-v*s*p+n*g*p+d*s*f-n*m*f)*L,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*f+n*c*f)*L,t[3]=(d*c*r-a*m*r-d*s*l+n*m*l+a*s*p-n*c*p)*L,t[4]=y*L,t[5]=(u*g*r-x*m*r+x*s*p-e*g*p-u*s*f+e*m*f)*L,t[6]=(x*c*r-o*g*r-x*s*l+e*g*l+o*s*f-e*c*f)*L,t[7]=(o*m*r-u*c*r+u*s*l-e*m*l-o*s*p+e*c*p)*L,t[8]=M*L,t[9]=(x*d*r-u*v*r-x*n*p+e*v*p+u*n*f-e*d*f)*L,t[10]=(o*v*r-x*a*r+x*n*l-e*v*l-o*n*f+e*a*f)*L,t[11]=(u*a*r-o*d*r-u*n*l+e*d*l+o*n*p-e*a*p)*L,t[12]=B*L,t[13]=(u*v*s-x*d*s+x*n*m-e*v*m-u*n*g+e*d*g)*L,t[14]=(x*a*s-o*v*s-x*n*c+e*v*c+o*n*g-e*a*g)*L,t[15]=(o*d*s-u*a*s+u*n*c-e*d*c-o*n*m+e*a*m)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,m=r*l,p=r*u,x=r*d,v=o*u,g=o*d,f=a*d,C=c*l,y=c*u,M=c*d,B=n.x,R=n.y,L=n.z;return s[0]=(1-(v+f))*B,s[1]=(p+M)*B,s[2]=(x-y)*B,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(m+f))*R,s[6]=(g+C)*R,s[7]=0,s[8]=(x+y)*L,s[9]=(g-C)*L,s[10]=(1-(m+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let l=1/r,u=1/o,d=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=d,Ci.elements[9]*=d,Ci.elements[10]*=d,e.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vi){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),p,x;if(a===Vi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vi){let c=this.elements,l=1/(e-t),u=1/(n-s),d=1/(o-r),m=(e+t)*l,p=(n+s)*u,x,v;if(a===Vi)x=(o+r)*d,v=-2*d;else if(a===Ko)x=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Lr=new K,Ci=new We,j0=new K(0,0,0),Q0=new K(1,1,1),vs=new K,yc=new K,ni=new K,Tf=new We,Af=new os,Pi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Af.setFromEuler(this),this.setFromQuaternion(Af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,Cf=new K,Dr=new os,ts=new We,vc=new K,Vo=new K,eg=new K,ng=new os,Rf=new K(1,0,0),If=new K(0,1,0),Pf=new K(0,0,1),Lf={type:"added"},ig={type:"removed"},zr={type:"childadded",child:null},yu={type:"childremoved",child:null},pn=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Pi,n=new os,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ve}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Rf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,e){return Cf.copy(t).applyQuaternion(this.quaternion),this.position.add(Cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Vo,vc,this.up):ts.lookAt(vc,Vo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ts),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lf),zr.child=t,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lf),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),m=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new K(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new K,es=new K,vu=new K,ns=new K,Ur=new K,Nr=new K,Df=new K,Mu=new K,Su=new K,bu=new K,wu=new ke,Eu=new ke,Tu=new ke,bs=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),es.subVectors(n,e),vu.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(es),c=Ri.dot(vu),l=es.dot(es),u=es.dot(vu),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,p=(l*c-a*u)*m,x=(o*u-a*c)*m;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(o,ns.y),c.addScaledVector(a,ns.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wu.setScalar(0),Eu.setScalar(0),Tu.setScalar(0),wu.fromBufferAttribute(t,e),Eu.fromBufferAttribute(t,n),Tu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Eu,r.y),o.addScaledVector(Tu,r.z),o}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),es.subVectors(t,e),Ri.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ri.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ur.subVectors(s,n),Nr.subVectors(r,n),Mu.subVectors(t,n);let c=Ur.dot(Mu),l=Nr.dot(Mu);if(c<=0&&l<=0)return e.copy(n);Su.subVectors(t,s);let u=Ur.dot(Su),d=Nr.dot(Su);if(u>=0&&d<=u)return e.copy(s);let m=c*d-u*l;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ur,o);bu.subVectors(t,r);let p=Ur.dot(bu),x=Nr.dot(bu);if(x>=0&&p<=x)return e.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Nr,a);let g=u*x-p*d;if(g<=0&&d-u>=0&&p-x>=0)return Df.subVectors(r,s),a=(d-u)/(d-u+(p-x)),e.copy(s).addScaledVector(Df,a);let f=1/(g+v+m);return o=v*f,a=m*f,e.copy(n).addScaledVector(Ur,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Mc={h:0,s:0,l:0};function Au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=Y0(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Au(o,r,t+1/3),this.g=Au(o,r,t),this.b=Au(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Ue.workingToColorSpace(Cn.copy(this),t),Math.round(Ie(Cn.r*255,0,255))*65536+Math.round(Ie(Cn.g*255,0,255))*256+Math.round(Ie(Cn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Ze){Ue.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(Mc);let n=lu(Ms.h,Mc.h,e),s=lu(Ms.s,Mc.s,e),r=lu(Ms.l,Mc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new me;me.NAMES=Op;var sg=0,As=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=$s,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==ss&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xi=class extends As{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new K,Sc=new Gt,rg=0,Zn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ku&&(t.usage=this.usage),t}};var ta=class extends Zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},og=0,mi=new We,Cu=new pn,Fr=new K,ii=new Hi,Go=new Hi,vn=new K,Qe=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hd(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ii.min,Go.min),ii.expandByPoint(vn),vn.addVectors(ii.max,Go.max),ii.expandByPoint(vn)):(ii.expandByPoint(Go.min),ii.expandByPoint(Go.max))}ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(t,l),vn.add(Fr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new K,c[N]=new K;let l=new K,u=new K,d=new K,m=new Gt,p=new Gt,x=new Gt,v=new K,g=new K;function f(N,A,w){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),m.fromBufferAttribute(r,N),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,w),u.sub(l),d.sub(l),p.sub(m),x.sub(m);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),a[N].add(v),a[A].add(v),a[w].add(v),c[N].add(g),c[A].add(g),c[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,A=C.length;N<A;++N){let w=C[N],F=w.start,J=w.count;for(let j=F,et=F+J;j<et;j+=3)f(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let y=new K,M=new K,B=new K,R=new K;function L(N){B.fromBufferAttribute(s,N),R.copy(B);let A=a[N];y.copy(A),y.sub(B.multiplyScalar(B.dot(A))).normalize(),M.crossVectors(R,A);let F=M.dot(c[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,F)}for(let N=0,A=C.length;N<A;++N){let w=C[N],F=w.start,J=w.count;for(let j=F,et=F+J;j<et;j+=3)L(t.getX(j+0)),L(t.getX(j+1)),L(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,d=new K;if(t)for(let m=0,p=t.count;m<p;m+=3){let x=t.getX(m+0),v=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,m=new l.constructor(c.length*u),p=0,x=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let f=0;f<u;f++)m[x++]=l[p++]}return new Zn(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let m=l[u],p=t(m,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,m=l.length;d<m;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let m=0,p=d.length;m<p;m++)u.push(d[m].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zf=new We,Ys=new Xc,bc=new Ts,Uf=new K,wc=new K,Ec=new K,Tc=new K,Ru=new K,Ac=new K,Nf=new K,Cc=new K,Pe=class extends pn{constructor(t=new Qe,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ru.fromBufferAttribute(d,t),o?Ac.addScaledVector(Ru,u):Ac.addScaledVector(Ru.sub(e),u))}e.add(Ac)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(bc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(bc,Uf)===null||Ys.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(zf.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(zf),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=m.length;x<v;x++){let g=m[x],f=o[g.materialIndex],C=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=C,B=y;M<B;M+=3){let R=a.getX(M),L=a.getX(M+1),N=a.getX(M+2);s=Rc(this,f,t,n,l,u,d,R,L,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=x,f=v;g<f;g+=3){let C=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Rc(this,o,t,n,l,u,d,C,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=m.length;x<v;x++){let g=m[x],f=o[g.materialIndex],C=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=C,B=y;M<B;M+=3){let R=M,L=M+1,N=M+2;s=Rc(this,f,t,n,l,u,d,R,L,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=x,f=v;g<f;g+=3){let C=g,y=g+1,M=g+2;s=Rc(this,o,t,n,l,u,d,C,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ag(i,t,e,n,s,r,o,a){let c;if(t.side===Vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ss,a),c===null)return null;Cc.copy(a),Cc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cc);return l<e.near||l>e.far?null:{distance:l,point:Cc.clone(),object:i}}function Rc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wc),i.getVertexPosition(c,Ec),i.getVertexPosition(l,Tc);let u=ag(i,t,e,n,wc,Ec,Tc,Nf);if(u){let d=new K;bs.getBarycoord(Nf,wc,Ec,Tc,d),s&&(u.uv=bs.getInterpolatedAttribute(s,a,c,l,d,new Gt)),r&&(u.uv1=bs.getInterpolatedAttribute(r,a,c,l,d,new Gt)),o&&(u.normal=bs.getInterpolatedAttribute(o,a,c,l,d,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:l,normal:new K,materialIndex:0};bs.getNormal(wc,Ec,Tc,m.normal),u.face=m,u.barycoord=d}return u}var Cs=class i extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],m=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function x(v,g,f,C,y,M,B,R,L,N,A){let w=M/L,F=B/N,J=M/2,j=B/2,et=R/2,ut=L+1,nt=N+1,_t=0,at=0,wt=new K;for(let Tt=0;Tt<nt;Tt++){let Kt=Tt*F-j;for(let re=0;re<ut;re++){let ne=re*w-J;wt[v]=ne*C,wt[g]=Kt*y,wt[f]=et,l.push(wt.x,wt.y,wt.z),wt[v]=0,wt[g]=0,wt[f]=R>0?1:-1,u.push(wt.x,wt.y,wt.z),d.push(re/L),d.push(1-Tt/N),_t+=1}}for(let Tt=0;Tt<N;Tt++)for(let Kt=0;Kt<L;Kt++){let re=m+Kt+ut*Tt,ne=m+Kt+ut*(Tt+1),pt=m+(Kt+1)+ut*(Tt+1),Ct=m+(Kt+1)+ut*Tt;c.push(re,ne,Ct),c.push(ne,pt,Ct),at+=6}a.addGroup(p,at,A),p+=at,m+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function cg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ud(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Bp={clone:ar,merge:Pn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends As{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},na=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new K,Ff=new Gt,Of=new Gt,En=class extends na{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vc*2*Math.atan(Math.tan(cu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Ff,Of),e.subVectors(Of,Ff)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Or=-90,Br=1,qc=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new En(Or,Br,t,e);r.layers=this.layers,this.add(r);let o=new En(Or,Br,t,e);o.layers=this.layers,this.add(o);let a=new En(Or,Br,t,e);a.layers=this.layers,this.add(a);let c=new En(Or,Br,t,e);c.layers=this.layers,this.add(c);let l=new En(Or,Br,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,m,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ia=class extends In{constructor(t=[],e=rr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yc=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:as});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Ii),new qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Rn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),f=this._getHandJoint(l,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],m=u.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&m>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new me(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ra=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Zc=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Jn,u=Jn,d,m){super(null,o,a,c,l,u,s,r,d,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends Zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new We,Bf=new We,Ic=[],kf=new Hi,dg=new We,Ho=new Pe,Wo=new Ts,Yr=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),kf.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,kr),Wo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ho.geometry=this.geometry,Ho.material=this.material,Ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Bf.multiplyMatrices(n,kr),Ho.matrixWorld=Bf,Ho.raycast(t,Ic);for(let o=0,a=Ic.length;o<a;o++){let c=Ic[o];c.instanceId=r,c.object=this,e.push(c)}Ic.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zc(new Float32Array(s*this.count),s,this.count,Il,zi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Iu=new K,fg=new K,pg=new ve,ki=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Iu.subVectors(n,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Iu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pg.getNormalMatrix(t),s=this.coplanarPoint(Iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new Ts,Pc=new K,Zr=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],m=s[7],p=s[8],x=s[9],v=s[10],g=s[11],f=s[12],C=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-r,m-l,g-p,M-f).normalize(),n[1].setComponents(c+r,m+l,g+p,M+f).normalize(),n[2].setComponents(c+o,m+u,g+x,M+C).normalize(),n[3].setComponents(c-o,m-u,g-x,M-C).normalize(),n[4].setComponents(c-a,m-d,g-v,M-y).normalize(),e===Vi)n[5].setComponents(c+a,m+d,g+v,M+y).normalize();else if(e===Ko)n[5].setComponents(a,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pc.x=s.normal.x>0?t.max.x:t.min.x,Pc.y=s.normal.y>0?t.max.y:t.min.y,Pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var si=class extends In{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},aa=class extends In{constructor(t,e,n=Ds,s,r,o,a=Jn,c=Jn,l,u=Hr,d=1){if(u!==Hr&&u!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:d};super(m,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ca=class i extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=e;d++,m+=3){let p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[m]/t+1)/2,u.y=(o[m+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class i extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],p=[],x=0,v=[],g=n/2,f=0;C(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(m,3)),this.setAttribute("uv",new ge(p,2));function C(){let M=new K,B=new K,R=0,L=(e-t)/n;for(let N=0;N<=r;N++){let A=[],w=N/r,F=w*(e-t)+t;for(let J=0;J<=s;J++){let j=J/s,et=j*c+a,ut=Math.sin(et),nt=Math.cos(et);B.x=F*ut,B.y=-w*n+g,B.z=F*nt,d.push(B.x,B.y,B.z),M.set(ut,L,nt).normalize(),m.push(M.x,M.y,M.z),p.push(j,1-w),A.push(x++)}v.push(A)}for(let N=0;N<s;N++)for(let A=0;A<r;A++){let w=v[A][N],F=v[A+1][N],J=v[A+1][N+1],j=v[A][N+1];(t>0||A!==0)&&(u.push(w,F,j),R+=3),(e>0||A!==r-1)&&(u.push(F,J,j),R+=3)}l.addGroup(f,R,0),f+=R}function y(M){let B=x,R=new Gt,L=new K,N=0,A=M===!0?t:e,w=M===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,g*w,0),m.push(0,w,0),p.push(.5,.5),x++;let F=x;for(let J=0;J<=s;J++){let et=J/s*c+a,ut=Math.cos(et),nt=Math.sin(et);L.x=A*nt,L.y=g*w,L.z=A*ut,d.push(L.x,L.y,L.z),m.push(0,w,0),R.x=ut*.5+.5,R.y=nt*.5*w+.5,p.push(R.x,R.y),x++}for(let J=0;J<s;J++){let j=B+J,et=F+J;M===!0?u.push(et,et+1,j):u.push(et+1,et,j),N+=3}l.addGroup(f,N,M===!0?1:2),f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jc=class i extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let y=new K,M=new K,B=new K;for(let R=0;R<e.length;R+=3)p(e[R+0],y),p(e[R+1],M),p(e[R+2],B),c(y,M,B,C)}function c(C,y,M,B){let R=B+1,L=[];for(let N=0;N<=R;N++){L[N]=[];let A=C.clone().lerp(M,N/R),w=y.clone().lerp(M,N/R),F=R-N;for(let J=0;J<=F;J++)J===0&&N===R?L[N][J]=A:L[N][J]=A.clone().lerp(w,J/F)}for(let N=0;N<R;N++)for(let A=0;A<2*(R-N)-1;A++){let w=Math.floor(A/2);A%2===0?(m(L[N][w+1]),m(L[N+1][w]),m(L[N][w])):(m(L[N][w+1]),m(L[N+1][w+1]),m(L[N+1][w]))}}function l(C){let y=new K;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(C),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let C=new K;for(let y=0;y<r.length;y+=3){C.x=r[y+0],C.y=r[y+1],C.z=r[y+2];let M=g(C)/2/Math.PI+.5,B=f(C)/Math.PI+.5;o.push(M,1-B)}x(),d()}function d(){for(let C=0;C<o.length;C+=6){let y=o[C+0],M=o[C+2],B=o[C+4],R=Math.max(y,M,B),L=Math.min(y,M,B);R>.9&&L<.1&&(y<.2&&(o[C+0]+=1),M<.2&&(o[C+2]+=1),B<.2&&(o[C+4]+=1))}}function m(C){r.push(C.x,C.y,C.z)}function p(C,y){let M=C*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function x(){let C=new K,y=new K,M=new K,B=new K,R=new Gt,L=new Gt,N=new Gt;for(let A=0,w=0;A<r.length;A+=9,w+=6){C.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),R.set(o[w+0],o[w+1]),L.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),B.copy(C).add(y).add(M).divideScalar(3);let F=g(B);v(R,w+0,C,F),v(L,w+2,y,F),v(N,w+4,M,F)}}function v(C,y,M,B){B<0&&C.x===1&&(o[y]=C.x-1),M.x===0&&M.z===0&&(o[y]=B/2/Math.PI+.5)}function g(C){return Math.atan2(C.z,-C.x)}function f(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,p=(o-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],o=[],a=new K,c=new We;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),m<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,p=l-this.aY;c=m*u-p*d+this.aX,l=m*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$c=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let m=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,p*=u,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lc=new K,Pu=new dd,Lu=new dd,Du=new dd,Kc=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Lc.subVectors(s[0],s[1]).add(s[0]),l=Lc);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(m),p),g=Math.pow(m.distanceToSquared(u),p);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Pu.initNonuniformCatmullRom(l.x,d.x,m.x,u.x,x,v,g),Lu.initNonuniformCatmullRom(l.y,d.y,m.y,u.y,x,v,g),Du.initNonuniformCatmullRom(l.z,d.z,m.z,u.z,x,v,g)}else this.curveType==="catmullrom"&&(Pu.initCatmullRom(l.x,d.x,m.x,u.x,this.tension),Lu.initCatmullRom(l.y,d.y,m.y,u.y,this.tension),Du.initCatmullRom(l.z,d.z,m.z,u.z,this.tension));return n.set(Pu.calc(c),Lu.calc(c),Du.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function mg(i,t){let e=1-i;return e*e*t}function gg(i,t){return 2*(1-i)*i*t}function xg(i,t){return i*i*t}function Yo(i,t,e,n){return mg(i,t)+gg(i,e)+xg(i,n)}function _g(i,t){let e=1-i;return e*e*e*t}function yg(i,t){let e=1-i;return 3*e*e*i*t}function vg(i,t){return 3*(1-i)*i*i*t}function Mg(i,t){return i*i*i*t}function Zo(i,t,e,n,s){return _g(i,t)+yg(i,e)+vg(i,n)+Mg(i,s)}var la=class extends ri{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zo(t,s.x,r.x,o.x,a.x),Zo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jc=class extends ri{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zo(t,s.x,r.x,o.x,a.x),Zo(t,s.y,r.y,o.y,a.y),Zo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends ri{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends ri{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends ri{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends ri{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(t,s.x,r.x,o.x),Yo(t,s.y,r.y,o.y),Yo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Vf(a,c.x,l.x,u.x,d.x),Vf(a,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Gf=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:Kc,CubicBezierCurve:la,CubicBezierCurve3:jc,EllipseCurve:Jr,LineCurve:ha,LineCurve3:Qc,QuadraticBezierCurve:ua,QuadraticBezierCurve3:tl,SplineCurve:da}),el=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gf[s.type]().fromJSON(s))}return this}},tr=class extends el{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new la(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Jr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$r=class extends tr{constructor(t){super(t),this.uuid=ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new tr().fromJSON(s))}return this}};function Sg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=kp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ag(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let m=e;m<s;m+=e){let p=i[m],x=i[m+1];p<a&&(a=p),x<c&&(c=x),p>u&&(u=p),x>d&&(d=x)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return fa(r,o,e,a,c,l,0),o}function kp(i,t,e,n,s){let r;if(s===Og(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hf(o/n|0,i[o],i[o+1],r);return r&&Kr(r,r.next)&&(ma(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||tn(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?wg(i,n,s,r):bg(i)){t.push(c.i,i.i,l.i),ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Eg(er(i),t),fa(i,t,e,n,s,r,2)):o===2&&Tg(i,t,e,n,s,r):fa(er(i),t,e,n,s,r,1);break}}}function bg(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),d=Math.min(a,c,l),m=Math.max(s,r,o),p=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=m&&x.y>=d&&x.y<=p&&qo(s,a,r,c,o,l,x.x,x.y)&&tn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function wg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,m=o.y,p=Math.min(a,c,l),x=Math.min(u,d,m),v=Math.max(a,c,l),g=Math.max(u,d,m),f=Vu(p,x,t,e,n),C=Vu(v,g,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=f&&M&&M.z<=C;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=g&&y!==s&&y!==o&&qo(a,u,c,d,l,m,y.x,y.y)&&tn(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=p&&M.x<=v&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&qo(a,u,c,d,l,m,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=v&&y.y>=x&&y.y<=g&&y!==s&&y!==o&&qo(a,u,c,d,l,m,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=C;){if(M.x>=p&&M.x<=v&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&qo(a,u,c,d,l,m,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Eg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Kr(n,s)&&Gp(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function Tg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ug(o,a)){let c=Hp(o,a);o=er(o,o.next),c=er(c,c.next),fa(o,t,e,n,s,r,0),fa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ag(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=kp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(zg(l))}s.sort(Cg);for(let r=0;r<s.length;r++)e=Rg(s[r],e);return e}function Cg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rg(i,t){let e=Ig(i,t);if(!e)return t;let n=Hp(e,i);return er(n,n.next),er(e,e.next)}function Ig(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Kr(i,e))return e;do{if(Kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Vp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&Pg(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function Pg(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Lg(i,t,e,n){let s=i;do s.z===0&&(s.z=Vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dg(s)}function Dg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Vp(i,t,e,n,s,r,o,a)}function Ug(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ng(i,t)&&(pa(i,t)&&pa(t,i)&&Fg(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||Kr(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Kr(i,t){return i.x===t.x&&i.y===t.y}function Gp(i,t,e,n){let s=zc(tn(i,t,e)),r=zc(tn(i,t,n)),o=zc(tn(e,n,i)),a=zc(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&Dc(i,e,t)||r===0&&Dc(i,n,t)||o===0&&Dc(e,i,n)||a===0&&Dc(e,t,n))}function Dc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zc(i){return i>0?1:i<0?-1:0}function Ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Fg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hp(i,t){let e=Gu(i.i,i.x,i.y),n=Gu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hf(i,t,e,n){let s=Gu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Og(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hu=class{static triangulate(t,e,n=2){return Sg(t,e,n)}},Gr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Wf(t),Xf(n,t);let o=t.length;e.forEach(Wf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Xf(n,e[c]);let a=Hu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Rs=class i extends Jc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var _i=class i extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=t/a,m=e/c,p=[],x=[],v=[],g=[];for(let f=0;f<u;f++){let C=f*m-o;for(let y=0;y<l;y++){let M=y*d-r;x.push(M,-C,0),v.push(0,0,1),g.push(y/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let C=0;C<a;C++){let y=C+l*f,M=C+l*(f+1),B=C+1+l*(f+1),R=C+1+l*f;p.push(y,M,R),p.push(M,B,R)}this.setIndex(p),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ga=class i extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,m=(e-t)/s,p=new K,x=new Gt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let f=r+g/n*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}d+=m}for(let v=0;v<s;v++){let g=v*(n+1);for(let f=0;f<n;f++){let C=f+g,y=C,M=C+n+1,B=C+n+2,R=C+1;a.push(y,M,R),a.push(M,B,R)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xa=class i extends Qe{constructor(t=new $r([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(o,2));function l(u){let d=s.length/3,m=u.extractPoints(e),p=m.shape,x=m.holes;Gr.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=x.length;g<f;g++){let C=x[g];Gr.isClockWise(C)===!0&&(x[g]=C.reverse())}let v=Gr.triangulateShape(p,x);for(let g=0,f=x.length;g<f;g++){let C=x[g];p=p.concat(C)}for(let g=0,f=p.length;g<f;g++){let C=p[g];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let g=0,f=v.length;g<f;g++){let C=v[g],y=C[0]+d,M=C[1]+d,B=C[2]+d;n.push(y,M,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Bg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Bg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wi=class i extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new K,m=new K,p=[],x=[],v=[],g=[];for(let f=0;f<=n;f++){let C=[],y=f/n,M=0;f===0&&o===0?M=.5/e:f===n&&c===Math.PI&&(M=-.5/e);for(let B=0;B<=e;B++){let R=B/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),x.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),g.push(R+M,1-y),C.push(l++)}u.push(C)}for(let f=0;f<n;f++)for(let C=0;C<e;C++){let y=u[f][C+1],M=u[f][C],B=u[f+1][C],R=u[f+1][C+1];(f!==0||o>0)&&p.push(y,M,R),(f!==n-1||c<Math.PI)&&p.push(M,B,R)}this.setIndex(p),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _a=class i extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,d=new K,m=new K;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let v=x/s*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,g=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,C=(s+1)*p+x;o.push(v,g,C),o.push(g,f,C)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var nr=class extends As{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nl=class extends As{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends As{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ir=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends ir{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-n;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,c=2*n-e;break;case Ou:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),v=x*x,g=v*x,f=-m*g+2*m*v-m*x,C=(1+m)*g+(-1.5-2*m)*v+(-.5+m)*x+1,y=(-1-p)*g+(1.5+p)*v+.5*x,M=p*g-p*v;for(let B=0;B!==a;++B)r[B]=f*o[u+B]+C*o[l+B]+y*o[c+B]+M*o[d+B];return r}},rl=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),d=1-u;for(let m=0;m!==a;++m)r[m]=o[l+m]*d+o[c+m]*u;return r}},ol=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uc(e,this.TimeBufferType),this.values=Uc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Uc(t.times,Array),values:Uc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case Nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&kg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,m=d-n,p=d+n;for(let x=0;x!==n;++x){let v=e[d+x];if(v!==e[m+x]||v!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,m=o*n;for(let p=0;p!==n;++p)e[m+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=kc;var Is=class extends oi{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Jo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="color";var cl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};cl.prototype.ValueTypeName="number";var ll=class extends ir{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)os.slerpFlat(r,0,o,l-a,o,l,c);return r}},ya=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends oi{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Jo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";var Wu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ul=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=l.length;d<m;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},Wp=new ul,jr=class{constructor(t){this.manager=t!==void 0?t:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var dl=class extends jr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Wu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Wr("img");function c(){u(),Wu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var va=class extends jr{constructor(t){super(t)}load(t,e,n,s){let r=new In,o=new dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},sr=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ma=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zu=new We,qf=new K,Yf=new K,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(qf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zf=new We,Xo=new K,Uu=new K,Xu=class extends fl{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xo),Uu.copy(n.position),Uu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Uu),n.updateMatrixWorld(),s.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Zf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf)}},Sa=class extends sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ba=class extends na{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qu=class extends fl{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wa=class extends sr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var pl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var fd="\\[\\]\\.:\\/",Vg=new RegExp("["+fd+"]","g"),pd="[^"+fd+"]",Gg="[^"+fd.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",pd),Wg=/(WCOD+)?/.source.replace("WCOD",Gg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Yg=new RegExp("^"+Hg+Wg+Xg+qg+"$"),Zg=["material","materials","bones","map"],Yu=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(t){let e=Yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Yu;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);function md(i,t,e,n){let s=Jg(n);switch(e){case id:return i*t;case Il:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case rd:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case sd:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Fl:return Math.max(i,16)*Math.max(t,8)/4;case zl:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pa:case eh:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case od:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(i){switch(i){case Di:case td:return{byteLength:1,components:1};case eo:case ed:case no:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case Ds:case Al:case zi:return{byteLength:4,components:1};case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $g(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:m,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,x)=>p.start-x.start);let m=0;for(let p=1;p<d.length;p++){let x=d[m],v=d[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++m,d[m]=v)}d.length=m+1;for(let p=0,x=d.length;p<x;p++){let v=d[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jg=`#ifdef USE_ALPHAHASH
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
#endif`,Qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,s1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,x1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,M1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,S1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P1=`#ifdef USE_ENVMAP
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
#endif`,L1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,B1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G1=`uniform bool receiveShadow;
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
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,W1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z1=`PhysicalMaterial material;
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
#endif`,J1=`struct PhysicalMaterial {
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
}`,$1=`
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
#endif`,K1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,y_=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Kg,alphahash_pars_fragment:jg,alphamap_fragment:Qg,alphamap_pars_fragment:t1,alphatest_fragment:e1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:s1,batching_pars_vertex:r1,batching_vertex:o1,begin_vertex:a1,beginnormal_vertex:c1,bsdfs:l1,iridescence_fragment:h1,bumpmap_pars_fragment:u1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:x1,color_pars_vertex:_1,color_vertex:y1,common:v1,cube_uv_reflection_fragment:M1,defaultnormal_vertex:S1,displacementmap_pars_vertex:b1,displacementmap_vertex:w1,emissivemap_fragment:E1,emissivemap_pars_fragment:T1,colorspace_fragment:A1,colorspace_pars_fragment:C1,envmap_fragment:R1,envmap_common_pars_fragment:I1,envmap_pars_fragment:P1,envmap_pars_vertex:L1,envmap_physical_pars_fragment:H1,envmap_vertex:D1,fog_vertex:z1,fog_pars_vertex:U1,fog_fragment:N1,fog_pars_fragment:F1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:B1,lights_lambert_fragment:k1,lights_lambert_pars_fragment:V1,lights_pars_begin:G1,lights_toon_fragment:W1,lights_toon_pars_fragment:X1,lights_phong_fragment:q1,lights_phong_pars_fragment:Y1,lights_physical_fragment:Z1,lights_physical_pars_fragment:J1,lights_fragment_begin:$1,lights_fragment_maps:K1,lights_fragment_end:j1,logdepthbuf_fragment:Q1,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:wx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:zx,shadowmask_pars_fragment:Ux,skinbase_vertex:Nx,skinning_pars_vertex:Fx,skinning_vertex:Ox,skinnormal_vertex:Bx,specularmap_fragment:kx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Hx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:t_,cube_frag:e_,depth_vert:n_,depth_frag:i_,distanceRGBA_vert:s_,distanceRGBA_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:c_,linedashed_frag:l_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:d_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:y_,meshphysical_vert:v_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:w_,points_frag:E_,shadow_vert:T_,shadow_frag:A_,sprite_vert:C_,sprite_frag:R_},Ut={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Yi={basic:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new me(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Pn([Ut.points,Ut.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Pn([Ut.common,Ut.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Pn([Ut.sprite,Ut.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Pn([Ut.lights,Ut.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Yi.physical={uniforms:Pn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var oh={r:0,b:0,g:0},cr=new Pi,I_=new We;function P_(i,t,e,n,s,r,o){let a=new me(0),c=r===!0?0:1,l,u,d=null,m=0,p=null;function x(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1,B=x(y);B===null?f(a,c):B&&B.isColor&&(f(B,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){let B=x(M);B&&(B.isCubeTexture||B.mapping===Ea)?(u===void 0&&(u=new Pe(new Cs(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:ar(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,L,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cr.copy(M.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(cr)),u.material.toneMapped=Ue.getTransfer(B.colorSpace)!==Ve,(d!==B||m!==B.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=B,m=B.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new Pe(new _i(2,2),new Li({name:"BackgroundMaterial",uniforms:ar(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(B.colorSpace)!==Ve,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(d!==B||m!==B.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=B,m=B.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,M){y.getRGB(oh,ud(i)),n.buffers.color.setClear(oh.r,oh.g,oh.b,M,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,f(a,c)},render:v,addToRenderList:g,dispose:C}}function L_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(w,F,J,j,et){let ut=!1,nt=d(j,J,F);r!==nt&&(r=nt,l(r.object)),ut=p(w,j,J,et),ut&&x(w,j,J,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(ut||o)&&(o=!1,M(w,F,J,j),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,F,J){let j=J.wireframe===!0,et=n[w.id];et===void 0&&(et={},n[w.id]=et);let ut=et[F.id];ut===void 0&&(ut={},et[F.id]=ut);let nt=ut[j];return nt===void 0&&(nt=m(c()),ut[j]=nt),nt}function m(w){let F=[],J=[],j=[];for(let et=0;et<e;et++)F[et]=0,J[et]=0,j[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:J,attributeDivisors:j,object:w,attributes:{},index:null}}function p(w,F,J,j){let et=r.attributes,ut=F.attributes,nt=0,_t=J.getAttributes();for(let at in _t)if(_t[at].location>=0){let Tt=et[at],Kt=ut[at];if(Kt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(Kt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(Kt=w.instanceColor)),Tt===void 0||Tt.attribute!==Kt||Kt&&Tt.data!==Kt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==j}function x(w,F,J,j){let et={},ut=F.attributes,nt=0,_t=J.getAttributes();for(let at in _t)if(_t[at].location>=0){let Tt=ut[at];Tt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor));let Kt={};Kt.attribute=Tt,Tt&&Tt.data&&(Kt.data=Tt.data),et[at]=Kt,nt++}r.attributes=et,r.attributesNum=nt,r.index=j}function v(){let w=r.newAttributes;for(let F=0,J=w.length;F<J;F++)w[F]=0}function g(w){f(w,0)}function f(w,F){let J=r.newAttributes,j=r.enabledAttributes,et=r.attributeDivisors;J[w]=1,j[w]===0&&(i.enableVertexAttribArray(w),j[w]=1),et[w]!==F&&(i.vertexAttribDivisor(w,F),et[w]=F)}function C(){let w=r.newAttributes,F=r.enabledAttributes;for(let J=0,j=F.length;J<j;J++)F[J]!==w[J]&&(i.disableVertexAttribArray(J),F[J]=0)}function y(w,F,J,j,et,ut,nt){nt===!0?i.vertexAttribIPointer(w,F,J,et,ut):i.vertexAttribPointer(w,F,J,j,et,ut)}function M(w,F,J,j){v();let et=j.attributes,ut=J.getAttributes(),nt=F.defaultAttributeValues;for(let _t in ut){let at=ut[_t];if(at.location>=0){let wt=et[_t];if(wt===void 0&&(_t==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),_t==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor)),wt!==void 0){let Tt=wt.normalized,Kt=wt.itemSize,re=t.get(wt);if(re===void 0)continue;let ne=re.buffer,pt=re.type,Ct=re.bytesPerElement,jt=pt===i.INT||pt===i.UNSIGNED_INT||wt.gpuType===Al;if(wt.isInterleavedBufferAttribute){let Dt=wt.data,Bt=Dt.stride,Ee=wt.offset;if(Dt.isInstancedInterleavedBuffer){for(let ae=0;ae<at.locationSize;ae++)f(at.location+ae,Dt.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let ae=0;ae<at.locationSize;ae++)g(at.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ae=0;ae<at.locationSize;ae++)y(at.location+ae,Kt/at.locationSize,pt,Tt,Bt*Ct,(Ee+Kt/at.locationSize*ae)*Ct,jt)}else{if(wt.isInstancedBufferAttribute){for(let Dt=0;Dt<at.locationSize;Dt++)f(at.location+Dt,wt.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Dt=0;Dt<at.locationSize;Dt++)g(at.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Dt=0;Dt<at.locationSize;Dt++)y(at.location+Dt,Kt/at.locationSize,pt,Tt,Kt*Ct,Kt/at.locationSize*Dt*Ct,jt)}}else if(nt!==void 0){let Tt=nt[_t];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(at.location,Tt);break;case 3:i.vertexAttrib3fv(at.location,Tt);break;case 4:i.vertexAttrib4fv(at.location,Tt);break;default:i.vertexAttrib1fv(at.location,Tt)}}}}C()}function B(){N();for(let w in n){let F=n[w];for(let J in F){let j=F[J];for(let et in j)u(j[et].object),delete j[et];delete F[J]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;let F=n[w.id];for(let J in F){let j=F[J];for(let et in j)u(j[et].object),delete j[et];delete F[J]}delete n[w.id]}function L(w){for(let F in n){let J=n[F];if(J[w.id]===void 0)continue;let j=J[w.id];for(let et in j)u(j[et].object),delete j[et];delete J[w.id]}}function N(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:B,releaseStatesOfGeometry:R,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:C}}function D_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x];e.update(p,n,1)}function c(l,u,d,m){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],u[x],m[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,m,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v]*m[v];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==yi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let N=L===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Di&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==zi&&!N)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:C,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:B,maxSamples:R}}function U_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ki,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let p=d.length!==0||m||n!==0||s;return s=m,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){e=u(d,m,0)},this.setState=function(d,m,p){let x=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?u(null):l();else{let C=r?0:n,y=C*4,M=f.clippingState||null;c.value=M,M=u(x,m,y,p);for(let B=0;B!==y;++B)M[B]=e[B];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,m,p,x){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,x!==!0||g===null){let f=p+v*4,C=m.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,M=p;y!==v;++y,M+=4)o.copy(d[y]).applyMatrix4(C,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function N_(i){let t=new WeakMap;function e(o,a){return a===to?o.mapping=rr:a===El&&(o.mapping=or),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===to||a===El)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ao=4,Xp=[.125,.215,.35,.446,.526,.582],ur=20,gd=new ba,qp=new me,xd=null,_d=0,yd=0,vd=!1,hr=(1+Math.sqrt(5))/2,oo=1/hr,Yp=[new K(-hr,oo,0),new K(hr,oo,0),new K(-oo,0,hr),new K(oo,0,hr),new K(0,hr,-oo),new K(0,hr,oo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],F_=new K,lh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=F_}=r;xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xd,_d,yd),this._renderer.xr.enabled=vd,t.scissorTest=!1,ah(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:no,format:yi,colorSpace:js,depthBuffer:!1},s=Zp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O_(r)),this._blurMaterial=B_(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,gd)}_sceneToCubeUV(t,e,n,s,r){let c=new En(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,m=d.autoClear,p=d.toneMapping;d.getClearColor(qp),d.toneMapping=cs,d.autoClear=!1;let x=new xi({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),v=new Pe(new Cs,x),g=!1,f=t.background;f?f.isColor&&(x.color.copy(f),t.background=null,g=!0):(x.color.copy(qp),g=!0);for(let C=0;C<6;C++){let y=C%3;y===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[C],r.y,r.z)):y===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[C]));let M=this._cubeSize;ah(s,y*M,C>2?M:0,M,M),d.setRenderTarget(s),g&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=m,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$p()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ah(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,gd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yp[(s-r-1)%Yp.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Pe(this._lodPlanes[s],l),m=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ur-1),v=r/x,g=isFinite(r)?1+Math.floor(u*v):ur;g>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ur}`);let f=[],C=0;for(let L=0;L<ur;++L){let N=L/v,A=Math.exp(-N*N/2);f.push(A),L===0?C+=A:L<g&&(C+=2*A)}for(let L=0;L<f.length;L++)f[L]=f[L]/C;m.envMap.value=t.texture,m.samples.value=g,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=x,m.mipInt.value=y-n;let M=this._sizeLods[s],B=3*M*(s>y-ao?s-y+ao:0),R=4*(this._cubeSize-M);ah(e,B,R,3*M,2*M),c.setRenderTarget(e),c.render(d,gd)}};function O_(i){let t=[],e=[],n=[],s=i,r=i-ao+1+Xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ao?c=Xp[o-i+ao-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,m=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,x=6,v=3,g=2,f=1,C=new Float32Array(v*x*p),y=new Float32Array(g*x*p),M=new Float32Array(f*x*p);for(let R=0;R<p;R++){let L=R%3*2/3-1,N=R>2?0:-1,A=[L,N,0,L+2/3,N,0,L+2/3,N+1,0,L,N,0,L+2/3,N+1,0,L,N+1,0];C.set(A,v*x*R),y.set(m,g*x*R);let w=[R,R,R,R,R,R];M.set(w,f*x*R)}let B=new Qe;B.setAttribute("position",new Zn(C,v)),B.setAttribute("uv",new Zn(y,g)),B.setAttribute("faceIndex",new Zn(M,f)),t.push(B),s>ao&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zp(i,t,e){let n=new Gi(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ah(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function B_(i,t,e){let n=new Float32Array(ur),s=new K(0,1,0);return new Li({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Id(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Jp(){return new Li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function $p(){return new Li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function k_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===to||c===El,u=c===rr||c===or;if(l||u){let d=t.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new lh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new lh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function V_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,t,e,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function c(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function l(d){let m=[],p=d.index,x=d.attributes.position,v=0;if(p!==null){let C=p.array;v=p.version;for(let y=0,M=C.length;y<M;y+=3){let B=C[y+0],R=C[y+1],L=C[y+2];m.push(B,R,R,L,L,B)}}else if(x!==void 0){let C=x.array;v=x.version;for(let y=0,M=C.length/3-1;y<M;y+=3){let B=y+0,R=y+1,L=y+2;m.push(B,R,R,L,L,B)}}else return;let g=new(hd(m)?ea:ta)(m,1);g.version=v;let f=r.get(d);f&&t.remove(f),r.set(d,g)}function u(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function H_(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,p){i.drawElements(n,p,r,m*o),e.update(p,n,1)}function l(m,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,m*o,x),e.update(p,n,x))}function u(m,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,x);let g=0;for(let f=0;f<x;f++)g+=p[f];e.update(g,n,1)}function d(m,p,x,v){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<m.length;f++)l(m[f]/o,p[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,v,0,x);let f=0;for(let C=0;C<x;C++)f+=p[C]*v[C];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function W_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,t,e){let n=new WeakMap,s=new ke;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==d){let A=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",A)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],y=0;p===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,B=1;M>t.maxTextureSize&&(B=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*B*4*d),L=new jo(R,M,B,d);L.type=zi,L.needsUpdate=!0;let N=y*4;for(let w=0;w<d;w++){let F=g[w],J=f[w],j=C[w],et=M*B*4*w;for(let ut=0;ut<F.count;ut++){let nt=ut*N;p===!0&&(s.fromBufferAttribute(F,ut),R[et+nt+0]=s.x,R[et+nt+1]=s.y,R[et+nt+2]=s.z,R[et+nt+3]=0),x===!0&&(s.fromBufferAttribute(J,ut),R[et+nt+4]=s.x,R[et+nt+5]=s.y,R[et+nt+6]=s.z,R[et+nt+7]=0),v===!0&&(s.fromBufferAttribute(j,ut),R[et+nt+8]=s.x,R[et+nt+9]=s.y,R[et+nt+10]=s.z,R[et+nt+11]=j.itemSize===4?s.w:1)}}m={count:d,texture:L,size:new Gt(M,B)},n.set(a,m),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function q_(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==l&&(m.update(),s.set(m,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var mm=new In,Kp=new aa(1,1),gm=new jo,xm=new Wc,_m=new ia,jp=[],Qp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uh(i,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function K_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),gn(e,n)}}function j_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),gn(e,n)}}function Q_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),gn(e,n)}}function ty(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kp.compareFunction=cd,r=Kp):r=mm,e.setTexture2D(t||r,s)}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xm,s)}function hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_m,s)}function uy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gm,s)}function dy(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return $_;case 35674:return K_;case 35675:return j_;case 35676:return Q_;case 5124:case 35670:return ty;case 35667:case 35671:return ey;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return sy;case 36294:return ry;case 36295:return oy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return uy}}function fy(i,t){i.uniform1fv(this.addr,t)}function py(i,t){let e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function my(i,t){let e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function gy(i,t){let e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function xy(i,t){let e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _y(i,t){let e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yy(i,t){let e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vy(i,t){i.uniform1iv(this.addr,t)}function My(i,t){i.uniform2iv(this.addr,t)}function Sy(i,t){i.uniform3iv(this.addr,t)}function by(i,t){i.uniform4iv(this.addr,t)}function wy(i,t){i.uniform1uiv(this.addr,t)}function Ey(i,t){i.uniform2uiv(this.addr,t)}function Ty(i,t){i.uniform3uiv(this.addr,t)}function Ay(i,t){i.uniform4uiv(this.addr,t)}function Cy(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mm,r[o])}function Ry(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xm,r[o])}function Iy(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_m,r[o])}function Py(i,t,e){let n=this.cache,s=t.length,r=uh(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gm,r[o])}function Ly(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return xy;case 35675:return _y;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return by;case 5125:return wy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Py}}var Sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dy(e.type)}},bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ly(e.type)}},wd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Md=/(\w+)(\])?(\[|\.)?/g;function im(i,t){i.seq.push(t),i.map[t.id]=t}function Dy(i,t,e){let n=i.name,s=n.length;for(Md.lastIndex=0;;){let r=Md.exec(n),o=Md.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){im(e,l===void 0?new Sd(a,i,t):new bd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new wd(a),im(e,d)),e=d}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function sm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zy=37297,Uy=0;function Ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var rm=new ve;function Fy(i){Ue._getMatrix(rm,Ue.workingColorSpace,i);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case $o:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function om(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ny(i.getShaderSource(t),o)}else return s}function Oy(i,t){let e=Fy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function By(i,t){let e;switch(t){case xp:e="Linear";break;case _p:e="Reinhard";break;case yp:e="Cineon";break;case wl:e="ACESFilmic";break;case Mp:e="AgX";break;case Sp:e="Neutral";break;case vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ch=new K;function ky(){Ue.getLuminanceCoefficients(ch);let i=ch.x.toFixed(4),t=ch.y.toFixed(4),e=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Gy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function La(i){return i!==""}function am(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(Wy,qy)}var Xy=new Map;function qy(i,t){let e=we[t];if(e===void 0){let n=Xy.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ed(e)}var Yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(i){return i.replace(Yy,Zy)}function Zy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function $y(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ky(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function jy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ju:t="ENVMAP_BLENDING_MULTIPLY";break;case mp:t="ENVMAP_BLENDING_MIX";break;case gp:t="ENVMAP_BLENDING_ADD";break}return t}function Qy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function tv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jy(e),l=$y(e),u=Ky(e),d=jy(e),m=Qy(e),p=Vy(e),x=Gy(r),v=s.createProgram(),g,f,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(La).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(La).join(`
`),f.length>0&&(f+=`
`)):(g=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),f=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?we.tonemapping_pars_fragment:"",e.toneMapping!==cs?By("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Oy("linearToOutputTexel",e.outputColorSpace),ky(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=Ed(o),o=am(o,e),o=cm(o,e),a=Ed(a),a=am(a,e),a=cm(a,e),o=lm(o),a=lm(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=C+g+o,M=C+f+a,B=sm(s,s.VERTEX_SHADER,y),R=sm(s,s.FRAGMENT_SHADER,M);s.attachShader(v,B),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(F){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(v).trim(),j=s.getShaderInfoLog(B).trim(),et=s.getShaderInfoLog(R).trim(),ut=!0,nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,B,R);else{let _t=om(s,B,"vertex"),at=om(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+J+`
`+_t+`
`+at)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(j===""||et==="")&&(nt=!1);nt&&(F.diagnostics={runnable:ut,programLog:J,vertexShader:{log:j,prefix:g},fragmentShader:{log:et,prefix:f}})}s.deleteShader(B),s.deleteShader(R),N=new co(s,v),A=Hy(s,v)}let N;this.getUniforms=function(){return N===void 0&&L(this),N};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,zy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uy++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=B,this.fragmentShader=R,this}var ev=0,Td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ad(t),e.set(t,n)),n}},Ad=class{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}};function nv(i,t,e,n,s,r,o){let a=new Qo,c=new Td,l=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,w,F,J,j){let et=J.fog,ut=j.geometry,nt=A.isMeshStandardMaterial?J.environment:null,_t=(A.isMeshStandardMaterial?e:t).get(A.envMap||nt),at=_t&&_t.mapping===Ea?_t.image.height:null,wt=x[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let Tt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Kt=Tt!==void 0?Tt.length:0,re=0;ut.morphAttributes.position!==void 0&&(re=1),ut.morphAttributes.normal!==void 0&&(re=2),ut.morphAttributes.color!==void 0&&(re=3);let ne,pt,Ct,jt;if(wt){let Se=Yi[wt];ne=Se.vertexShader,pt=Se.fragmentShader}else ne=A.vertexShader,pt=A.fragmentShader,c.update(A),Ct=c.getVertexShaderID(A),jt=c.getFragmentShaderID(A);let Dt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Ee=j.isInstancedMesh===!0,ae=j.isBatchedMesh===!0,Re=!!A.map,Jt=!!A.matcap,xe=!!_t,q=!!A.aoMap,Xe=!!A.lightMap,Te=!!A.bumpMap,be=!!A.normalMap,$t=!!A.displacementMap,le=!!A.emissiveMap,te=!!A.metalnessMap,Wt=!!A.roughnessMap,De=A.anisotropy>0,O=A.clearcoat>0,E=A.dispersion>0,tt=A.iridescence>0,mt=A.sheen>0,Mt=A.transmission>0,ht=De&&!!A.anisotropyMap,Qt=O&&!!A.clearcoatMap,Pt=O&&!!A.clearcoatNormalMap,Xt=O&&!!A.clearcoatRoughnessMap,Yt=tt&&!!A.iridescenceMap,Et=tt&&!!A.iridescenceThicknessMap,kt=mt&&!!A.sheenColorMap,oe=mt&&!!A.sheenRoughnessMap,ie=!!A.specularMap,gt=!!A.specularColorMap,Z=!!A.specularIntensityMap,Y=Mt&&!!A.transmissionMap,Lt=Mt&&!!A.thicknessMap,dt=!!A.gradientMap,Vt=!!A.alphaMap,St=A.alphaTest>0,xt=!!A.alphaHash,Nt=!!A.extensions,fe=cs;A.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Me={shaderID:wt,shaderType:A.type,shaderName:A.name,vertexShader:ne,fragmentShader:pt,defines:A.defines,customVertexShaderID:Ct,customFragmentShaderID:jt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:ae,batchingColor:ae&&j._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&j.instanceColor!==null,instancingMorph:Ee&&j.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:js,alphaToCoverage:!!A.alphaToCoverage,map:Re,matcap:Jt,envMap:xe,envMapMode:xe&&_t.mapping,envMapCubeUVHeight:at,aoMap:q,lightMap:Xe,bumpMap:Te,normalMap:be,displacementMap:m&&$t,emissiveMap:le,normalMapObjectSpace:be&&A.normalMapType===Tp,normalMapTangentSpace:be&&A.normalMapType===ad,metalnessMap:te,roughnessMap:Wt,anisotropy:De,anisotropyMap:ht,clearcoat:O,clearcoatMap:Qt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Xt,dispersion:E,iridescence:tt,iridescenceMap:Yt,iridescenceThicknessMap:Et,sheen:mt,sheenColorMap:kt,sheenRoughnessMap:oe,specularMap:ie,specularColorMap:gt,specularIntensityMap:Z,transmission:Mt,transmissionMap:Y,thicknessMap:Lt,gradientMap:dt,opaque:A.transparent===!1&&A.blending===$s&&A.alphaToCoverage===!1,alphaMap:Vt,alphaTest:St,alphaHash:xt,combine:A.combine,mapUv:Re&&v(A.map.channel),aoMapUv:q&&v(A.aoMap.channel),lightMapUv:Xe&&v(A.lightMap.channel),bumpMapUv:Te&&v(A.bumpMap.channel),normalMapUv:be&&v(A.normalMap.channel),displacementMapUv:$t&&v(A.displacementMap.channel),emissiveMapUv:le&&v(A.emissiveMap.channel),metalnessMapUv:te&&v(A.metalnessMap.channel),roughnessMapUv:Wt&&v(A.roughnessMap.channel),anisotropyMapUv:ht&&v(A.anisotropyMap.channel),clearcoatMapUv:Qt&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:oe&&v(A.sheenRoughnessMap.channel),specularMapUv:ie&&v(A.specularMap.channel),specularColorMapUv:gt&&v(A.specularColorMap.channel),specularIntensityMapUv:Z&&v(A.specularIntensityMap.channel),transmissionMapUv:Y&&v(A.transmissionMap.channel),thicknessMapUv:Lt&&v(A.thicknessMap.channel),alphaMapUv:Vt&&v(A.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(be||De),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!ut.attributes.uv&&(Re||Vt),fog:!!et,useFog:A.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Bt,skinning:j.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:re,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Re&&A.map.isVideoTexture===!0&&Ue.getTransfer(A.map.colorSpace)===Ve,decodeVideoTextureEmissive:le&&A.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(A.emissiveMap.colorSpace)===Ve,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===cn,flipSided:A.side===Vn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Nt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&A.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function f(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let F in A.defines)w.push(F),w.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(C(w,A),y(w,A),w.push(i.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function C(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function y(A,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),A.push(a.mask)}function M(A){let w=x[A.type],F;if(w){let J=Yi[w];F=Bp.clone(J.uniforms)}else F=A.uniforms;return F}function B(A,w){let F;for(let J=0,j=u.length;J<j;J++){let et=u[J];if(et.cacheKey===w){F=et,++F.usedTimes;break}}return F===void 0&&(F=new tv(i,w,A,r),u.push(F)),F}function R(A){if(--A.usedTimes===0){let w=u.indexOf(A);u[w]=u[u.length-1],u.pop(),A.destroy()}}function L(A){c.remove(A)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:M,acquireProgram:B,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:N}}function iv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,m,p,x,v,g){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:m,material:p,groupOrder:x,renderOrder:d.renderOrder,z:v,group:g},i[t]=f):(f.id=d.id,f.object=d,f.geometry=m,f.material=p,f.groupOrder=x,f.renderOrder=d.renderOrder,f.z=v,f.group=g),t++,f}function a(d,m,p,x,v,g){let f=o(d,m,p,x,v,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,m,p,x,v,g){let f=o(d,m,p,x,v,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,m){e.length>1&&e.sort(d||sv),n.length>1&&n.sort(m||um),s.length>1&&s.sort(m||um)}function u(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function rv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dm,i.set(n,[o])):s>=r.length?(o=new dm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new me};break;case"SpotLight":e={position:new K,direction:new K,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cv=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){let t=new ov,e=av(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new We,o=new We;function a(l){let u=0,d=0,m=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,x=0,v=0,g=0,f=0,C=0,y=0,M=0,B=0,R=0,L=0;l.sort(lv);for(let A=0,w=l.length;A<w;A++){let F=l[A],J=F.color,j=F.intensity,et=F.distance,ut=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=J.r*j,d+=J.g*j,m+=J.b*j;else if(F.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(F.sh.coefficients[nt],j);L++}else if(F.isDirectionalLight){let nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let _t=F.shadow,at=e.get(F);at.shadowIntensity=_t.intensity,at.shadowBias=_t.bias,at.shadowNormalBias=_t.normalBias,at.shadowRadius=_t.radius,at.shadowMapSize=_t.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=ut,n.directionalShadowMatrix[p]=F.shadow.matrix,C++}n.directional[p]=nt,p++}else if(F.isSpotLight){let nt=t.get(F);nt.position.setFromMatrixPosition(F.matrixWorld),nt.color.copy(J).multiplyScalar(j),nt.distance=et,nt.coneCos=Math.cos(F.angle),nt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),nt.decay=F.decay,n.spot[v]=nt;let _t=F.shadow;if(F.map&&(n.spotLightMap[B]=F.map,B++,_t.updateMatrices(F),F.castShadow&&R++),n.spotLightMatrix[v]=_t.matrix,F.castShadow){let at=e.get(F);at.shadowIntensity=_t.intensity,at.shadowBias=_t.bias,at.shadowNormalBias=_t.normalBias,at.shadowRadius=_t.radius,at.shadowMapSize=_t.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=ut,M++}v++}else if(F.isRectAreaLight){let nt=t.get(F);nt.color.copy(J).multiplyScalar(j),nt.halfWidth.set(F.width*.5,0,0),nt.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=nt,g++}else if(F.isPointLight){let nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),nt.distance=F.distance,nt.decay=F.decay,F.castShadow){let _t=F.shadow,at=e.get(F);at.shadowIntensity=_t.intensity,at.shadowBias=_t.bias,at.shadowNormalBias=_t.normalBias,at.shadowRadius=_t.radius,at.shadowMapSize=_t.mapSize,at.shadowCameraNear=_t.camera.near,at.shadowCameraFar=_t.camera.far,n.pointShadow[x]=at,n.pointShadowMap[x]=ut,n.pointShadowMatrix[x]=F.shadow.matrix,y++}n.point[x]=nt,x++}else if(F.isHemisphereLight){let nt=t.get(F);nt.skyColor.copy(F.color).multiplyScalar(j),nt.groundColor.copy(F.groundColor).multiplyScalar(j),n.hemi[f]=nt,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=m;let N=n.hash;(N.directionalLength!==p||N.pointLength!==x||N.spotLength!==v||N.rectAreaLength!==g||N.hemiLength!==f||N.numDirectionalShadows!==C||N.numPointShadows!==y||N.numSpotShadows!==M||N.numSpotMaps!==B||N.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=g,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+B-R,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=L,N.directionalLength=p,N.pointLength=x,N.spotLength=v,N.rectAreaLength=g,N.hemiLength=f,N.numDirectionalShadows=C,N.numPointShadows=y,N.numSpotShadows=M,N.numSpotMaps=B,N.numLightProbes=L,n.version=cv++)}function c(l,u){let d=0,m=0,p=0,x=0,v=0,g=u.matrixWorldInverse;for(let f=0,C=l.length;f<C;f++){let y=l[f];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),m++}else if(y.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function fm(i){let t=new hv(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function uv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fm(i),t.set(s,[a])):r>=o.length?(a=new fm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function pv(i,t,e){let n=new Zr,s=new Gt,r=new Gt,o=new ke,a=new nl({depthPacking:Ep}),c=new il,l={},u=e.maxTextureSize,d={[ss]:Vn,[Vn]:ss,[cn]:cn},m=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Pe(x,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let f=this.type;this.render=function(R,L,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let A=i.getRenderTarget(),w=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),J=i.state;J.setBlending(as),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let j=f!==Xi&&this.type===Xi,et=f===Xi&&this.type!==Xi;for(let ut=0,nt=R.length;ut<nt;ut++){let _t=R[ut],at=_t.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);let wt=at.getFrameExtents();if(s.multiply(wt),r.copy(at.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/wt.x),s.x=r.x*wt.x,at.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/wt.y),s.y=r.y*wt.y,at.mapSize.y=r.y)),at.map===null||j===!0||et===!0){let Kt=this.type!==Xi?{minFilter:Jn,magFilter:Jn}:{};at.map!==null&&at.map.dispose(),at.map=new Gi(s.x,s.y,Kt),at.map.texture.name=_t.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();let Tt=at.getViewportCount();for(let Kt=0;Kt<Tt;Kt++){let re=at.getViewport(Kt);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),J.viewport(o),at.updateMatrices(_t,Kt),n=at.getFrustum(),M(L,N,at.camera,_t,this.type)}at.isPointLightShadow!==!0&&this.type===Xi&&C(at,N),at.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,F)};function C(R,L){let N=t.update(v);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gi(s.x,s.y)),m.uniforms.shadow_pass.value=R.map.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,N,m,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,N,p,v,null)}function y(R,L,N,A){let w=null,F=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)w=F;else if(w=N.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let J=w.uuid,j=L.uuid,et=l[J];et===void 0&&(et={},l[J]=et);let ut=et[j];ut===void 0&&(ut=w.clone(),et[j]=ut,L.addEventListener("dispose",B)),w=ut}if(w.visible=L.visible,w.wireframe=L.wireframe,A===Xi?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:d[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let J=i.properties.get(w);J.light=N}return w}function M(R,L,N,A,w){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Xi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let j=t.update(R),et=R.material;if(Array.isArray(et)){let ut=j.groups;for(let nt=0,_t=ut.length;nt<_t;nt++){let at=ut[nt],wt=et[at.materialIndex];if(wt&&wt.visible){let Tt=y(R,wt,A,w);R.onBeforeShadow(i,R,L,N,j,Tt,at),i.renderBufferDirect(N,null,j,Tt,R,at),R.onAfterShadow(i,R,L,N,j,Tt,at)}}}else if(et.visible){let ut=y(R,et,A,w);R.onBeforeShadow(i,R,L,N,j,ut,null),i.renderBufferDirect(N,null,j,ut,R,null),R.onAfterShadow(i,R,L,N,j,ut,null)}}let J=R.children;for(let j=0,et=J.length;j<et;j++)M(J[j],L,N,A,w)}function B(R){R.target.removeEventListener("dispose",B);for(let N in l){let A=l[N],w=R.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var mv={[xl]:_l,[yl]:Sl,[vl]:bl,[Ks]:Ml,[_l]:xl,[Sl]:yl,[bl]:vl,[Ml]:Ks};function gv(i,t){function e(){let Y=!1,Lt=new ke,dt=null,Vt=new ke(0,0,0,0);return{setMask:function(St){dt!==St&&!Y&&(i.colorMask(St,St,St,St),dt=St)},setLocked:function(St){Y=St},setClear:function(St,xt,Nt,fe,Me){Me===!0&&(St*=fe,xt*=fe,Nt*=fe),Lt.set(St,xt,Nt,fe),Vt.equals(Lt)===!1&&(i.clearColor(St,xt,Nt,fe),Vt.copy(Lt))},reset:function(){Y=!1,dt=null,Vt.set(-1,0,0,0)}}}function n(){let Y=!1,Lt=!1,dt=null,Vt=null,St=null;return{setReversed:function(xt){if(Lt!==xt){let Nt=t.get("EXT_clip_control");xt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Lt=xt;let fe=St;St=null,this.setClear(fe)}},getReversed:function(){return Lt},setTest:function(xt){xt?Dt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(xt){dt!==xt&&!Y&&(i.depthMask(xt),dt=xt)},setFunc:function(xt){if(Lt&&(xt=mv[xt]),Vt!==xt){switch(xt){case xl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=xt}},setLocked:function(xt){Y=xt},setClear:function(xt){St!==xt&&(Lt&&(xt=1-xt),i.clearDepth(xt),St=xt)},reset:function(){Y=!1,dt=null,Vt=null,St=null,Lt=!1}}}function s(){let Y=!1,Lt=null,dt=null,Vt=null,St=null,xt=null,Nt=null,fe=null,Me=null;return{setTest:function(Se){Y||(Se?Dt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Se){Lt!==Se&&!Y&&(i.stencilMask(Se),Lt=Se)},setFunc:function(Se,nn,on){(dt!==Se||Vt!==nn||St!==on)&&(i.stencilFunc(Se,nn,on),dt=Se,Vt=nn,St=on)},setOp:function(Se,nn,on){(xt!==Se||Nt!==nn||fe!==on)&&(i.stencilOp(Se,nn,on),xt=Se,Nt=nn,fe=on)},setLocked:function(Se){Y=Se},setClear:function(Se){Me!==Se&&(i.clearStencil(Se),Me=Se)},reset:function(){Y=!1,Lt=null,dt=null,Vt=null,St=null,xt=null,Nt=null,fe=null,Me=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},m=new WeakMap,p=[],x=null,v=!1,g=null,f=null,C=null,y=null,M=null,B=null,R=null,L=new me(0,0,0),N=0,A=!1,w=null,F=null,J=null,j=null,et=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,_t=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(at)[1]),nt=_t>=1):at.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),nt=_t>=2);let wt=null,Tt={},Kt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ne=new ke().fromArray(Kt),pt=new ke().fromArray(re);function Ct(Y,Lt,dt,Vt){let St=new Uint8Array(4),xt=i.createTexture();i.bindTexture(Y,xt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<dt;Nt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(Lt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return xt}let jt={};jt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),jt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),jt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),jt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Ks),Te(!1),be(Zu),Dt(i.CULL_FACE),q(as);function Dt(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function Bt(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function Ee(Y,Lt){return d[Y]!==Lt?(i.bindFramebuffer(Y,Lt),d[Y]=Lt,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function ae(Y,Lt){let dt=p,Vt=!1;if(Y){dt=m.get(Lt),dt===void 0&&(dt=[],m.set(Lt,dt));let St=Y.textures;if(dt.length!==St.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Nt=St.length;xt<Nt;xt++)dt[xt]=i.COLOR_ATTACHMENT0+xt;dt.length=St.length,Vt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(dt)}function Re(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let Jt={[Es]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};Jt[tp]=i.MIN,Jt[ep]=i.MAX;let xe={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[lp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function q(Y,Lt,dt,Vt,St,xt,Nt,fe,Me,Se){if(Y===as){v===!0&&(Bt(i.BLEND),v=!1);return}if(v===!1&&(Dt(i.BLEND),v=!0),Y!==Kf){if(Y!==g||Se!==A){if((f!==Es||M!==Es)&&(i.blendEquation(i.FUNC_ADD),f=Es,M=Es),Se)switch(Y){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.ONE,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ku:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}C=null,y=null,B=null,R=null,L.set(0,0,0),N=0,g=Y,A=Se}return}St=St||Lt,xt=xt||dt,Nt=Nt||Vt,(Lt!==f||St!==M)&&(i.blendEquationSeparate(Jt[Lt],Jt[St]),f=Lt,M=St),(dt!==C||Vt!==y||xt!==B||Nt!==R)&&(i.blendFuncSeparate(xe[dt],xe[Vt],xe[xt],xe[Nt]),C=dt,y=Vt,B=xt,R=Nt),(fe.equals(L)===!1||Me!==N)&&(i.blendColor(fe.r,fe.g,fe.b,Me),L.copy(fe),N=Me),g=Y,A=!1}function Xe(Y,Lt){Y.side===cn?Bt(i.CULL_FACE):Dt(i.CULL_FACE);let dt=Y.side===Vn;Lt&&(dt=!dt),Te(dt),Y.blending===$s&&Y.transparent===!1?q(as):q(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Vt=Y.stencilWrite;a.setTest(Vt),Vt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),le(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(Y){w!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),w=Y)}function be(Y){Y!==Jf?(Dt(i.CULL_FACE),Y!==F&&(Y===Zu?i.cullFace(i.BACK):Y===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),F=Y}function $t(Y){Y!==J&&(nt&&i.lineWidth(Y),J=Y)}function le(Y,Lt,dt){Y?(Dt(i.POLYGON_OFFSET_FILL),(j!==Lt||et!==dt)&&(i.polygonOffset(Lt,dt),j=Lt,et=dt)):Bt(i.POLYGON_OFFSET_FILL)}function te(Y){Y?Dt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Wt(Y){Y===void 0&&(Y=i.TEXTURE0+ut-1),wt!==Y&&(i.activeTexture(Y),wt=Y)}function De(Y,Lt,dt){dt===void 0&&(wt===null?dt=i.TEXTURE0+ut-1:dt=wt);let Vt=Tt[dt];Vt===void 0&&(Vt={type:void 0,texture:void 0},Tt[dt]=Vt),(Vt.type!==Y||Vt.texture!==Lt)&&(wt!==dt&&(i.activeTexture(dt),wt=dt),i.bindTexture(Y,Lt||jt[Y]),Vt.type=Y,Vt.texture=Lt)}function O(){let Y=Tt[wt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Yt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(Y){ne.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ne.copy(Y))}function oe(Y){pt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),pt.copy(Y))}function ie(Y,Lt){let dt=l.get(Lt);dt===void 0&&(dt=new WeakMap,l.set(Lt,dt));let Vt=dt.get(Y);Vt===void 0&&(Vt=i.getUniformBlockIndex(Lt,Y.name),dt.set(Y,Vt))}function gt(Y,Lt){let Vt=l.get(Lt).get(Y);c.get(Lt)!==Vt&&(i.uniformBlockBinding(Lt,Vt,Y.__bindingPointIndex),c.set(Lt,Vt))}function Z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},wt=null,Tt={},d={},m=new WeakMap,p=[],x=null,v=!1,g=null,f=null,C=null,y=null,M=null,B=null,R=null,L=new me(0,0,0),N=0,A=!1,w=null,F=null,J=null,j=null,et=null,ne.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:Bt,bindFramebuffer:Ee,drawBuffers:ae,useProgram:Re,setBlending:q,setMaterial:Xe,setFlipSided:Te,setCullFace:be,setLineWidth:$t,setPolygonOffset:le,setScissorTest:te,activeTexture:Wt,bindTexture:De,unbindTexture:O,compressedTexImage2D:E,compressedTexImage3D:tt,texImage2D:Yt,texImage3D:Et,updateUBOMapping:ie,uniformBlockBinding:gt,texStorage2D:Pt,texStorage3D:Xt,texSubImage2D:mt,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:Qt,scissor:kt,viewport:oe,reset:Z}}function xv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,E){return p?new OffscreenCanvas(O,E):Wr("canvas")}function v(O,E,tt){let mt=1,Mt=De(O);if((Mt.width>tt||Mt.height>tt)&&(mt=tt/Math.max(Mt.width,Mt.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ht=Math.floor(mt*Mt.width),Qt=Math.floor(mt*Mt.height);d===void 0&&(d=x(ht,Qt));let Pt=E?x(ht,Qt):d;return Pt.width=ht,Pt.height=Qt,Pt.getContext("2d").drawImage(O,0,0,ht,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+ht+"x"+Qt+")."),Pt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),O;return O}function g(O){return O.generateMipmaps}function f(O){i.generateMipmap(O)}function C(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,E,tt,mt,Mt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ht=E;if(E===i.RED&&(tt===i.FLOAT&&(ht=i.R32F),tt===i.HALF_FLOAT&&(ht=i.R16F),tt===i.UNSIGNED_BYTE&&(ht=i.R8)),E===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.R8UI),tt===i.UNSIGNED_SHORT&&(ht=i.R16UI),tt===i.UNSIGNED_INT&&(ht=i.R32UI),tt===i.BYTE&&(ht=i.R8I),tt===i.SHORT&&(ht=i.R16I),tt===i.INT&&(ht=i.R32I)),E===i.RG&&(tt===i.FLOAT&&(ht=i.RG32F),tt===i.HALF_FLOAT&&(ht=i.RG16F),tt===i.UNSIGNED_BYTE&&(ht=i.RG8)),E===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ht=i.RG16UI),tt===i.UNSIGNED_INT&&(ht=i.RG32UI),tt===i.BYTE&&(ht=i.RG8I),tt===i.SHORT&&(ht=i.RG16I),tt===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),tt===i.UNSIGNED_INT&&(ht=i.RGB32UI),tt===i.BYTE&&(ht=i.RGB8I),tt===i.SHORT&&(ht=i.RGB16I),tt===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ht=i.RGBA32UI),tt===i.BYTE&&(ht=i.RGBA8I),tt===i.SHORT&&(ht=i.RGBA16I),tt===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),E===i.RGBA){let Qt=Mt?$o:Ue.getTransfer(mt);tt===i.FLOAT&&(ht=i.RGBA32F),tt===i.HALF_FLOAT&&(ht=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ht=Qt===Ve?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function M(O,E){let tt;return O?E===null||E===Ds||E===io?tt=i.DEPTH24_STENCIL8:E===zi?tt=i.DEPTH32F_STENCIL8:E===eo&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ds||E===io?tt=i.DEPTH_COMPONENT24:E===zi?tt=i.DEPTH_COMPONENT32F:E===eo&&(tt=i.DEPTH_COMPONENT16),tt}function B(O,E){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Jn&&O.minFilter!==Ii?Math.log2(Math.max(E.width,E.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?E.mipmaps.length:1}function R(O){let E=O.target;E.removeEventListener("dispose",R),N(E),E.isVideoTexture&&u.delete(E)}function L(O){let E=O.target;E.removeEventListener("dispose",L),w(E)}function N(O){let E=n.get(O);if(E.__webglInit===void 0)return;let tt=O.source,mt=m.get(tt);if(mt){let Mt=mt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&A(O),Object.keys(mt).length===0&&m.delete(tt)}n.remove(O)}function A(O){let E=n.get(O);i.deleteTexture(E.__webglTexture);let tt=O.source,mt=m.get(tt);delete mt[E.__cacheKey],o.memory.textures--}function w(O){let E=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let Mt=0;Mt<E.__webglFramebuffer[mt].length;Mt++)i.deleteFramebuffer(E.__webglFramebuffer[mt][Mt]);else i.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[mt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=O.textures;for(let mt=0,Mt=tt.length;mt<Mt;mt++){let ht=n.get(tt[mt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(tt[mt])}n.remove(O)}let F=0;function J(){F=0}function j(){let O=F;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),F+=1,O}function et(O){let E=[];return E.push(O.wrapS),E.push(O.wrapT),E.push(O.wrapR||0),E.push(O.magFilter),E.push(O.minFilter),E.push(O.anisotropy),E.push(O.internalFormat),E.push(O.format),E.push(O.type),E.push(O.generateMipmaps),E.push(O.premultiplyAlpha),E.push(O.flipY),E.push(O.unpackAlignment),E.push(O.colorSpace),E.join()}function ut(O,E){let tt=n.get(O);if(O.isVideoTexture&&te(O),O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){let mt=O.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{jt(tt,O,E);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+E)}function nt(O,E){let tt=n.get(O);if(O.version>0&&tt.__version!==O.version){jt(tt,O,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+E)}function _t(O,E){let tt=n.get(O);if(O.version>0&&tt.__version!==O.version){jt(tt,O,E);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+E)}function at(O,E){let tt=n.get(O);if(O.version>0&&tt.__version!==O.version){Dt(tt,O,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+E)}let wt={[gi]:i.REPEAT,[ws]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},Tt={[Jn]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},Kt={[Ap]:i.NEVER,[Dp]:i.ALWAYS,[Cp]:i.LESS,[cd]:i.LEQUAL,[Rp]:i.EQUAL,[Lp]:i.GEQUAL,[Ip]:i.GREATER,[Pp]:i.NOTEQUAL};function re(O,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ii||E.magFilter===Tl||E.magFilter===Ta||E.magFilter===qi||E.minFilter===Ii||E.minFilter===Tl||E.minFilter===Ta||E.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,wt[E.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,wt[E.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,wt[E.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Tt[E.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Tt[E.minFilter]),E.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Jn||E.minFilter!==Ta&&E.minFilter!==qi||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ne(O,E){let tt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,E.addEventListener("dispose",R));let mt=E.source,Mt=m.get(mt);Mt===void 0&&(Mt={},m.set(mt,Mt));let ht=et(E);if(ht!==O.__cacheKey){Mt[ht]===void 0&&(Mt[ht]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),Mt[ht].usedTimes++;let Qt=Mt[O.__cacheKey];Qt!==void 0&&(Mt[O.__cacheKey].usedTimes--,Qt.usedTimes===0&&A(E)),O.__cacheKey=ht,O.__webglTexture=Mt[ht].texture}return tt}function pt(O,E,tt){return Math.floor(Math.floor(O/tt)/E)}function Ct(O,E,tt,mt){let ht=O.updateRanges;if(ht.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,tt,mt,E.data);else{ht.sort((Et,kt)=>Et.start-kt.start);let Qt=0;for(let Et=1;Et<ht.length;Et++){let kt=ht[Qt],oe=ht[Et],ie=kt.start+kt.count,gt=pt(oe.start,E.width,4),Z=pt(kt.start,E.width,4);oe.start<=ie+1&&gt===Z&&pt(oe.start+oe.count-1,E.width,4)===gt?kt.count=Math.max(kt.count,oe.start+oe.count-kt.start):(++Qt,ht[Qt]=oe)}ht.length=Qt+1;let Pt=i.getParameter(i.UNPACK_ROW_LENGTH),Xt=i.getParameter(i.UNPACK_SKIP_PIXELS),Yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Et=0,kt=ht.length;Et<kt;Et++){let oe=ht[Et],ie=Math.floor(oe.start/4),gt=Math.ceil(oe.count/4),Z=ie%E.width,Y=Math.floor(ie/E.width),Lt=gt,dt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(i.TEXTURE_2D,0,Z,Y,Lt,dt,tt,mt,E.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function jt(O,E,tt){let mt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=i.TEXTURE_3D);let Mt=ne(O,E),ht=E.source;e.bindTexture(mt,O.__webglTexture,i.TEXTURE0+tt);let Qt=n.get(ht);if(ht.version!==Qt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+tt);let Pt=Ue.getPrimaries(Ue.workingColorSpace),Xt=E.colorSpace===ls?null:Ue.getPrimaries(E.colorSpace),Yt=E.colorSpace===ls||Pt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Et=v(E.image,!1,s.maxTextureSize);Et=Wt(E,Et);let kt=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),ie=y(E.internalFormat,kt,oe,E.colorSpace,E.isVideoTexture);re(mt,E);let gt,Z=E.mipmaps,Y=E.isVideoTexture!==!0,Lt=Qt.__version===void 0||Mt===!0,dt=ht.dataReady,Vt=B(E,Et);if(E.isDepthTexture)ie=M(E.format===so,E.type),Lt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,ie,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,ie,Et.width,Et.height,0,kt,oe,null));else if(E.isDataTexture)if(Z.length>0){Y&&Lt&&e.texStorage2D(i.TEXTURE_2D,Vt,ie,Z[0].width,Z[0].height);for(let St=0,xt=Z.length;St<xt;St++)gt=Z[St],Y?dt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,gt.width,gt.height,kt,oe,gt.data):e.texImage2D(i.TEXTURE_2D,St,ie,gt.width,gt.height,0,kt,oe,gt.data);E.generateMipmaps=!1}else Y?(Lt&&e.texStorage2D(i.TEXTURE_2D,Vt,ie,Et.width,Et.height),dt&&Ct(E,Et,kt,oe)):e.texImage2D(i.TEXTURE_2D,0,ie,Et.width,Et.height,0,kt,oe,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Y&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,ie,Z[0].width,Z[0].height,Et.depth);for(let St=0,xt=Z.length;St<xt;St++)if(gt=Z[St],E.format!==yi)if(kt!==null)if(Y){if(dt)if(E.layerUpdates.size>0){let Nt=md(gt.width,gt.height,E.format,E.type);for(let fe of E.layerUpdates){let Me=gt.data.subarray(fe*Nt/gt.data.BYTES_PER_ELEMENT,(fe+1)*Nt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,fe,gt.width,gt.height,1,kt,Me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,gt.width,gt.height,Et.depth,kt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,ie,gt.width,gt.height,Et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,gt.width,gt.height,Et.depth,kt,oe,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,ie,gt.width,gt.height,Et.depth,0,kt,oe,gt.data)}else{Y&&Lt&&e.texStorage2D(i.TEXTURE_2D,Vt,ie,Z[0].width,Z[0].height);for(let St=0,xt=Z.length;St<xt;St++)gt=Z[St],E.format!==yi?kt!==null?Y?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,gt.width,gt.height,kt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,ie,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?dt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,gt.width,gt.height,kt,oe,gt.data):e.texImage2D(i.TEXTURE_2D,St,ie,gt.width,gt.height,0,kt,oe,gt.data)}else if(E.isDataArrayTexture)if(Y){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,ie,Et.width,Et.height,Et.depth),dt)if(E.layerUpdates.size>0){let St=md(Et.width,Et.height,E.format,E.type);for(let xt of E.layerUpdates){let Nt=Et.data.subarray(xt*St/Et.data.BYTES_PER_ELEMENT,(xt+1)*St/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,Et.width,Et.height,1,kt,oe,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,kt,oe,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,Et.width,Et.height,Et.depth,0,kt,oe,Et.data);else if(E.isData3DTexture)Y?(Lt&&e.texStorage3D(i.TEXTURE_3D,Vt,ie,Et.width,Et.height,Et.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,kt,oe,Et.data)):e.texImage3D(i.TEXTURE_3D,0,ie,Et.width,Et.height,Et.depth,0,kt,oe,Et.data);else if(E.isFramebufferTexture){if(Lt)if(Y)e.texStorage2D(i.TEXTURE_2D,Vt,ie,Et.width,Et.height);else{let St=Et.width,xt=Et.height;for(let Nt=0;Nt<Vt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,ie,St,xt,0,kt,oe,null),St>>=1,xt>>=1}}else if(Z.length>0){if(Y&&Lt){let St=De(Z[0]);e.texStorage2D(i.TEXTURE_2D,Vt,ie,St.width,St.height)}for(let St=0,xt=Z.length;St<xt;St++)gt=Z[St],Y?dt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,kt,oe,gt):e.texImage2D(i.TEXTURE_2D,St,ie,kt,oe,gt);E.generateMipmaps=!1}else if(Y){if(Lt){let St=De(Et);e.texStorage2D(i.TEXTURE_2D,Vt,ie,St.width,St.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,oe,Et)}else e.texImage2D(i.TEXTURE_2D,0,ie,kt,oe,Et);g(E)&&f(mt),Qt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Dt(O,E,tt){if(E.image.length!==6)return;let mt=ne(O,E),Mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+tt);let ht=n.get(Mt);if(Mt.version!==ht.__version||mt===!0){e.activeTexture(i.TEXTURE0+tt);let Qt=Ue.getPrimaries(Ue.workingColorSpace),Pt=E.colorSpace===ls?null:Ue.getPrimaries(E.colorSpace),Xt=E.colorSpace===ls||Qt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Yt=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,kt=[];for(let xt=0;xt<6;xt++)!Yt&&!Et?kt[xt]=v(E.image[xt],!0,s.maxCubemapSize):kt[xt]=Et?E.image[xt].image:E.image[xt],kt[xt]=Wt(E,kt[xt]);let oe=kt[0],ie=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),Z=y(E.internalFormat,ie,gt,E.colorSpace),Y=E.isVideoTexture!==!0,Lt=ht.__version===void 0||mt===!0,dt=Mt.dataReady,Vt=B(E,oe);re(i.TEXTURE_CUBE_MAP,E);let St;if(Yt){Y&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Z,oe.width,oe.height);for(let xt=0;xt<6;xt++){St=kt[xt].mipmaps;for(let Nt=0;Nt<St.length;Nt++){let fe=St[Nt];E.format!==yi?ie!==null?Y?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt,0,0,fe.width,fe.height,ie,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt,Z,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt,0,0,fe.width,fe.height,ie,gt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt,Z,fe.width,fe.height,0,ie,gt,fe.data)}}}else{if(St=E.mipmaps,Y&&Lt){St.length>0&&Vt++;let xt=De(kt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,Z,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Et){Y?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,kt[xt].width,kt[xt].height,ie,gt,kt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Z,kt[xt].width,kt[xt].height,0,ie,gt,kt[xt].data);for(let Nt=0;Nt<St.length;Nt++){let Me=St[Nt].image[xt].image;Y?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt+1,0,0,Me.width,Me.height,ie,gt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt+1,Z,Me.width,Me.height,0,ie,gt,Me.data)}}else{Y?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ie,gt,kt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Z,ie,gt,kt[xt]);for(let Nt=0;Nt<St.length;Nt++){let fe=St[Nt];Y?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt+1,0,0,ie,gt,fe.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Nt+1,Z,ie,gt,fe.image[xt])}}}g(E)&&f(i.TEXTURE_CUBE_MAP),ht.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}O.__version=E.version}function Bt(O,E,tt,mt,Mt,ht){let Qt=r.convert(tt.format,tt.colorSpace),Pt=r.convert(tt.type),Xt=y(tt.internalFormat,Qt,Pt,tt.colorSpace),Yt=n.get(E),Et=n.get(tt);if(Et.__renderTarget=E,!Yt.__hasExternalTextures){let kt=Math.max(1,E.width>>ht),oe=Math.max(1,E.height>>ht);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,ht,Xt,kt,oe,E.depth,0,Qt,Pt,null):e.texImage2D(Mt,ht,Xt,kt,oe,0,Qt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Mt,Et.__webglTexture,0,$t(E)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,Mt,Et.__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(O,E,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),E.depthBuffer){let mt=E.depthTexture,Mt=mt&&mt.isDepthTexture?mt.type:null,ht=M(E.stencilBuffer,Mt),Qt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=$t(E);le(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,ht,E.width,E.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ht,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qt,i.RENDERBUFFER,O)}else{let mt=E.textures;for(let Mt=0;Mt<mt.length;Mt++){let ht=mt[Mt],Qt=r.convert(ht.format,ht.colorSpace),Pt=r.convert(ht.type),Xt=y(ht.internalFormat,Qt,Pt,ht.colorSpace),Yt=$t(E);tt&&le(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Xt,E.width,E.height):le(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,Xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(O,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let mt=n.get(E.depthTexture);mt.__renderTarget=E,(!mt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ut(E.depthTexture,0);let Mt=mt.__webglTexture,ht=$t(E);if(E.depthTexture.format===Hr)le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(E.depthTexture.format===so)le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Re(O){let E=n.get(O),tt=O.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==O.depthTexture){let mt=O.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){let Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",Mt)};mt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=mt}if(O.depthTexture&&!E.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");let mt=O.texture.mipmaps;mt&&mt.length>0?ae(E.__webglFramebuffer[0],O):ae(E.__webglFramebuffer,O)}else if(tt){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ee(E.__webglDepthbuffer[mt],O,!1);else{let Mt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,ht)}}else{let mt=O.texture.mipmaps;if(mt&&mt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ee(E.__webglDepthbuffer,O,!1);else{let Mt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,ht)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(O,E,tt){let mt=n.get(O);E!==void 0&&Bt(mt.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&Re(O)}function xe(O){let E=O.texture,tt=n.get(O),mt=n.get(E);O.addEventListener("dispose",L);let Mt=O.textures,ht=O.isWebGLCubeRenderTarget===!0,Qt=Mt.length>1;if(Qt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=E.version,o.memory.textures++),ht){tt.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer[Pt]=[];for(let Xt=0;Xt<E.mipmaps.length;Xt++)tt.__webglFramebuffer[Pt][Xt]=i.createFramebuffer()}else tt.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)tt.__webglFramebuffer[Pt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Qt)for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++){let Yt=n.get(Mt[Pt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&le(O)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Pt=0;Pt<Mt.length;Pt++){let Xt=Mt[Pt];tt.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Pt]);let Yt=r.convert(Xt.format,Xt.colorSpace),Et=r.convert(Xt.type),kt=y(Xt.internalFormat,Yt,Et,Xt.colorSpace,O.isXRRenderTarget===!0),oe=$t(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,kt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(tt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),re(i.TEXTURE_CUBE_MAP,E);for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)Bt(tt.__webglFramebuffer[Pt][Xt],O,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Xt);else Bt(tt.__webglFramebuffer[Pt],O,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);g(E)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let Pt=0,Xt=Mt.length;Pt<Xt;Pt++){let Yt=Mt[Pt],Et=n.get(Yt);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),re(i.TEXTURE_2D,Yt),Bt(tt.__webglFramebuffer,O,Yt,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),g(Yt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,mt.__webglTexture),re(Pt,E),E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)Bt(tt.__webglFramebuffer[Xt],O,E,i.COLOR_ATTACHMENT0,Pt,Xt);else Bt(tt.__webglFramebuffer,O,E,i.COLOR_ATTACHMENT0,Pt,0);g(E)&&f(Pt),e.unbindTexture()}O.depthBuffer&&Re(O)}function q(O){let E=O.textures;for(let tt=0,mt=E.length;tt<mt;tt++){let Mt=E[tt];if(g(Mt)){let ht=C(O),Qt=n.get(Mt).__webglTexture;e.bindTexture(ht,Qt),f(ht),e.unbindTexture()}}}let Xe=[],Te=[];function be(O){if(O.samples>0){if(le(O)===!1){let E=O.textures,tt=O.width,mt=O.height,Mt=i.COLOR_BUFFER_BIT,ht=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qt=n.get(O),Pt=E.length>1;if(Pt)for(let Yt=0;Yt<E.length;Yt++)e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer);let Xt=O.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Yt=0;Yt<E.length;Yt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Yt]);let Et=n.get(E[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,Mt,i.NEAREST),c===!0&&(Xe.length=0,Te.length=0,Xe.push(i.COLOR_ATTACHMENT0+Yt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Xe.push(ht),Te.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Yt=0;Yt<E.length;Yt++){e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Qt.__webglColorRenderbuffer[Yt]);let Et=n.get(E[Yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let E=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function $t(O){return Math.min(s.maxSamples,O.samples)}function le(O){let E=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function te(O){let E=o.render.frame;u.get(O)!==E&&(u.set(O,E),O.update())}function Wt(O,E){let tt=O.colorSpace,mt=O.format,Mt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||tt!==js&&tt!==ls&&(Ue.getTransfer(tt)===Ve?(mt!==yi||Mt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),E}function De(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.setTexture2D=ut,this.setTexture2DArray=nt,this.setTexture3D=_t,this.setTextureCube=at,this.rebindTextures=Jt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=le}function _v(i,t){function e(n,s=ls){let r,o=Ue.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.BYTE;if(n===ed)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===no)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===yi)return i.RGBA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===so)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===rd)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Aa||n===Ca||n===Ra||n===Ia)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Ul||n===Nl||n===Fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Bl)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===eh||n===nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===ih||n===sh||n===rh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,Cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:yv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,m=null,p=null,x=null,v=new Cd,g=e.getContextAttributes(),f=null,C=null,y=[],M=[],B=new Gt,R=null,L=new En;L.viewport=new ke;let N=new En;N.viewport=new ke;let A=[L,N],w=new pl,F=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let Ct=y[pt];return Ct===void 0&&(Ct=new qr,y[pt]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(pt){let Ct=y[pt];return Ct===void 0&&(Ct=new qr,y[pt]=Ct),Ct.getGripSpace()},this.getHand=function(pt){let Ct=y[pt];return Ct===void 0&&(Ct=new qr,y[pt]=Ct),Ct.getHandSpace()};function j(pt){let Ct=M.indexOf(pt.inputSource);if(Ct===-1)return;let jt=y[Ct];jt!==void 0&&(jt.update(pt.inputSource,pt.frame,l||o),jt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function et(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",ut);for(let pt=0;pt<y.length;pt++){let Ct=M[pt];Ct!==null&&(M[pt]=null,y[pt].disconnect(Ct))}F=null,J=null,v.reset(),t.setRenderTarget(f),p=null,m=null,d=null,s=null,C=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){a=pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(pt){l=pt},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",et),s.addEventListener("inputsourceschange",ut),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let jt=null,Dt=null,Bt=null;g.depth&&(Bt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,jt=g.stencil?so:Hr,Dt=g.stencil?io:Ds);let Ee={colorFormat:e.RGBA8,depthFormat:Bt,scaleFactor:r};d=new XRWebGLBinding(s,e),m=d.createProjectionLayer(Ee),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new Gi(m.textureWidth,m.textureHeight,{format:yi,type:Di,depthTexture:new aa(m.textureWidth,m.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,jt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let jt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,jt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Gi(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ut(pt){for(let Ct=0;Ct<pt.removed.length;Ct++){let jt=pt.removed[Ct],Dt=M.indexOf(jt);Dt>=0&&(M[Dt]=null,y[Dt].disconnect(jt))}for(let Ct=0;Ct<pt.added.length;Ct++){let jt=pt.added[Ct],Dt=M.indexOf(jt);if(Dt===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=M.length){M.push(jt),Dt=Ee;break}else if(M[Ee]===null){M[Ee]=jt,Dt=Ee;break}if(Dt===-1)break}let Bt=y[Dt];Bt&&Bt.connect(jt)}}let nt=new K,_t=new K;function at(pt,Ct,jt){nt.setFromMatrixPosition(Ct.matrixWorld),_t.setFromMatrixPosition(jt.matrixWorld);let Dt=nt.distanceTo(_t),Bt=Ct.projectionMatrix.elements,Ee=jt.projectionMatrix.elements,ae=Bt[14]/(Bt[10]-1),Re=Bt[14]/(Bt[10]+1),Jt=(Bt[9]+1)/Bt[5],xe=(Bt[9]-1)/Bt[5],q=(Bt[8]-1)/Bt[0],Xe=(Ee[8]+1)/Ee[0],Te=ae*q,be=ae*Xe,$t=Dt/(-q+Xe),le=$t*-q;if(Ct.matrixWorld.decompose(pt.position,pt.quaternion,pt.scale),pt.translateX(le),pt.translateZ($t),pt.matrixWorld.compose(pt.position,pt.quaternion,pt.scale),pt.matrixWorldInverse.copy(pt.matrixWorld).invert(),Bt[10]===-1)pt.projectionMatrix.copy(Ct.projectionMatrix),pt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse);else{let te=ae+$t,Wt=Re+$t,De=Te-le,O=be+(Dt-le),E=Jt*Re/Wt*te,tt=xe*Re/Wt*te;pt.projectionMatrix.makePerspective(De,O,E,tt,te,Wt),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert()}}function wt(pt,Ct){Ct===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(Ct.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let Ct=pt.near,jt=pt.far;v.texture!==null&&(v.depthNear>0&&(Ct=v.depthNear),v.depthFar>0&&(jt=v.depthFar)),w.near=N.near=L.near=Ct,w.far=N.far=L.far=jt,(F!==w.near||J!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),F=w.near,J=w.far),L.layers.mask=pt.layers.mask|2,N.layers.mask=pt.layers.mask|4,w.layers.mask=L.layers.mask|N.layers.mask;let Dt=pt.parent,Bt=w.cameras;wt(w,Dt);for(let Ee=0;Ee<Bt.length;Ee++)wt(Bt[Ee],Dt);Bt.length===2?at(w,L,N):w.projectionMatrix.copy(L.projectionMatrix),Tt(pt,w,Dt)};function Tt(pt,Ct,jt){jt===null?pt.matrix.copy(Ct.matrixWorld):(pt.matrix.copy(jt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(Ct.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(Ct.projectionMatrix),pt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=Vc*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(pt){c=pt,m!==null&&(m.fixedFoveation=pt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=pt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Kt=null;function re(pt,Ct){if(u=Ct.getViewerPose(l||o),x=Ct,u!==null){let jt=u.views;p!==null&&(t.setRenderTargetFramebuffer(C,p.framebuffer),t.setRenderTarget(C));let Dt=!1;jt.length!==w.cameras.length&&(w.cameras.length=0,Dt=!0);for(let ae=0;ae<jt.length;ae++){let Re=jt[ae],Jt=null;if(p!==null)Jt=p.getViewport(Re);else{let q=d.getViewSubImage(m,Re);Jt=q.viewport,ae===0&&(t.setRenderTargetTextures(C,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(C))}let xe=A[ae];xe===void 0&&(xe=new En,xe.layers.enable(ae),xe.viewport=new ke,A[ae]=xe),xe.matrix.fromArray(Re.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Re.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),ae===0&&(w.matrix.copy(xe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Dt===!0&&w.cameras.push(xe)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let ae=d.getDepthInformation(jt[0]);ae&&ae.isValid&&ae.texture&&v.init(t,ae,s.renderState)}}for(let jt=0;jt<y.length;jt++){let Dt=M[jt],Bt=y[jt];Dt!==null&&Bt!==void 0&&Bt.update(Dt,Ct,l||o)}Kt&&Kt(pt,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),x=null}let ne=new pm;ne.setAnimationLoop(re),this.setAnimationLoop=function(pt){Kt=pt},this.dispose=function(){}}},lr=new Pi,Mv=new We;function Sv(i,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,ud(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,C,y,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),m(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),x(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),v(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,C,y):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Vn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Vn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let C=t.get(f),y=C.envMap,M=C.envMapRotation;y&&(g.envMap.value=y,lr.copy(M),lr.x*=-1,lr.y*=-1,lr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),g.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(lr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,C,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*C,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function m(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,C){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let C=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,y){let M=y.program;n.uniformBlockBinding(C,M)}function l(C,y){let M=s[C.id];M===void 0&&(x(C),M=u(C),s[C.id]=M,C.addEventListener("dispose",g));let B=y.program;n.updateUBOMapping(C,B);let R=t.render.frame;r[C.id]!==R&&(m(C),r[C.id]=R)}function u(C){let y=d();C.__bindingPointIndex=y;let M=i.createBuffer(),B=C.__size,R=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,B,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(C){let y=s[C.id],M=C.uniforms,B=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,L=M.length;R<L;R++){let N=Array.isArray(M[R])?M[R]:[M[R]];for(let A=0,w=N.length;A<w;A++){let F=N[A];if(p(F,R,A,B)===!0){let J=F.__offset,j=Array.isArray(F.value)?F.value:[F.value],et=0;for(let ut=0;ut<j.length;ut++){let nt=j[ut],_t=v(nt);typeof nt=="number"||typeof nt=="boolean"?(F.__data[0]=nt,i.bufferSubData(i.UNIFORM_BUFFER,J+et,F.__data)):nt.isMatrix3?(F.__data[0]=nt.elements[0],F.__data[1]=nt.elements[1],F.__data[2]=nt.elements[2],F.__data[3]=0,F.__data[4]=nt.elements[3],F.__data[5]=nt.elements[4],F.__data[6]=nt.elements[5],F.__data[7]=0,F.__data[8]=nt.elements[6],F.__data[9]=nt.elements[7],F.__data[10]=nt.elements[8],F.__data[11]=0):(nt.toArray(F.__data,et),et+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(C,y,M,B){let R=C.value,L=y+"_"+M;if(B[L]===void 0)return typeof R=="number"||typeof R=="boolean"?B[L]=R:B[L]=R.clone(),!0;{let N=B[L];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return B[L]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function x(C){let y=C.uniforms,M=0,B=16;for(let L=0,N=y.length;L<N;L++){let A=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,F=A.length;w<F;w++){let J=A[w],j=Array.isArray(J.value)?J.value:[J.value];for(let et=0,ut=j.length;et<ut;et++){let nt=j[et],_t=v(nt),at=M%B,wt=at%_t.boundary,Tt=at+wt;M+=wt,Tt!==0&&B-Tt<_t.storage&&(M+=B-Tt),J.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=M,M+=_t.storage}}}let R=M%B;return R>0&&(M+=B-R),C.__size=M,C.__cache={},this}function v(C){let y={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(y.boundary=4,y.storage=4):C.isVector2?(y.boundary=8,y.storage=8):C.isVector3||C.isColor?(y.boundary=16,y.storage=12):C.isVector4?(y.boundary=16,y.storage=16):C.isMatrix3?(y.boundary=48,y.storage=48):C.isMatrix4?(y.boundary=64,y.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),y}function g(C){let y=C.target;y.removeEventListener("dispose",g);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var hh=class{constructor(t={}){let{canvas:e=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,C=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,B=!1;this._outputColorSpace=Ze;let R=0,L=0,N=null,A=-1,w=null,F=new ke,J=new ke,j=null,et=new me(0),ut=0,nt=e.width,_t=e.height,at=1,wt=null,Tt=null,Kt=new ke(0,0,nt,_t),re=new ke(0,0,nt,_t),ne=!1,pt=new Zr,Ct=!1,jt=!1,Dt=new We,Bt=new We,Ee=new K,ae=new ke,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function xe(){return N===null?at:1}let q=n;function Xe(b,k){return e.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",xt,!1),q===null){let k="webgl2";if(q=Xe(k,b),q===null)throw Xe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Te,be,$t,le,te,Wt,De,O,E,tt,mt,Mt,ht,Qt,Pt,Xt,Yt,Et,kt,oe,ie,gt,Z,Y;function Lt(){Te=new V_(q),Te.init(),gt=new _v(q,Te),be=new z_(q,Te,t,gt),$t=new gv(q,Te),be.reverseDepthBuffer&&m&&$t.buffers.depth.setReversed(!0),le=new W_(q),te=new iv,Wt=new xv(q,Te,$t,te,be,gt,le),De=new N_(M),O=new k_(M),E=new $g(q),Z=new L_(q,E),tt=new G_(q,E,le,Z),mt=new q_(q,tt,E,le),kt=new X_(q,be,Wt),Xt=new U_(te),Mt=new nv(M,De,O,Te,be,Z,Xt),ht=new Sv(M,te),Qt=new rv,Pt=new uv(Te),Et=new P_(M,De,O,$t,mt,p,c),Yt=new pv(M,mt,be),Y=new bv(q,le,be,$t),oe=new D_(q,Te,le),ie=new H_(q,Te,le),le.programs=Mt.programs,M.capabilities=be,M.extensions=Te,M.properties=te,M.renderLists=Qt,M.shadowMap=Yt,M.state=$t,M.info=le}Lt();let dt=new Rd(M,q);this.xr=dt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let b=Te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(b){b!==void 0&&(at=b,this.setSize(nt,_t,!1))},this.getSize=function(b){return b.set(nt,_t)},this.setSize=function(b,k,X=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}nt=b,_t=k,e.width=Math.floor(b*at),e.height=Math.floor(k*at),X===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(nt*at,_t*at).floor()},this.setDrawingBufferSize=function(b,k,X){nt=b,_t=k,at=X,e.width=Math.floor(b*X),e.height=Math.floor(k*X),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(F)},this.getViewport=function(b){return b.copy(Kt)},this.setViewport=function(b,k,X,$){b.isVector4?Kt.set(b.x,b.y,b.z,b.w):Kt.set(b,k,X,$),$t.viewport(F.copy(Kt).multiplyScalar(at).round())},this.getScissor=function(b){return b.copy(re)},this.setScissor=function(b,k,X,$){b.isVector4?re.set(b.x,b.y,b.z,b.w):re.set(b,k,X,$),$t.scissor(J.copy(re).multiplyScalar(at).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){$t.setScissorTest(ne=b)},this.setOpaqueSort=function(b){wt=b},this.setTransparentSort=function(b){Tt=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,X=!0){let $=0;if(b){let V=!1;if(N!==null){let st=N.texture.format;V=st===Dl||st===Ll||st===Pl}if(V){let st=N.texture.type,ct=st===Di||st===Ds||st===eo||st===io||st===Cl||st===Rl,ft=Et.getClearColor(),yt=Et.getClearAlpha(),Rt=ft.r,Ot=ft.g,zt=ft.b;ct?(x[0]=Rt,x[1]=Ot,x[2]=zt,x[3]=yt,q.clearBufferuiv(q.COLOR,0,x)):(v[0]=Rt,v[1]=Ot,v[2]=zt,v[3]=yt,q.clearBufferiv(q.COLOR,0,v))}else $|=q.COLOR_BUFFER_BIT}k&&($|=q.DEPTH_BUFFER_BIT),X&&($|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Et.dispose(),Qt.dispose(),Pt.dispose(),te.dispose(),De.dispose(),O.dispose(),mt.dispose(),Z.dispose(),Y.dispose(),Mt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Nn),dt.removeEventListener("sessionend",hi),jn.stop()};function Vt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let b=le.autoReset,k=Yt.enabled,X=Yt.autoUpdate,$=Yt.needsUpdate,V=Yt.type;Lt(),le.autoReset=b,Yt.enabled=k,Yt.autoUpdate=X,Yt.needsUpdate=$,Yt.type=V}function xt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Nt(b){let k=b.target;k.removeEventListener("dispose",Nt),fe(k)}function fe(b){Me(b),te.remove(b)}function Me(b){let k=te.get(b).programs;k!==void 0&&(k.forEach(function(X){Mt.releaseProgram(X)}),b.isShaderMaterial&&Mt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,X,$,V,st){k===null&&(k=Re);let ct=V.isMesh&&V.matrixWorld.determinant()<0,ft=Q(b,k,X,$,V);$t.setMaterial($,ct);let yt=X.index,Rt=1;if($.wireframe===!0){if(yt=tt.getWireframeAttribute(X),yt===void 0)return;Rt=2}let Ot=X.drawRange,zt=X.attributes.position,ce=Ot.start*Rt,ee=(Ot.start+Ot.count)*Rt;st!==null&&(ce=Math.max(ce,st.start*Rt),ee=Math.min(ee,(st.start+st.count)*Rt)),yt!==null?(ce=Math.max(ce,0),ee=Math.min(ee,yt.count)):zt!=null&&(ce=Math.max(ce,0),ee=Math.min(ee,zt.count));let qt=ee-ce;if(qt<0||qt===1/0)return;Z.setup(V,$,ft,X,yt);let Ae,_e=oe;if(yt!==null&&(Ae=E.get(yt),_e=ie,_e.setIndex(Ae)),V.isMesh)$.wireframe===!0?($t.setLineWidth($.wireframeLinewidth*xe()),_e.setMode(q.LINES)):_e.setMode(q.TRIANGLES);else if(V.isLine){let Ht=$.linewidth;Ht===void 0&&(Ht=1),$t.setLineWidth(Ht*xe()),V.isLineSegments?_e.setMode(q.LINES):V.isLineLoop?_e.setMode(q.LINE_LOOP):_e.setMode(q.LINE_STRIP)}else V.isPoints?_e.setMode(q.POINTS):V.isSprite&&_e.setMode(q.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))_e.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ht=V._multiDrawStarts,Ge=V._multiDrawCounts,ze=V._multiDrawCount,Qn=yt?E.get(yt).bytesPerElement:1,fs=te.get($).currentProgram.getUniforms();for(let Fn=0;Fn<ze;Fn++)fs.setValue(q,"_gl_DrawID",Fn),_e.render(Ht[Fn]/Qn,Ge[Fn])}else if(V.isInstancedMesh)_e.renderInstances(ce,qt,V.count);else if(X.isInstancedBufferGeometry){let Ht=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ge=Math.min(X.instanceCount,Ht);_e.renderInstances(ce,qt,Ge)}else _e.render(ce,qt)};function Se(b,k,X){b.transparent===!0&&b.side===cn&&b.forceSinglePass===!1?(b.side=Vn,b.needsUpdate=!0,P(b,k,X),b.side=ss,b.needsUpdate=!0,P(b,k,X),b.side=cn):P(b,k,X)}this.compile=function(b,k,X=null){X===null&&(X=b),f=Pt.get(X),f.init(k),y.push(f),X.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();let $=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let st=V.material;if(st)if(Array.isArray(st))for(let ct=0;ct<st.length;ct++){let ft=st[ct];Se(ft,X,V),$.add(ft)}else Se(st,X,V),$.add(st)}),f=y.pop(),$},this.compileAsync=function(b,k,X=null){let $=this.compile(b,k,X);return new Promise(V=>{function st(){if($.forEach(function(ct){te.get(ct).currentProgram.isReady()&&$.delete(ct)}),$.size===0){V(b);return}setTimeout(st,10)}Te.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let nn=null;function on(b){nn&&nn(b)}function Nn(){jn.stop()}function hi(){jn.start()}let jn=new pm;jn.setAnimationLoop(on),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(b){nn=b,dt.setAnimationLoop(b),b===null?jn.stop():jn.start()},dt.addEventListener("sessionstart",Nn),dt.addEventListener("sessionend",hi),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(k),k=dt.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,k,N),f=Pt.get(b,y.length),f.init(k),y.push(f),Bt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),pt.setFromProjectionMatrix(Bt),jt=this.localClippingEnabled,Ct=Xt.init(this.clippingPlanes,jt),g=Qt.get(b,C.length),g.init(),C.push(g),dt.enabled===!0&&dt.isPresenting===!0){let st=M.xr.getDepthSensingMesh();st!==null&&Ni(st,k,-1/0,M.sortObjects)}Ni(b,k,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(wt,Tt),Jt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Jt&&Et.addToRenderList(g,b),this.info.render.frame++,Ct===!0&&Xt.beginShadows();let X=f.state.shadowsArray;Yt.render(X,b,k),Ct===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,V=g.transmissive;if(f.setupLights(),k.isArrayCamera){let st=k.cameras;if(V.length>0)for(let ct=0,ft=st.length;ct<ft;ct++){let yt=st[ct];Fi($,V,b,yt)}Jt&&Et.render(b);for(let ct=0,ft=st.length;ct<ft;ct++){let yt=st[ct];Gn(g,b,yt,yt.viewport)}}else V.length>0&&Fi($,V,b,k),Jt&&Et.render(b),Gn(g,b,k);N!==null&&L===0&&(Wt.updateMultisampleRenderTarget(N),Wt.updateRenderTargetMipmap(N)),b.isScene===!0&&b.onAfterRender(M,b,k),Z.resetDefaultState(),A=-1,w=null,y.pop(),y.length>0?(f=y[y.length-1],Ct===!0&&Xt.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function Ni(b,k,X,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||pt.intersectsSprite(b)){$&&ae.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Bt);let ct=mt.update(b),ft=b.material;ft.visible&&g.push(b,ct,ft,X,ae.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||pt.intersectsObject(b))){let ct=mt.update(b),ft=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ae.copy(b.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),ae.copy(ct.boundingSphere.center)),ae.applyMatrix4(b.matrixWorld).applyMatrix4(Bt)),Array.isArray(ft)){let yt=ct.groups;for(let Rt=0,Ot=yt.length;Rt<Ot;Rt++){let zt=yt[Rt],ce=ft[zt.materialIndex];ce&&ce.visible&&g.push(b,ct,ce,X,ae.z,zt)}}else ft.visible&&g.push(b,ct,ft,X,ae.z,null)}}let st=b.children;for(let ct=0,ft=st.length;ct<ft;ct++)Ni(st[ct],k,X,$)}function Gn(b,k,X,$){let V=b.opaque,st=b.transmissive,ct=b.transparent;f.setupLightsView(X),Ct===!0&&Xt.setGlobalState(M.clippingPlanes,X),$&&$t.viewport(F.copy($)),V.length>0&&ui(V,k,X),st.length>0&&ui(st,k,X),ct.length>0&&ui(ct,k,X),$t.buffers.depth.setTest(!0),$t.buffers.depth.setMask(!0),$t.buffers.color.setMask(!0),$t.setPolygonOffset(!1)}function Fi(b,k,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new Gi(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?no:Di,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let st=f.state.transmissionRenderTarget[$.id],ct=$.viewport||F;st.setSize(ct.z*M.transmissionResolutionScale,ct.w*M.transmissionResolutionScale);let ft=M.getRenderTarget();M.setRenderTarget(st),M.getClearColor(et),ut=M.getClearAlpha(),ut<1&&M.setClearColor(16777215,.5),M.clear(),Jt&&Et.render(X);let yt=M.toneMapping;M.toneMapping=cs;let Rt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),Ct===!0&&Xt.setGlobalState(M.clippingPlanes,$),ui(b,X,$),Wt.updateMultisampleRenderTarget(st),Wt.updateRenderTargetMipmap(st),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let zt=0,ce=k.length;zt<ce;zt++){let ee=k[zt],qt=ee.object,Ae=ee.geometry,_e=ee.material,Ht=ee.group;if(_e.side===cn&&qt.layers.test($.layers)){let Ge=_e.side;_e.side=Vn,_e.needsUpdate=!0,bi(qt,X,$,Ae,_e,Ht),_e.side=Ge,_e.needsUpdate=!0,Ot=!0}}Ot===!0&&(Wt.updateMultisampleRenderTarget(st),Wt.updateRenderTargetMipmap(st))}M.setRenderTarget(ft),M.setClearColor(et,ut),Rt!==void 0&&($.viewport=Rt),M.toneMapping=yt}function ui(b,k,X){let $=k.isScene===!0?k.overrideMaterial:null;for(let V=0,st=b.length;V<st;V++){let ct=b[V],ft=ct.object,yt=ct.geometry,Rt=ct.group,Ot=ct.material;Ot.allowOverride===!0&&$!==null&&(Ot=$),ft.layers.test(X.layers)&&bi(ft,k,X,yt,Ot,Rt)}}function bi(b,k,X,$,V,st){b.onBeforeRender(M,k,X,$,V,st),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(M,k,X,$,b,st),V.transparent===!0&&V.side===cn&&V.forceSinglePass===!1?(V.side=Vn,V.needsUpdate=!0,M.renderBufferDirect(X,k,$,V,b,st),V.side=ss,V.needsUpdate=!0,M.renderBufferDirect(X,k,$,V,b,st),V.side=cn):M.renderBufferDirect(X,k,$,V,b,st),b.onAfterRender(M,k,X,$,V,st)}function P(b,k,X){k.isScene!==!0&&(k=Re);let $=te.get(b),V=f.state.lights,st=f.state.shadowsArray,ct=V.state.version,ft=Mt.getParameters(b,V.state,st,k,X),yt=Mt.getProgramCacheKey(ft),Rt=$.programs;$.environment=b.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(b.isMeshStandardMaterial?O:De).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Rt===void 0&&(b.addEventListener("dispose",Nt),Rt=new Map,$.programs=Rt);let Ot=Rt.get(yt);if(Ot!==void 0){if($.currentProgram===Ot&&$.lightsStateVersion===ct)return W(b,ft),Ot}else ft.uniforms=Mt.getUniforms(b),b.onBeforeCompile(ft,M),Ot=Mt.acquireProgram(ft,yt),Rt.set(yt,Ot),$.uniforms=ft.uniforms;let zt=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(zt.clippingPlanes=Xt.uniform),W(b,ft),$.needsLights=rt(b),$.lightsStateVersion=ct,$.needsLights&&(zt.ambientLightColor.value=V.state.ambient,zt.lightProbe.value=V.state.probe,zt.directionalLights.value=V.state.directional,zt.directionalLightShadows.value=V.state.directionalShadow,zt.spotLights.value=V.state.spot,zt.spotLightShadows.value=V.state.spotShadow,zt.rectAreaLights.value=V.state.rectArea,zt.ltc_1.value=V.state.rectAreaLTC1,zt.ltc_2.value=V.state.rectAreaLTC2,zt.pointLights.value=V.state.point,zt.pointLightShadows.value=V.state.pointShadow,zt.hemisphereLights.value=V.state.hemi,zt.directionalShadowMap.value=V.state.directionalShadowMap,zt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,zt.spotShadowMap.value=V.state.spotShadowMap,zt.spotLightMatrix.value=V.state.spotLightMatrix,zt.spotLightMap.value=V.state.spotLightMap,zt.pointShadowMap.value=V.state.pointShadowMap,zt.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ot,$.uniformsList=null,Ot}function U(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=co.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function W(b,k){let X=te.get(b);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Q(b,k,X,$,V){k.isScene!==!0&&(k=Re),Wt.resetTextureUnits();let st=k.fog,ct=$.isMeshStandardMaterial?k.environment:null,ft=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:js,yt=($.isMeshStandardMaterial?O:De).get($.envMap||ct),Rt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ot=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),zt=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,ee=!!X.morphAttributes.color,qt=cs;$.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(qt=M.toneMapping);let Ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_e=Ae!==void 0?Ae.length:0,Ht=te.get($),Ge=f.state.lights;if(Ct===!0&&(jt===!0||b!==w)){let Le=b===w&&$.id===A;Xt.setState($,b,Le)}let ze=!1;$.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ge.state.version||Ht.outputColorSpace!==ft||V.isBatchedMesh&&Ht.batching===!1||!V.isBatchedMesh&&Ht.batching===!0||V.isBatchedMesh&&Ht.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ht.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ht.instancing===!1||!V.isInstancedMesh&&Ht.instancing===!0||V.isSkinnedMesh&&Ht.skinning===!1||!V.isSkinnedMesh&&Ht.skinning===!0||V.isInstancedMesh&&Ht.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ht.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ht.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ht.instancingMorph===!1&&V.morphTexture!==null||Ht.envMap!==yt||$.fog===!0&&Ht.fog!==st||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==Xt.numPlanes||Ht.numIntersection!==Xt.numIntersection)||Ht.vertexAlphas!==Rt||Ht.vertexTangents!==Ot||Ht.morphTargets!==zt||Ht.morphNormals!==ce||Ht.morphColors!==ee||Ht.toneMapping!==qt||Ht.morphTargetsCount!==_e)&&(ze=!0):(ze=!0,Ht.__version=$.version);let Qn=Ht.currentProgram;ze===!0&&(Qn=P($,k,V));let fs=!1,Fn=!1,Bs=!1,qe=Qn.getUniforms(),Hn=Ht.uniforms;if($t.useProgram(Qn.program)&&(fs=!0,Fn=!0,Bs=!0),$.id!==A&&(A=$.id,Fn=!0),fs||w!==b){$t.buffers.depth.getReversed()?(Dt.copy(b.projectionMatrix),Np(Dt),Fp(Dt),qe.setValue(q,"projectionMatrix",Dt)):qe.setValue(q,"projectionMatrix",b.projectionMatrix),qe.setValue(q,"viewMatrix",b.matrixWorldInverse);let sn=qe.map.cameraPosition;sn!==void 0&&sn.setValue(q,Ee.setFromMatrixPosition(b.matrixWorld)),be.logarithmicDepthBuffer&&qe.setValue(q,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&qe.setValue(q,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,Fn=!0,Bs=!0)}if(V.isSkinnedMesh){qe.setOptional(q,V,"bindMatrix"),qe.setOptional(q,V,"bindMatrixInverse");let Le=V.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),qe.setValue(q,"boneTexture",Le.boneTexture,Wt))}V.isBatchedMesh&&(qe.setOptional(q,V,"batchingTexture"),qe.setValue(q,"batchingTexture",V._matricesTexture,Wt),qe.setOptional(q,V,"batchingIdTexture"),qe.setValue(q,"batchingIdTexture",V._indirectTexture,Wt),qe.setOptional(q,V,"batchingColorTexture"),V._colorsTexture!==null&&qe.setValue(q,"batchingColorTexture",V._colorsTexture,Wt));let fn=X.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&kt.update(V,X,Qn),(Fn||Ht.receiveShadow!==V.receiveShadow)&&(Ht.receiveShadow=V.receiveShadow,qe.setValue(q,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Hn.envMap.value=yt,Hn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Hn.envMapIntensity.value=k.environmentIntensity),Fn&&(qe.setValue(q,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&it(Hn,Bs),st&&$.fog===!0&&ht.refreshFogUniforms(Hn,st),ht.refreshMaterialUniforms(Hn,$,at,_t,f.state.transmissionRenderTarget[b.id]),co.upload(q,U(Ht),Hn,Wt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(co.upload(q,U(Ht),Hn,Wt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&qe.setValue(q,"center",V.center),qe.setValue(q,"modelViewMatrix",V.modelViewMatrix),qe.setValue(q,"normalMatrix",V.normalMatrix),qe.setValue(q,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Le=$.uniformsGroups;for(let sn=0,vo=Le.length;sn<vo;sn++){let Oi=Le[sn];Y.update(Oi,Qn),Y.bind(Oi,Qn)}}return Qn}function it(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function rt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(b,k,X){let $=te.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),te.get(b.texture).__webglTexture=k,te.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:X,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let X=te.get(b);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0};let bt=q.createFramebuffer();this.setRenderTarget=function(b,k=0,X=0){N=b,R=k,L=X;let $=!0,V=null,st=!1,ct=!1;if(b){let yt=te.get(b);if(yt.__useDefaultFramebuffer!==void 0)$t.bindFramebuffer(q.FRAMEBUFFER,null),$=!1;else if(yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(b);else if(yt.__hasExternalTextures)Wt.rebindTextures(b,te.get(b.texture).__webglTexture,te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let zt=b.depthTexture;if(yt.__boundDepthTexture!==zt){if(zt!==null&&te.has(zt)&&(b.width!==zt.image.width||b.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(b)}}let Rt=b.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ct=!0);let Ot=te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?V=Ot[k][X]:V=Ot[k],st=!0):b.samples>0&&Wt.useMultisampledRTT(b)===!1?V=te.get(b).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[X]:V=Ot,F.copy(b.viewport),J.copy(b.scissor),j=b.scissorTest}else F.copy(Kt).multiplyScalar(at).floor(),J.copy(re).multiplyScalar(at).floor(),j=ne;if(X!==0&&(V=bt),$t.bindFramebuffer(q.FRAMEBUFFER,V)&&$&&$t.drawBuffers(b,V),$t.viewport(F),$t.scissor(J),$t.setScissorTest(j),st){let yt=te.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+k,yt.__webglTexture,X)}else if(ct){let yt=te.get(b.texture),Rt=k;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,yt.__webglTexture,X,Rt)}else if(b!==null&&X!==0){let yt=te.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,yt.__webglTexture,X)}A=-1},this.readRenderTargetPixels=function(b,k,X,$,V,st,ct,ft=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(yt=yt[ct]),yt){$t.bindFramebuffer(q.FRAMEBUFFER,yt);try{let Rt=b.textures[ft],Ot=Rt.format,zt=Rt.type;if(!be.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&X>=0&&X<=b.height-V&&(b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ft),q.readPixels(k,X,$,V,gt.convert(Ot),gt.convert(zt),st))}finally{let Rt=N!==null?te.get(N).__webglFramebuffer:null;$t.bindFramebuffer(q.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(b,k,X,$,V,st,ct,ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(yt=yt[ct]),yt)if(k>=0&&k<=b.width-$&&X>=0&&X<=b.height-V){$t.bindFramebuffer(q.FRAMEBUFFER,yt);let Rt=b.textures[ft],Ot=Rt.format,zt=Rt.type;if(!be.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ce),q.bufferData(q.PIXEL_PACK_BUFFER,st.byteLength,q.STREAM_READ),b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+ft),q.readPixels(k,X,$,V,gt.convert(Ot),gt.convert(zt),0);let ee=N!==null?te.get(N).__webglFramebuffer:null;$t.bindFramebuffer(q.FRAMEBUFFER,ee);let qt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Up(q,qt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ce),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,st),q.deleteBuffer(ce),q.deleteSync(qt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,X=0){let $=Math.pow(2,-X),V=Math.floor(b.image.width*$),st=Math.floor(b.image.height*$),ct=k!==null?k.x:0,ft=k!==null?k.y:0;Wt.setTexture2D(b,0),q.copyTexSubImage2D(q.TEXTURE_2D,X,0,0,ct,ft,V,st),$t.unbindTexture()};let vt=q.createFramebuffer(),It=q.createFramebuffer();this.copyTextureToTexture=function(b,k,X=null,$=null,V=0,st=null){st===null&&(V!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=V,V=0):st=0);let ct,ft,yt,Rt,Ot,zt,ce,ee,qt,Ae=b.isCompressedTexture?b.mipmaps[st]:b.image;if(X!==null)ct=X.max.x-X.min.x,ft=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Rt=X.min.x,Ot=X.min.y,zt=X.isBox3?X.min.z:0;else{let fn=Math.pow(2,-V);ct=Math.floor(Ae.width*fn),ft=Math.floor(Ae.height*fn),b.isDataArrayTexture?yt=Ae.depth:b.isData3DTexture?yt=Math.floor(Ae.depth*fn):yt=1,Rt=0,Ot=0,zt=0}$!==null?(ce=$.x,ee=$.y,qt=$.z):(ce=0,ee=0,qt=0);let _e=gt.convert(k.format),Ht=gt.convert(k.type),Ge;k.isData3DTexture?(Wt.setTexture3D(k,0),Ge=q.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Wt.setTexture2DArray(k,0),Ge=q.TEXTURE_2D_ARRAY):(Wt.setTexture2D(k,0),Ge=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,k.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,k.unpackAlignment);let ze=q.getParameter(q.UNPACK_ROW_LENGTH),Qn=q.getParameter(q.UNPACK_IMAGE_HEIGHT),fs=q.getParameter(q.UNPACK_SKIP_PIXELS),Fn=q.getParameter(q.UNPACK_SKIP_ROWS),Bs=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,Ae.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ae.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Rt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Ot),q.pixelStorei(q.UNPACK_SKIP_IMAGES,zt);let qe=b.isDataArrayTexture||b.isData3DTexture,Hn=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let fn=te.get(b),Le=te.get(k),sn=te.get(fn.__renderTarget),vo=te.get(Le.__renderTarget);$t.bindFramebuffer(q.READ_FRAMEBUFFER,sn.__webglFramebuffer),$t.bindFramebuffer(q.DRAW_FRAMEBUFFER,vo.__webglFramebuffer);for(let Oi=0;Oi<yt;Oi++)qe&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(b).__webglTexture,V,zt+Oi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(k).__webglTexture,st,qt+Oi)),q.blitFramebuffer(Rt,Ot,ct,ft,ce,ee,ct,ft,q.DEPTH_BUFFER_BIT,q.NEAREST);$t.bindFramebuffer(q.READ_FRAMEBUFFER,null),$t.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||te.has(b)){let fn=te.get(b),Le=te.get(k);$t.bindFramebuffer(q.READ_FRAMEBUFFER,vt),$t.bindFramebuffer(q.DRAW_FRAMEBUFFER,It);for(let sn=0;sn<yt;sn++)qe?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fn.__webglTexture,V,zt+sn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,fn.__webglTexture,V),Hn?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.__webglTexture,st,qt+sn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,st),V!==0?q.blitFramebuffer(Rt,Ot,ct,ft,ce,ee,ct,ft,q.COLOR_BUFFER_BIT,q.NEAREST):Hn?q.copyTexSubImage3D(Ge,st,ce,ee,qt+sn,Rt,Ot,ct,ft):q.copyTexSubImage2D(Ge,st,ce,ee,Rt,Ot,ct,ft);$t.bindFramebuffer(q.READ_FRAMEBUFFER,null),$t.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Hn?b.isDataTexture||b.isData3DTexture?q.texSubImage3D(Ge,st,ce,ee,qt,ct,ft,yt,_e,Ht,Ae.data):k.isCompressedArrayTexture?q.compressedTexSubImage3D(Ge,st,ce,ee,qt,ct,ft,yt,_e,Ae.data):q.texSubImage3D(Ge,st,ce,ee,qt,ct,ft,yt,_e,Ht,Ae):b.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,st,ce,ee,ct,ft,_e,Ht,Ae.data):b.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,st,ce,ee,Ae.width,Ae.height,_e,Ae.data):q.texSubImage2D(q.TEXTURE_2D,st,ce,ee,ct,ft,_e,Ht,Ae);q.pixelStorei(q.UNPACK_ROW_LENGTH,ze),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Qn),q.pixelStorei(q.UNPACK_SKIP_PIXELS,fs),q.pixelStorei(q.UNPACK_SKIP_ROWS,Fn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Bs),st===0&&k.generateMipmaps&&q.generateMipmap(Ge),$t.unbindTexture()},this.copyTextureToTexture3D=function(b,k,X=null,$=null,V=0){return Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,X,$,V)},this.initRenderTarget=function(b){te.get(b).__webglFramebuffer===void 0&&Wt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),$t.unbindTexture()},this.resetState=function(){R=0,L=0,N=null,$t.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};function ym({block:i,surface:t,stone:e,wood:n}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,g,f)=>s[x].push(...v,...g,...f),o=(x,v,g,f,C)=>{r(x,v,g,f),r(x,f,g,C)},a=Math.PI*2,c=(x,v,g)=>[Math.cos(v)*x,g,Math.sin(v)*x];function l(x,v,g=6,f=Math.PI/6){for(let C=1;C<v.length;C++)for(let y=0;y<g;y++){let M=y*a/g+f,B=(y+1)*a/g+f,[R,L]=v[C-1],[N,A]=v[C];o(x,c(L,M,R),c(A,M,N),c(L,B,R),c(A,B,N))}for(let[C,[y,M]]of v.entries())if(C===0||C===v.length-1)for(let B=0;B<g;B++){let R=c(M,B*a/g+f,y),L=c(M,(B+1)*a/g+f,y);C===0?r(x,[0,y,0],R,L):r(x,[0,y,0],L,R)}}function u(x,v,g,f,C=5){let y=g.map((F,J)=>F-v[J]),M=Math.hypot(...y);if(M<1e-4)return;for(let F=0;F<3;F++)y[F]/=M;let B=Math.abs(y[1])<.9?[0,1,0]:[1,0,0],R=(F,J)=>[F[1]*J[2]-F[2]*J[1],F[2]*J[0]-F[0]*J[2],F[0]*J[1]-F[1]*J[0]],L=R(y,B),N=Math.hypot(...L);for(let F=0;F<3;F++)L[F]/=N;let A=R(y,L),w=(F,J)=>J.map((j,et)=>j+f*(L[et]*Math.cos(F*a/C)+A[et]*Math.sin(F*a/C)));for(let F=0;F<C;F++)o(x,w(F,v),w(F+1,v),w(F,g),w(F+1,g))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let d=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,g=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let f=(C,y)=>{let M=c(d,v,y),B=c(d,g,y),R=M.map((L,N)=>L+(B[N]-L)*C);return R[0]*=1.006,R[2]*=1.006,R};for(let[C,y]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let M=(C+y)/2;u("metal",f(C,2.84),f(M,2.97),.009,4),u("metal",f(M,2.97),f(y,2.84),.009,4),u("metal",f(C,2.84),f(M,2.74),.009,4),u("metal",f(M,2.74),f(y,2.84),.009,4)}for(let[C,y,M]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",f(C,2.24),f(C,M),.009,4),u("metal",f(C,M),f(y,2.24),.009,4);for(let[C,y,M,B]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(M,v,C),c(B,v+.12,y),.049),u("metal",c(M-.014,v,C+.022),c(B-.017,v+.12,y+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,g=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let f=1;f<g.length;f++){let[C,y]=g[f],[M,B]=g[f-1];u("gold",c(M,v,B),c(C,v,y),f<4?.031:.034,6)}}let m={base:t("#817064",e,.91),metal:t("#302b26",n,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},p=Object.entries(s).map(([x,v])=>{let g=new Qe,f=[];for(let C=0;C<v.length;C+=3)f.push(v[C]+v[C+2],v[C+1]);return g.setAttribute("position",new ge(v,3)),g.setAttribute("uv",new ge(f,2)),g.computeVertexNormals(),[g,m[x]]});return(x,v,g=0)=>{for(let[f,C]of p)i(x,g,v,.86,.86,.86,C,0,f)}}function vm({block:i,surface:t,wood:e}){let n={frame:[],gilt:[],pane:[],thread:[]},s=(d,m,p,x,v)=>n[d].push(...m,...p,...x,...x,...p,...v),r=(d,m,p)=>[Math.cos(m)*d,p,Math.sin(m)*d],o=Math.PI*2;function a(d,m,p=6,x=Math.PI/6){for(let v=1;v<m.length;v++)for(let g=0;g<p;g++){let f=g*o/p+x,C=(g+1)*o/p+x,[y,M]=m[v-1],[B,R]=m[v];s(d,r(M,f,y),r(R,f,B),r(M,C,y),r(R,C,B))}}function c(d,m,p,x,v=5){let g=p.map((N,A)=>N-m[A]),f=Math.hypot(...g);if(f<1e-4)return;for(let N=0;N<3;N++)g[N]/=f;let C=Math.abs(g[1])<.9?[0,1,0]:[1,0,0],y=(N,A)=>[N[1]*A[2]-N[2]*A[1],N[2]*A[0]-N[0]*A[2],N[0]*A[1]-N[1]*A[0]],M=y(g,C),B=Math.hypot(...M);for(let N=0;N<3;N++)M[N]/=B;let R=y(g,M),L=(N,A)=>A.map((w,F)=>w+x*(M[F]*Math.cos(N*o/v)+R[F]*Math.sin(N*o/v)));for(let N=0;N<v;N++)s(d,L(N,m),L(N+1,m),L(N,p),L(N+1,p))}for(let d=0;d<5;d++)for(let m=0;m<8;m++){let p=m*o/8,x=(m+1)*o/8,v=g=>[d%2?0:Math.cos(g)*.018,-.028-d*.049+Math.sin(g)*.033,d%2?Math.cos(g)*.018:0];c("frame",v(p),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let d=0;d<6;d++){let m=d*o/6+Math.PI/6,p=(d+1)*o/6+Math.PI/6;c("frame",r(.289,m,-.967),r(.324,m,-.353),.023),c("gilt",r(.313,m,-.94),r(.345,m,-.389),.0085);let x=(M,B,R=.324)=>{let L=r(R,m,B),N=r(R,p,B);return L.map((A,w)=>A+(N[w]-A)*M)};for(let[M,B]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(M+B)*.5;c("gilt",x(M,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(B,-.345),.006,4),c("gilt",x(M,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(B,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let M=1;M<v.length;M++)c("gilt",r(v[M-1][0],m,v[M-1][1]),r(v[M][0],m,v[M][1]),.015,5);let[g,f,C]=r(.423,m,-.383),y=M=>[g,M,C];c("thread",y(f),y(-1.04),.007,5),c("gilt",y(-.735),y(-.695),.015,6),c("thread",y(-.891),y(-.73),.022,6),c("gilt",y(-1.022),y(-.985),.015,6),c("thread",y(-1.283),y(-1.015),.023,8);for(let M=0;M<5;M++)c("thread",[g+Math.cos(M*o/5)*.021,-1.272,C+Math.sin(M*o/5)*.021],[g+Math.cos(M*o/5)*.024,-1.309,C+Math.sin(M*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(n).map(([d,m])=>{let p=new Qe,x=[];for(let v=0;v<m.length;v+=3)x.push(m[v]+m[v+2],m[v+1]);return p.setAttribute("position",new ge(m,3)),p.setAttribute("uv",new ge(x,2)),p.computeVertexNormals(),[p,l[d]]});return(d,m,p=3.98)=>{for(let[x,v]of u)i(d,p,m,.89,.89,.89,v,0,x)}}var dh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),vi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var Mm=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Pd=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?dh(t,r,e,o):dh(r,t,o,e)},Ld=Mm.map(i=>({...i,b:Pd(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),Sm=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:dh(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Da=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=Mm.find(r=>r.id===i);return{...s,t,id:e,label:n,run:Pd(s,t-1.94,t+1.94,3.74,23.74),landing:Pd(s,t-1.94,t+1.94,1.3,3.76)}}),wv=dh(193.25,-426.38,501.5,-423.51),Dd={level:8.77,half:1.44,segments:Ld,corners:Sm,stairs:Da};function hs(i,t){for(let e of Ld)if(vi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Da){if(vi(n,i,t))return 8.77;if(vi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function bm(i,t){return vi(wv,i,t)||Da.slice(0,2).some(e=>vi(e.run,i,t)||vi(e.landing,i,t))}function wm(i,t){for(let e of Sm)if(vi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Ld)if(vi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Da)if(vi(e,i,t)||vi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var zd=(i,t)=>Da.some(e=>vi(e.run,i,t)||vi(e.landing,i,t));var ho=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Em=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Ev=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Tm(i,t,e,{wall:n,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:d,rockeries:m,water:p,keypoints:x},v,g){let f=+i.split("-").at(-1),C=i.startsWith("east"),[y,M]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],B=f%2?"w":"e",R=f%2?"e":"w",L=B==="w"?1:-1,N=e.z1-Math.min(11,(e.z1-e.z0)*.25),A=e.z0+10.2,w=M+.4,F=R==="w"?e.x0:e.x1,J={id:i,name:t,b:e,wing:C?"east-palaces":"west-palaces",frontZ:N,backZ:A,entryX:B==="w"?e.x0:e.x1,wx:F,mid:w,theme:Ev[f]};v.push(J);let j=e.x1-e.x0;o(i+":main",ho(y-j*.255,e.z0+2.68,y+j*.255,e.z0+8.13),"ladies","s",!0),o(i+":chamber",ho(y+L*j*.13-3.1,e.z1-5,y+L*j*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,w,e.x1,w,[{at:y,half:1.43}],2.19,.42),r(i+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",y,w,"z",1,!1);let et=[[J.entryX,N],[y,N],[y,w],[y,A],[F,A]];a(et,1.34,"residence"),a([[y,e.z0+8.14],[y,A]],1.18,"residence");let ut=y-L*j*.3,nt=w-1.44;a([[ut,e.z0+3.7],[ut,nt]],1.35,"residence",!0),a([[ut,nt],[y,nt]],.98,"residence");let _t=ho(y-j*.26,w+.94,y-j*.1,N-1.43),at=ho(y+j*.1,w+.94,y+j*.26,N-1.43);for(let re of[_t,at])re.z1-re.z0>.55&&c(re,0);let wt=y+L*j*.3,Tt=w-2.85,Kt=ho(wt-3.3,Tt-2.2,wt+3.3,Tt+2);if(c(Kt,0),g.plots.push({x:wt,z:Tt,kind:f===3?"bamboo":f===1?"rock":f===2||f===5?"pond":f===4?"pavilion":"peony",n:f,wing:J.wing}),f===2||f===5){let re=ho(wt-3.04,Tt-1.84,wt+3.04,Tt+1.57);p.push({id:i+":pond",b:re})}else f===4?d.push({x:wt-2.2,z:Tt,a:wt+2.2,b:Tt,w:1.45,pavilion:!0}):f===1?m.push({x:wt+.7,z:Tt,r:1.32,h:1.27},{x:wt-1.43,z:Tt+.35,r:.61,h:.58}):f===0&&l.push({x:wt+1.8,z:Tt+.68,s:.68});for(let re of[-1,1]){let ne=y+re*j*.25;g.benches.push({x:ne,z:e.z1-2,w:1.9,d:.56}),u.push([y+re*2.35,w-1.55],[y+re*2.43,e.z0+8.8])}return x.push({id:i+":forecourt",x:y,z:N},{id:i+":back-garden",x:y,z:A}),J}function Am(i,t,e){let n=i.find(r=>Em(r.b,t,e));if(!n)return null;let s=e<n.mid;return{id:n.id+(s?":garden":":courtyard"),zone:n.wing,label:n.name+" \xB7 "+(s?n.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Cm(i,t,e){if(!t||!i.some(n=>Em(n.b,t.x,t.z)))return null;for(let n=.25;n<12;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}var fh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Ud=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Rm={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},Im=Object.keys(Rm);function Pm(i,t,{hall:e,track:n,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[d,m,p,x]=Rm[i],v=t.x1-t.x0,g=t.z1-t.z0,f=(t.x0+t.x1)*.5,C=(t.z0+t.z1)*.5,y=Math.min(11,g*.21),M=Math.min(23,v*.32),B=t.z0+2.9,R=t.z1-2.9,L=f-v*.27,N=f+v*.27;e(i+":store",fh(L-M*.5,B,L+M*.5,B+y),"service","s",!0),e(i+":work",fh(N-M*.5,R-y,N+M*.5,R),"service","n",!0);let A=[f,t.z1-6.1],w={id:i,b:t,front:d,back:m,x:f,z:C,entry:A};l.push(w),n([[f,t.z0],[f,t.z1]],Math.min(v*.09,3.8),"service"),n([[t.x0,t.z1-Math.min(11,g*.25)],[t.x1,t.z1-Math.min(11,g*.25)]],1.49,"service");for(let[J,j]of[[L,1],[N,-1]]){let et=J+(J<f?-1:1)*M*.42,ut=j===1?B+y+3.3:t.z0+4,nt=j===1?t.z1-12:R-y-3.3;nt-ut>6.1&&(n([[et,ut],[et,nt]],1.63,"service",!0),n([[et,(ut+nt)/2],[f,(ut+nt)/2]],1.37,"service"))}let F=[[L,C+g*.095,p],[N,C-g*.095,x]];for(let[J,j,et]of F){let ut=fh(J-3.05,j-2.02,J+3.05,j+2.02);u.push({kind:et,x:J,z:j,b:ut}),a.push([J-3.47,j+2.2],[J+3.47,j-2.23])}if(g>45)for(let J of[-1,1]){let j=f+J*v*.12,et=t.z0+g*.22;r(fh(j-2.2,et-2.05,j+2.2,et+2.05),0),o.push({x:j,z:et,s:.73})}c.push({id:i+":service-front",x:f,z:t.z1-6.1},{id:i+":service-back",x:f,z:t.z0+6.1})}function Lm(i,t,e){let n=i.find(s=>Ud(s.b,t,e));return n?{id:n.id+(e<n.z?":back":":front"),label:e<n.z?n.back:n.front,zone:n.id==="east-service-small"?"east-palaces":n.id}:null}function Dm(i,t,e){if(!t||!i.some(s=>Ud(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let n=i.find(s=>Ud(s.b,t.x,t.z));return{...t,x:n.entry[0],z:n.entry[1]}}var ph=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),zm=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],Um=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],ln={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:zm,side:Um,portals:[...zm,...Um],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:ph(109,522,215,550),inner:ph(115,464,209,514),bridgeLandings:[ph(124,431,200,440.9),ph(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var Nm=[229,432];var Om={x0:-338,x1:633,z0:-541,z1:638},Us=([i,t])=>[i-Nm[0],t-Nm[1]],Ne=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),fo=(i,t,e,n)=>Ne(i-229,t-432,e-229,n-432),ai=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,Nd=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],Tv=(i,t,e,n,s)=>Ne(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var Bm=[Ne(-14,-103,119,24),Ne(108,-32,255,-9),Ne(231,-144,286,-18)],Fd=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],fr=[],mh=[],Ua=[],km=[],zs=[],mo=[],Od=[],go=[],Fa=[],pr=[],Si=[],po=[],Vm=[],gh=[],xh=[],Ui={},Zi=[],Oa=[],Bd={plots:[],benches:[]},_h=[],kd=[];function Mn(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=Tv(o,a,c,l,t);zs.push(u),s.push(u),n&&po.push({x:o,z:a,a:c,b:l,w:t})}return e!=="street"&&Vm.push({line:i,kind:e}),s}var Je=(i,t,e="street",n=!1)=>Mn(i.map(Us),t,e,n);function za(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Ne(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Ne(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));fr.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function Na(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return mh.push(c),c}function Mi(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((d,m)=>d.at-m.at))a?za(c,t,l-u,t,r,o):za(i,c,i,l-u,r,o),c=l+u;a?za(c,t,e,t,r,o):za(i,c,i,n,r,o)}function dr(i,t,e="residence",n="s",s=!0){let[r,o]=Nd(t),a=t.x1-t.x0,c=t.z1-t.z0;Ua.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&km.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function uo(i,t=3){Od.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;pr.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Ba(i,t,e,n="sn",s="residence"){let r=fo(...e);Ui[i]=t,mo.push({id:i,b:r,style:s});let[o,a]=Nd(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(M,B,R,L,N,A)=>n.includes(M)?(Na(i+":"+M,t,R,L,N,A,M==="s"),Mn(N==="z"?[[R,L-3],[R,L+3]]:[[R-3,L],[R+3,L]],1.37),[{at:B,half:1.43}]):[],d=i==="imperial-garden"?162:o,m=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),p=s==="ladies",x=p&&!n.includes("w")?r.z0+10.2:m,v=p&&!n.includes("e")?r.z0+10.2:m,g=()=>u("w",x,r.x0,x,"x",1),f=()=>u("e",v,r.x1,v,"x",-1);if(p&&(n+="we"),Mi(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),Mi(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),Mi(r.x0,r.z0,r.x0,r.z1,g()),Mi(r.x1,r.z0,r.x1,r.z1,f()),p)return Tm(i,t,r,{wall:za,edge:Mi,gate:Na,hall:dr,track:Mn,lawn:uo,trees:pr,lanterns:Si,galleries:po,rockeries:xh,water:go,keypoints:Zi},Oa,Bd),r;if(Im.includes(i))return Pm(i,r,{hall:dr,track:Mn,galleries:po,lawn:uo,trees:pr,lanterns:Si,keypoints:Zi},_h,kd),r;if(Zi.push({id:i,x:o,z:r.z1-4}),s==="garden"||s==="plaza")return r;let C=Math.min(c*.57,45),y=Math.min(l*.25,16);if(dr(i+":main",Ne(o-C/2,r.z0+5,o+C/2,r.z0+5+y),s),c>28&&l>27){let M=Math.min(l*.44,30),B=Math.min(8,c*.17),R=a+1,L=n.includes("w")?4.6:3,N=n.includes("e")?4.6:3;dr(i+":west",Ne(r.x0+L,R-M/2,r.x0+L+B,R+M/2),s,"s",!1),dr(i+":east",Ne(r.x1-N-B,R-M/2,r.x1-N,R+M/2),s,"s",!1)}if(c>38&&l>36)for(let M of[-1,1]){let B=o+M*c*.23,R=Ne(B-c*.105,r.z1-l*.32,B+c*.105,r.z1-4);uo(R,3)}return Si.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function Av(i,t,e=null){go.push({id:i,b:t,span:e}),e&&(Fa.push({id:i+":bridge",b:e}),zs.push(e))}function yh(i,t,e,n="sn",s=!1){let r=Ba(i,t,e,n,"garden"),[o,a]=Nd(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",d=u?162:o;Mn([[d,r.z0],[d,r.z1]],7*.5,"garden");let p=u?o-c*.13:d+(s?-1:1)*c*.22,x=c*.142,v=l*.18,g=Ne(p-x,a-v,p+x,a+v);Av(i+":pond",g,Ne(g.x0-2,a-1.6,g.x1+2,a+1.6)),Mn([[d,a],[p+Math.sign(p-d)*(x+4),a]],1.6,"garden");for(let C of[-1,1]){let y=o+C*c*.24;uo(Ne(y-c*.16,r.z0+4,y+c*.16,a-v-2),5),uo(Ne(y-c*.16,a+v+2,y+c*.16,r.z1-4),5),Si.push([d+C*4.4,a-l*.32],[d+C*4.4,a+l*.32])}let f=u?d+21:d-(s?-1:1)*c*.22;return Mn([[d,a],[f,a]],1.5,"garden"),po.push({x:f-3,z:a,a:f+3,b:a,w:2.25,pavilion:!0}),r}var Ln=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=fo(Ln-n/2,e-s/2,Ln+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Ne(o.x0-c,o.z0-c,o.x1+c,o.z1+c),m=[{face:"s",b:Ne(Ln-229-u,d.z1,Ln-229+u,d.z1+l)},{face:"n",b:Ne(Ln-229-u,d.z0-l,Ln-229+u,d.z0)}];gh.push({id:i,top:d,ramps:m,h:a}),dr(i,o,"royal","s",!1),Ua.at(-1).base=a,Ua.at(-1).monument=!0;let p=fo(Ln-n/2-14,e-s/2-15,Ln+n/2+14,e+s/2+15);mo.push({id:r?"imperial-family":i,b:p,style:"plaza"}),Ui[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,Zi.push({id:i,x:Ln-229,z:e+s/2+4-432})}Ba("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=fr.length-4;i<fr.length;i++)i>=0&&(fr[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=Us([Ln,t]);Na(i,e,n,s,"z",-1,!0),Mi(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),mo.push({id:i,b:fo(Ln-48,t-8,Ln+48,t+8),style:"plaza"}),Ui[i]=e,Zi.push({id:i,x:n,z:s+3})}Je([[Ln,950],[Ln,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])Si.push(Us([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=Us([i,t]);pr.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])Si.push(Us([i,t]));Je([[Ln,44],[Ln,9]],5.8,"axis");Je([[280,728],[280,793]],2.45,"gallery",!0);Je([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])Je([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])Je([[35,i],[714,i]],2.6,"cross");Je([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])Je([[i,38],[i,916]],2.25,"cross");var Cv=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"se","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"sw","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"sn","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"sw","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"sw","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"sn","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of Cv)Ba(...i);var Gm=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let i of Gm)Mn(i,2.14,"service-lane");for(let i of _h)for(let t of mh.filter(e=>e.id.startsWith(i.id+":")&&e.axis==="x")){let e=t.x<i.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;Mn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&po.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var Rv=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;Ba("west-palaces-"+i,Rv[i],[t,e,t+62,e+35],i%2?"w":"e","ladies")}Je([[259,166],[259,319]],3.25,"street",!0);Je([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Je([[259,161],[242,156],[242,112]],1.65,"garden");for(let i of Oa.filter(t=>t.wing==="west-palaces"))Mn([[i.wx,i.backZ],[i.wx<30?-54:110,i.backZ]],1.32,"residence");var Iv=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;Ba("east-palaces-"+i,Iv[i],[t,e,t+40,e+30],i%2?"w":"e","ladies")}Je([[521,163],[521,339]],3.4,"east");Je([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Je([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let i of Oa.filter(t=>t.wing==="east-palaces"))Mn([[i.wx,i.backZ],[i.wx<292?234:347,i.backZ]],1.32,"residence");Je([[521,338],[521,357],[475,357]],2.1,"cross",!0);Je([[516,171],[516,265]],1.25,"gallery",!0);Je([[526,273],[526,335]],1.25,"gallery",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])Si.push(Us([t,i]));yh("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=Us([i,t]);xh.push({x:s,z:r,r:e,h:n})}Je([[331,61],[331,75],[302,75]],1.5,"garden");yh("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);yh("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"sn");yh("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Je([[391,143],[391,169]],2.75,"garden");Je([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Je([[665,245],[665,278]],2.15,"garden",!0);Je([[101,451],[101,466]],2.25,"garden",!0);Je([[159,414],[169,414],[169,501],[152,501]],2.1,"garden");Je([[581,417],[607,417],[607,475]],2.25,"cross",!0);var Pv=fo(42,875,711,892);go.push({id:"bridges",b:Pv});for(let i of[362,376.5,391,405.5,420]){let t=i===391?3.72:2.8,e=fo(i-t,872,i+t,895);Fa.push({id:"golden-water-"+i,b:e,axis:"z"}),zs.push(e)}Je([[31,870],[721,870]],2.6,"riverbank");Je([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=Us([t,e]),o=Na(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,i==="south-gate"&&Object.assign(o,ln.fronts[1],{monument:"umen"}),Zi.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}Mi(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Mi(-222,521,ln.base.x0,521,[],8.7,4.2);Mi(ln.base.x1,521,517,521,[],8.7,4.2);function Hm(...i){let t=fr.length;Mi(...i);for(let e of fr.slice(t))e.umen=!0}Hm(ln.base.x0,521,ln.base.x1,521,ln.fronts.map(i=>({at:i.x,half:1.43})),8.77,ln.base.d);for(let i of ln.side)Hm(i.x,ln.wing.z0,i.x,ln.wing.z1,[{at:i.z,half:1.43}],8.77,ln.wing.d);for(let i of[...ln.fronts.filter(t=>t.id!=="south-gate"),...ln.side]){let t=Na(i.id,i.label,i.x,i.z,i.axis,i.axis==="x"?i.x<162?-1:1:-1,!0);t.monument="umen",Zi.push({id:i.id,x:i.x,z:i.axis==="z"?i.z-8:i.z})}zs.push(ln.apron,ln.inner,...ln.bridgeLandings);for(let i of ln.bridgeXs){Mn([[i,429],[i,443]],1.35,"ceremonial"),Mn([[i,460],[i,475]],1.35,"ceremonial");for(let t of[-1,1])Si.push([i+t*3.14,439.3],[i+t*3.14,463.6])}mo.push({id:"umen-court",b:ln.inner,style:"plaza"},{id:"umen-approach",b:ln.apron,style:"plaza"});Ui["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ui["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Mi(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Mi(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])dr("wall-tower",Ne(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])go.push({id:"moat",b:Ne(i,t,e,n)});var Lv=Ne(-305,-508,600,605),Wm=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];Mn(Wm,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Ne(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ne(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ne(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ne(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Fa.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),zs.push(r),Mn([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Ne(n-10,s-5,n+10,s+5):Ne(n-5,s-10,n+5,s+10);zs.push(a);for(let c of[-1,1]){let l=c*4.4;Si.push(o==="z"?[n+l,s-2]:[n-2,s+l]),Si.push(o==="z"?[n+l,s+2]:[n+2,s+l])}Zi.push({id:"embankment-"+i,x:n,z:s})}var Xm=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of Xm){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,d=t===n?t<0?-5:5:0;pr.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])uo(Ne(i,t,e,n),5);for(let i of Fd)Mn(i.line,1.34,"original",!0);Ui.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ui["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of Dd.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);Zi.push({id:s,x:o,z:a}),Mn([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),Si.push(r(-3.52,26.5),r(3.52,26.5))}Ui.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ui["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var qm=fr.filter(i=>!i.remove),Fm=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,Dv=Fd.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Ne(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ne(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),zv=qm.map(i=>i.area).concat(Ua.map(i=>i.b),kd.map(i=>i.b),Bd.benches.map(({x:i,z:t,w:e,d:n})=>Ne(i-e/2,t-n/2,i+e/2,t+n/2)),xh.map(({x:i,z:t,r:e})=>Ne(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function vh(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var Uv=vh(zv),Nv=vh(zs),Fv=vh(mo.map(i=>({...i.b,zone:i}))),Ov=vh(pr.map(i=>({...Ne(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),Ym=Lv;function Mh(i,t,e=!1,n){let s=n!==!1&&wm(i,t);if(s)return e?!0:s;if(!ai(Ym,i,t)||Uv(i,t).some(p=>ai(p,i,t,.14)))return null;for(let p of gh){let x=p.top;if(!ai(x,i,t,.23))continue;if((i<x.x0+.37||i>x.x1-.37||t<x.z0+.37||t>x.z1-.37)&&!p.ramps.some(g=>ai(g.b,i,t,.51)))return null}let r=Dv.some(p=>ai(p,i,t));if(!r&&Bm.some(p=>ai(p,i,t))||Ov(i,t).some(({t:p})=>Math.hypot(p.x-i,p.z-t)<.38))return null;let o=Fa.find(p=>ai(p.b,i,t));if(!o&&go.some(p=>ai(p.b,i,t,.22)))return null;if(e)return!0;let a=Fv(i,t).find(p=>ai(p,i,t))?.zone;if(o?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(o)return{id:o.id.startsWith("golden-")?"bridges":a?.id??"grounds",zone:o.id.startsWith("golden-")?"bridges":Fm(a?.id??"grounds"),label:o.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let c=Am(Oa,i,t)||Lm(_h,i,t);if(c)return{...c,surface:Od.some(p=>ai(p,i,t))?"grass":"stone"};let l=mh.find(p=>Math.hypot(p.x-i,p.z-t)<8),u=Math.min(i+222,517-i,t+425,521-t)<16,d=i<-222||i>517||t<-425||t>521,m=a?.id??(d?"embankment":l?.id.includes("-gate")?l.id:t>467&&Math.abs(i-162)<58?"south-gate":u?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:m,zone:m.startsWith("umen-")?"south-gate":Fm(m==="east-avenue"?"east-palaces":m),label:Ui[m]??l?.label??(m==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":r?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:Nv(i,t).some(p=>ai(p,i,t))||a?.style==="plaza"?"stone":"grass"}}function Zm(i,t,e){let n=e===!1?null:hs(i,t);if(n!==null)return n;for(let s of gh){if(ai(s.top,i,t))return s.h;for(let r of s.ramps)if(ai(r.b,i,t)){let o=(t-r.b.z0)/(r.b.z1-r.b.z0);return s.h*(r.face==="s"?1-o:o)}}return 0}var Ce={umen:ln,patrol:Dd,ladies:Oa,ladiesDecor:Bd,service:_h,serviceProps:kd,serviceLanes:Gm,terraces:gh,rockeries:xh,reserves:Bm,thresholds:Fd,playable:Ym,borderWater:Xm,outerWalk:Wm,paths:zs,courts:mo,lawns:Od,water:go,bridges:Fa,walls:qm,gates:mh,halls:Ua,doors:km,trees:pr,lanterns:Si,galleries:po,branches:Vm,keypoints:Zi,labels:Ui};function ka(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,m=null;for(let p=1;p<=s.length;p++){let x=(s[p-1]+s[p])/2,v=p<s.length&&i.some(g=>a(x,d,g))&&!t.some(g=>a(x,d,g));v&&m===null&&(m=s[p-1]),!v&&m!==null&&(o.push({x0:m,x1:s[p-1],z0:l,z1:u}),m=null)}}return o}function Jm(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:m,door:p,streetLamp:x,galleryLamp:v,guardModel:g,red:f,plinth:C,pavingMat:y,scene:M,addGardenPondLife:B,fullTrees:R,rockShape:L}=i,N=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),A=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),w=y,F=r("#aa9f89",o,.89),J=r("#d0c3a6",o,.86),j=r("#874e42",o,.96),et=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),ut=r("#bb674a",a,.76),nt=r("#534731",o,.86),_t=r("#8e7042",a,.72),at=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),wt=r("#8f7045",o,.84),Tt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),Kt=r("#2d2424",a,.96),re=r("#674d3d",a,.92),ne=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),pt=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Ct=r("#4d4438",a,1),jt=["#455c45","#54684c","#69765a","#747851"].map(P=>r(P,null,1)),Dt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),Bt=(P,U,W,Q)=>{let it=[],rt=[];for(let bt of ka(P,U)){let vt=it.length/3;it.push(bt.x0,W,bt.z0,bt.x0,W,bt.z1,bt.x1,W,bt.z0,bt.x1,W,bt.z1),rt.push(vt,vt+1,vt+2,vt+1,vt+3,vt+2)}it.length&&s(it,rt,Q)},Ee=Ce.water.map(P=>P.b),ae=Ce.paths.concat(Ce.courts.filter(P=>P.style!=="garden").map(P=>P.b)),Re=ka(ae,[...Ce.reserves,...Ee,...Ce.lawns]);Bt(Re,[],-.008,w),Bt(Ce.thresholds.flatMap(P=>P.line.slice(1).map(([U,W],Q)=>{let[it,rt]=P.line[Q];return{x0:Math.min(U,it)-(U===it?1.31:0),x1:Math.max(U,it)+(U===it?1.31:0),z0:Math.min(W,rt)-(W===rt?1.31:0),z1:Math.max(W,rt)+(W===rt?1.31:0)}})),[],.001,w),Bt(Ce.lawns,Ce.reserves,-.017,A),Bt([Om],[...Ce.reserves,...Ee],-.057,N);let Jt=(P,U,W,Q,it,rt,bt,vt)=>{let It=Math.hypot(W-P,Q-U);It>.005&&t((P+W)/2,bt+it/2,(U+Q)/2,It,it,rt,vt,Math.atan2(U-Q,W-P))};function xe(P){let U=P.h>5,W=P.h,Q=P.d;if(Jt(P.x,P.z,P.a,P.b,W-.5,Q,.02,j),Jt(P.x,P.z,P.a,P.b,U?1.16:.65,Q+.18,.02,F),Jt(P.x,P.z,P.a,P.b,.13,Q+.26,W-.61,re),Jt(P.x,P.z,P.a,P.b,U?.38:.19,Q+.49,W-.45,nt),U){let it=Math.max(1,Math.ceil(Math.hypot(P.a-P.x,P.b-P.z)/18));for(let rt=0;rt<it;rt++){let bt=(rt+.52)/it,vt=P.x+(P.a-P.x)*bt,It=P.z+(P.b-P.z)*bt;t(vt,W-.16,It,.94,.33,.94,j)}}}for(let P of Ce.walls)P.umen||xe(P);let q=Ce.reserves,Xe=[...new Set(q.flatMap(P=>[P.x0,P.x1]))].sort((P,U)=>P-U),Te=[...new Set(q.flatMap(P=>[P.z0,P.z1]))].sort((P,U)=>P-U),be=(P,U)=>q.some(W=>P>W.x0&&P<W.x1&&U>W.z0&&U<W.z1);function $t(P,U,W,Q){let it=[];for(let{line:bt}of Ce.thresholds)for(let vt=1;vt<bt.length;vt++){let[It,b]=bt[vt-1],[k,X]=bt[vt];Q&&It===k&&Math.min(b,X)<=P&&Math.max(b,X)>=P&&it.push(It),!Q&&b===X&&Math.min(It,k)<=P&&Math.max(It,k)>=P&&it.push(b)}let rt=U;for(let bt of it.filter(vt=>vt>U-1.6&&vt<W+1.6).sort((vt,It)=>vt-It)){let vt=Math.min(W,bt-1.72);vt>rt&&(Q?Jt(rt,P,vt,P,2.4,.51,0,j):Jt(P,rt,P,vt,2.4,.51,0,j)),rt=Math.max(rt,bt+1.72)}W>rt&&(Q?(Jt(rt,P,W,P,2.4,.51,0,j),Jt(rt,P,W,P,.17,.73,2.42,nt)):(Jt(P,rt,P,W,2.4,.51,0,j),Jt(P,rt,P,W,.17,.73,2.42,nt)))}for(let P of Xe)for(let U=1;U<Te.length;U++){let W=Te[U-1],Q=Te[U],it=(W+Q)/2;be(P-.01,it)!==be(P+.01,it)&&$t(P,W,Q,!1)}for(let P of Te)for(let U=1;U<Xe.length;U++){let W=Xe[U-1],Q=Xe[U],it=(W+Q)/2;be(it,P-.01)!==be(it,P+.01)&&$t(P,W,Q,!0)}function le(P,U,W,Q,it,rt,bt,vt=0,It=!1){let b=Q*.5;for(let k of[-1,1]){let X=b+.67,$=b*.44,V=(qt,Ae)=>[P+Math.sin(vt)*k*qt,Ae,U+Math.cos(vt)*k*qt],[st,ct,ft]=V((X+$)/2,it+rt*.26),[yt,Rt,Ot]=V($/2,it+rt*.76);e(st,ct,ft,W+1.6,.24,Math.hypot(X-$,rt*.52)+.08,bt,vt,u,k*Math.atan2(rt*.52,X-$)),e(yt,Rt,Ot,W+.98,.24,Math.hypot($,rt*.48)+.09,bt,vt,u,k*Math.atan2(rt*.48,$));let[zt,ce,ee]=V(X-.03,it+.045);if(t(zt,ce,ee,W+1.63,.18,.17,_t,vt),It){let qt=Math.max(8,Math.min(96,Math.ceil(W/1.05)));for(let Ae=0;Ae<qt;Ae++){let _e=(Ae+.5-qt/2)*(W+.7)/qt,Ht=Math.cos(vt)*_e,Ge=-Math.sin(vt)*_e;e(st+Ht,ct+.13,ft+Ge,.055,.04,Math.hypot(X-$,rt*.52),wt,vt,u,k*Math.atan2(rt*.52,X-$)),e(yt+Ht,it+rt*.76+.13,Ot+Ge,.055,.04,Math.hypot($,rt*.48),wt,vt,u,k*Math.atan2(rt*.48,$))}}for(let qt of[-1,1]){let Ae=zt+qt*(W+.98)*.5*Math.cos(vt),_e=ee-qt*(W+.98)*.5*Math.sin(vt);e(Ae,it+.225,_e,.52,.22,.33,_t,vt,u,0,.24*qt)}}t(P,it+rt+.12,U,W+1.12,.24,.25,_t,vt)}function te(P,U,W,Q,it){Jt(P,U,W,Q,.16,.28,it+.71,J),Jt(P,U,W,Q,.14,.27,it+.1,F);let rt=Math.max(1,Math.ceil(Math.hypot(W-P,Q-U)/3.2));for(let bt=0;bt<=rt;bt++){let vt=bt/rt,It=P+(W-P)*vt,b=U+(Q-U)*vt;t(It,it+.43,b,.21,.84,.21,J),t(It,it+.88,b,.28,.14,.28,F)}}for(let P of Ce.terraces){let{top:U,h:W,ramps:Q}=P,it=(U.x0+U.x1)/2,rt=(U.z0+U.z1)/2,bt=U.x1-U.x0,vt=U.z1-U.z0;for(let It=0;It<3;It++){let b=(2-It)*.32;t(it,(It+.5)*W/3,rt,bt+b,W/3-.016,vt+b,It===1?J:F)}Bt([U],[],W+.012,w);for(let It of[U.x0+.14,U.x1-.14])te(It,U.z0+.12,It,U.z1-.12,W);for(let{face:It,b}of Q){let k=It==="s"?U.z1-.13:U.z0+.13;te(U.x0+.13,k,b.x0-.15,k,W),te(b.x1+.15,k,U.x1-.13,k,W);let X=b.z1-b.z0,$=Math.ceil(W/.155);for(let st=0;st<$;st++){let ct=(st+.5)/$,ft=(st+1)*W/$,yt=It==="s"?b.z1-ct*X:b.z0+ct*X;t(it,ft/2,yt,b.x1-b.x0,ft,X/$-.014,J)}for(let st of[b.x0+.09,b.x1-.09]){let ct=(It==="s"?1:-1)*Math.atan2(W,X);e(st,W/2+.63,(b.z0+b.z1)/2,.23,.17,Math.hypot(W,X),J,0,u,ct);for(let ft=0;ft<5;ft++){let yt=ft/5,Rt=It==="s"?b.z1-yt*X:b.z0+yt*X;t(st,yt*W+.29,Rt,.21,.6,.21,F)}}let V=It==="s"?b.z1+1.5:b.z0-1.5;g([it,V,It==="s"?0:Math.PI,1],-1),g([it,V,It==="s"?0:Math.PI,1],1)}}let{level:Wt,segments:De,stairs:O,corners:E}=Ce.patrol,tt=r("#a78369",o,.91),mt=r("#b7a08a",o,.82),Mt=(P,U,W,Q,it,rt=.31)=>Jt(P,U,W,Q,.128,rt,it,mt),ht=(P,U,W)=>P.axis==="x"?[U,P.wall+P.inward*W]:[P.wall+P.inward*W,U],Qt=(P,U,W,Q)=>t((P.x0+P.x1)*.5,U,(P.z0+P.z1)*.5,P.x1-P.x0,W,P.z1-P.z0,Q),Pt=(P,U,W,Q,it=!1)=>{if(W-U<.08)return;let rt=ht(P,U,Q),bt=ht(P,W,Q);Jt(...rt,...bt,it?.68:.76,it?.44:.35,Wt,j),Mt(...rt,...bt,Wt+(it?.68:.76),it?.57:.43)};for(let P of De){let{lo:U,hi:W,b:Q}=P;Qt(Q,Wt-.12,.237,tt),Pt(P,U-1.58,W+1.58,-1.55,!0);for(let rt=U+1.8;rt<W-.6;rt+=3.05){let[bt,vt]=ht(P,rt,-1.55),It=P.axis==="x";t(bt,Wt+.91,vt,It?1.26:.51,.46,It?.51:1.26,j),t(bt,Wt+1.16,vt,It?1.35:.6,.105,It?.6:1.35,mt)}let it=U+1.56;for(let rt of O.filter(bt=>bt.wall===P.wall&&bt.axis===P.axis).sort((bt,vt)=>bt.t-vt.t))Pt(P,it,rt.t-2.13,1.55),it=rt.t+2.13;Pt(P,it,W-1.56,1.55);for(let rt=U+11;rt<W-6;rt+=29){let[bt,vt]=ht(P,rt,1.53);x(bt,vt,Wt)}}Bt(De.map(P=>P.b),[],Wt+.012,w);for(let P of O){let{t:U,axis:W,inward:Q,run:it,landing:rt}=P,bt=(ft,yt)=>ht(P,U+ft,yt),vt=W==="x";Qt(rt,Wt/2-.022,Wt,j),Bt([rt],[...De.map(ft=>ft.b)],Wt+.012,w);let It=58,b=20/It,k=Wt/It;for(let ft=0;ft<It;ft++){let yt=k*(ft+1),Rt=23.74-(ft+.5)*b,[Ot,zt]=bt(0,Rt),[ce,ee]=bt(0,Rt+b*.4);t(Ot,yt*.5-.041,zt,vt?4.25:b-.004,yt+.08,vt?b-.004:4.25,tt),t(ce,yt-.022,ee,vt?4.255:.059,.059,vt?.059:4.255,mt)}for(let ft of[-2.08,2.08]){let[yt,Rt]=bt(ft,13.74),Ot=Math.atan2(Wt,20)*Q,zt=vt?0:Math.PI/2;e(yt,Wt*.5+.39,Rt,.39,.73,Math.hypot(20,Wt)+.12,j,zt,u,Ot),e(yt,Wt*.5+.78,Rt,.5,.13,Math.hypot(20,Wt)+.12,mt,zt,u,Ot);let ce=bt(ft,1.31),ee=bt(ft,3.75);Jt(...ce,...ee,.76,.37,Wt,j),Mt(...ce,...ee,Wt+.76,.47);for(let[qt,Ae]of[[23.78,0],[3.74,Wt]]){let[_e,Ht]=bt(ft,qt);t(_e,Ae+.54,Ht,.6,1.07,.59,J),t(_e,Ae+1.102,Ht,.7,.136,.69,mt)}}let[X,$]=bt(0,25.25),V=vt?Q>0?0:Math.PI:Q>0?Math.PI/2:-Math.PI/2;g([X,$,V,1],-1),g([X,$,V,1],1);let[st,ct]=bt(0,27.5);Bt([{x0:st-(vt?5:3.75),z0:ct-(vt?3.75:5),x1:st+(vt?5:3.75),z1:ct+(vt?3.75:5)}],[],.018,w)}for(let{x:P,z:U}of E){for(let W of[-2.11,2.11])for(let Q of[-2.11,2.11])t(P+W,Wt+.22,U+Q,.66,.42,.66,J),n(P+W,Wt+1.85,U+Q,.21,3.37,ut);t(P,Wt+3.46,U,5.25,.25,5.25,_t),le(P,U,5.98,5.52,Wt+3.65,1.33,Tt,0,!0),le(P,U,4,3.76,Wt+4.9,1.21,Tt,Math.PI/2)}for(let P of Ce.halls){let{x:U,z:W,w:Q,d:it,kind:rt}=P,bt=rt==="royal",vt=rt==="tower",It=rt==="ladies",b=P.base||0,k=b+(bt?1.05:vt?3.5:It?.43:.32);if(vt){t(U,3.36,W,Q,6.73,it,j),t(U,.45,W,Q+.32,.91,it+.32,F);continue}let X=P.monument?9.8:bt?5.1:vt?5:3.34;t(U,(k+b)*.5-.04,W,Q+1.56,k-b,it+1.55,F),t(U,k+X*.5,W,Q-.95,X,it-.95,et);let $=Math.min(15,Math.max(3,Math.floor(Q/(P.monument?8:bt?5.5:3.5)))|1);for(let V of[-1,1]){let st=W+V*it*.497,ct=(Q-.8)/$;for(let ft=0;ft<=$;ft++){let yt=U+(ft-$*.5)*ct;if(n(yt,k+X*.49,st,bt?.25:.14,X,ut),t(yt,k+.16,st,.52,.31,.52,J),ft===$)continue;let Rt=yt+ct*.5;t(Rt,k+X*.56,st-V*.1,ct-.47,X*.59,.16,re);for(let Ot of[-.25,.25])t(Rt+ct*Ot,k+X*.56,st-V*.194,.057,X*.56,.045,ut);(P.monument||It)&&ft%2===0&&(t(Rt,k+X*.2,st-V*.055,ct-.28,.1,.08,J),t(Rt,k+X*.86,st-V*.035,ct-.24,.23,.24,_t));for(let Ot of[.28,.58,.82])t(Rt,k+X*Ot,st-V*.205,ct-.39,.064,.045,ut)}t(U,k+X-.09,st,Q+.42,.23,.27,_t)}if(P.monument)for(let V of[-1,1]){let st=W+V*(it*.5+.15),ct=k+X-.52;t(U,ct,st,Q+.3,.39,.45,ne),t(U,ct+.22,st,Q+.36,.088,.47,_t);for(let ft=0;ft<$;ft++){let yt=U+(ft-($-1)*.5)*Q/$;t(yt,ct-.24,st,.52,.33,.62,_t);for(let Rt of[-.26,0,.26])t(yt+Rt,ct+.03,st+.31*V,.075,.22,.11,ne);ft%2===0&&(n(yt,ct-.87,st+V*.29,.14,.56,_t),t(yt,ct-1.11,st+V*.29,.4,.48,.39,pt))}}if(le(U,W,Q,it,k+X+.12,P.monument?4.4:bt?2.45:1.55,bt||vt?Tt:It?ne:nt,0,!!P.monument||It),bt||vt){let V=k+X+(P.monument?4.78:bt?1.87:1.27);P.monument&&t(U,V-.92,W,Q*.78,1.85,it*.68,et),le(U,W,Q*.82,it*(P.monument?.72:.62),V,bt?3.25:1.64,Tt,0,!!P.monument)}if(bt)for(let V=0;V<4;V++)t(U,b+.105+V*.198,W+it/2+1.4-V*.26,Math.min(Q*.31,23),.24+V*.15,.36,J)}for(let P of Ce.galleries){let{x:U,z:W,a:Q,b:it,w:rt,pavilion:bt}=P,vt=Math.hypot(Q-U,it-W);if(vt<2.2)continue;let It=Math.atan2(W-it,Q-U),b=(Q+U)/2,k=(it+W)/2;le(b,k,vt,bt?5.3:rt*2+.15,3.54,bt?1.14:.68,nt,It),t(b,3.43,k,vt+.04,.16,rt*2+.37,at,It);for(let $ of[-1,1]){let V=(rt+.11)*$;t(b+Math.sin(It)*V,3.31,k+Math.cos(It)*V,vt+.23,.17,.22,ut,It)}let X=Math.max(1,Math.ceil(vt/(bt?2.8:5.7)));for(let $=0;$<=X;$++){let V=($+.07)/(X+.14),st=U+(Q-U)*V,ct=W+(it-W)*V;if(t(st,3.32,ct,.17,.21,rt*2+.38,_t,It),$%2===0&&$!==X){let ft=1.77/vt;v(st+(Q-U)*ft,ct+(it-W)*ft,3.35)}for(let ft of[-1,1]){let yt=(rt+.11)*ft,Rt=U+(Q-U)*V+Math.sin(It)*yt,Ot=W+(it-W)*V+Math.cos(It)*yt;n(Rt,1.73,Ot,.112,3.4,ut),t(Rt,.15,Ot,.32,.28,.32,F)}}}let Xt=Ce.umen,Yt=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Et=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),kt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),oe=r("#c59756",a,.69);for(let P of Ce.walls.filter(U=>U.umen))Jt(P.x,P.z,P.a,P.b,8.52,P.d,0,Yt),Jt(P.x,P.z,P.a,P.b,.64,P.d+.3,-.025,F),Jt(P.x,P.z,P.a,P.b,.115,P.d+.32,.62,J),Jt(P.x,P.z,P.a,P.b,.34,P.d+.4,8.43,mt);for(let P of Xt.portals){let U=P.axis==="z",W=U?Xt.base.d:Xt.wing.d,Q=1.43,it=3.54,rt=18,bt=[],vt=[],It=[],b=(X,$,V)=>[P.x+(U?X:V),$,P.z+(U?V:X)],k=(X,$,V=!1)=>{let st=bt.length/3;for(let ct of X)bt.push(...ct),It.push(ct[U?0:2]/4.24,(V?ct[U?2:0]:ct[1])/4.24);vt.push(...$?[st,st+2,st+1,st+1,st+2,st+3]:[st,st+1,st+2,st+1,st+3,st+2])};for(let X=0;X<rt;X++){let $=-Q*Math.cos(Math.PI*X/rt),V=-Q*Math.cos(Math.PI*(X+1)/rt),st=it+Math.sqrt(Math.max(0,Q*Q-$*$)),ct=it+Math.sqrt(Math.max(0,Q*Q-V*V)),ft=W*.5;for(let yt of[-1,1])k([b($,st,yt*ft),b(V,ct,yt*ft),b($,8.77,yt*ft),b(V,8.77,yt*ft)],yt<0===U);k([b($,st,-ft),b(V,ct,-ft),b($,st,ft),b(V,ct,ft)],!U,!0)}s(bt,vt,Yt,It);for(let X of[-1,1]){let $=X*(W*.5+.011);for(let ct of[-1,1]){let ft=P.x+(U?ct*1.57:$),yt=P.z+(U?$:ct*1.57);t(ft,1.8,yt,.28,3.54,U?.23:.33,Et),t(ft,3.51,yt,.39,.19,.39,J)}for(let ct=0;ct<15;ct++){let ft=(ct+.5)*Math.PI/15,yt=Q+.16,Rt=yt*Math.cos(ft),Ot=it+yt*Math.sin(ft),zt=P.x+(U?Rt:$),ce=P.z+(U?$:Rt);e(zt,Ot,ce,.312,.329,.205,ct===7?J:Et,U?0:-Math.PI/2,u,0,ft)}let V=P.z+(U?$*1.027:0),st=P.x+(U?0:$*1.03);for(let ct of[-2.4,2.4])t(st+(U?ct:0),3.49,V+(U?0:ct),.35,.48,.35,pt),t(st+(U?ct:0),3.77,V+(U?0:ct),.46,.079,.46,_t)}p([P.x,P.z,U?0:Math.PI/2],{outer:!0,open:!0})}function ie(P,U,W,Q,it,rt=0,bt=!1){let vt=(k,X)=>[P+Math.cos(rt)*k+Math.sin(rt)*X,U-Math.sin(rt)*k+Math.cos(rt)*X],It=bt?11:5,b=bt?5.3:3.85;t(P,it+.1,U,W+.7,.21,Q+.55,F,rt),t(P,it+b+.035,U,W+.57,.21,Q+.52,at,rt);for(let k of[-1,1])for(let X=0;X<=It;X++){let $=(X/It-.5)*W,[V,st]=vt($,k*Q*.44);n(V,it+b*.5,st,bt?.21:.16,b,kt),t(V,it+.17,st,.66,.29,.66,J,rt);let ct=k*Q*.453;if(X===0)for(let[ft,yt]of[[b-.22,ne],[b+.105,oe],[b+.28,_t]]){let[Rt,Ot]=vt(0,ct);t(Rt,it+ft,Ot,W+.47,.135,.32,yt,rt)}for(let ft of[-.22,.22]){let[yt,Rt]=vt($+ft,k*(Q*.45+.09));t(yt,it+b-.38,Rt,.185,.34,.52,ne,rt)}if(X%2===1&&X!==It||!bt&&X===2){let[ft,yt]=vt($+.77,k*Q*.44);t(ft,it+b-1.11,yt,.32,.49,.32,pt,rt),t(ft,it+b-.815,yt,.37,.09,.38,_t,rt)}}if(le(P,U,W,Q,it+b+.31,bt?2.36:1.55,Tt,rt,!0),bt){t(P,it+b+1.66,U,W*.82,1.68,Q*.66,et,rt),le(P,U,W*.88,Q*.73,it+b+2.42,2.19,Tt,rt,!0);let[k,X]=vt(0,Q*.47);t(k,it+b-.52,X,4,.83,.31,ne,rt),t(k,it+b-.52,X+.17,3.44,.52,.06,oe,rt)}}ie(162,521,48.8,12.42,8.79,0,!0);for(let P of[122,202])ie(P,528,19.5,6.45,8.77,Math.PI/2),ie(P,543,12.1,10.48,8.77,0),le(P,543,10.2,8.8,14.4,1.8,Tt,Math.PI/2,!0);let gt=Xt.apron;for(let[P,U,W,Q]of[[gt.x0,529,gt.x0,gt.z1],[gt.x1,529,gt.x1,gt.z1],[gt.x0,gt.z1,159.55,gt.z1],[164.45,gt.z1,gt.x1,gt.z1]])Jt(P,U,W,Q,.56,.47,-.29,F);for(let P of[442.3,460.7]){let U=124;for(let W of Xt.bridgeXs){let Q=W===162?4.04:3.1;W-Q>U&&te(U,P,W-Q,P,.015),U=W+Q}te(U,P,200,P,.015)}for(let P of[473,484,495,505])for(let U of[132.2,191.8])x(U,P);for(let P of Ce.gates){if(P.monument==="umen")continue;let U=P.axis==="x"?Math.PI/2:0;if(m(P.x,P.z,U,P.connected,{id:P.id,label:P.label,requires:P.requires||[]}),P.id==="taihe-gate"||P.id==="inner-gate"){t(P.x,4.52,P.z,23.5,.27,5.6,_t),le(P.x,P.z,22.9,5,4.68,1.85,Tt);for(let W of[-9,-5,5,9])n(P.x+W,2.24,P.z-1.48,.18,4.43,ut),t(P.x+W,3.55,P.z-1.5,.38,.48,.37,pt)}if(P.perimeter){let W=P.axis==="x",Q=W?13:15;le(P.x,P.z,Q,7.2,12.25,2.1,Tt,U),t(P.x,7.699,P.z,W?5.55:Q-.9,2.1,W?Q-.9:5.55,et);for(let it of[-1,1])for(let rt of[-1,1]){let bt=P.x+(W?rt*2.83:it*5.28),vt=P.z+(W?it*5.28:rt*2.83);n(bt,Wt+1.71,vt,.22,3.45,ut)}}}for(let{x:P,z:U,face:W}of Ce.doors)g([P,U+(W==="s"?.42:-.42),W==="s"?0:Math.PI,1],1);let Z=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],Y=r("#586745",null,.94),Lt=r("#76625a",o,.9);function dt(P,U,W,Q){n(P,W*.5,U,.026,W,Y);for(let it=0;it<5;it++){let rt=it*Math.PI*.4;e(P+Math.cos(rt)*Q*.45,W+Math.sin(rt)*Q*.2,U+Math.sin(rt)*Q*.45,Q*.49,Q*.39,Q*.47,Z[it%3],rt,L,.19,.11)}e(P,W,U,Q*.26,Q*.24,Q*.27,J,0,L)}for(let P of Ce.ladiesDecor.benches){let{x:U,z:W,w:Q,d:it}=P;t(U,.49,W,Q,.16,it+.18,J);for(let rt of[-1,1])t(U+rt*(Q*.5-.34),.231,W,.43,.45,it,F)}for(let{x:P,z:U,kind:W,n:Q}of Ce.ladiesDecor.plots){if(W==="bamboo")for(let it=0;it<14;it++){let rt=2.399*it,bt=.21+1.63*Math.sqrt(it/14),vt=P+Math.cos(rt)*bt,It=U+Math.sin(rt)*bt*.77,b=1.86+it%5*.24;n(vt,b*.5,It,.038,b,Y);for(let k=0;k<4;k++){let X=rt+k*1.73,$=b*(.51+.115*k);e(vt+Math.cos(X)*.21,$,It+Math.sin(X)*.21,.56,.052,.18,Y,X,L,.12,.19)}}else if(W==="peony"||W==="pavilion")for(let it=0;it<10;it++){let rt=2.399*it,bt=.45+.21*it,vt=P+Math.cos(rt)*bt,It=U+Math.sin(rt)*bt*.67;e(vt,.24,It,.47,.45,.39,Y,rt,L),dt(vt,It,.52+it%3*.07,.23)}if(W!=="pond")for(let it of[-1,1]){let rt=P+it*2.85,bt=U+1.93;n(rt,.24,bt,.29,.45,Lt),n(rt,.45,bt,.34,.11,F),dt(rt,bt,.79,.27)}}for(let[P,U]of Ce.rockeries.entries()){let W=P%3===0?J:F;e(U.x,U.h*.42,U.z,U.r,U.h,U.r*.82,W,P*1.12,L,.19,.15);for(let Q=0;Q<3;Q++){let it=P+Q*2.39,rt=U.r*(Q*.16+.32);e(U.x+Math.cos(it)*U.r*.48,U.h*(.19+Q*.105),U.z+Math.sin(it)*U.r*.42,rt,U.h*(.47+Q*.055),rt*.77,W,it,L,.17,-.28)}}for(let[P,U]of Ce.trees.entries())if(R.push([U.x,U.z,4.35*U.s+P%5*.24,P]),P%4===0)for(let W=0;W<3;W++){let Q=W*2.39+P,it=.37+W*.29;e(U.x+Math.cos(Q)*1.24,.15+it*.21,U.z+Math.sin(Q)*1.24,it,.29+it*.3,it*.82,F,Q,L,.19,.12)}for(let[P,U]of Ce.lanterns)x(P,U);let Vt=r("#99704f",a,.88),St=r("#624634",a,.93),xt=r("#95654b",o,.9),Nt=r("#6c796d",o,.82),fe=r("#9a8b69",null,.94),Me=r("#665747",null,.92);function Se(P,U,W,Q=.84,it=.6,rt=.53){t(P,W+rt/2,U,Q,rt,it,Vt);for(let bt of[-1,1])t(P+bt*Q*.383,W+rt*.51,U,.09,rt+.04,it+.045,St),t(P,W+rt+.018,U+bt*it*.37,Q+.04,.047,.096,St);for(let bt of[-1,0,1])t(P+bt*Q*.21,W+rt*.52,U+it*.501,.014,rt*.92,.012,St)}function nn(P,U,W=1,Q=xt){let it=[.64,.81,.95,1,.95,.77,.48,.52];for(let rt=0;rt<it.length;rt++)n(P,W*(.064+rt*.113),U,it[rt]*.32*W,.124*W,rt===it.length-1?St:Q);n(P,W*.876,U,.122*W,.025,re)}function on(P,U,W,Q=.76){e(P,Q*.38,U,Q,Q*.8,Q*.8,fe,W,L,.1,.11),n(P,Q*.71,U,.146*Q,.11,Me)}function Nn(P,U,W,Q){t(P,.52,U,W,.16,Q,hi);for(let it of[-1,1])t(P+it*(W*.5-.24),.232,U,.23,.47,Q*.79,St)}let hi=r("#77543d",a,.81);function jn(P,U){t(P,.6,U,2.1,.19,1.18,Vt),t(P,.45,U,.34,.19,1.68,St);for(let W of[-1,1]){let Q=U+W*.75;n(P,.44,Q,.49,.14,St,"z"),n(P,.44,Q+W*.08,.37,.075,Vt,"z");for(let it=0;it<6;it++)e(P,.44,Q+W*.13,.065,.66,.067,St,0,u,0,it*Math.PI/6);n(P,.44,Q+W*.15,.107,.081,oe,"z"),t(P+.93,.69,U+W*.34,2.85,.075,.09,St)}Se(P-.62,U,.71,.64,.56,.47)}for(let{kind:P,x:U,z:W}of Ce.serviceProps)if(P==="cargo"||P==="food"){Se(U-1.42,W-.59,0,1.17,.82,.62),Se(U-.21,W-.52,0,.98,.79,.51),Se(U-1.45,W-.59,.62,.75,.66,.47);for(let Q=0;Q<3;Q++)on(U+Q*.56,W+.55,Q*.71,.81-.07*Q);P==="food"&&(nn(U+1.6,W-.61,.91,Nt),nn(U+2.25,W-.47,.65),on(U+1.6,W+.57,1.32,.68))}else if(P==="jar"){let Q=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let it=0;it<Q.length;it++){let[rt,bt,vt]=Q[it];nn(U+rt,W+bt,vt,it%3?xt:Nt)}for(let it of[-2.27,2.24])Se(U+it,W+.65,0,.64,.61,.41)}else if(P==="cart")jn(U,W),on(U-1.68,W+.71,.81,.79),on(U-2.27,W+.63,.36,.78);else if(P==="records")Nn(U,W,3.8,1.01),Se(U-1.13,W,.6,.84,.69,.32),Se(U+.21,W,.6,.91,.72,.28),on(U+1.18,W,.12,.58),t(U,.5,W-1.18,4.2,.15,.37,St);else if(P==="timber"){for(let Q=0;Q<8;Q++)t(U+Q%2*.11,.22+Math.floor(Q/2)*.135,W-1.04+Q%2*.26,4.45,.133,.24,Vt);for(let Q of[-1,1])t(U+Q*1.45,.13,W-.88,.22,.21,.77,St);Nn(U,W+.69,3.8,.66)}else if(P==="workbench"){Nn(U,W,4.65,.91),t(U-1.3,.65,W-.16,1.75,.083,.32,Vt),Se(U+.82,W,.61,.68,.54,.27);for(let Q of[-2.42,2.32])on(U+Q,W+.71,Q,.72)}else Nn(U-.22,W-.59,4.4,.74),Nn(U-.22,W+.51,4.4,.74),Se(U+2.5,W,0,.68,.58,.4);let Ni=[];for(let P of Ce.water){let{b:U,id:W}=P,Q=U.x1-U.x0,it=U.z1-U.z0,rt=(U.x0+U.x1)/2,bt=(U.z0+U.z1)/2;if(W.endsWith(":pond")){let vt=Q/2,It=it/2;Bt([U],[],-.57,Dt),Ni.push(B(M,{x:rt,z:bt,rx:vt,rz:It,y:-.18,clusters:[[-vt*.65,-It*.54,.76,0],[vt*.48,It*.5,.69,1]],lanes:[[0,0,vt*.57,It*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[b,k,X,$]of[[U.x0,U.z0,U.x1,U.z0],[U.x0,U.z1,U.x1,U.z1],[U.x0,U.z0,U.x0,U.z1],[U.x1,U.z0,U.x1,U.z1]])Jt(b,k,X,$,.13,.24,-.05,J)}else if(Bt([U],[],-.34,Dt),W==="bridges")for(let vt of[U.z0,U.z1])Jt(U.x0,vt,U.x1,vt,.38,.32,-.28,F)}for(let[P,U,W,Q]of Ce.borderWater){let it=P===W,rt=it?183:162;it?(Jt(P,U,W,rt-2.38,.29,.45,-.04,F),Jt(W,rt+2.38,W,Q,.29,.45,-.04,F)):(Jt(P,U,rt-2.38,Q,.29,.45,-.04,F),Jt(rt+2.38,Q,W,Q,.29,.45,-.04,F))}let{x0:Gn,x1:Fi,z0:ui,z1:bi}=Ce.playable;for(let[P,U,W,Q]of[[Gn,ui,Fi,ui],[Fi,ui,Fi,bi],[Gn,bi,Fi,bi],[Gn,ui,Gn,bi]]){Jt(P,U,W,Q,.47,.59,-.04,F);let it=Math.ceil(Math.hypot(W-P,Q-U)/8);for(let rt=0;rt<=it;rt++){let bt=rt/it,vt=P+(W-P)*bt,It=U+(Q-U)*bt;t(vt,.33,It,.52,.73,.52,J)}Jt(P,U,W,Q,.095,.24,.68,J)}for(let{b:P,axis:U,overMoat:W,id:Q}of Ce.bridges){let it=(P.x0+P.x1)/2,rt=(P.z0+P.z1)/2,bt=P.x1-P.x0,vt=P.z1-P.z0;t(it,-.17,rt,bt,.36,vt,F),Bt([P],[],.023,w);for(let It of[-1,1])if(U==="z"){let b=it+It*(bt*.5-.14),k=Q.startsWith("golden-water-");Jt(b,P.z0,b,P.z1,k?.145:.12,k?.24:.17,.57,J),k&&Jt(b,P.z0,b,P.z1,.16,.28,.05,Et);let X=W?Math.ceil(vt/2.5):k?11:7;for(let $=0;$<X;$++){let V=P.z0+($+.5)*vt/X;t(b,.287,V,k?.26:.22,.58,k?.24:.22,J),k&&(t(b,.695,V,.3,.15,.29,J),($===0||$===X-1)&&(t(b,.52,V,.39,1.05,.4,F),n(b,1.1,V,.18,.2,J)))}}else{let b=rt+It*(vt*.5-.13);Jt(P.x0,b,P.x1,b,.12,.17,.57,J);let k=W?Math.ceil(bt/2.5):7;for(let X=0;X<k;X++)t(P.x0+(X+.5)*bt/k,.28,b,.22,.57,.22,J)}}return Ni}var hn=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),je=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Bv={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},$m={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function Km(i,t){if(!je(hn.bounds,i,t)&&!je($m,i,t)||i<10.58&&!je($m,i,t)||hn.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||hn.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=hn.bridges.find(s=>je(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(je(Bv,i,t))return null;let n=hn.lawns.find(s=>je(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Ns(i,t){let e=hn.bridges.find(s=>je(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var Sn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Sh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=Sn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var xn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function bh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=xn;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var mr={x:60.39,z:-61.95,r:1.88},en=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...mr,columns:Array.from({length:6},(i,t)=>[mr.x+Math.cos(t*Math.PI/3+Math.PI/6)*mr.r,mr.z+Math.sin(t*Math.PI/3+Math.PI/6)*mr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function Vd(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*d,t-o-u*d))}return n}function wh(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=en;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-mr.x,t-mr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>Vd(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var jm=en.eastGate,$n=Object.freeze({approach:{x0:64.39,x1:68.35,z0:jm.z-1.11,z1:jm.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),xo=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function Eh(i,t){let e=$n,n=e.bridge;if(!xo(e.bounds,i,t))return xo(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!xo(e.approach,e.approach.x1,t))return null;if(xo(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return xo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>Vd(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function gr(i,t){let e=$n.bridge;if(!xo(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var kv=$n.eastGate,e0=94.46,n0=97.42,Gd=-82.52,Qm=-64.22,t0=(e0+n0)/2,xr=Object.freeze({entry:kv,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Gd+.12,z1:Qm-.12}],frame:{west:e0,east:n0,north:Gd,south:Qm,center:t0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:t0,z:Gd,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Th(i,t){let e=xr;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var $e=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Dn=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),zn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function Fs(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,d=a===e.length-2?.42:n;if(c===r){let p=Math.sign(o-l);return $e(r-n,r+n,Math.min(l-p*u,o+p*d),Math.max(l-p*u,o+p*d))}let m=Math.sign(r-c);return $e(Math.min(c-m*u,r+m*d),Math.max(c-m*u,r+m*d),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var Ah=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:$e(16.7,48.2,-.68,17.92),gates:[Dn("n",26.92),Dn("e",4.25),Dn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[$e(18.14,23.93,1.3,7.85),$e(35.35,45.55,1.12,3),$e(33.8,45.55,6.35,9.2)],trees:[zn(20.3,5.08,1),zn(38.57,2,2),zn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:$e(19.2,31.72,10,16.62),door:Dn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:$e(36.03,45.51,11.02,16.53),door:Dn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:$e(9.84,40.02,-43.96,-25.34),gates:[Dn("s",18.25),Dn("e",-36.73),Dn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[$e(11.98,15.92,-32.95,-26.96),$e(21.05,28.42,-32.67,-27.14),$e(33,38.67,-34.51,-27.22),$e(27.5,35.86,-42.42,-38.76)],trees:[zn(13.71,-29.3,3),zn(26.45,-29.53,0),zn(35.29,-31.32,2),zn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:$e(11.53,25.24,-42.35,-34.62),door:Dn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:$e(68.22,93.49,-49.76,-11.72),gates:[Dn("w",-17.44),Dn("w",-36.73),Dn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[$e(70.14,76.37,-48.12,-39.42),$e(79.8,91.74,-47.62,-38.86),$e(69.53,72.19,-32.22,-22.05),$e(80.04,91.09,-18.96,-13.02)],trees:[zn(72.57,-44.12,1),zn(87.87,-43.83,0),zn(70.69,-27.49,4),zn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:$e(79.03,91.63,-29.82,-20.3),door:Dn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:$e(53.03,100.29,-94.76,-85.35),gates:[Dn("s",54.34),Dn("s",95.94),Dn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[$e(57.28,69.94,-93.47,-90.96),$e(79.25,92.89,-93.47,-90.96),$e(61.35,71.22,-88.16,-86.29),$e(78.81,91.72,-88.16,-86.29)],trees:[zn(60.32,-92.05,4),zn(67.59,-92.07,0),zn(82.57,-92.06,2),zn(90.03,-92.03,3),zn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],Hd=[Fs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Fs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Fs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Fs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Fs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Fs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Fs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Fs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Ch=Object.freeze({courts:Ah,links:Hd}),Wd=Object.fromEntries([...Ah,...Hd,...Ah.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),i0=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),Vv=(i,t,e)=>i==="w"||i==="e"?e:t,s0=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(Vv(i,e,n)-t.axis)<1.13;function Rh(i,t){for(let e of Hd)if(e.arms.some(n=>je(n,i,t)))return{id:e.id,surface:"stone"};for(let e of Ah){let n=e.bounds;if(je(n,i,t)){if(i0(n,i,t,.32).some(s=>!e.gates.some(r=>s0(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(je($e(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!i0(r,i,t,.21).every(a=>s0(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>je(s,i,t))?"grass":"stone"}}}return null}var Un=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Ga=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],_r=2.16,Gv=Ga.slice(1).map(([i,t],e)=>{let[n,s]=Ga[e],r=e===0?.34:_r,o=e===Ga.length-2?.34:_r;if(i===n){let c=Math.sign(t-s);return Un(i-_r,i+_r,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return Un(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-_r,t+_r)}),Xd=Un(240.13,258.53,-104.05,-91.35),Hv=Un(241.37,257.24,-112.24,-103.98),Wv=Un(240.94,258.05,-107.08,-103.98),Ph=Un(252.56,257.86,-112.33,-107.08),Ih=249.34,Va=254.48,Xv=[{id:"juniorRoomWest",x:243.68,bounds:Un(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Un(246.43,252.56,-112.33,-107.08)}],Kn=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),qv=1.51,_o=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:qv,arms:[Un(258.18,275.51,-102.51,-99.49),Un(272.49,275.51,-114.34,-99.49)],bounds:Un(260,285,-134,-114),lawns:[Un(261.12,269.02,-126.44,-115.6),Un(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Yv(i,t){let e=_o;if(e.arms.some(s=>je(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!je(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>je(s,i,t))?"grass":"stone"}}var Os=Object.freeze({line:Ga,arms:Gv,w:_r,court:Xd,room:Ph,threshold:Va,gallery:Wv,courtyardEntry:Ih,adjacentRooms:Xv,lawns:[Un(241.66,246.31,-101.98,-94.48),Un(252.03,257.07,-102.72,-101.78),Un(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[Kn("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),Kn("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),Kn("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),Kn("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),Kn("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),Kn("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),Kn("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),Kn("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),Kn("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),Kn("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),Kn("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Ih,Xd.z0,"z",1),{...Kn("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Va,Ph.z1,"z",0),portal:"quarters"},Kn("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),Kn("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ga,[244.7,-95.12],[249.34,-99.7],[Ih,Xd.z0],[Ih,-105.65],[Va,-105.65],[Va,Ph.z1]]});function Ha(i,t){let e=Os;if(e.arms.some(r=>je(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return je(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:je(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-_o.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>je(r,i,t))?"grass":"stone"}:Yv(i,t)}function r0(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!je(Hv,t,e)&&!je(Ph,t,e)?null:!Ha(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Va,z:-105.74,yaw:0,pitch:-.04}:null}function Lh(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function o0(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var Wa={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:Sn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:Sn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:xn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:en.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:en.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:xr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[hn.exits.east.x,0,hn.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[Sn.entries.toCourt.x,0,Sn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[xn.entry.x,0,xn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[en.entry.x,0,en.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[en.eastGate.x,0,en.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[xr.entry.x,0,xr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Zv=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,qd=Km;var a0=(i,t,e)=>Ns(i,t)+gr(i,t)+Zm(i,t,e);function yo(i,t,e){return e===!0?hs(i,t)!==null:e===!1&&zd(i,t)&&(hs(i,t)??0)>.19?!1:!!Ha(i,t)||!!Rh(i,t)||!!Th(i,t)||!!Eh(i,t)||!!wh(i,t)||!!bh(i,t)||!!Sh(i,t)||!!qd(i,t)||Wa.rooms.gallery.walkable.some(n=>Zv(n,i,t))||!!Mh(i,t,!0,e)}function c0(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=hs(a,c),u=r?hs(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&zd(a,c)){i=a,t=c,r=!0;return}yo(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function l0(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function h0(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var u0={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function d0(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<u0.z0||t>u0.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Jv(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var us=(i,t={})=>new nr({color:i,roughness:.84,...t});function yr(i,t,e,n){let s=new Qe;return s.setIndex(t),s.setAttribute("position",new ge(i,3)),n&&s.setAttribute("color",new ge(n,3)),s.computeVertexNormals(),new Pe(s,e)}function f0(i={}){let t=new Rn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new me(i.base??"#f4dec2"),c=new me(i.spots??"#e57432"),l=new me("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[g,f,C]=e[x],y=v/o*Math.PI*2;n.push(g,Math.cos(y)*f,Math.sin(y)*C);let M=4;for(let[L,N,A,w]of u){let F=Math.atan2(Math.sin(y-N),Math.cos(y-N));M=Math.min(M,Math.hypot((g-L)/A,F/w)+Math.sin(y*7+g*51)*.066+Math.cos(y*4-g*28)*.06)}let B=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-M)*8))),R=Math.sin(g*193+Math.sin(y*7)*.49)*Math.sin(y*51+g*66);if(B.multiplyScalar(.98+.053*R),g>.19&&g<.25&&Math.cos(y)>.94&&B.lerp(l,.2),r.push(B.r,B.g,B.b),x){let L=(x-1)*o+v,N=(x-1)*o+(v+1)%o;s.push(L,L+o,N,N,L+o,N+o)}}let d=yr(n,s,us("#fff",{vertexColors:!0,side:cn,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let m=us("#d6a177",{side:cn,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),p=new Rn;p.position.x=-.37,p.add(yr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],m)),t.add(p);for(let x of[-1,1]){let v=yr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],m);t.add(v);let g=new Pe(new Wi(.016,10,7),us("#31211d",{roughness:.57}));g.position.set(.248,.038,x*.081),t.add(g)}return t.add(yr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],m)),{fish:t,tail:p}}function p0(i,t,e){let n=new Rn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new me(e%2?"#3e623d":"#557747"),d=new me("#87a36e"),m=new me("#7d7250"),p=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let g=x/l,f=t+a+p*v/c,C=i*g*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),y=.004+.012*g*g*Math.sin(v*.25)-.004*g;s.push(Math.cos(f)*C,y,Math.sin(f)*C);let M=u.clone().lerp(m,g**8*.27),B=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+g*.47)),30)*(.4+g*.6);if(M.lerp(d,B*.27+Math.sin(v*.3+g*7)**2*.093),o.push(M.r,M.g,M.b),x&&v){let R=x*(c+1)+v,L=(x-1)*(c+1)+v;r.push(L-1,L,R-1,L,R,R-1)}}return n.add(yr(s,r,us("#fff",{vertexColors:!0,side:cn,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function m0(i="#d68698"){let t=new Rn,e=new Rn,n=us("#fff",{vertexColors:!0,side:cn,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=us("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Pe(new Wi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),m=new Pe(new Wi(.0037,7,5),s);m.scale.y=1.38,m.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(m)}let o=new me("#f6e5cb"),a=new me(i),c=new me("#e9b69f");for(let[l,u,d,m,p]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],g=[];for(let y=0;y<l;y++){let M=p+y/l*Math.PI*2+.046*Math.sin(y*2.3),B=x.length/3,R=Math.cos(M),L=Math.sin(M),N=1+.088*Math.sin(y*2.41);for(let A=0;A<=12;A++){let w=A/12,F=.025+u*w*N,J=d*(.036+.964*Math.sin(Math.PI*w)**.73);for(let j=0;j<=6;j++){let et=j/6*2-1,ut=.017+m*w**1.18+et*et*.021*Math.sin(w*Math.PI)-.017*Math.pow(w,6);x.push(R*F-L*J*et,ut,L*F+R*J*et);let nt=Math.exp(-et*et*62)*.07,_t=o.clone().lerp(c,(1-w)**3*.52).lerp(a,.06+.4*Math.pow(w,2.1)+Math.abs(et)**3*.25+nt);if(g.push(_t.r,_t.g,_t.b),A&&j){let at=B+A*7+j,wt=at-7;v.push(wt-1,wt,at-1,wt,at,at-1)}}}}e.add(yr(x,v,n,g))}return t.add(e),t}function $v(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new si(n);o.colorSpace=Ze,o.minFilter=qi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,m],p)=>{let x=new Pe(new _i(d,m),new xi({map:o,color:p%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(p-1.42),x.renderOrder=3,i.add(x),x});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function g0(i,t,e,n,s,r,o){let a=new Pe(t(),us("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new Pe(t(),us("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function x0(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;g0(i,()=>new _i(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=$v(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([p,x,v,g],f)=>{let C=p0(v,g,f);return C.position.set(p,o+.012,x),i.add(C),C}),u=m0();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:d,tail:m}=f0();return i.add(d),p=>{let x=p===null,v=p??0,g=Jv(v,x);d.position.set(g.x,g.y,g.z),d.rotation.y=g.yaw,m.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let f=0;f<l.length;f++)l[f].position.y=o+.013+(x?0:Math.sin(v*.0012+f)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function Dh(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;g0(i,()=>{let R=l?new ca(1,72):new _i(2,2);return R.scale(o,a,1),R},s,r,c,e,n);let p=l?Array.from({length:72},(R,L)=>[o*Math.cos(L*Math.PI/36),a*Math.sin(L*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[R,L]of p)x.push(s+R,c+.012,r+L,s+R,c-.477,r+L);for(let R=0;R<p.length;R++){let L=2*R,N=2*((R+1)%p.length);v.push(L,L+1,N,N,L+1,N+1)}let g=yr(x,v,us("#3c4642",{side:cn,emissive:"#122326",emissiveIntensity:.31}));i.add(g);let f=[],C=[],y=[];for(let[R,L]of u.entries()){let[N,A,w,F]=L;for(let[j,et]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ut,nt,_t]=et,at=p0(_t*w,1.3*(R+j),R+j);at.position.set(s+N+ut*w,c+.012,r+A+nt*w),i.add(at),f.push(at)}let J=m0(F);J.scale.setScalar(w),J.position.set(s+N,c+.035,r+A),i.add(J),C.push(J)}let M=new ga(.91,1,44);for(let[R,L]of d.entries()){let N=f0(R%2?{base:"#e4b466",spots:"#c75d38"}:{});N.fish.scale.setScalar(L[4]),i.add(N.fish);let A=new Pe(M,new xi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:cn}));A.rotation.x=-Math.PI*.5,A.position.y=c+.005,A.renderOrder=2,i.add(A),y.push({...N,lane:L,wake:A})}let B=!1;return(R,L=s,N=r)=>{if(B&&Math.hypot(L-s,N-r)>34)return;B=!0;let A=R===null,w=R??0;for(let[F,{fish:J,tail:j,wake:et,lane:ut}]of y.entries()){let[nt,_t,at,wt,Tt,Kt,re]=ut,ne=Kt+w*re,pt=Math.cos(ne),Ct=Math.sin(ne);J.position.set(s+nt+at*pt,c-.133+Math.sin(ne*2)*.012,r+_t+wt*Ct),J.rotation.y=Math.atan2(-wt*pt,-at*Ct),j.rotation.y=A?.08:Math.sin(w*.0069+F*1.1)*.29;let jt=(w*7e-4+F*.37)%1;et.position.x=J.position.x,et.position.z=J.position.z,et.scale.setScalar((.12+.22*jt)*Tt),et.material.opacity=(1-jt)*.19}for(let[F,J]of f.entries())J.position.y=c+.013+(A?0:Math.sin(w*.0012+F)*.005);for(let[F,J]of C.entries())J.position.y=c+.035+(A?0:Math.sin(w*.00135+F*.7)*.006)}}var bn=i=>document.getElementById(i),ds=bn("view"),ci=bn("walk"),vr=bn("guide"),li=bn("stick"),Yd=bn("portal"),_0=bn("enter"),zh=matchMedia("(prefers-reduced-motion: reduce)").matches,_n;try{_n=new hh({canvas:ds,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{bn("unsupported").hidden=!1,bn("controls").hidden=!0,bn("help").hidden=!0,li.style.display="none"}if(_n)try{Kv()}catch(i){bn("unsupported").hidden=!1,bn("controls").hidden=!0,bn("help").hidden=!0,li.style.display="none",console.error(i)}function Kv(){let i=new ra;i.background=new me("#425064"),i.fog=new sa("#425064",.0265);let t=new En(65,1,.065,70);t.rotation.order="YXZ",_n.outputColorSpace=Ze,_n.toneMapping=wl,_n.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(_n.shadowMap.enabled=!0,_n.shadowMap.type=gl);let n=()=>{let h=ci.clientWidth,_=ci.clientHeight;!h||!_||(t.aspect=h/_,t.fov=h<_?74:61,t.updateProjectionMatrix(),_n.setPixelRatio(Math.min(devicePixelRatio,h<_?1.5:1.55)),_n.setSize(h,_,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let _=document.createElement("canvas");_.width=_.height=256;let S=_.getContext("2d");if(h==="wood"){S.fillStyle="#98644d",S.fillRect(0,0,256,256);for(let D=0;D<520;D++){let I=s(D)*256,z=s(D+100)*256;S.strokeStyle=D%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",S.lineWidth=.25+s(D+65)*1.25,S.beginPath(),S.moveTo(I,z),S.bezierCurveTo(I-3,z+50,I+4,z+125,I-1,z+210),S.stroke()}for(let D=0;D<3800;D++)S.fillStyle=D%2?"#25140b0d":"#fff0c20c",S.fillRect(s(D+1e3)*256,s(D+1943)*256,s(D+19)*5+1,s(D+83)*2+1)}else if(h==="stone"){S.fillStyle="#8c8a83",S.fillRect(0,0,256,256);for(let D=0;D<7e3;D++){let I=s(D+583)*.1;S.fillStyle=D%2?"rgba(25,27,34,"+I+")":"rgba(255,235,204,"+I+")";let z=1+s(D+443)*5;S.fillRect(s(D+1e3)*256,s(D+1943)*256,z,z*.77)}for(let D=0;D<14;D++){let I=S.createRadialGradient(s(D+14)*256,s(D+21)*256,0,s(D+14)*256,s(D+21)*256,45);I.addColorStop(0,D%2?"#f7dab821":"#181f2a2a"),I.addColorStop(1,"#71666f00"),S.fillStyle=I,S.fillRect(0,0,256,256)}}else{let D=S.createRadialGradient(128,128,0,128,128,128);D.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),D.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),D.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),S.fillStyle=D,S.fillRect(0,0,256,256)}let T=new si(_);return T.colorSpace=Ze,T.wrapS=T.wrapT=gi,T.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy()),T}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new va,d=0;ci.dataset.artCount="0";function m(){e&&(_n.shadowMap.needsUpdate=!0),ci.dataset.artCount=String(++d)}function p(h,_,{bump:S=0,repeatX:T=1,repeatY:D=1}={}){return u.load("textures/"+h,I=>{I.colorSpace=Ze,I.wrapS=I.wrapT=gi,I.repeat.set(T,D),I.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());for(let z of _)z.map=I,S>0&&(z.bumpMap=I,z.bumpScale=S),z.needsUpdate=!0;m()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let _=h.getContext("2d"),S=_.createRadialGradient(63,132,5,63,132,132);S.addColorStop(0,"#fff2cb"),S.addColorStop(.44,"#eec18b"),S.addColorStop(.78,"#b27650"),S.addColorStop(1,"#754027"),_.fillStyle=S,_.fillRect(0,0,128,256);for(let D=0;D<3900;D++)_.fillStyle=D%3?"#5e3a221d":"#fff4d818",_.fillRect(s(D+700)*128,s(D+21)*256,.6+s(D+38)*1.3,1+s(D+447)*5);let T=new si(h);return T.colorSpace=Ze,T.wrapS=gi,T}let v=document.createElement("canvas");v.width=1024,v.height=512;let g=v.getContext("2d"),f=g.createLinearGradient(0,0,0,512);for(let[h,_]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])f.addColorStop(h,_);g.fillStyle=f,g.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let _=s(h+518)*1024,S=165+s(h+701)*100,T=12+s(h+629)*84,D=g.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),D.addColorStop(1,"#51596400"),g.save(),g.translate(_,S),g.scale(T,3+s(h+859)*7),g.fillStyle=D,g.fillRect(-1,-1,2,2),g.restore()}let C=new si(v);C.colorSpace=Ze,C.mapping=to,i.background=C;let y=(h,_=null,S=.76,T=0,D={})=>new nr({color:h,map:_,roughness:S,metalness:T,...D}),M=y("#d6b3ab",o,.47),B=y("#e0b7a0",o,.54),R=y("#66504a",o,.57),L=y("#d7b092",o,.49),N=y("#58483b",o,.61),A=y("#91735b",o,.59),w=y("#427575",o,.73),F=y("#3d515e",o),J=y("#748d6a",o,.75),j=y("#cf9849",null,.51,.32),et=y("#5d513d",null,.44,.49),ut=y("#c4bcb0",a,.73),nt=y("#9f9690",a,.74),_t=y("#8e7770",a,.89),at=document.createElement("canvas");at.width=at.height=512;let wt=at.getContext("2d");wt.fillStyle="#a5a29a",wt.fillRect(0,0,512,512),wt.globalAlpha=.34,wt.drawImage(a.image,0,0,512,512),wt.globalAlpha=1;for(let h=0;h<24;h++){let _=s(h+307)*512,S=s(h+408)*512,T=22+s(h+587)*65,D=wt.createRadialGradient(_,S,0,_,S,T);D.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),D.addColorStop(1,"#00000000"),wt.fillStyle=D,wt.fillRect(_-T,S-T,T*2,T*2)}for(let h=0;h<4;h++){let _=h*128,S=h%2?128:0;for(let T=-1;T<2;T++){let D=T*256+S,I=h*2+(T+2)%2+2e3;wt.fillStyle=s(I)>.5?"#d9d3c712":"#635f5816",wt.fillRect(D,_,256,128),wt.fillStyle="#46423b34",wt.fillRect(D,_,256,2),wt.fillRect(D,_,2,128),wt.fillStyle="#e7ded124",wt.fillRect(D,_+2,256,1),wt.fillRect(D+2,_,1,128)}}let Tt=new si(at);Tt.colorSpace=Ze,Tt.wrapS=Tt.wrapT=gi,Tt.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());let Kt=y("#c6c1b6",Tt,.94),re=y("#bcb7aa",Tt,.92),ne=[],pt=[];function Ct(h,_,S=Kt,T=null){let D=new Qe,I=T||[];if(!T)for(let G=0;G<h.length;G+=3)I.push(h[G]/4.24,-h[G+2]/4.24);D.setIndex(_),D.setAttribute("position",new ge(h,3)),D.setAttribute("uv",new ge(I,2)),D.computeVertexNormals();let z=new Pe(D,S);z.receiveShadow=e,i.add(z)}function jt(){let h=[],_=[];for(let S of ka(ne,pt)){let T=h.length/3,D=.004;h.push(S.x0,D,S.z0,S.x0,D,S.z1,S.x1,D,S.z0,S.x1,D,S.z1),_.push(T,T+1,T+2,T+1,T+3,T+2)}Ct(h,_)}function Dt(h,_){let S=[],T=[];for(let I=0;I<=32;I++){let z=h.x0+(h.x1-h.x0)*I/32,G=(h.z0+h.z1)/2,H=_(z,G)+.032;if(S.push(z,H,h.z0,z,H,h.z1),I){let ot=I*2;T.push(ot-2,ot-1,ot,ot-1,ot+1,ot)}}Ct(S,T,re)}let Bt=y("#777878",a,.84),Ee=y("#777d80",a,.86),ae=document.createElement("canvas");ae.width=ae.height=256;let Re=ae.getContext("2d");Re.fillStyle="#46533b",Re.fillRect(0,0,256,256);for(let h=0;h<26;h++){let _=s(h+871)*256,S=s(h+187)*256,T=21+s(h+31)*26,D=Re.createRadialGradient(_,S,0,_,S,T);D.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),D.addColorStop(1,"#0000"),Re.fillStyle=D,Re.fillRect(_-T,S-T,T*2,T*2)}for(let h=0;h<3600;h++){let _=s(h+100)*256,S=s(h+1387)*256;Re.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Re.lineWidth=.6+s(h+57)*.8,Re.beginPath(),Re.moveTo(_,S),Re.lineTo(_+s(h+11)*3-1.6,S+s(h+576)*3.9),Re.stroke()}let Jt=new si(ae);Jt.colorSpace=Ze,Jt.wrapS=Jt.wrapT=gi,Jt.repeat.set(3.1,2.4),Jt.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy());let xe=y("#aab78e",Jt,1),q=x(),Xe=y("#b9a184",q,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:q}),Te=y("#e9c78e",q,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:q}),be=y("#f3d9b8",null,.52,.09),$t=y("#f4d0a6",null,.62,.08),le=y("#e5b97c",null,.53,.13);p("lacquer.webp",[M,B,L],{bump:.02}),p("stone.webp",[ut,nt],{bump:.019}),p("plaster.webp",[_t],{bump:.014}),p("filigree.webp",[be,le,$t],{bump:.01});let te=y("#843a2b",null,.88),Wt=y("#813d42",o,.88),De=y("#af8852",null,.62,.18),O=y("#343e46",null,.83),E=y("#6e6445",null,.79),tt=new Cs(1,1,1),mt=new kn(1,1,1,16),Mt=new Wi(1,16,10),ht=new _i(1,1),Qt=new kn(.226,.315,1,6),Pt=new kn(.245,.224,1,6),Xt=new kn(.208,.177,.455,6),Yt=[],Et=[],kt=[],oe=[],ie=[];function gt(h,_,S,T,D,I,z,G=0,H=tt,ot=0,lt=0){Yt.push({x:h,y:_,z:S,w:T,h:D,d:I,m:z,rot:G,g:H,rx:ot,rz:lt})}function Z(...h){gt(...h)}function Y(h,_,S,T,D,I,z="y"){gt(h,_,S,T,D,T,I,0,mt,z==="z"?Math.PI/2:0,z==="x"?Math.PI/2:0)}function Lt(h,_,S){let[T,D,I]=h;return[T+Math.cos(I)*_+Math.sin(I)*S,D-Math.sin(I)*_+Math.cos(I)*S]}function dt(h,_,S,T,D,I,z,G,H=0){let[ot,lt]=Lt(h,_,T);Z(ot,S,lt,D,I,z,G,h[2]+H)}function Vt(h,_,S,T,D,I,z=0){let G=new Pe(new _a(T,D,5,20),I);return G.position.set(h,_,S),G.rotation.y=z,i.add(G),G}function St(h,_,S,T,D,I=!1,z=1,G=0){let H=new xi({map:D,transparent:!0,opacity:I?.37:.56,color:I?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...I?{blending:Qr}:{}}),ot=new Pe(ht,H);ot.position.set(h,_,S),ot.rotation.x=-Math.PI/2,ot.rotation.z=G,ot.scale.set(T*z,T,1),ot.renderOrder=I?2:1,i.add(ot)}function xt(h,_,S=4.03){Z(h,.119,_,.66,.23,.66,nt),Z(h,.255,_,.57,.1,.57,ut),Y(h,.385,_,.268,.17,et),Y(h,2.1,_,.223,3.54,M),Y(h,3.78,_,.238,.14,L),Z(h,3.98,_,.67,.26,.67,B);for(let[T,D,I]of[[.78,4.12,w],[.63,4.23,J],[.87,4.32,R]])Z(h,D,_,T,.12,T,I);St(h,.014,_,1.42,l),Y(h,.422,_,.252,.04,j),Y(h,3.719,_,.253,.034,j);for(let T of[.552,3.64]){let D=new Pe(new kn(.226,.226,.143,23,1,!0),be);D.position.set(h,T,_),i.add(D)}}function Nt(h,_,S,T,D=!0){let I=Math.min(.072,_*.092,S*.095),z=I*.72;D&&dt(h,0,T+S/2,.055,_,S,.05,Xe);for(let H of[T,T+S])dt(h,0,H,0,_+I,.072,.097,R),dt(h,0,H,-.054,_-I,.012,.014,le);for(let H of[-1,1])dt(h,H*_*.5,T+S*.5,0,I,S,.096,L),dt(h,H*_*.5,T+S*.5,-.053,I*.19,S-.07,.014,le);let G=_>1.75?7:_>1.04?5:3;for(let H=1;H<=G;H++){let ot=_*(H/(G+1)-.5);dt(h,ot,T+S*.5,0,z*.58,S-.066,.059,L)}for(let H of[.205,.795])dt(h,0,T+S*H,-.013,_-I,z*.7,.091,R)}let fe=vm({block:gt,surface:y,wood:o});function Me(h,_,S){fe(h,_,3.98),St(h-.12,.022,_,3.52,c,!0,.86)}function Se(h,_,S){let D=S*.77;Y(h,3.88,_,.015,.55,et),gt(h,3.14+.3,_,1,.125,1,R,.26,Qt),gt(h,3.14-.265,_,.91,.086,.91,R,.26,Pt);let I=new Pe(Xt,Te.clone());I.position.set(h,3.14,_),I.rotation.y=.26,i.add(I),Et.push([I,D]),gt(h,3.14+.215,_,1.02,.049,1.02,De,.26,Pt),gt(h,3.14-.224,_,.87,.037,.87,De,.26,Pt);for(let G=0;G<6;G++){let H=G*Math.PI/3+.26;Y(h+Math.sin(H)*.214,3.14,_+Math.cos(H)*.214,.014,.47,L)}Y(h,3.14+.39,_,.065,.09,De),Y(h,3.14-.34,_,.052,.09,De),Y(h,3.14-.43,_,.034,.14,te),Y(h,3.14-.545,_,.031,.13,Wt),Y(h,3.14-.625,_,.023,.079,De);let z=new Pe(new _i(1.09,1.09),new xi({map:c,transparent:!0,opacity:.27,blending:Qr,depthWrite:!1}));z.position.set(h,3.14,_),i.add(z),Et.push([z,D,!0]),St(h-.12,.022,_,3.72,c,!0,.86)}function nn(h,_,S,T=!1){for(let[D,I,z]of[[3.89,.13,j],[4.01,.26,R],[4.17,.102,w],[4.26,.085,J],[4.39,.2,M]])Z(h,D,_,T?S:I,.1,T?I:S,z);for(let D of[-1,1]){let I=D*.137;Z(h+(T?0:I),4.082,_+(T?I:0),T?S-.16:.035,.194,T?.035:S-.16,be),Z(h+(T?0:I*1.12),4.225,_+(T?I*1.12:0),T?S-.16:.022,.048,T?.022:S-.16,le)}}function on(h,_={}){let{outer:S=!1}=_;Ce.thresholds.find(z=>Math.hypot(h[0]-z.x,h[1]-z.z)<.09)&&(_={..._,open:!0});let D=h0(h,_,It(h[0],h[1])),I=S?M:L;for(let z of[-1,1])dt(h,z*1.41,1.77,0,.2,3.54,.34,I),dt(h,z*1.41,.2,0,.37,.31,.39,nt);dt(h,0,3.38,0,3.03,.22,.41,I),dt(h,0,3.54,0,3.26,.145,.49,j),dt(h,0,3.71,0,3.3,.155,.48,w),dt(h,0,.065,0,2.64,.12,.43,A),rt(h,D)}Z(0,-.17,-2.61,4.52,.27,24.76,Bt),Z(5.22,-.171,-12.95,10.48,.27,4.57,Bt),ne.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),Z(-2.27,.005,-2.64,.13,.025,24.5,Ee),Z(2.27,.005,-.59,.13,.025,20.56,Ee),Z(4.1,.005,-15.19,12.76,.025,.13,Ee),Z(6.34,.005,-10.71,8.2,.025,.13,Ee);let Nn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Nn)xt(-2.2,h),h>=-9.08&&xt(2.2,h);xt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])xt(h,-15.18),h>2.2&&xt(h,-10.73);for(let h=0;h<Nn.length-1;h++){let _=(Nn[h]+Nn[h+1])/2,S=Nn[h]-Nn[h+1];if(Z(-2.32,1.88,_,.19,3.7,S,_t),Z(-2.31,4.082,_,.2,.727,S,R),Z(-2.19,.47,_,.11,.73,S-.19,M),Z(-2.15,.85,_,.13,.1,S-.28,L),Nt([-2.16,_,-Math.PI/2],S-.62,1.88,1.04,!0),Z(-2.086,3.112,_,.077,.32,S-.37,be),Z(-2.082,3.289,_,.067,.039,S-.34,j),St(-.65,.018,_+.035,3.1,c,!0,1.06,.08),nn(-2.16,_,S),_>-10.4){nn(2.16,_,S),Z(2.21,.5,_,.22,.11,S-.3,L),Z(2.21,.14,_,.22,.12,S-.28,nt);for(let T=-2;T<=2;T++)Z(2.21,.34,_+T*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let _=h<-14?2.16:2.28,S=10.14;for(let T=0;T<3;T++){let D=_+(S-_)*T/3,I=_+(S-_)*(T+1)/3,z=(D+I)/2,G=I-D;if(nn(z,h,G,!0),h<-14)Z(z,1.9,h,G,3.72,.17,_t),Z(z,.44,h,G-.2,.72,.15,M),Nt([z,h+.17,Math.PI],G-.58,1.78,1.04,!0);else{Z(z,.51,h,G-.24,.12,.24,L),Z(z,.12,h,G-.27,.12,.22,nt);for(let H=-2;H<=2;H++)Z(z+H*.43,.33,h,.083,.32,.083,R)}}}Z(0,1.84,-15.22,4.51,3.68,.22,_t),Nt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),Z(0,4.054,-15.16,4.51,.79,.18,R),Z(0,3.814,-15.03,4.22,.216,.104,be),Z(0,3.971,-14.99,4.43,.04,.06,j);for(let h of[-1,1])Z(h*1.8,1.67,9.47,.94,3.34,.2,M),Z(h*1.43,1.65,10.1,.19,3.3,1.34,L);Z(0,3.9,9.47,4.51,1.46,.2,R),Z(0,-.074,10.16,2.88,.15,1.52,Bt),Z(0,3.33,10.16,2.88,.17,1.52,L),Z(0,1.64,10.94,2.89,3.31,.16,R),Nt([0,10.79,0],2.42,1.78,1.03,!0);let hi=[],jn=new Map,Ni=y("#474954",o,.88),Gn=y("#4b2824",o,.79),Fi=y("#534a41",null,.59,.16),ui=y("#a7836f",null,.91),bi=y("#846650",null,.91),P=y("#261d1e",null,.93),U=new kn(.91,.7,1,7),W=new kn(.79,1,1,9),Q=new Set;function it(h,_){let[S,T]=Lt(h,_*1.93,h[3]*.71),D=[S,T,h[2]+(h[3]<0?Math.PI:0)],I=(G,H,ot,lt,At,Zt,Ft)=>dt(D,G,H,ot,lt,At,Zt,Ft),z=(G,H,ot,lt,At,Zt,Ft,he=Mt,de=0,ye=0)=>{let[Bn,rn]=Lt(D,G,ot);gt(Bn,H,rn,lt,At,Zt,Ft,D[2],he,de,ye)};for(let G of[-1,1])I(G*.105,.042,.032,.136,.075,.237,et),z(G*.105,.114,.055,.076,.092,.139,Ni),z(G*.108,.199,-.026,.061,.14,.066,et);I(-.117,.295,0,.123,.064,.148,De),I(.117,.295,0,.123,.064,.148,De),z(0,.64,-.006,.288,.68,.193,Ni,U),z(0,1.08,-.012,.33,.52,.201,Gn,U);for(let G=0;G<6;G++)for(let H of[-.178,.175]){let ot=.891+G*.068,lt=.266+.012*G;I(0,ot,H,lt,.049,.044,G%2?Fi:Gn);for(let At of[-1,1])I(At*lt*.34,ot,H+Math.sign(H)*.027,.023,.024,.016,De)}for(let G of[-1,1])z(G*.192,1.25,-.004,.113,.139,.151,Gn),z(G*.216,1.254,.064,.088,.072,.089,Fi),z(G*.202,1.025,.06,.094,.212,.086,Ni,Mt,0,G*.26),z(G*.109,.848,.178,.043,.066,.059,ui);I(0,.871,.035,.347,.091,.315,Gn),I(0,.876,.199,.092,.057,.032,De),z(0,1.357,.004,.064,.074,.061,bi),z(0,1.515,.03,.106,.133,.105,ui),z(0,1.48,.112,.032,.049,.036,bi);for(let G of[-1,1])z(G*.107,1.512,.031,.023,.037,.026,bi),I(G*.041,1.537,.126,.026,.008,.013,P);return z(0,1.616,.023,.116,.112,.114,P),z(0,1.658,.025,.129,.125,.125,Gn,W),I(0,1.611,.042,.26,.034,.251,et),z(0,1.733,.024,.047,.065,.044,Gn),I(0,1.65,.145,.041,.046,.017,De),[S,T]}function rt(h,_){if(Q.has(_.id))return;Q.add(_.id);let S=new Rn,T=[],D=[],I=[];S.position.set(_.x,0,_.z),S.rotation.y=h[2];let z=(G,H,ot,lt,At,Zt,Ft,he)=>{let de=new pn;de.position.set(H,ot,lt),de.scale.set(At,Zt,Ft),G.add(de);let ye=Ce.gates.some(qn=>qn.id===_.id)?Math.floor(_.x/66)+","+Math.floor(_.z/66):"legacy",Bn=he.id+"|"+ye,rn=jn.get(Bn);rn||(rn={mat:he,parts:[],mesh:null},jn.set(Bn,rn));let pi={node:de,batch:rn,i:rn.parts.length};rn.parts.push(pi),I.push(pi)};for(let G of[-1,1]){let H=new Rn;H.position.x=G*1.28,S.add(H),T.push({pivot:H,side:G});let ot=-G*.64;z(H,ot,1.657,0,1.267,2.994,.119,M),_.portal&&G===1&&z(H,-1.279,1.657,0,.061,2.994,.142,L);for(let lt of[-1,1]){let At=lt*.068;z(H,ot,1,At,1.046,1.015,.026,L),z(H,ot,2.43,At,1.046,1.007,.026,L);for(let Zt of[1.5,1.69,2.92])z(H,ot,Zt,At,1.206,.047,.081,R);for(let Zt of[-1,1])z(H,ot+Zt*.503,2.43,At,.031,1.02,.051,le),z(H,ot+Zt*.491,1,At,.025,.99,.047,A);for(let Zt of[-.31,0,.31])z(H,ot+Zt,2.43,At,.031,.896,.051,R);z(H,-G*1.03,1.387,At,.126,.163,.052,De),z(H,-G*1.036,1.347,lt*.107,.059,.071,.047,et)}}if(_.guardSide)for(let G of _.pair?[-1,1]:[1])D.push(it([...h,_.guardSide],G));S.updateMatrixWorld(!0),hi.push({gate:_,group:S,parts:I,angle:h[2],hinges:T,guards:D,open:0,waiting:!1,swing:1,access:"unbuilt"})}function bt(){for(let h of jn.values()){let _=new Yr(tt,h.mat,h.parts.length);for(let S of h.parts)_.setMatrixAt(S.i,S.node.matrixWorld);_.receiveShadow=e,_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),_.boundingSphere.radius+=1.55,h.mesh=_,i.add(_)}}function vt(h){for(let{pivot:_,side:S}of h.hinges)_.rotation.y=S*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:_,batch:S,i:T}of h.parts)S.mesh.setMatrixAt(T,_.matrixWorld),S.mesh.instanceMatrix.needsUpdate=!0}function It(h,_){return Os.gates.find(S=>Math.hypot(h-S.x,_-S.z)<.15)||Ce.gates.find(S=>Math.hypot(h-S.x,_-S.z)<.1)||Ce.thresholds.filter(S=>Math.hypot(h-S.x,_-S.z)<.1).map(S=>({...S,label:S.name,guardSide:1,pair:!0}))[0]}function b(h,_,S,T=!1){for(let D of hi){if(!D.open&&!D.waiting&&Math.abs(D.gate.x-h)>4.4&&D.access!=="portal"||!D.open&&!D.waiting&&Math.abs(D.gate.z-_)>4.4&&D.access!=="portal")continue;let I=Lh(h,_,D.gate,D.waiting),z=D.access==="open"&&(I.near||!I.clear&&D.open>.55);if(z&&!D.waiting&&D.open<.02){let H=(h-D.gate.x)*Math.sin(D.angle)+(_-D.gate.z)*Math.cos(D.angle);D.swing=D.gate.id==="cabinet"||H<=0?1:-1}D.waiting=z;let G=o0(D.open,z,S,zh||T);D.open!==G&&(D.open=G,vt(D))}}function k(h,_){return hi.every(S=>{let T=S.gate;if(Math.abs(T.x-h)>3.2||Math.abs(T.z-_)>3.2)return!0;let D=Lh(h,_,T);return(T.id==="cross"||T.id==="screen")&&Math.abs(D.along)<.19&&Math.abs(D.cross)>1.23&&Math.abs(D.cross)<Os.w+.06?!1:(S.access==="open"&&S.open>=.78||D.clear)&&S.guards.every(([z,G])=>Math.hypot(h-z,_-G)>.27)})}on([0,9.3,0]),on([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])Me(-.1,h,h+8);Me(4.3,-12.95,6),Me(8.35,-12.95,7);let X=y("#625e57",o,.86),$=y("#536a69",o,.86);function V(h,_,S,T,D,I=!1){if(T<.33||D<.44)return;let z=(H,ot,lt,At,Zt,Ft,he=0)=>Z(h+(I?ot:H),S+he,_+(I?H:ot),I?Zt:At,lt,I?At:Zt,Ft);z(0,0,.048,D*.64,T,X);for(let H of[-1,1])z(H*D*.33,0,.071,.085,T,$,-.014),z(H*D*.371,0,.094,.035,T,le,-.022);let G=Math.max(1,Math.floor(T/2.8));for(let H=0;H<G;H++){let ot=(H+.5)*T/G-T*.5;z(0,ot,.088,D*.71,.175,R,-.017),z(0,ot,.096,D*.59,.047,$,-.021)}}Z(0,4.56,-2.66,4.7,.26,24.8,R),Z(6.26,4.56,-12.95,8.1,.26,4.6,R),V(0,-2.57,4.404,23.72,4.4),V(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let _=9.18-.714*h;Z(0,4.35,_,4.66,.136,.105,h%4===0?w:A),h%4===0&&Z(0,4.22,_,4.68,.07,.25,R)}for(let h=0;h<12;h++){let _=2.24+h*.707;Z(_,4.35,-12.95,.1,.133,4.64,h%4===0?w:A),h%4===0&&Z(_,4.24,-12.95,.19,.09,4.56,R)}let st=y("#737d81",a);p("stone.webp",[st],{bump:.012,repeatX:8,repeatY:8}),Z(6.8,-.52,3.6,8.9,.61,20.5,st),Z(6.77,-.534,-8.7,8.91,.54,4.35,st);let ct=y("#aeaa9b",a,.61),ft=y("#686c6c",a,.8),yt=document.createElement("canvas");yt.width=256,yt.height=128;let Rt=yt.getContext("2d"),Ot=Rt.createLinearGradient(0,0,256,128);Ot.addColorStop(0,"#1c3032"),Ot.addColorStop(.52,"#304448"),Ot.addColorStop(1,"#243c40"),Rt.fillStyle=Ot,Rt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let _=s(h+4)*256,S=s(h+25)*128,T=6+s(h+378)*26;Rt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",Rt.lineWidth=.25+s(h+51)*.65,Rt.beginPath(),Rt.moveTo(_,S),Rt.quadraticCurveTo(_+T*.6,S+1.6,_+T,S-.47),Rt.stroke()}let zt=new si(yt);zt.colorSpace=Ze,zt.wrapS=zt.wrapT=gi,zt.repeat.set(2.2,1.8);let ce=(h,_,S,T)=>Z((h.x0+h.x1)*.5,_,(h.z0+h.z1)*.5,h.x1-h.x0,S,h.z1-h.z0,T),ee=hn.bounds,qt=hn.pool,Ae={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...Ae,x1:qt.x0},{...Ae,x0:qt.x1},{x0:qt.x0,x1:qt.x1,z0:Ae.z0,z1:qt.z0},{x0:qt.x0,x1:qt.x1,z0:qt.z1,z1:Ae.z1}])ce(h,-.34,.34,st);ne.push(ee),pt.push(qt,...hn.lawns);for(let h of hn.lawns)ce(h,-.045,.106,xe);let _e=x0(i,qt,zt,{lit:e}),Ht=y("#c0b9ab",a,.77),Ge=y("#928773",a,.83),ze=y("#a1865f",a,.71,.13),Qn=y("#8b7c65",a,.89),fs=new kn(.093,.099,1,16),Fn=new Wi(1,8,6);function Bs(h,_,S,T){gt(h,_,S,.99,.029,.99,Qn,0,fs,Math.PI/2),gt(h,_,S+T*.021,.027,.03,.023,ze,0,Mt);for(let D=0;D<5;D++){let I=D*Math.PI*2/5;gt(h+Math.cos(I)*.045,_+Math.sin(I)*.045,S+T*.022,.028,.015,.016,ze,0,Fn,0,I)}}let qe=new kn(.071,.109,1,6),Hn=new kn(.087,.054,1,8);function fn(h,_,S,T,{bridge:D=!1,height:I=.43,finish:z=()=>0}={}){let G=S-h,H=T-_,ot=Math.hypot(G,H);if(ot<.075)return;let lt=-Math.atan2(H,G),At=G/ot,Zt=H/ot,Ft=D?.5:.65,he=Math.max(1,Math.round(ot/Ft)),de=ot/he,ye=(I-.119)/.311,Bn=rn=>.119+(rn-.119)*ye;for(let rn=0;rn<he;rn++){let pi=(rn+.5)*de,qn=h+pi*At,Ti=_+pi*Zt,ru=z(qn,Ti),ou=D?Math.atan2(z(qn+.015,Ti)-z(qn-.015,Ti),.03):0;gt(qn,ru+I,Ti,de+(D?.012:.003),.101,.129,Ht,lt,tt,0,ou),gt(qn,ru+I-.067,Ti,de-.009,.035,.109,Ge,lt,tt,0,ou),gt(qn,ru+.119,Ti,de-.011,.059,.139,ct,lt,tt,0,ou);for(let q0 of[-1,1]){let Mf=pi+q0*de*.24,dc=h+Mf*At,fc=_+Mf*Zt,au=z(dc,fc);gt(dc,au+Bn(.204),fc,.98,.131*ye,.98,Ht,lt,qe),gt(dc,au+Bn(.284),fc,1,.088*ye,1,Ge,lt,Hn),Z(dc,au+Bn(.352),fc,.111,.075*ye,.111,ct,lt)}}for(let rn of[0,ot]){let pi=h+rn*At,qn=_+rn*Zt,Ti=z(pi,qn);Z(pi,Ti+.096,qn,.24,.14,.24,ct,lt),Z(pi,Ti+I*.56,qn,.183,I*.76,.183,Ht,lt),Z(pi,Ti+I+.032,qn,.235,.079,.235,Ge,lt),gt(pi,Ti+I+.113,qn,.106,.074,.106,Ht,lt,Mt)}}let Le=hn.bridges[0],sn=(Le.z0+Le.z1)/2,vo=Le.z1-Le.z0;for(let h of[qt.x0,qt.x1]){let _=(qt.z0+qt.z1)/2,S=qt.z1-qt.z0,T=h===qt.x0?.062:-.062;Z(h,-.258,_,.29,.61,S+.13,ft),Z(h,.056,_,.291,.113,S+.18,ct),Z(h,.118,_,.326,.047,S+.18,Ge);for(let[D,I]of[[qt.z0+.2,Le.z0-.43],[Le.z1+.39,-10.51],[-9.21,qt.z1-.21]])fn(h+T,D,h+T,I)}for(let h of[qt.z0,qt.z1]){let _=(qt.x0+qt.x1)*.5,S=qt.x1-qt.x0,T=h===qt.z0?.073:-.073;Z(_,-.258,h,S,.6,.24,ft),Z(_,.057,h,S-.19,.112,.29,ct),Z(_,.116,h,S-.23,.047,.31,Ge),fn(qt.x0+.24,h+T,qt.x1-.24,h+T)}Dt(Le,Ns);let Oi=21,Xa=(Le.x1-Le.x0)/Oi;for(let h=0;h<Oi;h++){let _=Le.x0+(h+.5)*Xa,S=Ns(_,sn),T=Math.atan2(Ns(_+.01,sn)-Ns(_-.01,sn),.02);gt(_,S-.209,sn,Xa+.022,.362,vo+.3,ft,0,tt,0,T);for(let D of[Le.z0-.155,Le.z1+.155])gt(_,S-.062,D,Xa-.013,.173,.129,h%4?ct:Ht,0,tt,0,T),gt(_,S+.028,D,Xa+.004,.044,.159,Ge,0,tt,0,T),h%3===1&&Bs(_,S-.033,D+(D>sn?.071:-.071),D>sn?1:-1)}for(let h of[Le.z0-.106,Le.z1+.106]){let _=T=>Ns(T,sn),S=[Le.x0+.05,Le.x0+1.5,(Le.x0+Le.x1)*.5,Le.x1-1.5,Le.x1-.05];fn(S[0],h,S.at(-1),h,{bridge:!0,height:.69,finish:_});for(let T of S.slice(1,-1)){let D=_(T);Z(T,D+.379,h,.162,.757,.206,Ht),Z(T,D+.749,h,.224,.098,.253,Ge),gt(T,D+.831,h,.122,.109,.122,Ht,0,Mt)}}function Wn(h,_,S,T){Z(h,-.05,_,S+.6,.42,T+.75,nt),Z(h,1.53,_,S,2.7,T,_t);let D=_+T/2+.065;for(let z=-Math.floor(S/2);z<=Math.floor(S/2);z+=2)Z(h+z,1.43,D,.15,2.63,.18,M),Nt([h+z+.82,D,Math.PI],1.28,1.71,.76,!0);let I=Math.atan2(1.06,T/2);for(let z of[-1,1])gt(h,3.34,_+z*T*.26,S+.85,.16,Math.hypot(T/2,1.06)+.65,O,0,tt,z*I),Z(h,2.83,_+z*(T/2+.35),S+.94,.16,.17,E);Z(h,3.91,_,S+.46,.17,.15,E)}let qa=document.createElement("canvas");qa.width=512,qa.height=128;let di=qa.getContext("2d");di.fillStyle="#938e80",di.fillRect(0,0,512,128),di.globalAlpha=.38,di.drawImage(a.image,0,0,512,128),di.globalAlpha=1;for(let h=0;h<2;h++){let _=h*64,S=h*64;for(let T=-1;T<4;T++){let D=T*128+S;di.fillStyle=T%3?"#615b5015":"#e0d7b921",di.fillRect(D,_,128,64),di.fillStyle="#504b413e",di.fillRect(D,_,128,2),di.fillRect(D,_,2,64),di.fillStyle="#d5cec01f",di.fillRect(D+2,_,1,64)}}let Mo=new si(qa);Mo.colorSpace=Ze,Mo.wrapS=Mo.wrapT=gi,Mo.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());let y0=y("#ada99e",Mo,.94,0,{side:cn}),Ya=[],Zd=[],Jd=[];function v0(h,_,S,T){for(let D of[-1,1]){let I=D*.218,z=.035,G=.375,H=S*.5,ot=Ya.length/3,lt=T?h-H:_-H,At=lt+S;T?Ya.push(lt,z,_+I,At,z,_+I,lt,G,_+I,At,G,_+I):Ya.push(h+I,z,lt,h+I,z,At,h+I,G,lt,h+I,G,At),Zd.push(lt/2.86,0,At/2.86,0,lt/2.86,1,At/2.86,1),Jd.push(ot,ot+1,ot+2,ot+2,ot+1,ot+3)}}function M0(){let h=new Qe;h.setIndex(Jd),h.setAttribute("position",new ge(Ya,3)),h.setAttribute("uv",new ge(Zd,2)),h.computeVertexNormals();let _=new Pe(h,y0);_.receiveShadow=e,i.add(_)}function $d(h,_,S,T){if(S<.08)return;let D=(z,G,H,ot,lt,At)=>Z(h+(T?z:0),G,_+(T?0:z),T?H:lt,ot,T?lt:H,At);D(0,.202,S,.4,.408,nt),v0(h,_,S,T),D(0,.415,S,.087,.445,ct),D(0,2.38,S,.051,.365,L),D(0,2.528,S+.035,.073,.485,A);for(let z of[-1,1])Z(h+(T?0:z*.255),2.581,_+(T?z*.255:0),T?S+.04:.14,.07,T?.14:S+.04,E);let I=Math.floor(S/3.25);for(let z=1;z<=I;z++)D((z/(I+1)-.5)*S,.21,.115,.38,.451,ct)}function He(h,_,S){let T=(_+S)/2,D=S-_;Z(h,1.18,T,.29,2.52,D,_t),$d(h,T,D,!1),Z(h,2.52,T,.53,.17,D+.12,O),Z(h-.13,2.43,T,.17,.061,D+.1,E)}function Be(h,_,S){let T=(_+S)/2,D=S-_;Z(T,1.18,h,D,2.52,.29,_t),$d(T,h,D,!0),Z(T,2.52,h,D+.12,.17,.53,O),Z(T,2.42,h+.13,D+.1,.058,.17,E)}let So=hn.exits.east,Mr=hn.exits.south,bo=hn.exits.north;He(ee.x1+.3,ee.z0,So.z-1.42),He(ee.x1+.3,So.z+1.42,ee.z1),Be(ee.z1-.24,ee.x0,Mr.x-1.42),Be(ee.z1-.24,Mr.x+1.42,ee.x1+.34),Be(ee.z0-.23,ee.x0,bo.x-1.42),Be(ee.z0-.23,bo.x+1.42,ee.x1+.34),He(ee.x0+.225,ee.z0,-14.91),He(ee.x0+.225,-10.97,ee.z1);function an(h,_,S,T=!1,D={}){let I=[h,_,S];on(I,{outer:!0,open:T,...D});let z=Math.cos(S),G=-Math.sin(S);for(let H of[-1,1])xt(h+H*1.76*z,_+H*1.76*G,4.03);for(let H=-2;H<=2;H++){let ot=H*.22;dt(I,0,4.512-Math.abs(H)*.123,ot,4.31+Math.abs(H)*.14,.122,.277,O)}dt(I,0,4.67,0,4.48,.082,.15,E),dt(I,0,4.09,0,4.1,.15,.916,w)}an(ee.x1+.26,So.z,Math.PI/2,!0),an(Mr.x,ee.z1-.17,0,Mr.open,{id:"yardSouth",label:Mr.label}),an(bo.x,ee.z0-.16,Math.PI,bo.open,{id:"yardNorth",label:bo.label});let Ji=[ee.x1+.26,So.z,Math.PI/2],Za=y("#a78350",null,.61,.29),S0=y("#4e382c",o,.69);dt(Ji,0,3.98,-.53,2.038,.78,.145,S0),dt(Ji,0,3.982,-.61,1.77,.753,.032,$t);for(let h of[3.59,4.37])dt(Ji,0,h,-.608,2.11,.039,.096,Za);for(let h of[-1,1]){let _=h*1.196;dt(Ji,_,3.945,-.57,.246,.63,.089,M),dt(Ji,_,4.31,-.567,.332,.07,.155,Za),dt(Ji,h*1.56,4.22,-.427,.294,.13,.28,w),dt(Ji,h*1.56,4.13,-.431,.225,.06,.237,Za),dt(Ji,h*1.57,3.65,-.396,.401,.12,.27,L)}for(let h=0;h<12;h++){let _=(h-5.5)*.291;dt(Ji,_,4.315,-.654,.093,.083,.05,[w,Za,A][h%3])}let Uh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,_,S]of e?Uh:[Uh[0],Uh[3]]){let T=new Sa("#ffbb78",S,5.6,2);T.position.set(h,1.71,_),i.add(T),St(h+.38,.012,_,1.24,l,!1,.73,.11)}let b0=new Rs(1,1),w0=y("#4e5441",a,.99),E0=y("#5c584c",a,.96);for(let h of hn.trees){for(let _=0;_<7;_++){let S=_*2.399+h.variant*.58,T=.14+s(_+h.variant*27)*.11,D=h.x+Math.cos(S)*T,I=h.z+Math.sin(S)*T;gt(D,.038,I,.093+s(_+19)*.043,.071+s(_+10)*.055,.084,_%3?E0:w0,S,b0,.16,.22)}St(h.x,.019,h.z,2.14,l,!1,.67,.34)}let Kd=ym({block:gt,surface:y,stone:a,wood:o});function ps(h,_){Kd(h,_),St(h,.028,_,3.63,c,!0,.77)}for(let[h,_]of hn.posts)ps(h,_);let On=Sn.bounds,Nh=On.x1+.19,Fh=On.z0-.18,Oh=On.z1+.18;function Tn(h,_,S,T,D=!1){let I=_===T,z=I?S-h:T-_,G=(h+S)*.5,H=(_+T)*.5;Z(G,1.9,H,I?z:.185,3.8,I?.185:z,_t),Z(G,.49,H,I?z:.214,.78,I?.214:z,R),Z(G,.91,H,I?z:.227,.084,I?.227:z,L);let ot=Math.max(1,Math.floor(z/1.13));if(z>.39)for(let lt=0;lt<ot;lt++)for(let At of[-.118,.118]){let Zt=((lt+.5)/ot-.5)*z,Ft=z/ot-.091;Z(G+(I?Zt:At),.47,H+(I?At:Zt),I?Ft:.043,.47,I?.043:Ft,L),Z(G+(I?Zt:At*1.22),.47,H+(I?At*1.22:Zt),I?Ft-.068:.018,.36,I?.018:Ft-.068,R)}for(let lt of[3.51,3.65,3.87])Z(G,lt,H,I?z:.22,.075,I?.22:z,lt===3.65?be:L);if(!D)for(let[lt,At]of[[.23,1],[.77,-1]]){let Zt=I?h+z*lt:h,Ft=I?_:_+z*lt,he=Math.min(1.05,z*.36);Z(Zt,2.035,Ft,I?he:.226,1.35,I?.226:he,R);let de=I?[Zt,Ft+.173,Math.PI]:[Zt+.173,Ft,-Math.PI/2],ye=I?[Zt,Ft-.173,0]:[Zt-.173,Ft,Math.PI/2];Nt(de,he-.11,1.29,1.39,!0),Nt(ye,he-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Tn(...h);function ks(h,_,S,T){let D=G=>Array.from(new Set(h.flatMap(H=>[H[G+"0"],H[G+"1"]]))).sort((H,ot)=>H-ot),I=D("x"),z=D("z");for(let G=1;G<I.length;G++)for(let H=1;H<z.length;H++){let[ot,lt,At,Zt]=[I[G-1],I[G],z[H-1],z[H]],Ft=(ot+lt)*.5,he=(At+Zt)*.5;h.some(de=>je(de,Ft,he))&&ce({x0:ot,x1:lt,z0:At,z1:Zt},_,S,T)}}let jd=Sn.approach.slice(0,4);ne.push(...Sn.approach),ks(jd,4.14,.28,R),V(37.22,-12.95,4.017,4.77,2.45,!0),V(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let _=0;_<8;_++){let S=34.55+(h+.5)*1.01,T=-19.12+(_+.5)*1;if(!jd.some(I=>je(I,S,T)))continue;Z(S,4,T,1.02,.105,.17,(_+h)%4===0?M:A)}for(let[h,_,S]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])Me(h,_,S);ne.push(On),pt.push(...Sn.lawns);for(let h of Sn.lawns)ce(h,-.045,.106,xe);He(On.x0-.16,On.z0,-18.8),He(On.x0-.16,-16.08,On.z1),an(On.x0-.13,Sn.entries.toCourt.z,Math.PI/2,!0);let wo=Sn.exits.east,Eo=Sn.exits.north,To=Sn.exits.south;He(Nh,On.z0,wo.z-1.42),He(Nh,wo.z+1.42,On.z1),Be(Fh,On.x0,Eo.x-1.42),Be(Fh,Eo.x+1.42,On.x1+.19),Be(Oh,On.x0,To.x-1.42),Be(Oh,To.x+1.42,On.x1+.19),an(Nh,wo.z,Math.PI/2,wo.open),an(Eo.x,Fh,Math.PI,Eo.open,{id:"residenceNorth",label:Eo.label}),an(To.x,Oh,0,To.open,{id:"residenceSouth",label:To.label}),Wn(47.22,-28.54,8.63,3.71),Wn(60.35,-4.75,6.65,3.66);for(let[h,_]of Sn.posts)ps(h,_);let ti=xn.bounds,Sr=xn.northGate,Ao=xn.eastGate,Bh=ti.z0-.18,kh=ti.z1+.18,Vh=ti.x1+.18,Gh=ti.x0-.15,Co=54.34,Qd=52.92,tf=55.76;ne.push(...xn.approach),ks(xn.approach,4.18,.24,R),V(Co,-28.05,4.061,5.27,2.67);for(let h of[Qd,tf])Tn(h,-31,h,-24.83);for(let h=0;h<6;h++){let _=-30.61+h*1.03;Z(Co,4.03,_,2.91,.132,.179,h%2?A:w)}Me(Co,-28.16,18),ne.push(ti),pt.push(...xn.lawns);for(let h of xn.lawns)ce(h,-.045,.106,xe);Be(kh,ti.x0,Qd),Be(kh,tf,ti.x1),an(Co,kh,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Be(Bh,ti.x0,Sr.x-1.42),Be(Bh,Sr.x+1.42,ti.x1),He(Vh,ti.z0,Ao.z-1.42),He(Vh,Ao.z+1.42,ti.z1),an(Sr.x,Bh,Math.PI,Sr.open,{id:"northCourtNorth",label:Sr.label}),an(Vh,Ao.z,Math.PI/2,Ao.open,{id:"northCourtEast",label:Ao.label});let Ro=xn.westGate;He(Gh,ti.z0,Ro.z-1.42),He(Gh,Ro.z+1.42,ti.z1),an(Gh,Ro.z,-Math.PI/2,Ro.open,{id:"northCourtWest",label:Ro.label});for(let h=0;h<xn.arcade.length;h++){let _=xn.arcade[h];if(xt(46.1,_,3.81),xt(47.24,_,3.81),xn.arcade[h+1]-_<2.1){let S=_+.98;nn(46.14,S,1.96),Z(46.64,4.35,S,1.73,.27,2,R),Z(46.64,4.52,S,2.06,.17,2.05,O)}}Wn(47.47,-47.33,8.95,3.92),Wn(60.49,-48.16,8.48,3.89);for(let[h,_]of xn.posts)ps(h,_);let Ye=en.bounds,un=en.pond,br=en.northGate,Vs=en.eastGate,Ja=en.entry.x,ef=52.88,nf=55.8;ne.push(...en.approach),ks(en.approach,4.23,.23,R),V(Ja,-48.46,4.114,6.37,2.63);for(let h of[ef,nf])Tn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let _=-50.94+h*1.03;Z(Ja,4.07,_,2.87,.135,.178,h%3?A:w)}Me(Ja,-48.23,21),Be(Ye.z1+.15,Ye.x0,ef),Be(Ye.z1+.15,nf,Ye.x1),an(Ja,Ye.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Be(Ye.z0-.18,Ye.x0,br.x-1.42),Be(Ye.z0-.18,br.x+1.42,Ye.x1+.19),He(Ye.x1+.18,Ye.z0,Vs.z-1.42),He(Ye.x1+.18,Vs.z+1.42,Ye.z1),He(Ye.x0-.16,Ye.z0,Ye.z1),an(br.x,Ye.z0-.18,Math.PI,br.open,{id:"gardenNorth",label:br.label}),an(Ye.x1+.18,Vs.z,Math.PI/2,Vs.open,{id:"gardenEast",label:Vs.label});let Gs=new $r;Gs.moveTo(Ye.x0,-Ye.z0),Gs.lineTo(Ye.x1,-Ye.z0),Gs.lineTo(Ye.x1,-Ye.z1),Gs.lineTo(Ye.x0,-Ye.z1),Gs.closePath();let sf=new tr;sf.absellipse(un.x,-un.z,un.rx+.08,un.rz+.08,0,Math.PI*2,!0),Gs.holes.push(sf);let rf=new xa(Gs,42),$a=rf.attributes.uv;for(let h=0;h<$a.count;h++)$a.setXY(h,$a.getX(h)*.12,$a.getY(h)*.12);let Ka=new Pe(rf,xe);Ka.rotation.x=-Math.PI*.5,Ka.position.y=.008,Ka.receiveShadow=e,i.add(Ka);let T0=Dh(i,{x:un.x,z:un.z,rx:un.rx+.045,rz:un.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},zt,{lit:e}),A0=new Rs(1,1);for(let[h,_,S]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let T=un.x+Math.cos(h)*(un.rx-.22),D=un.z+Math.sin(h)*(un.rz-.27);gt(T,S*.27-.077,D,_,S*.68,_*.81,h>2&&h<3?nt:ct,h,A0,.12,.34)}for(let h=0;h<56;h++){let _=h/56*Math.PI*2,S=(h+1)/56*Math.PI*2,T=un.x+Math.cos(_)*(un.rx+.105),D=un.x+Math.cos(S)*(un.rx+.105),I=un.z+Math.sin(_)*(un.rz+.105),z=un.z+Math.sin(S)*(un.rz+.105),G=Math.hypot(D-T,z-I),H=-Math.atan2(z-I,D-T),ot=(T+D)*.5,lt=(I+z)*.5;Z(ot,-.163,lt,G+.02,.25,.174,nt,H),Z(ot,-.029,lt,G+.009,.132,.197,h%5===0?nt:ct,H),Z(ot,.043,lt,G+.004,.031,.15,Ht,H)}let C0=y("#c0bcab",Tt,.94,0,{side:cn});function of(h){for(let _ of h.paths){let S=[],T=[],D=[];for(let G=0;G<_.length;G++){let[H,ot]=_[G],[lt,At]=_[Math.max(0,G-1)],[Zt,Ft]=_[Math.min(_.length-1,G+1)],he=Math.hypot(Zt-lt,Ft-At),de=h.pathHalfWidth;for(let ye of[-1,1]){let Bn=H+(Ft-At)/he*de*ye,rn=ot-(Zt-lt)/he*de*ye;S.push(Bn,.026,rn),T.push(Bn/4.24,-rn/4.24)}if(G>0){let ye=G*2;D.push(ye-2,ye-1,ye,ye,ye-1,ye+1)}}let I=new Qe;I.setIndex(D),I.setAttribute("position",new ge(S,3)),I.setAttribute("uv",new ge(T,2)),I.computeVertexNormals();let z=new Pe(I,C0);z.receiveShadow=e,i.add(z)}}of(en);let Hh=en.pavilion,Wh=Hh.x,Xh=Hh.z,ms=(h,_,S,T,D)=>{let I=new Pe(new kn(_,S,T,6),D);I.rotation.y=Math.PI/6,I.position.set(Wh,h,Xh),I.castShadow=e,I.receiveShadow=e,i.add(I)};ms(-.04,2.38,2.41,.1,ct),ms(.01,2.35,2.39,.06,nt);for(let[h,_]of Hh.columns)xt(h,_);ms(4.24,2.61,2.62,.16,be),ms(4.38,2.86,2.89,.12,E),ms(4.55,2.98,3.12,.213,O),ms(4.89,2.35,2.98,.49,O),ms(5.34,1.08,2.36,.41,O),ms(5.62,.4,1.08,.22,E),Y(Wh,5.88,Xh,.115,.39,j),Me(Wh,Xh,26);for(let[h,_]of en.lamps)ps(h,_);let ja=new Rs(1,1);for(let[h,_]of en.rocks.entries())gt(_.x,_.h*.34,_.z,_.r,_.h*.67,_.r*.77,h%2?nt:ct,h*.86,ja,.19,.28);Wn(48.05,-75.25,8.8,4),Wn(60.16,-75.14,8.9,3.85);let wn=$n.bounds,R0=$n.approach,Oe=$n.water,fi=$n.bridge,wr=wn.x0-.16,Hs=wn.x1+.18,Io=Vs.z;ne.push(R0);for(let h of[Io-1.41,Io+1.41])Be(h,Vs.x,wr);He(wr,wn.z0,Io-1.42),He(wr,Io+1.42,wn.z1),an(wr,Io,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Be(wn.z0-.16,wr,Hs),Be(wn.z1+.16,wr,Hs);let wi=$n.eastGate;He(Hs,wn.z0,wi.z-1.42),He(Hs,wi.z+1.42,wn.z1);let Qa=(h,_,S,T)=>Z((h+_)/2,-.019,(S+T)/2,_-h,.052,T-S,xe);Qa(wn.x0,Oe.x0,wn.z0,wn.z1),Qa(Oe.x1,wn.x1,wn.z0,wn.z1),Qa(Oe.x0,Oe.x1,wn.z0,Oe.z0),Qa(Oe.x0,Oe.x1,Oe.z1,wn.z1);let I0=Dh(i,{x:(Oe.x0+Oe.x1)*.5,z:(Oe.z0+Oe.z1)*.5,rx:(Oe.x1-Oe.x0)*.5,rz:(Oe.z1-Oe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},zt,{lit:e});for(let h of[Oe.x0,Oe.x1])for(let[_,S]of[[Oe.z0,fi.z0],[fi.z1,Oe.z1]]){let T=Math.ceil((S-_)/.76),D=(S-_)/T,I=h===Oe.x0?1:-1;for(let G=0;G<T;G++){let H=_+(G+.5)*D;Z(h,-.137,H,.22,.21,D+.005,nt),Z(h+I*.025,-.03,H,.215,.164,D-.013,G%4?ct:nt),Z(h+I*.025,.06,H,.235,.034,D-.006,Ht)}let z=h+I*.09;fn(z,_+.23,z,_+Math.min(1.63,(S-_)*.41),{height:.38}),fn(z,S-Math.min(1.74,(S-_)*.42),z,S-.24,{height:.38})}for(let h of[Oe.z0,Oe.z1]){let _=(Oe.x0+Oe.x1)*.5;Z(_,-.048,h,Oe.x1-Oe.x0,.22,.22,ct),Z(_,.064,h,Oe.x1-Oe.x0+.1,.035,.23,Ht),fn(Oe.x0+.13,h,Oe.x1-.13,h,{height:.38})}of($n),Dt(fi,gr);let tc=(fi.z0+fi.z1)/2,P0=fi.z1-fi.z0,qh=18,Yh=(fi.x1-fi.x0)/qh;for(let h=0;h<qh;h++){let _=fi.x0+(h+.5)*Yh,S=gr(_,tc),T=Math.atan2(gr(_+.01,tc)-gr(_-.01,tc),.02);Z(_,S-.18,tc,Yh+.016,.31,P0+.21,nt,0,tt,0,T);for(let D of[fi.z0-.077,fi.z1+.077])Z(_,S+.27,D,Yh+.012,.113,.126,ct,0,tt,0,T),(h%4===0||h===qh-1)&&Z(_,S+.143,D,.123,.36,.15,nt)}for(let[h,_]of $n.lamps)ps(h,_);for(let[h,_]of $n.rocks.entries())gt(_.x,_.h*.39,_.z,_.r,_.h*.71,_.r*.85,h%2?nt:ct,h*.86,ja,.19,.28);let Xn=xr,se=Xn.frame;an(Hs,wi.z,Math.PI/2,wi.open,{id:"eastGardenEast",label:wi.label}),ne.push(...Xn.arms);let L0=[{x0:wi.x-.14,x1:se.west+.02,z0:se.neckNorth-.18,z1:se.neckSouth+.2},{x0:se.west-.18,x1:se.east+.2,z0:se.north-.14,z1:se.south+.17}];ks(L0,4.52,.23,R),Tn(wi.x,se.neckNorth,se.west,se.neckNorth),Tn(wi.x,se.neckSouth,se.west,se.neckSouth),Be(se.south,se.west,se.east),He(se.east,se.north,se.south);let ec=se.south-se.north,nc=(se.north+se.south)/2;Z(se.east,3.54,nc,.265,1.96,ec,_t),Z(se.east-.155,3.94,nc,.128,.21,ec,R),Z(se.east-.18,3.86,nc,.07,.042,ec,le),Z(se.east-.16,2.77,nc,.08,.102,ec,L);for(let h=0;h<Xn.bays.length;h++){let _=Xn.bays[h];xt(se.west,_),h&&nn(se.west,(_+Xn.bays[h-1])/2,_-Xn.bays[h-1]);let S=[se.east-.14,_,Math.PI/2];dt(S,0,1.52,.143,1.72,1.79,.154,R),Nt(S,1.58,1.27,1.03,!0)}let ic=se.west+.03,D0=[[se.north,se.neckNorth],[se.neckSouth,se.south]];for(let[h,_]of D0){if(_-h<.25)continue;let S=(h+_)*.5,T=_-h;Z(ic,.143,S,.38,.28,T,nt),Z(ic,.8,S,.225,.129,T,L),Z(ic,.34,S,.19,.09,T,R);let D=Math.floor(T/.47);for(let I=0;I<D;I++)Z(ic,.57,h+(I+.5)*T/D,.1,.46,.104,I%5===0?M:L)}for(let h=0;h<15;h++){let _=se.north+.54+h*1.22;Z(se.center,4.21,_,3.54,.15,.143,h%3?A:w)}for(let[h,_]of Xn.lanterns.entries())Me(se.center,_,31+h);Me(91.37,wi.z,30);let Zh=se.south-se.north+.52,sc=(se.north+se.south)/2;for(let h of[-1,1]){let _=se.center+h*1.03;gt(_,4.91,sc,2.24,.19,Zh,O,0,tt,0,-h*.345),Z(se.center+h*2.087,4.57,sc,.108,.13,Zh+.07,E),Z(91.91,4.64,wi.z+h*1.72,4.95,.15,.16,O)}Z(se.center,5.25,sc,.198,.16,Zh+.2,E),V(se.center,sc,4.343,se.south-se.north-.49,se.east-se.west-.19),Be(se.north,se.west-.05,Xn.end.x-1.42),Be(se.north,Xn.end.x+1.42,se.east+.05),an(Xn.end.x,Xn.end.z,Math.PI,Xn.end.open,{id:"sideGalleryNorth",label:Xn.end.label}),Z(92.1,-.07,-74.7,5.32,.14,14.95,xe),He(Hs,se.north,wn.z0-.16),Be(se.north,Hs,se.west-.04),Wn(106.6,-86.86,7.4,4.1);function rc(h,_,{room:S=!1,id:T,label:D}={}){for(let[I,z,G,H,ot]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let lt=_.filter(Ft=>Ft.side===I).sort((Ft,he)=>Ft.axis-he.axis),At=(Ft,he)=>{if(!(he-Ft<.025))if(S){ot==="z"?Tn(Ft,z,he,z):Tn(z,Ft,z,he);let de=ot==="z",ye=(Ft+he)*.5;Z(de?ye:z,3.98,de?z:ye,de?he-Ft:.204,.4,de?.204:he-Ft,R),Z(de?ye:z,4.11,de?z:ye,de?he-Ft:.234,.046,de?.234:he-Ft,le)}else ot==="z"?Be(z,Ft,he):He(z,Ft,he)},Zt=G;for(let Ft of lt){At(Zt,Math.max(G,Ft.axis-1.42)),Zt=Ft.axis+1.42;let he=ot==="z"?Ft.axis:z,de=ot==="z"?z:Ft.axis,ye=I==="n"?Math.PI:I==="s"?0:I==="e"?Math.PI/2:-Math.PI/2;Ft.skip||an(he,de,ye,Ft.open,{id:S?T:T&&`${T}:${I}:${Ft.axis}`,label:Ft.label||D,requires:Ft.requires})}At(Zt,H)}}function af(h){ne.push(...h.arms),ks(h.arms,4.32,.22,R);let _=[...new Set(h.arms.flatMap(G=>[G.x0,G.x1]))].sort((G,H)=>G-H),S=[...new Set(h.arms.flatMap(G=>[G.z0,G.z1]))].sort((G,H)=>G-H),T=(G,H)=>h.arms.some(ot=>G>ot.x0&&G<ot.x1&&H>ot.z0&&H<ot.z1),D=(G,H,ot)=>[0,h.line.length-1].some(lt=>{let[At,Zt]=h.line[lt],[Ft,he]=h.line[lt?lt-1:1];return ot==="z"?Ft===At&&Math.abs(H-Zt)<.6&&Math.abs(G-At)<=h.w:he===Zt&&Math.abs(G-At)<.6&&Math.abs(H-Zt)<=h.w}),I=(G,H,ot)=>{if(D((H+ot)/2,G,"z"))return;let lt=Math.ceil((ot-H)/4.3);for(let At=0;At<lt;At++)Tn(H+(ot-H)*At/lt,G,H+(ot-H)*(At+1)/lt,G)},z=(G,H,ot)=>{if(D(G,(H+ot)/2,"x"))return;let lt=Math.ceil((ot-H)/4.3);for(let At=0;At<lt;At++)Tn(G,H+(ot-H)*At/lt,G,H+(ot-H)*(At+1)/lt)};for(let G of _)for(let H=1;H<S.length;H++){let ot=S[H-1],lt=S[H],At=(ot+lt)/2;T(G-.008,At)!==T(G+.008,At)&&z(G,ot,lt)}for(let G of S)for(let H=1;H<_.length;H++){let ot=_[H-1],lt=_[H],At=(ot+lt)/2;T(At,G-.008)!==T(At,G+.008)&&I(G,ot,lt)}for(let G=1;G<h.line.length;G++){let[H,ot]=h.line[G-1],[lt,At]=h.line[G],Zt=Math.hypot(H-lt,ot-At),Ft=Math.max(1,Math.floor(Zt/1.3));for(let de=0;de<Ft;de++){let ye=(de+.5)/Ft,Bn=H+(lt-H)*ye,rn=ot+(At-ot)*ye;Z(Bn,4.14,rn,H===lt?h.w*2+.12:.17,.14,H===lt?.17:h.w*2+.12,de%3===0?w:A)}Zt>1.4&&V((H+lt)/2,(ot+At)/2,4.192,Zt-.39,h.w*2-.21,H!==lt);let he=Math.max(1,Math.floor(Zt/5.6));for(let de=0;de<he;de++){let ye=(de+.5)/he;Me(H+(lt-H)*ye,ot+(At-ot)*ye,40+G+de)}}}let cf=y("#53624f",o,.83),lf=y("#765354",o,.87),z0=y("#aa865f",o,.91);function Jh(h){let{x:_,z:S,w:T,d:D,kind:I}=h;if(I==="bookWall"){Z(_,1.05,S,T,1.98,.081,R);for(let z of[-1,0,1])Z(_+z*(T*.5-.056),1.01,S,.114,2,D+.06,L);for(let z of[.21,.59,1,1.43,1.89])if(Z(_,z,S,T,.071,D+.16,L),z<1.6)for(let G=0;G<11;G++){let H=_-T*.435+G*T*.086,ot=.165+G*7%5*.021;Z(H,z+.04+ot*.5,S+D*.13,.16+G%4*.025,ot,D*.7,[Xe,J,L,w][(G+Math.round(z*8))%4])}}else if(I==="rack"){Z(_,1.08,S,T,.16,D,R),Z(_,2.01,S,T+.12,.14,D+.1,L);for(let z of[-1,1])Z(_,1.02,S+z*(D-.11)*.5,T,2.03,.12,R);for(let z of[.23,.61,1.05,1.51])Z(_,z,S,T,.072,D,L);for(let z=0;z<8;z++){let G=S-D*.36+z*D*.103;Z(_,.84+z%2*.025,G,T*.68,.32,.115,[Xe,w,L][z%3]),Z(_,1.27+z%3*.035,G,T*.6,.29,.135,[Xe,J,L][z%3])}}else if(I==="chest")Z(_,.33,S,T,.64,D,R),Z(_,.68,S,T+.07,.11,D+.07,L),Z(_,.41,S+D*.52,T*.16,.12,.038,j);else if(I==="bed"){Z(_,.23,S,T,.39,D,R),Z(_,.46,S,T-.19,.2,D-.17,cf),Z(_-.55,.6,S+.03,T*.64,.12,D*.83,lf);for(let z of[-1,1])for(let G of[-1,1])Z(_+z*(T*.5-.07),1.25,S+G*(D*.5-.07),.13,2.5,.13,L);Z(_,2.49,S,T+.13,.14,D+.13,L),Z(_-T*.46,1.49,S,.08,1.81,D-.02,te)}else if(I==="screen"){Z(_,.12,S,T+.2,.19,D+.23,R),Z(_,1.06,S,T,1.65,D,L);for(let z=-1;z<=1;z++)Nt([_+z*T/3,S+D*.55,Math.PI],T/3-.17,1.25,.44,!0)}else{let z=I==="bench"?.46:.76;Z(_,z,S,T+.065,.12,D+.065,L);for(let G of[-1,1])for(let H of[-1,1])Z(_+G*T*.37,z*.48,S+H*D*.34,.13,z*.98,.13,R);I==="table"&&(Z(_+.37,z+.086,S+.04,.73,.041,.33,Xe),Z(_-.67,z+.095,S-.053,.26,.115,.23,et))}}function U0(h){let _=h.bounds,S=(_.x0+_.x1)/2,T=(_.z0+_.z1)/2,D=_.x1-_.x0,I=_.z1-_.z0;rc(_,[h.door],{room:!0,id:h.id,label:h.label}),Z(S,4.28,T,D+.66,.28,I+.51,R),Z(S,4.41,T,D+.98,.16,I+.83,w);for(let z of[-1,1]){let G=(I+1.16)*.5;gt(S,4.93,T+z*G*.48,D+1.36,.19,G+.24,O,0,tt,z*.26,0),Z(S,4.56,T+z*(G+.08),D+1.44,.14,.12,E)}Z(S,5.29,T,D+1.53,.145,.16,E),V(S,T,4.123,D-.57,I-.4,!0);for(let z=_.x0+.95;z<_.x1-.4;z+=1.36)Z(z,4.03,T,.145,.15,I+.3,A);for(let z of[S-D*.23,S+D*.23])Se(z,T,Math.round(z)%31);if(h.style!=="guard"){let z=h.style==="private"||h.style==="reading"?cf:lf;Z(S,.004,T,D*.53,.032,I*.54,z0),Z(S,.018,T,D*.53-.2,.022,I*.54-.2,z)}for(let z of h.furniture)Jh(z)}for(let h of Ch.links)af(h);for(let h of Ch.courts){let _=h.bounds;ne.push(_),pt.push(...h.lawns);for(let S of h.lawns)ce(S,-.045,.106,xe);rc(_,h.gates,{id:h.id});for(let[S,T]of h.lamps)ps(S,T);for(let S of h.rooms)U0(S)}let Fe=Os,$h=y("#564739",a,.91),N0=y("#6d554b",o,.83);function F0(){ne.push(...Fe.arms),ks(Fe.arms,4.33,.231,R);let h=[];for(let I of Fe.arms)h.push({x0:I.x0-11.1,x1:I.x1+11.1,z0:I.z0-9.4,z1:I.z1+9.4});ks(h,-.188,.164,$h),Be(-30.63,120.4,232.3),Be(-10.35,120.4,234),He(234,-81.4,-30.6),He(255.12,-80.4,-30.4),He(120.41,-29.6,-24.8),Be(-41.12,97.32,114.3),Wn(132.03,-33.95,9.12,4.85),Wn(154.7,-34.86,12.5,5.1),Wn(187.14,-34.7,11.8,5),Wn(218.83,-7.42,12.1,4.9),Wn(260.96,-58.63,9.5,4.9),Wn(228.4,-69.3,10.3,5.5);let _=[...new Set(Fe.arms.flatMap(I=>[I.x0,I.x1]))].sort((I,z)=>I-z),S=[...new Set(Fe.arms.flatMap(I=>[I.z0,I.z1]))].sort((I,z)=>I-z),T=(I,z)=>Fe.arms.some(G=>I>G.x0&&I<G.x1&&z>G.z0&&z<G.z1);function D(I,z,G,H){let ot=z-I,lt=(I+z)*.5;if(ot<.015||!H&&Math.abs(G-Fe.line[0][0])<.52&&Math.abs(lt-Fe.line[0][1])<=Fe.w||H&&Math.abs(G-Fe.line.at(-1)[1])<.62&&Math.abs(lt-Fe.line.at(-1)[0])<=Fe.w)return;Z(H?lt:G,.68,H?G:lt,H?ot:.2,1.37,H?.2:ot,_t),Z(H?lt:G,.158,H?G:lt,H?ot:.3,.3,H?.3:ot,$h),Z(H?lt:G,1.376,H?G:lt,H?ot:.33,.12,H?.33:ot,Ht);let At=Math.max(1,Math.ceil(ot/3.62)),Zt=ot/At;for(let Ft=0;Ft<At;Ft++){let he=I+(Ft+.5)*Zt,de=H?he:G,ye=H?G:he;Z(de,.21,ye,.34,.34,.35,ct),Y(de,2.07,ye,.132,3.54,M),Z(de,3.96,ye,.47,.23,.47,N0),Z(de,4.103,ye,.53,.105,.52,w)}Z(H?lt:G,4.09,H?G:lt,H?ot:.24,.23,H?.24:ot,L),Z(H?lt:G,4.263,H?G:lt,H?ot+.07:.52,.112,H?.52:ot+.07,O)}for(let I of _)for(let z=1;z<S.length;z++){let G=S[z-1],H=S[z],ot=(G+H)*.5;T(I-.008,ot)!==T(I+.008,ot)&&D(G,H,I,!1)}for(let I of S)for(let z=1;z<_.length;z++){let G=_[z-1],H=_[z],ot=(G+H)*.5;T(ot,I-.008)!==T(ot,I+.008)&&D(G,H,I,!0)}for(let I=1;I<Fe.line.length;I++){let[z,G]=Fe.line[I-1],[H,ot]=Fe.line[I],lt=Math.hypot(H-z,ot-G),At=Math.max(1,Math.ceil(lt/2.42));for(let Ft=0;Ft<At;Ft++){let he=(Ft+.5)/At,de=z+(H-z)*he,ye=G+(ot-G)*he;Z(de,4.16,ye,z===H?Fe.w*2+.18:.128,.133,z===H?.128:Fe.w*2+.18,Ft%3?A:w)}let Zt=Math.max(1,Math.round(lt/8.1));for(let Ft=0;Ft<Zt;Ft++){let he=(Ft+.5)/Zt;Me(z+(H-z)*he,G+(ot-G)*he,60+I*7+Ft)}}for(let I of Fe.gates.filter(z=>z.id==="cross"||z.id==="screen")){I.axis==="x"?(He(I.x,I.z-Fe.w,I.z-1.42),He(I.x,I.z+1.42,I.z+Fe.w)):(Be(I.z,I.x-Fe.w,I.x-1.42),Be(I.z,I.x+1.42,I.x+Fe.w)),an(I.x,I.z,I.axis==="x"?Math.PI/2:Math.PI,!0);let z=[I.x,I.z,I.axis==="x"?Math.PI/2:Math.PI];dt(z,0,3.94,-.49,1.87,.3,.103,R),dt(z,0,3.78,-.56,1.91,.039,.096,le)}}function O0(){let h=Fe.court,_=Fe.room,S=Fe.gallery,T=Fe.threshold;ne.push(h,S),pt.push(...Fe.lawns);for(let lt of Fe.lawns)ce(lt,-.045,.106,xe);rc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:Fe.courtyardEntry,open:!0},{side:"e",axis:_o.line[0][1],open:!0}]);for(let[lt,At]of Fe.posts)ps(lt,At);for(let lt of[S.x0,S.x1])Tn(lt,S.z0,lt,h.z0,!0);let D=(S.x0+S.x1)*.5,I=S.x1-S.x0,z=(_.z0+h.z0)*.5,G=h.z0-_.z0;Tn(S.x0,_.z0,S.x1,_.z0,!0),Tn(S.x0,_.z0,S.x0,S.z0,!0),Tn(S.x1,_.z0,S.x1,S.z0,!0);for(let lt of Fe.adjacentRooms)Tn(lt.bounds.x1,_.z0,lt.bounds.x1,S.z0,!0);let H=[...Fe.adjacentRooms,{id:"shinRoom",x:T,bounds:_}],ot=S.x0;for(let lt of H){Tn(ot,S.z0,lt.x-1.42,S.z0,!0);let At=lt.id==="shinRoom";an(lt.x,S.z0,0,!1,{id:lt.id,label:At?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),ot=lt.x+1.42}Tn(ot,S.z0,S.x1,S.z0,!0);for(let lt of[_.z0,S.z0,h.z0])Z(D,3.97,lt,I+.075,.43,.186,R),Z(D,4.105,lt,I+.11,.051,.23,A);Z(D,4.28,z,I+.45,.251,G+.43,R);for(let lt of[-1,1])gt(D,4.86,z+lt*G*.26,I+.8,.154,G*.547+.33,O,0,tt,lt*.275,0);Z(D,5.25,z,I+.9,.138,.146,E),V(D,-105.6,4.11,I-.35,2.54,!0);for(let lt of[243.68,249.4,254.48])Me(lt,-105.67,Math.round(lt))}function B0(){let h=_o,_=h.bounds,[S]=h.line.at(-1);af(h),ne.push(_),pt.push(...h.lawns),rc(_,[{side:"s",axis:S,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let I of h.lawns)ce(I,-.045,.106,xe);for(let[I,z]of h.lamps)ps(I,z);for(let[I,z]of h.pillars)xt(I,z,3.54);let T=h.hall;ne.push({x0:T.x-T.w/2,x1:T.x+T.w/2,z0:T.z-T.d/2,z1:T.z+T.d/2});for(let I of[-1,1]){let z=T.z+I*T.d*.47;nn(T.x,z,T.w,!0),Z(T.x,3.82,z,T.w+.32,.13,.2,be),Z(T.x,3.93,z,T.w+.45,.094,.24,w),gt(T.x,4.52,T.z+I*T.d*.245,T.w+.82,.154,T.d*.525,O,0,tt,I*.275,0),Z(T.x,4.1,T.z+I*T.d*.515,T.w+.96,.102,.164,E)}Z(T.x,4.99,T.z,T.w+1,.157,.184,E),Z(T.x,4.16,T.z,T.w,.183,T.d,R),V(T.x,T.z,4.014,T.w-.34,T.d-.26,!0);for(let[I,z]of[[266.04,-128.88],[274.19,-128.88]])Me(I,z,Math.round(I));for(let I of h.benches)Jh({...I,kind:"bench"});Jh({...h.screen,kind:"screen"});for(let[I,z,G,H]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])gt(I,H*.24,z,G,H*.61,G*.74,ct,.72,ja,.18,.24);Wn(265.61,-140.97,7.68,3.89),ce({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,$h)}F0(),O0(),B0(),jt(),M0();let k0=Yt.length,hf=[],V0=Jm({box:Z,block:gt,cyl:Y,meshPaving:Ct,surface:y,stone:a,wood:o,meadowMap:Jt,waterMap:zt,boxG:tt,sphere:Mt,shutGate:an,door:on,streetLamp:Kd,galleryLamp:fe,guardModel:it,red:M,plinth:nt,pavingMat:Kt,scene:i,addGardenPondLife:Dh,fullTrees:hf,rockShape:ja}),Kh=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>y(h,null,1)),G0=new Rs(1,1),uf=N.clone();function Po(h,_,S){kt.push([h,_,S]),Y(h,1.2,_,.115,2.64,uf);for(let T=0;T<6;T++){let D=T*2.39+S,I=h+Math.cos(D)*(.75+.43*s(T+10)),z=_+Math.sin(D)*(.59+.45*s(T+117)),G=2.42+s(T+1)*1.25,H=new K(h,1.66+s(T+35)*.7,_),ot=new K(I,G,z),lt=ot.clone().sub(H),At=new Pe(mt,N);At.position.copy(H.clone().addScaledVector(lt,.5)),At.scale.set(.047,lt.length(),.047),At.quaternion.setFromUnitVectors(new K(0,1,0),lt.normalize()),i.add(At),oe.push(At);for(let Zt=0;Zt<20;Zt++){let Ft=Zt*2.39,he=.22+s(Zt+T*37+S*9)*.58,de=I+Math.sin(Ft)*he,ye=z+Math.cos(Ft)*he,Bn=G+s(Zt+72+T*59)*.62-.29;gt(de,Bn,ye,.22+s(Zt+52)*.28,.16+s(Zt+73)*.2,.26+s(Zt+624)*.16,Kh[(S+T+Zt)%Kh.length],Ft,G0)}}}Po(92.11,-73.72,1),Po(92.04,-79.24,2),Po(5.54,4.9,0),Po(5.67,-3,1);for(let h of[...hn.trees,...Sn.trees,...xn.trees,...en.trees,...$n.trees,...Ch.courts.flatMap(_=>_.trees),...Os.trees,..._o.trees])Po(h.x,h.z,h.variant);for(let[h,_]of[[5.49,-3],[5.54,4.9]])Z(h,-.11,_,1.88,.18,1.63,nt),Z(h,-.016,_,1.6,.07,1.35,J);i.add(new Ma("#b8bfd5","#755641",1.21),new wa("#c4aa8d",.25));let $i=new Ls("#a3bedf",1.08);if($i.position.set(5,12,2),$i.target.position.set(0,0,-3),i.add($i,$i.target),e){$i.castShadow=!0;let h=$i.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,$i.shadow.mapSize.set(1024,1024),$i.shadow.bias=-15e-5,$i.shadow.normalBias=.026,_n.shadowMap.autoUpdate=!1,_n.shadowMap.needsUpdate=!0}let df=new Ls("#ffc284",1.06);df.position.set(-5,5,9),i.add(df);let oc=new Ls("#ebd5af",0);oc.position.set(-5,12,6),i.add(oc);let ff=new Ls("#ffad62",.53);ff.position.set(1,2,-14),i.add(ff);let ac=new Map;for(let h=0;h<Yt.length;h++){let _=Yt[h];_.newGround=h>=k0;let S=_.newGround?Math.floor(_.x/68)+","+Math.floor(_.z/68):"original",T=_.g.id+"-"+_.m.id+"-"+S;ac.has(T)||ac.set(T,[]),ac.get(T).push(_)}let Lo=new pn;for(let h of ac.values()){let _=new Yr(h[0].g,h[0].m,h.length);h.forEach((S,T)=>{Lo.position.set(S.x,S.y,S.z),Lo.rotation.set(S.rx,S.rot,S.rz,h[0].newGround?"YXZ":"XYZ"),Lo.scale.set(S.w,S.h,S.d),Lo.updateMatrix(),_.setMatrixAt(T,Lo.matrix)}),_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),i.add(_),e&&(_.castShadow=_.material!==st&&_.material!==Bt&&_.material!==Kt,_.receiveShadow=!0),(Kh.includes(_.material)||_.material===uf)&&ie.push(_)}let jh=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ze,h.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy());let _=new xi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:cn,toneMapped:!1});for(let[S,T,D]of kt){let I=3.63+D%3*.22,z=h.image.width/h.image.height,G=new Pe(ht,_);G.position.set(S,I*.5-.045,T),G.scale.set(I*z*(D%2?-1:1),I,1),i.add(G),jh.push(G)}for(let[S,T,D,I]of hf){let z=new Pe(ht,_);z.position.set(S,D*.5-.053,T),z.scale.set(D*(h.image.width/h.image.height)*(I%2?-1:1),D,1),i.add(z),jh.push(z)}for(let S of[...ie,...oe])S.visible=!1;m()},void 0,()=>{}),bt(),i.updateMatrixWorld(!0);let{x:pe,z:ue,yaw:yn}=Wa.route.spawn,Do=-.037,Ws=!1,zo=0,Uo=0,No=0,Bi=null,Er=null,Qh=!1,pf=0,Fo=window.PTASHKA_PROGRESS,ei=new URLSearchParams(location.search),tu=Fo?.read(),cc=ei.get("preview")==="patrol"||ei.get("preview")==="ring"||ei.get("preview")==="umen"||ei.get("preview")==="ladies"||ei.get("preview")==="service";if(cc&&(pe=208,ue=-394.5,yn=0),ei.get("preview")==="ring"&&(pe=20,ue=491,yn=Math.PI),ei.get("preview")==="umen"&&(pe=162,ue=567,yn=0),ei.get("preview")==="ladies"&&(pe=292,ue=-138,yn=0),ei.get("preview")==="service"&&(yn=Math.PI,pe=-111.5,ue=121),!cc&&ei.get("start")==="umen"&&(pe=162,ue=514,yn=0),!cc&&ei.get("from")!=="cabinet"&&(ei.get("resume")==="1"||tu?.active==="walk")){let h=tu?.walk,_=!!h&&(h.layer==="wall"||h.layer==null&&bm(h.x,h.z))&&hs(h.x,h.z)!==null,S=h&&(r0(h)||(yo(h.x,h.z,_)?h:Cm(Ce.ladies,h,(T,D)=>yo(T,D,!1))??Dm(Ce.service,h,(T,D)=>yo(T,D,!1))??d0(h.x,h.z,qt)));S&&yo(S.x,S.z,S===h&&_)&&(pe=S.x,ue=S.z,Ws=S===h&&_,yn=S.yaw??h.yaw,Do=Math.max(-.62,Math.min(.59,S.pitch??h.pitch)))}let lc=!1,hc=0,mf="";function Tr(h=!1){if(cc)return;let _={x:+pe.toFixed(5),z:+ue.toFixed(5),yaw:+Math.atan2(Math.sin(yn),Math.cos(yn)).toFixed(5),pitch:+Do.toFixed(5),layer:Ws?"wall":"ground",label:bn("place").textContent},S=JSON.stringify(_);!h&&(!lc||mf===S)||Fo?.save("walk",_,{claim:h})&&(mf=S,lc=!0)}function eu(h){for(let _ of hi)_.access=l0(_.gate,h)}eu(tu),addEventListener("storage",h=>{(h.key===Fo?.key||h.key===null)&&eu(Fo?.read())}),addEventListener("pageshow",()=>eu(Fo?.read())),b(pe,ue,0,!0),ci.dataset.doorLayout=JSON.stringify(hi.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let H0=1.67,Ei=new Set,nu=new Gt,gs=new Gt,Ar=new Gt,gf=new Gt,iu=()=>bn("controls").classList.add("faded"),W0=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function xf(){Qh&&(Tr(),location.assign(Wa.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Tr()),addEventListener("keydown",h=>{vr.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&xf(),W0.includes(h.code)&&(h.preventDefault(),Ei.add(h.code),iu()))}),addEventListener("keyup",h=>Ei.delete(h.code));let uc=()=>{Ei.clear(),Ar.set(0,0),Bi=null,Er=null,zo=Uo=0,li.style.setProperty("--jx","0px"),li.style.setProperty("--jy","0px"),ds.classList.remove("grabbing")};addEventListener("blur",()=>{Tr(),uc()}),document.addEventListener("visibilitychange",()=>{No=0,document.hidden&&(Tr(),uc())}),ds.addEventListener("pointerdown",h=>{h.button!==0||Bi||(Bi={id:h.pointerId,x:h.clientX,y:h.clientY},ds.setPointerCapture(h.pointerId),ds.classList.add("grabbing"),iu())}),ds.addEventListener("pointermove",h=>{Bi?.id===h.pointerId&&(yn-=(h.clientX-Bi.x)*.0046,Do=Math.max(-.62,Math.min(.59,Do-(h.clientY-Bi.y)*.00385)),Bi.x=h.clientX,Bi.y=h.clientY)});let X0=h=>{Bi?.id===h.pointerId&&(Bi=null,ds.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])ds.addEventListener(h,X0);function _f(h){let _=li.getBoundingClientRect(),S=_.width*.335,T=(h.clientX-(_.left+_.width*.5))/S,D=(h.clientY-(_.top+_.height*.5))/S,I=Math.hypot(T,D);I>1&&(T/=I,D/=I);let z=.13,G=Math.min(1,I);if(G<z)zo=Uo=0;else{let H=(G-z)/(G*(1-z));zo=T*H,Uo=D*H}li.style.setProperty("--jx",T*S+"px"),li.style.setProperty("--jy",D*S+"px")}li.addEventListener("pointerdown",h=>{Er===null&&(Er=h.pointerId,li.setPointerCapture(h.pointerId),_f(h),iu())}),li.addEventListener("pointermove",h=>{Er===h.pointerId&&_f(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])li.addEventListener(h,_=>{Er===_.pointerId&&(Er=null,zo=Uo=0,li.style.setProperty("--jx","0px"),li.style.setProperty("--jy","0px"))});_0.onclick=xf,bn("help").onclick=()=>{uc(),vr.showModal()},bn("close").onclick=()=>vr.close(),vr.addEventListener("click",h=>{h.target===vr&&vr.close()});let su="",Ki=null;function yf(){let h=Wa.portals.cabinetDoor;Qh=Math.hypot(pe-h.at[0],ue-h.at[2])<2.1&&(Math.cos(yn)<-.22||ue>8.38);let S=Ha(pe,ue)||Rh(pe,ue)||(pe>89.21?Th(pe,ue):null)||(pe>64.38?Eh(pe,ue):null)||(ue<-44.28?wh(pe,ue):null)||(ue<-24.62?bh(pe,ue):null)||(pe>34.54?Sh(pe,ue):null),T=S||(pe>10.23?qd(pe,ue):null),D=Math.abs(pe)<2.06&&ue>=-15.15&&ue<=9.44||pe>=-2.05&&pe<=10.25&&ue>=-15.05&&ue<=-10.95;Ki=!T&&!D?Mh(pe,ue,!1,Ws):null,Ki&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,oc.intensity=.84):!Ki&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,oc.intensity=0);let I=Ki?.id||(Os.labels[S?.id]||Wd[S?.id]?S.id:S?.id==="sideGallery"?"sideGallery":S?.id==="eastGardenPassage"?"eastGardenPassage":S?.id==="eastGarden"?S.surface==="bridge"?"eastGardenBridge":"eastGarden":S?.id==="gardenPassage"?"gardenPassage":S?.id==="gardenPavilion"?"gardenPavilion":S?.id==="garden"?"garden":S?.id==="northPassage"?"northPassage":S?.id==="privateCourt"?"privateCourt":S?.id==="eastPassage"?"eastPassage":S?.id==="residence"?"residence":T?.surface==="bridge"?"bridge":T?.surface==="grass"?"lawn":T?"courtyard":pe>8.04?"gate":pe>1.92||ue<-10.9?"turn":ue>6.1?"cabinet":"gallery");su!==I&&(su=I,bn("place").textContent=Ki?.label||{...Os.labels,...Wd,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[su]),_0.hidden=!Qh;let z=hi.filter(H=>H.access==="open"?Lh(pe,ue,H.gate,H.waiting).near:Math.hypot(pe-H.gate.x,ue-H.gate.z)<2.1).sort((H,ot)=>Math.hypot(pe-H.gate.x,ue-H.gate.z)-Math.hypot(pe-ot.gate.x,ue-ot.gate.z))[0],G=I==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":z?z.gate.label+(z.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":z.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":z.access==="portal"?"":z.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):I==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":I==="courtyard"&&pe>33.37&&Math.abs(ue-So.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":I==="privateCourt"&&ue<-43&&Math.abs(pe-Sr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":I==="garden"&&ue<-70.3&&Math.abs(pe-br.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":I==="eastGarden"&&pe>88.1&&Math.abs(ue-wi.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":I==="sideGallery"&&ue<Xn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":I==="residence"&&ue<-23.45&&Math.abs(pe-Co)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":I==="residence"&&pe>60.1&&Math.abs(ue-wo.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":I==="courtyard"&&ue>-5.68&&Math.abs(pe-Mr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";ci.dataset.surface=Ki?.surface||T?.surface||"stone",ci.dataset.district=Ki?.id||(I==="eastGardenBridge"?I:S?.id||""),ci.dataset.groundsZone=Ki?.zone||"",ci.dataset.groundsLabel=Ki?.label||"",ci.dataset.routeDoors=JSON.stringify(hi.map(H=>[H.gate.id,+H.open.toFixed(3),H.guards.length,H.access])),G!==Yd.textContent&&(Yd.textContent=G,Yd.hidden=!G)}function vf(h){if(requestAnimationFrame(vf),document.hidden){No=0;return}let _=No?Math.min((h-No)/1e3,.12):0;if(No=h,!vr.open){yn+=(Number(Ei.has("ArrowLeft"))-Number(Ei.has("ArrowRight")))*_*1.68;let T=Number(Ei.has("KeyW")||Ei.has("ArrowUp"))-Number(Ei.has("KeyS")||Ei.has("ArrowDown"))-Uo,D=Number(Ei.has("KeyD"))-Number(Ei.has("KeyA"))+zo;gs.set(D,T),gs.lengthSq()>1&&gs.normalize(),nu.set(-Math.sin(yn),-Math.cos(yn)),gf.set(nu.x*gs.y+Math.cos(yn)*gs.x,nu.y*gs.y-Math.sin(yn)*gs.x).multiplyScalar(3),b(pe,ue,_);let I=Math.max(1,Math.ceil(_/.016)),z=_/I,G=1-Math.exp(-z/(gs.lengthSq()>.001?.085:.05));for(let H=0;H<I;H++){Ar.lerp(gf,G),Ar.lengthSq()<2e-5&&Ar.set(0,0);let[ot,lt,At]=c0(pe,ue,Ar.x*z,Ar.y*z,k,Ws);pe=ot,ue=lt,Ws=At}if(t.position.set(pe,H0+a0(pe,ue,Ws),ue),t.rotation.set(Do,yn,0,"YXZ"),h>pf)if(pf=h+90,yf(),ci.dataset.position=[pe,ue,yn].map(H=>H.toFixed(3)).join(","),ci.dataset.eyeHeight=t.position.y.toFixed(3),ci.dataset.walkLayer=Ws?"wall":"ground",!lc&&hc===0){if(Tr(!0),hc=h+800,lc&&ei.get("from")==="cabinet"){let H=new URL(location.href);H.searchParams.delete("from"),history.replaceState(null,"",H)}}else h>=hc&&(hc=h+800,Tr())}for(let T of jh)T.rotation.y=Math.atan2(t.position.x-T.position.x,t.position.z-T.position.z);for(let[T,D,I]of Et){let z=zh?0:Math.sin(h*.0029+D)*.01+Math.sin(h*.0057+D)*.005;I?(T.quaternion.copy(t.quaternion),T.material.opacity=.24+z):T.material.emissiveIntensity=1.75+z}let S=zh?null:h;_e(S),T0(S,pe,ue),I0(S,pe,ue);for(let T of V0)T(S,pe,ue);zh||(zt.offset.x=h*7e-6%1,zt.offset.y=h*11e-6%1),_n.render(i,t)}ds.addEventListener("webglcontextlost",h=>{h.preventDefault(),uc(),bn("unsupported").hidden=!1},{once:!0}),yf(),requestAnimationFrame(vf)}})();
