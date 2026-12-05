(()=>{var vc=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),yc=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,hg={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Pd(i,t){let e=i.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let n=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=vc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};n.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return n}function Ld(i,t,e){let n=i.find(s=>yc(s.b,t,e));return n?n.h0+(n.h1-n.h0)*(e-n.b.z0)/(n.b.z1-n.b.z0):null}function zd(i,t,e){let n=i.find(r=>yc(r.b,t,e,.22));if(!n)return null;let{b:s}=n;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+n.zone,zone:n.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Dd(i,t,e,n){let s=hg[i];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:f,lanterns:g,keypoints:m}=e,x=(t.x0+t.x1)*.5,v=(t.z0+t.z1)*.5,p=t.z1-t.z0,d=t.x1-t.x0,T=t.z0+p*.615,M=t.z0+p*.49;n.ritual.push({id:i,b:t,x,z:v,split:T,...s}),c(i+":principal",vc(x-d*.305,t.z0+4.4,x+d*.305,t.z0+Math.min(18,p*.252)),"royal","s",!0);for(let O of[-1,1]){let R=x+O*d*.31,P=x+O*d*.4;if(c(i+":wing:"+O,vc(R-3.1,t.z1-p*.24,R+3.1,t.z1-3.4),"ritual","n",!1),r([[P,t.z0+p*.41],[P,t.z1-11.2]],1.73,"ceremony",!0),r([[P,M],[x,M]],1.38,"ceremony"),g.push([x+O*5.1,T+3.46],[x+O*5.1,T-5.3]),i!=="ancestral"){let F=x+O*d*.215;l(vc(F-4.1,M-5.2,F+4.1,M+3.1),0),s.garden==="pine"?u.push({x:F+.12,z:M-2.7,s:.92}):f.push({x:F+.21,z:M-1.6,r:1.55,h:1.33})}else{let F={x:x+O*6.6,z:M-2.4,r:.66};n.ritualObjects.push({...F,kind:"bronze"})}}{let O=i==="ancestral"?Math.max(x-d*.36,291.5):x-d*.36;o(t.x0,T,t.x1,T,[{at:x,half:1.43},{at:O,half:1.43},{at:x+d*.36,half:1.43}],2.24,.46);for(let[R,P]of[[x,"axis"],[O,"west"],[x+d*.36,"east"]])a(i+":inner:"+P,s.back,R,T,"z",1,!1)}r([[x,t.z0+p*.274],[x,t.z1]],2.62,"ceremony");let S=t.z1-Math.min(11,p*.25);return r([[t.x0,S],[x,S],[t.x1,S]],1.46,"ceremony"),m.push({id:i+":ritual-front",x,z:T+7},{id:i+":ritual-back",x,z:M-3.1}),!0}function Ud(i,t,e){let n=i.find(s=>yc(s.b,t,e));return n?{id:n.id+(e<n.split?":inner":":forecourt"),zone:n.id,label:e<n.split?n.back:n.front}:null}function Nd(i,t,e){if(!t||!i.some(n=>yc(n.b,t.x,t.z)))return null;for(let n=.25;n<13;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sl="177";var hp=0,ef=1,up=2;var nf=1,bl=2,Xi=3,rs=0,Gn=1,on=2,cs=0,nr=1,ao=2,sf=3,rf=4,fp=5,Cs=100,dp=101,pp=102,mp=103,gp=104,xp=200,_p=201,vp=202,yp=203,Wc=204,Xc=205,Mp=206,Sp=207,bp=208,wp=209,Ep=210,Tp=211,Ap=212,Cp=213,Rp=214,wl=0,El=1,Tl=2,ir=3,Al=4,Cl=5,Rl=6,Il=7,of=0,Ip=1,Pp=2,ls=0,Lp=1,zp=2,Dp=3,Pl=4,Up=5,Np=6,Fp=7;var af=300,ur=301,fr=302,co=303,Ll=304,Ra=306,mi=1e3,As=1001,qc=1002,$n=1003,Op=1004;var Ia=1005;var Pi=1006,zl=1007;var qi=1008;var Di=1009,cf=1010,lf=1011,lo=1012,Dl=1013,Ns=1014,Ui=1015,ho=1016,Ul=1017,Nl=1018,uo=1020,hf=35902,uf=1021,ff=1022,_i=1023,Kr=1026,fo=1027,Fl=1028,Ol=1029,df=1030,Bl=1031;var kl=1033,Pa=33776,La=33777,za=33778,Da=33779,Vl=35840,Gl=35841,Hl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37808,Jl=37809,$l=37810,Kl=37811,jl=37812,Ql=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,Ua=36492,ch=36494,lh=36495,pf=36283,hh=36284,uh=36285,fh=36286;var Qo=2300,Yc=2301,Hc=2302,Hu=2400,Wu=2401,Xu=2402;var Bp=3200,kp=3201;var mf=0,Vp=1,hs="",Ve="srgb",sr="srgb-linear",ta="linear",ke="srgb";var er=7680;var qu=519,Gp=512,Hp=513,Wp=514,gf=515,Xp=516,qp=517,Yp=518,Zp=519,Yu=35044;var xf="300 es",Vi=2e3,ea=2001;var os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mu=Math.PI/180,Zc=180/Math.PI;function po(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function ug(i,t){return(i%t+t)%t}function gu(i,t,e){return(1-e)*i+e*t}function Go(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},as=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],g=r[o+0],m=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=g,t[e+1]=m,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==g||l!==m||u!==x){let p=1-a,d=c*g+l*m+u*x+f*v,T=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let O=Math.sqrt(M),R=Math.atan2(O,d*T);p=Math.sin(p*R)/O,a=Math.sin(a*R)/O}let S=a*T;if(c=c*p+g*S,l=l*p+m*S,u=u*p+x*S,f=f*p+v*S,p===1-a){let O=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=O,l*=O,u*=O,f*=O}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],g=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+u*f+c*m-l*g,t[e+1]=c*x+u*g+l*f-a*m,t[e+2]=l*x+u*m+a*g-c*f,t[e+3]=u*x-a*f-c*g-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),g=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*f+l*m*x,this._y=l*m*f-g*u*x,this._z=l*u*x+g*m*f,this._w=l*u*f-g*m*x;break;case"YXZ":this._x=g*u*f+l*m*x,this._y=l*m*f-g*u*x,this._z=l*u*x-g*m*f,this._w=l*u*f+g*m*x;break;case"ZXY":this._x=g*u*f-l*m*x,this._y=l*m*f+g*u*x,this._z=l*u*x+g*m*f,this._w=l*u*f-g*m*x;break;case"ZYX":this._x=g*u*f-l*m*x,this._y=l*m*f+g*u*x,this._z=l*u*x-g*m*f,this._w=l*u*f+g*m*x;break;case"YZX":this._x=g*u*f+l*m*x,this._y=l*m*f+g*u*x,this._z=l*u*x-g*m*f,this._w=l*u*f-g*m*x;break;case"XZY":this._x=g*u*f-l*m*x,this._y=l*m*f-g*u*x,this._z=l*u*x+g*m*f,this._w=l*u*f+g*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],g=n+a+f;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*f+this._w*g,this._x=n*f+this._x*g,this._y=s*f+this._y*g,this._z=r*f+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new K,Fd=new as,be=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],g=n[2],m=n[5],x=n[8],v=s[0],p=s[3],d=s[6],T=s[1],M=s[4],S=s[7],O=s[2],R=s[5],P=s[8];return r[0]=o*v+a*T+c*O,r[3]=o*p+a*M+c*R,r[6]=o*d+a*S+c*P,r[1]=l*v+u*T+f*O,r[4]=l*p+u*M+f*R,r[7]=l*d+u*S+f*P,r[2]=g*v+m*T+x*O,r[5]=g*p+m*M+x*R,r[8]=g*d+m*S+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,g=a*c-u*r,m=l*r-o*c,x=e*f+n*g+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=g*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_u.makeScale(t,e)),this}rotate(t){return this.premultiply(_u.makeRotation(-t)),this}translate(t,e){return this.premultiply(_u.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_u=new be;function _f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=jr("canvas");return i.style.display="block",i}var Od={};function rr(i){i in Od||(Od[i]=!0,console.warn(i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Bd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?ta:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Bd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var Ne=fg();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=jr("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vu(s[o].image)):r.push(vu(s[o]))}else r=vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pg=0,yu=new K,Ln=class i extends os{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=As,s=As,r=Pi,o=qi,a=_i,c=Di,l=i.DEFAULT_ANISOTROPY,u=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=po(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case As:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case As:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=af;Ln.DEFAULT_ANISOTROPY=1;var Be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],g=c[1],m=c[5],x=c[9],v=c[2],p=c[6],d=c[10];if(Math.abs(u-g)<.01&&Math.abs(f-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(m+1)/2,O=(d+1)/2,R=(u+g)/4,P=(f+v)/4,F=(x+p)/4;return M>S&&M>O?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=P/n):S>O?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=F/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=P/r,s=F/r),this.set(n,s,r,e),this}let T=Math.sqrt((p-x)*(p-x)+(f-v)*(f-v)+(g-u)*(g-u));return Math.abs(T)<.001&&(T=1),this.x=(p-x)/T,this.y=(f-v)/T,this.z=(g-u)/T,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ln(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends $c{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kc=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(t.matrixWorld),this.union(Mc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ho),Sc.subVectors(this.max,Ho),Fr.subVectors(t.a,Ho),Or.subVectors(t.b,Ho),Br.subVectors(t.c,Ho),ys.subVectors(Or,Fr),Ms.subVectors(Br,Or),Ks.subVectors(Fr,Br);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Ks.z,Ks.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Ks.z,0,-Ks.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Ks.y,Ks.x,0];return!Mu(e,Fr,Or,Br,Sc)||(e=[1,0,0,0,1,0,0,0,1],!Mu(e,Fr,Or,Br,Sc))?!1:(bc.crossVectors(ys,Ms),e=[bc.x,bc.y,bc.z],Mu(e,Fr,Or,Br,Sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new K,new K,new K,new K,new K,new K,new K,new K],Ci=new K,Mc=new Hi,Fr=new K,Or=new K,Br=new K,ys=new K,Ms=new K,Ks=new K,Ho=new K,Sc=new K,bc=new K,js=new K;function Mu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),c=t.dot(js),l=e.dot(js),u=n.dot(js);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var mg=new Hi,Wo=new K,Su=new K,Rs=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wo.subVectors(t,this.center);let e=Wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Su.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wo.copy(t.center).add(Su)),this.expandByPoint(Wo.copy(t.center).sub(Su))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ts=new K,bu=new K,wc=new K,Ss=new K,wu=new K,Ec=new K,Eu=new K,jc=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bu.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Ss.copy(this.origin).sub(bu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wc),a=Ss.dot(this.direction),c=-Ss.dot(wc),l=Ss.lengthSq(),u=Math.abs(1-o*o),f,g,m,x;if(u>0)if(f=o*c-a,g=o*a-c,x=r*u,f>=0)if(g>=-x)if(g<=x){let v=1/u;f*=v,g*=v,m=f*(f+o*g+2*a)+g*(o*f+g+2*c)+l}else g=r,f=Math.max(0,-(o*g+a)),m=-f*f+g*(g+2*c)+l;else g=-r,f=Math.max(0,-(o*g+a)),m=-f*f+g*(g+2*c)+l;else g<=-x?(f=Math.max(0,-(-o*r+a)),g=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+g*(g+2*c)+l):g<=x?(f=0,g=Math.min(Math.max(-r,-c),r),m=g*(g+2*c)+l):(f=Math.max(0,-(o*r+a)),g=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+g*(g+2*c)+l);else g=o>0?-r:r,f=Math.max(0,-(o*g+a)),m=-f*f+g*(g+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(bu).addScaledVector(wc,g),m}intersectSphere(t,e){ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return l>=0?(n=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(n=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-g.z)*f,c=(t.max.z-g.z)*f):(a=(t.max.z-g.z)*f,c=(t.min.z-g.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){wu.subVectors(e,t),Ec.subVectors(n,t),Eu.crossVectors(wu,Ec);let o=this.direction.dot(Eu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ss.subVectors(this.origin,t);let c=a*this.direction.dot(Ec.crossVectors(Ss,Ec));if(c<0)return null;let l=a*this.direction.dot(wu.cross(Ss));if(l<0||c+l>o)return null;let u=-a*Ss.dot(Eu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class i{constructor(t,e,n,s,r,o,a,c,l,u,f,g,m,x,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,f,g,m,x,v,p)}set(t,e,n,s,r,o,a,c,l,u,f,g,m,x,v,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=g,d[3]=m,d[7]=x,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/kr.setFromMatrixColumn(t,0).length(),r=1/kr.setFromMatrixColumn(t,1).length(),o=1/kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=o*u,m=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=g-v*l,e[9]=-a*c,e[2]=v-g*l,e[6]=x+m*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,m=c*f,x=l*u,v=l*f;e[0]=g+v*a,e[4]=x*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=m*a-x,e[6]=v+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,m=c*f,x=l*u,v=l*f;e[0]=g-v*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*u,e[9]=v-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,m=o*f,x=a*u,v=a*f;e[0]=c*u,e[4]=x*l-m,e[8]=g*l+v,e[1]=c*f,e[5]=v*l+g,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,m=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=v-g*f,e[8]=x*f+m,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*f+x,e[10]=g-v*f}else if(t.order==="XZY"){let g=o*c,m=o*l,x=a*c,v=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=g*f+v,e[5]=o*u,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*u,e[10]=v*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gg,t,xg)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),bs.crossVectors(n,ii),bs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),bs.crossVectors(n,ii)),bs.normalize(),Tc.crossVectors(ii,bs),s[0]=bs.x,s[4]=Tc.x,s[8]=ii.x,s[1]=bs.y,s[5]=Tc.y,s[9]=ii.y,s[2]=bs.z,s[6]=Tc.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],g=n[9],m=n[13],x=n[2],v=n[6],p=n[10],d=n[14],T=n[3],M=n[7],S=n[11],O=n[15],R=s[0],P=s[4],F=s[8],C=s[12],w=s[1],G=s[5],J=s[9],X=s[13],et=s[2],ft=s[6],st=s[10],yt=s[14],ot=s[3],xt=s[7],Ct=s[11],Pt=s[15];return r[0]=o*R+a*w+c*et+l*ot,r[4]=o*P+a*G+c*ft+l*xt,r[8]=o*F+a*J+c*st+l*Ct,r[12]=o*C+a*X+c*yt+l*Pt,r[1]=u*R+f*w+g*et+m*ot,r[5]=u*P+f*G+g*ft+m*xt,r[9]=u*F+f*J+g*st+m*Ct,r[13]=u*C+f*X+g*yt+m*Pt,r[2]=x*R+v*w+p*et+d*ot,r[6]=x*P+v*G+p*ft+d*xt,r[10]=x*F+v*J+p*st+d*Ct,r[14]=x*C+v*X+p*yt+d*Pt,r[3]=T*R+M*w+S*et+O*ot,r[7]=T*P+M*G+S*ft+O*xt,r[11]=T*F+M*J+S*st+O*Ct,r[15]=T*C+M*X+S*yt+O*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],g=t[10],m=t[14],x=t[3],v=t[7],p=t[11],d=t[15];return x*(+r*c*f-s*l*f-r*a*g+n*l*g+s*a*m-n*c*m)+v*(+e*c*m-e*l*g+r*o*g-s*o*m+s*l*u-r*c*u)+p*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+d*(-s*a*u-e*c*f+e*a*g+s*o*f-n*o*g+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],g=t[10],m=t[11],x=t[12],v=t[13],p=t[14],d=t[15],T=f*p*l-v*g*l+v*c*m-a*p*m-f*c*d+a*g*d,M=x*g*l-u*p*l-x*c*m+o*p*m+u*c*d-o*g*d,S=u*v*l-x*f*l+x*a*m-o*v*m-u*a*d+o*f*d,O=x*f*c-u*v*c-x*a*g+o*v*g+u*a*p-o*f*p,R=e*T+n*M+s*S+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=T*P,t[1]=(v*g*r-f*p*r-v*s*m+n*p*m+f*s*d-n*g*d)*P,t[2]=(a*p*r-v*c*r+v*s*l-n*p*l-a*s*d+n*c*d)*P,t[3]=(f*c*r-a*g*r-f*s*l+n*g*l+a*s*m-n*c*m)*P,t[4]=M*P,t[5]=(u*p*r-x*g*r+x*s*m-e*p*m-u*s*d+e*g*d)*P,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*d-e*c*d)*P,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*m+e*c*m)*P,t[8]=S*P,t[9]=(x*f*r-u*v*r-x*n*m+e*v*m+u*n*d-e*f*d)*P,t[10]=(o*v*r-x*a*r+x*n*l-e*v*l-o*n*d+e*a*d)*P,t[11]=(u*a*r-o*f*r-u*n*l+e*f*l+o*n*m-e*a*m)*P,t[12]=O*P,t[13]=(u*v*s-x*f*s+x*n*g-e*v*g-u*n*p+e*f*p)*P,t[14]=(x*a*s-o*v*s-x*n*c+e*v*c+o*n*p-e*a*p)*P,t[15]=(o*f*s-u*a*s+u*n*c-e*f*c-o*n*g+e*a*g)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,g=r*l,m=r*u,x=r*f,v=o*u,p=o*f,d=a*f,T=c*l,M=c*u,S=c*f,O=n.x,R=n.y,P=n.z;return s[0]=(1-(v+d))*O,s[1]=(m+S)*O,s[2]=(x-M)*O,s[3]=0,s[4]=(m-S)*R,s[5]=(1-(g+d))*R,s[6]=(p+T)*R,s[7]=0,s[8]=(x+M)*P,s[9]=(p-T)*P,s[10]=(1-(g+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),a=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let l=1/r,u=1/o,f=1/a;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vi){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),g=(n+s)/(n-s),m,x;if(a===Vi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ea)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vi){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(o-r),g=(e+t)*l,m=(n+s)*u,x,v;if(a===Vi)x=(o+r)*f,v=-2*f;else if(a===ea)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},kr=new K,Ri=new We,gg=new K(0,0,0),xg=new K(1,1,1),bs=new K,Tc=new K,ii=new K,Vd=new We,Gd=new as,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],g=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_g=0,Hd=new K,Vr=new as,es=new We,Ac=new K,Xo=new K,vg=new K,yg=new as,Wd=new K(1,0,0),Xd=new K(0,1,0),qd=new K(0,0,1),Yd={type:"added"},Mg={type:"removed"},Gr={type:"childadded",child:null},Tu={type:"childremoved",child:null},pn=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Li,n=new as,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new be}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis(Xd,t)}rotateZ(t){return this.rotateOnAxis(qd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis(Xd,t)}translateZ(t){return this.translateOnAxis(qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ac.copy(t):Ac.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Xo,Ac,this.up):es.lookAt(Ac,Xo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(es),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg),Tu.child=t,this.dispatchEvent(Tu),Tu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yd),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,t,vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),g=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pn.DEFAULT_UP=new K(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new K,ns=new K,Au=new K,is=new K,Hr=new K,Wr=new K,Zd=new K,Cu=new K,Ru=new K,Iu=new K,Pu=new Be,Lu=new Be,zu=new Be,Ts=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),ns.subVectors(n,e),Au.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(ns),c=Ii.dot(Au),l=ns.dot(ns),u=ns.dot(Au),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let g=1/f,m=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pu.setScalar(0),Lu.setScalar(0),zu.setScalar(0),Pu.fromBufferAttribute(t,e),Lu.fromBufferAttribute(t,n),zu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pu,r.x),o.addScaledVector(Lu,r.y),o.addScaledVector(zu,r.z),o}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),ns.subVectors(t,e),Ii.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ii.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,n),Wr.subVectors(r,n),Cu.subVectors(t,n);let c=Hr.dot(Cu),l=Wr.dot(Cu);if(c<=0&&l<=0)return e.copy(n);Ru.subVectors(t,s);let u=Hr.dot(Ru),f=Wr.dot(Ru);if(u>=0&&f<=u)return e.copy(s);let g=c*f-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Hr,o);Iu.subVectors(t,r);let m=Hr.dot(Iu),x=Wr.dot(Iu);if(x>=0&&m<=x)return e.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Wr,a);let p=u*x-m*f;if(p<=0&&f-u>=0&&m-x>=0)return Zd.subVectors(r,s),a=(f-u)/(f-u+(m-x)),e.copy(s).addScaledVector(Zd,a);let d=1/(p+v+g);return o=v*d,a=g*d,e.copy(n).addScaledVector(Hr,o).addScaledVector(Wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Cc={h:0,s:0,l:0};function Du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=ug(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Du(o,r,t+1/3),this.g=Du(o,r,t),this.b=Du(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Qp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Ne.workingToColorSpace(In.copy(this),t),Math.round(Ae(In.r*255,0,255))*65536+Math.round(Ae(In.g*255,0,255))*256+Math.round(Ae(In.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Ve){Ne.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Cc);let n=gu(ws.h,Cc.h,e),s=gu(ws.s,Cc.s,e),r=gu(ws.l,Cc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new de;de.NAMES=Qp;var Sg=0,Is=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=po(),this.name="",this.type="Material",this.blending=nr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==rs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Xc&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gi=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fn=new K,Rc=new Gt,bg=0,Jn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yu,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rc.fromBufferAttribute(this,e),Rc.applyMatrix3(t),this.setXY(e,Rc.x,Rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Go(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Go(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Go(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Go(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Go(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array),s=Zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Zn(e,this.array),n=Zn(n,this.array),s=Zn(s,this.array),r=Zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yu&&(t.usage=this.usage),t}};var sa=class extends Jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ra=class extends Jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wg=0,pi=new We,Uu=new pn,Xr=new K,si=new Hi,qo=new Hi,yn=new K,qe=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?ra:sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return Uu.lookAt(t),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(si.min,qo.min),si.expandByPoint(yn),yn.addVectors(si.max,qo.max),si.expandByPoint(yn)):(si.expandByPoint(qo.min),si.expandByPoint(qo.max))}si.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)yn.fromBufferAttribute(a,l),c&&(Xr.fromBufferAttribute(t,l),yn.add(Xr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new K,c[F]=new K;let l=new K,u=new K,f=new K,g=new Gt,m=new Gt,x=new Gt,v=new K,p=new K;function d(F,C,w){l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,w),g.fromBufferAttribute(r,F),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,w),u.sub(l),f.sub(l),m.sub(g),x.sub(g);let G=1/(m.x*x.y-x.x*m.y);isFinite(G)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(G),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(G),a[F].add(v),a[C].add(v),a[w].add(v),c[F].add(p),c[C].add(p),c[w].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let F=0,C=T.length;F<C;++F){let w=T[F],G=w.start,J=w.count;for(let X=G,et=G+J;X<et;X+=3)d(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new K,S=new K,O=new K,R=new K;function P(F){O.fromBufferAttribute(s,F),R.copy(O);let C=a[F];M.copy(C),M.sub(O.multiplyScalar(O.dot(C))).normalize(),S.crossVectors(R,C);let G=S.dot(c[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,G)}for(let F=0,C=T.length;F<C;++F){let w=T[F],G=w.start,J=w.count;for(let X=G,et=G+J;X<et;X+=3)P(t.getX(X+0)),P(t.getX(X+1)),P(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,m=n.count;g<m;g++)n.setXYZ(g,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,u=new K,f=new K;if(t)for(let g=0,m=t.count;g<m;g+=3){let x=t.getX(g+0),v=t.getX(g+1),p=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let g=0,m=e.count;g<m;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,g=new l.constructor(c.length*u),m=0,x=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let d=0;d<u;d++)g[x++]=l[m++]}return new Jn(g,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let g=l[u],m=t(g,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,g=l.length;f<g;f++){let m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let g=0,m=f.length;g<m;g++)u.push(f[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jd=new We,Qs=new jc,Ic=new Rs,$d=new K,Pc=new K,Lc=new K,zc=new K,Nu=new K,Dc=new K,Kd=new K,Uc=new K,Ce=class extends pn{constructor(t=new qe,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Nu.fromBufferAttribute(f,t),o?Dc.addScaledVector(Nu,u):Dc.addScaledVector(Nu.sub(e),u))}e.add(Dc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Ic.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Ic,$d)===null||Qs.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Jd.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,g=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let p=g[x],d=o[p.materialIndex],T=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=T,O=M;S<O;S+=3){let R=a.getX(S),P=a.getX(S+1),F=a.getX(S+2);s=Nc(this,d,t,n,l,u,f,R,P,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=x,d=v;p<d;p+=3){let T=a.getX(p),M=a.getX(p+1),S=a.getX(p+2);s=Nc(this,o,t,n,l,u,f,T,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=g.length;x<v;x++){let p=g[x],d=o[p.materialIndex],T=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=T,O=M;S<O;S+=3){let R=S,P=S+1,F=S+2;s=Nc(this,d,t,n,l,u,f,R,P,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=x,d=v;p<d;p+=3){let T=p,M=p+1,S=p+2;s=Nc(this,o,t,n,l,u,f,T,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Eg(i,t,e,n,s,r,o,a){let c;if(t.side===Gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===rs,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uc);return l<e.near||l>e.far?null:{distance:l,point:Uc.clone(),object:i}}function Nc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Pc),i.getVertexPosition(c,Lc),i.getVertexPosition(l,zc);let u=Eg(i,t,e,n,Pc,Lc,zc,Kd);if(u){let f=new K;Ts.getBarycoord(Kd,Pc,Lc,zc,f),s&&(u.uv=Ts.getInterpolatedAttribute(s,a,c,l,f,new Gt)),r&&(u.uv1=Ts.getInterpolatedAttribute(r,a,c,l,f,new Gt)),o&&(u.normal=Ts.getInterpolatedAttribute(o,a,c,l,f,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new K,materialIndex:0};Ts.getNormal(Pc,Lc,zc,g.normal),u.face=g,u.barycoord=f}return u}var Ps=class i extends qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],g=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function x(v,p,d,T,M,S,O,R,P,F,C){let w=S/P,G=O/F,J=S/2,X=O/2,et=R/2,ft=P+1,st=F+1,yt=0,ot=0,xt=new K;for(let Ct=0;Ct<st;Ct++){let Pt=Ct*G-X;for(let se=0;se<ft;se++){let Ht=se*w-J;xt[v]=Ht*T,xt[p]=Pt*M,xt[d]=et,l.push(xt.x,xt.y,xt.z),xt[v]=0,xt[p]=0,xt[d]=R>0?1:-1,u.push(xt.x,xt.y,xt.z),f.push(se/P),f.push(1-Ct/F),yt+=1}}for(let Ct=0;Ct<F;Ct++)for(let Pt=0;Pt<P;Pt++){let se=g+Pt+ft*Ct,Ht=g+Pt+ft*(Ct+1),lt=g+(Pt+1)+ft*(Ct+1),At=g+(Pt+1)+ft*Ct;c.push(se,Ht,At),c.push(Ht,lt,At),ot+=6}a.addGroup(m,ot,C),m+=ot,g+=yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function Tg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var tm={clone:dr,merge:zn},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},oa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new K,jd=new Gt,Qd=new Gt,An=class extends oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,jd,Qd),e.subVectors(Qd,jd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qr=-90,Yr=1,Qc=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new An(qr,Yr,t,e);r.layers=this.layers,this.add(r);let o=new An(qr,Yr,t,e);o.layers=this.layers,this.add(o);let a=new An(qr,Yr,t,e);a.layers=this.layers,this.add(a);let c=new An(qr,Yr,t,e);c.layers=this.layers,this.add(c);let l=new An(qr,Yr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,g,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},aa=class extends Ln{constructor(t=[],e=ur,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tl=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:cs});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Pi),new Qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],g=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&g>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ca=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var la=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var el=class extends Ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=$n,u=$n,f,g){super(null,o,a,c,l,u,s,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends Jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new We,tp=new We,Fc=[],ep=new Hi,Ig=new We,Yo=new Ce,Zo=new Rs,eo=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),ep.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(ep)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),Zo.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(Zo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),t.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),tp.multiplyMatrices(n,Zr),Yo.matrixWorld=tp,Yo.raycast(t,Fc);for(let o=0,a=Fc.length;o<a;o++){let c=Fc[o];c.instanceId=r,c.object=this,e.push(c)}Fc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(s*this.count),s,this.count,Fl,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fu=new K,Pg=new K,Lg=new be,ki=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fu.subVectors(n,e).cross(Pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lg.getNormalMatrix(t),s=this.coplanarPoint(Fu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Rs,Oc=new K,no=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],f=s[6],g=s[7],m=s[8],x=s[9],v=s[10],p=s[11],d=s[12],T=s[13],M=s[14],S=s[15];if(n[0].setComponents(c-r,g-l,p-m,S-d).normalize(),n[1].setComponents(c+r,g+l,p+m,S+d).normalize(),n[2].setComponents(c+o,g+u,p+x,S+T).normalize(),n[3].setComponents(c-o,g-u,p-x,S-T).normalize(),n[4].setComponents(c-a,g-f,p-v,S-M).normalize(),e===Vi)n[5].setComponents(c+a,g+f,p+v,S+M).normalize();else if(e===ea)n[5].setComponents(a,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){return tr.center.set(0,0,0),tr.radius=.7071067811865476,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oc.x=s.normal.x>0?t.max.x:t.min.x,Oc.y=s.normal.y>0?t.max.y:t.min.y,Oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kn=class extends Ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends Ln{constructor(t,e,n=Ns,s,r,o,a=$n,c=$n,l,u=Kr,f=1){if(u!==Kr&&u!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var fa=class i extends qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new K,u=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,g=3;f<=e;f++,g+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class i extends qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],g=[],m=[],x=0,v=[],p=n/2,d=0;T(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(m,2));function T(){let S=new K,O=new K,R=0,P=(e-t)/n;for(let F=0;F<=r;F++){let C=[],w=F/r,G=w*(e-t)+t;for(let J=0;J<=s;J++){let X=J/s,et=X*c+a,ft=Math.sin(et),st=Math.cos(et);O.x=G*ft,O.y=-w*n+p,O.z=G*st,f.push(O.x,O.y,O.z),S.set(ft,P,st).normalize(),g.push(S.x,S.y,S.z),m.push(X,1-w),C.push(x++)}v.push(C)}for(let F=0;F<s;F++)for(let C=0;C<r;C++){let w=v[C][F],G=v[C+1][F],J=v[C+1][F+1],X=v[C][F+1];(t>0||C!==0)&&(u.push(w,G,X),R+=3),(e>0||C!==r-1)&&(u.push(G,J,X),R+=3)}l.addGroup(d,R,0),d+=R}function M(S){let O=x,R=new Gt,P=new K,F=0,C=S===!0?t:e,w=S===!0?1:-1;for(let J=1;J<=s;J++)f.push(0,p*w,0),g.push(0,w,0),m.push(.5,.5),x++;let G=x;for(let J=0;J<=s;J++){let et=J/s*c+a,ft=Math.cos(et),st=Math.sin(et);P.x=C*st,P.y=p*w,P.z=C*ft,f.push(P.x,P.y,P.z),g.push(0,w,0),R.x=ft*.5+.5,R.y=st*.5*w+.5,m.push(R.x,R.y),x++}for(let J=0;J<s;J++){let X=O+J,et=G+J;S===!0?u.push(et,et+1,X):u.push(et+1,et,X),F+=3}l.addGroup(d,F,S===!0?1:2),d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nl=class i extends qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let M=new K,S=new K,O=new K;for(let R=0;R<e.length;R+=3)m(e[R+0],M),m(e[R+1],S),m(e[R+2],O),c(M,S,O,T)}function c(T,M,S,O){let R=O+1,P=[];for(let F=0;F<=R;F++){P[F]=[];let C=T.clone().lerp(S,F/R),w=M.clone().lerp(S,F/R),G=R-F;for(let J=0;J<=G;J++)J===0&&F===R?P[F][J]=C:P[F][J]=C.clone().lerp(w,J/G)}for(let F=0;F<R;F++)for(let C=0;C<2*(R-F)-1;C++){let w=Math.floor(C/2);C%2===0?(g(P[F][w+1]),g(P[F+1][w]),g(P[F][w])):(g(P[F][w+1]),g(P[F+1][w+1]),g(P[F+1][w]))}}function l(T){let M=new K;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(T),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let T=new K;for(let M=0;M<r.length;M+=3){T.x=r[M+0],T.y=r[M+1],T.z=r[M+2];let S=p(T)/2/Math.PI+.5,O=d(T)/Math.PI+.5;o.push(S,1-O)}x(),f()}function f(){for(let T=0;T<o.length;T+=6){let M=o[T+0],S=o[T+2],O=o[T+4],R=Math.max(M,S,O),P=Math.min(M,S,O);R>.9&&P<.1&&(M<.2&&(o[T+0]+=1),S<.2&&(o[T+2]+=1),O<.2&&(o[T+4]+=1))}}function g(T){r.push(T.x,T.y,T.z)}function m(T,M){let S=T*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function x(){let T=new K,M=new K,S=new K,O=new K,R=new Gt,P=new Gt,F=new Gt;for(let C=0,w=0;C<r.length;C+=9,w+=6){T.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),R.set(o[w+0],o[w+1]),P.set(o[w+2],o[w+3]),F.set(o[w+4],o[w+5]),O.copy(T).add(M).add(S).divideScalar(3);let G=p(O);v(R,w+0,T,G),v(P,w+2,M,G),v(F,w+4,S,G)}}function v(T,M,S,O){O<0&&T.x===1&&(o[M]=T.x-1),S.x===0&&S.z===0&&(o[M]=O/2/Math.PI+.5)}function p(T){return Math.atan2(T.z,-T.x)}function d(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],g=n[s+1]-u,m=(o-u)/g;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new K);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],o=[],a=new K,c=new We;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new K)}r[0]=new K,o[0]=new K;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),g<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends ri{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),g=c-this.aX,m=l-this.aY;c=g*u-m*f+this.aX,l=g*f+m*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},il=class extends io{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;g*=u,m*=u,s(o,a,g,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bc=new K,Ou=new yf,Bu=new yf,ku=new yf,sl=class extends ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Bc.subVectors(s[0],s[1]).add(s[0]),l=Bc);let f=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(g),m),p=Math.pow(g.distanceToSquared(u),m);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),Ou.initNonuniformCatmullRom(l.x,f.x,g.x,u.x,x,v,p),Bu.initNonuniformCatmullRom(l.y,f.y,g.y,u.y,x,v,p),ku.initNonuniformCatmullRom(l.z,f.z,g.z,u.z,x,v,p)}else this.curveType==="catmullrom"&&(Ou.initCatmullRom(l.x,f.x,g.x,u.x,this.tension),Bu.initCatmullRom(l.y,f.y,g.y,u.y,this.tension),ku.initCatmullRom(l.z,f.z,g.z,u.z,this.tension));return n.set(Ou.calc(c),Bu.calc(c),ku.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function zg(i,t){let e=1-i;return e*e*t}function Dg(i,t){return 2*(1-i)*i*t}function Ug(i,t){return i*i*t}function Ko(i,t,e,n){return zg(i,t)+Dg(i,e)+Ug(i,n)}function Ng(i,t){let e=1-i;return e*e*e*t}function Fg(i,t){let e=1-i;return 3*e*e*i*t}function Og(i,t){return 3*(1-i)*i*i*t}function Bg(i,t){return i*i*i*t}function jo(i,t,e,n,s){return Ng(i,t)+Fg(i,e)+Og(i,n)+Bg(i,s)}var da=class extends ri{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends ri{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jo(t,s.x,r.x,o.x,a.x),jo(t,s.y,r.y,o.y,a.y),jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends ri{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends ri{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends ri{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends ri{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ko(t,s.x,r.x,o.x),Ko(t,s.y,r.y,o.y),Ko(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(np(a,c.x,l.x,u.x,f.x),np(a,c.y,l.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},ip=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:sl,CubicBezierCurve:da,CubicBezierCurve3:rl,EllipseCurve:io,LineCurve:pa,LineCurve3:ol,QuadraticBezierCurve:ma,QuadraticBezierCurve3:al,SplineCurve:ga}),cl=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ip[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ip[s.type]().fromJSON(s))}return this}},or=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ma(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new da(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new io(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},so=class extends or{constructor(t){super(t),this.uuid=po(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new or().fromJSON(s))}return this}};function kg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=em(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Xg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let g=e;g<s;g+=e){let m=i[g],x=i[g+1];m<a&&(a=m),x<c&&(c=x),m>u&&(u=m),x>f&&(f=x)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return xa(r,o,e,a,c,l,0),o}function em(i,t,e,n,s){let r;if(s===n1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=sp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=sp(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(va(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||Qe(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Gg(i,n,s,r):Vg(i)){t.push(c.i,i.i,l.i),va(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hg(ar(i),t),xa(i,t,e,n,s,r,2)):o===2&&Wg(i,t,e,n,s,r):xa(ar(i),t,e,n,s,r,1);break}}}function Vg(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),g=Math.max(s,r,o),m=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=f&&x.y<=m&&$o(s,a,r,c,o,l,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Gg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,g=o.y,m=Math.min(a,c,l),x=Math.min(u,f,g),v=Math.max(a,c,l),p=Math.max(u,f,g),d=Zu(m,x,t,e,n),T=Zu(v,p,t,e,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=d&&S&&S.z<=T;){if(M.x>=m&&M.x<=v&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&$o(a,u,c,f,l,g,M.x,M.y)&&Qe(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=m&&S.x<=v&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&$o(a,u,c,f,l,g,S.x,S.y)&&Qe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=d;){if(M.x>=m&&M.x<=v&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&$o(a,u,c,f,l,g,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=T;){if(S.x>=m&&S.x<=v&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&$o(a,u,c,f,l,g,S.x,S.y)&&Qe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Hg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ro(n,s)&&im(n,e,e.next,s)&&_a(n,s)&&_a(s,n)&&(t.push(n.i,e.i,s.i),va(e),va(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function Wg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let c=sm(o,a);o=ar(o,o.next),c=ar(c,c.next),xa(o,t,e,n,s,r,0),xa(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=em(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jg(l))}s.sort(qg);for(let r=0;r<s.length;r++)e=Yg(s[r],e);return e}function qg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Yg(i,t){let e=Zg(i,t);if(!e)return t;let n=sm(e,i);return ar(n,n.next),ar(e,e.next)}function Zg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ro(i,e))return e;do{if(ro(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&nm(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);_a(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Jg(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Jg(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function $g(i,t,e,n){let s=i;do s.z===0&&(s.z=Zu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Zu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nm(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function $o(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&nm(i,t,e,n,s,r,o,a)}function Qg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!t1(i,t)&&(_a(i,t)&&_a(t,i)&&e1(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||ro(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ro(i,t){return i.x===t.x&&i.y===t.y}function im(i,t,e,n){let s=Vc(Qe(i,t,e)),r=Vc(Qe(i,t,n)),o=Vc(Qe(e,n,i)),a=Vc(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&kc(i,e,t)||r===0&&kc(i,n,t)||o===0&&kc(e,i,n)||a===0&&kc(e,t,n))}function kc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vc(i){return i>0?1:i<0?-1:0}function t1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&im(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _a(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function e1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function sm(i,t){let e=Ju(i.i,i.x,i.y),n=Ju(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sp(i,t,e,n){let s=Ju(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ju(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $u=class{static triangulate(t,e,n=2){return kg(t,e,n)}},$r=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rp(t),op(n,t);let o=t.length;e.forEach(rp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,op(n,e[c]);let a=$u.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function rp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function op(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ls=class i extends nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xi=class i extends qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,g=e/c,m=[],x=[],v=[],p=[];for(let d=0;d<u;d++){let T=d*g-o;for(let M=0;M<l;M++){let S=M*f-r;x.push(S,-T,0),v.push(0,0,1),p.push(M/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<a;T++){let M=T+l*d,S=T+l*(d+1),O=T+1+l*(d+1),R=T+1+l*d;m.push(M,S,R),m.push(S,O,R)}this.setIndex(m),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ya=class i extends qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,g=(e-t)/s,m=new K,x=new Gt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let d=r+p/n*o;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,u.push(x.x,x.y)}f+=g}for(let v=0;v<s;v++){let p=v*(n+1);for(let d=0;d<n;d++){let T=d+p,M=T,S=T+n+1,O=T+n+2,R=T+1;a.push(M,S,R),a.push(S,O,R)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ma=class i extends qe{constructor(t=new so([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(u){let f=s.length/3,g=u.extractPoints(e),m=g.shape,x=g.holes;$r.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,d=x.length;p<d;p++){let T=x[p];$r.isClockWise(T)===!0&&(x[p]=T.reverse())}let v=$r.triangulateShape(m,x);for(let p=0,d=x.length;p<d;p++){let T=x[p];m=m.concat(T)}for(let p=0,d=m.length;p<d;p++){let T=m[p];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let p=0,d=v.length;p<d;p++){let T=v[p],M=T[0]+f,S=T[1]+f,O=T[2]+f;n.push(M,S,O),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return i1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function i1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wi=class i extends qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new K,g=new K,m=[],x=[],v=[],p=[];for(let d=0;d<=n;d++){let T=[],M=d/n,S=0;d===0&&o===0?S=.5/e:d===n&&c===Math.PI&&(S=-.5/e);for(let O=0;O<=e;O++){let R=O/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(f.x,f.y,f.z),g.copy(f).normalize(),v.push(g.x,g.y,g.z),p.push(R+S,1-M),T.push(l++)}u.push(T)}for(let d=0;d<n;d++)for(let T=0;T<e;T++){let M=u[d][T+1],S=u[d][T],O=u[d+1][T],R=u[d+1][T+1];(d!==0||o>0)&&m.push(M,S,R),(d!==n-1||c<Math.PI)&&m.push(S,O,R)}this.setIndex(m),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sa=class i extends qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new K,f=new K,g=new K;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){let v=x/s*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(f,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){let v=(s+1)*m+x-1,p=(s+1)*(m-1)+x-1,d=(s+1)*(m-1)+x,T=(s+1)*m+x;o.push(v,p,T),o.push(p,d,T)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var cr=class extends Is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mf,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ll=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function s1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wu:r=t,a=2*e-n;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wu:o=t,c=2*n-e;break;case Xu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,d=-g*p+2*g*v-g*x,T=(1+g)*p+(-1.5-2*g)*v+(-.5+g)*x+1,M=(-1-m)*p+(1.5+m)*v+.5*x,S=m*p-m*v;for(let O=0;O!==a;++O)r[O]=d*o[u+O]+T*o[l+O]+M*o[c+O]+S*o[f+O];return r}},fl=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*f+o[c+g]*u;return r}},dl=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gc(e,this.TimeBufferType),this.values=Gc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gc(t.times,Array),values:Gc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Hc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&s1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,g=f-n,m=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[g+x]||v!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,g=o*n;for(let m=0;m!==n;++m)e[g+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Yc;var zs=class extends oi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Qo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)as.slerpFlat(r,0,o,l-a,o,l,c);return r}},ba=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends oi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Qo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="vector";var Ku={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=l.length;f<g;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}},rm=new _l,oo=class{constructor(t){this.manager=t!==void 0?t:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var vl=class extends oo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ku.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=jr("img");function c(){u(),Ku.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var wa=class extends oo{constructor(t){super(t)}load(t,e,n,s){let r=new Ln,o=new vl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},hr=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ea=class extends hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vu=new We,ap=new K,cp=new K,yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),Vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lp=new We,Jo=new K,Gu=new K,ju=class extends yl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jo),Gu.copy(n.position),Gu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gu),n.updateMatrixWorld(),s.makeTranslation(-Jo.x,-Jo.y,-Jo.z),lp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp)}},Ta=class extends hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ju}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Aa=class extends oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qu=class extends yl{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ca=class extends hr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ml=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Mf="\\[\\]\\.:\\/",r1=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",o1="[^"+Mf.replace("\\.","")+"]",a1=/((?:WC+[\/:])*)/.source.replace("WC",Sf),c1=/(WCOD+)?/.source.replace("WCOD",o1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),h1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),u1=new RegExp("^"+a1+c1+l1+h1+"$"),f1=["material","materials","bones","map"],tf=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(r1,"")}static parseTrackName(t){let e=u1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);f1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=tf;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y2=new Float32Array(1);function bf(i,t,e,n){let s=d1(n);switch(e){case uf:return i*t;case Fl:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case df:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case ff:return i*t*3/s.components*s.byteLength;case _i:return i*t*4/s.components*s.byteLength;case kl:return i*t*4/s.components*s.byteLength;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Hl:return Math.max(i,8)*Math.max(t,8)/2;case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ua:case ch:case lh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pf:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d1(i){switch(i){case Di:case cf:return{byteLength:1,components:1};case lo:case lf:case ho:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case Ns:case Dl:case Ui:return{byteLength:4,components:1};case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function p1(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let g=0;for(let m=1;m<f.length;m++){let x=f[g],v=f[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++g,f[g]=v)}f.length=g+1;for(let m=0,x=f.length;m<x;m++){let v=f[m];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var m1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g1=`#ifdef USE_ALPHAHASH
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
#endif`,x1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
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
#endif`,S1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b1=`#ifdef USE_BATCHING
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
#endif`,w1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C1=`#ifdef USE_IRIDESCENCE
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
#endif`,R1=`#ifdef USE_BUMPMAP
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,O1=`#define PI 3.141592653589793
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
} // validated`,B1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X1="gl_FragColor = linearToOutputTexel( gl_FragColor );",q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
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
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fx=`PhysicalMaterial material;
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
#endif`,dx=`struct PhysicalMaterial {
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
}`,px=`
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ix=`#ifdef USE_MORPHTARGETS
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fx=`#ifdef USE_NORMALMAP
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
#endif`,Ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qx=`float getShadowMask() {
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
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,n_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m_=`uniform sampler2D t2D;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,M_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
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
}`,A_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,I_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define MATCAP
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
}`,z_=`#define MATCAP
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
}`,D_=`#define NORMAL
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
}`,U_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,F_=`#define PHONG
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
}`,O_=`#define STANDARD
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
}`,B_=`#define STANDARD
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
}`,k_=`#define TOON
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
}`,V_=`#define TOON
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
}`,G_=`uniform float size;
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
}`,H_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:m1,alphahash_pars_fragment:g1,alphamap_fragment:x1,alphamap_pars_fragment:_1,alphatest_fragment:v1,alphatest_pars_fragment:y1,aomap_fragment:M1,aomap_pars_fragment:S1,batching_pars_vertex:b1,batching_vertex:w1,begin_vertex:E1,beginnormal_vertex:T1,bsdfs:A1,iridescence_fragment:C1,bumpmap_pars_fragment:R1,clipping_planes_fragment:I1,clipping_planes_pars_fragment:P1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:z1,color_fragment:D1,color_pars_fragment:U1,color_pars_vertex:N1,color_vertex:F1,common:O1,cube_uv_reflection_fragment:B1,defaultnormal_vertex:k1,displacementmap_pars_vertex:V1,displacementmap_vertex:G1,emissivemap_fragment:H1,emissivemap_pars_fragment:W1,colorspace_fragment:X1,colorspace_pars_fragment:q1,envmap_fragment:Y1,envmap_common_pars_fragment:Z1,envmap_pars_fragment:J1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:ax,envmap_vertex:K1,fog_vertex:j1,fog_pars_vertex:Q1,fog_fragment:tx,fog_pars_fragment:ex,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:lx,lights_phong_fragment:hx,lights_phong_pars_fragment:ux,lights_physical_fragment:fx,lights_physical_pars_fragment:dx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:yx,map_fragment:Mx,map_pars_fragment:Sx,map_particle_fragment:bx,map_particle_pars_fragment:wx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Tx,morphinstance_vertex:Ax,morphcolor_vertex:Cx,morphnormal_vertex:Rx,morphtarget_pars_vertex:Ix,morphtarget_vertex:Px,normal_fragment_begin:Lx,normal_fragment_maps:zx,normal_pars_fragment:Dx,normal_pars_vertex:Ux,normal_vertex:Nx,normalmap_pars_fragment:Fx,clearcoat_normal_fragment_begin:Ox,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Vx,opaque_fragment:Gx,packing:Hx,premultiplied_alpha_fragment:Wx,project_vertex:Xx,dithering_fragment:qx,dithering_pars_fragment:Yx,roughnessmap_fragment:Zx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Kx,shadowmap_vertex:jx,shadowmask_pars_fragment:Qx,skinbase_vertex:t_,skinning_pars_vertex:e_,skinning_vertex:n_,skinnormal_vertex:i_,specularmap_fragment:s_,specularmap_pars_fragment:r_,tonemapping_fragment:o_,tonemapping_pars_fragment:a_,transmission_fragment:c_,transmission_pars_fragment:l_,uv_pars_fragment:h_,uv_pars_vertex:u_,uv_vertex:f_,worldpos_vertex:d_,background_vert:p_,background_frag:m_,backgroundCube_vert:g_,backgroundCube_frag:x_,cube_vert:__,cube_frag:v_,depth_vert:y_,depth_frag:M_,distanceRGBA_vert:S_,distanceRGBA_frag:b_,equirect_vert:w_,equirect_frag:E_,linedashed_vert:T_,linedashed_frag:A_,meshbasic_vert:C_,meshbasic_frag:R_,meshlambert_vert:I_,meshlambert_frag:P_,meshmatcap_vert:L_,meshmatcap_frag:z_,meshnormal_vert:D_,meshnormal_frag:U_,meshphong_vert:N_,meshphong_frag:F_,meshphysical_vert:O_,meshphysical_frag:B_,meshtoon_vert:k_,meshtoon_frag:V_,points_vert:G_,points_frag:H_,shadow_vert:W_,shadow_frag:X_,sprite_vert:q_,sprite_frag:Y_},kt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},Yi={basic:{uniforms:zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new de(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:zn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:zn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:zn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new de(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:zn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:zn([kt.points,kt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:zn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:zn([kt.common,kt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:zn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:zn([kt.sprite,kt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:zn([kt.common,kt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:zn([kt.lights,kt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Yi.physical={uniforms:zn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var dh={r:0,b:0,g:0},pr=new Li,Z_=new We;function J_(i,t,e,n,s,r,o){let a=new de(0),c=r===!0?0:1,l,u,f=null,g=0,m=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1,O=x(M);O===null?d(a,c):O&&O.isColor&&(d(O,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,S){let O=x(S);O&&(O.isCubeTexture||O.mapping===Ra)?(u===void 0&&(u=new Ce(new Ps(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:dr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pr.copy(S.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=O,u.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(pr)),u.material.toneMapped=Ne.getTransfer(O.colorSpace)!==ke,(f!==O||g!==O.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=O,g=O.version,m=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):O&&O.isTexture&&(l===void 0&&(l=new Ce(new xi(2,2),new zi({name:"BackgroundMaterial",uniforms:dr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=O,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(O.colorSpace)!==ke,O.matrixAutoUpdate===!0&&O.updateMatrix(),l.material.uniforms.uvTransform.value.copy(O.matrix),(f!==O||g!==O.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=O,g=O.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,S){M.getRGB(dh,vf(i)),n.buffers.color.setClear(dh.r,dh.g,dh.b,S,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:v,addToRenderList:p,dispose:T}}function $_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,o=!1;function a(w,G,J,X,et){let ft=!1,st=f(X,J,G);r!==st&&(r=st,l(r.object)),ft=m(w,X,J,et),ft&&x(w,X,J,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(ft||o)&&(o=!1,S(w,G,J,X),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,G,J){let X=J.wireframe===!0,et=n[w.id];et===void 0&&(et={},n[w.id]=et);let ft=et[G.id];ft===void 0&&(ft={},et[G.id]=ft);let st=ft[X];return st===void 0&&(st=g(c()),ft[X]=st),st}function g(w){let G=[],J=[],X=[];for(let et=0;et<e;et++)G[et]=0,J[et]=0,X[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:J,attributeDivisors:X,object:w,attributes:{},index:null}}function m(w,G,J,X){let et=r.attributes,ft=G.attributes,st=0,yt=J.getAttributes();for(let ot in yt)if(yt[ot].location>=0){let Ct=et[ot],Pt=ft[ot];if(Pt===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Pt=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Pt=w.instanceColor)),Ct===void 0||Ct.attribute!==Pt||Pt&&Ct.data!==Pt.data)return!0;st++}return r.attributesNum!==st||r.index!==X}function x(w,G,J,X){let et={},ft=G.attributes,st=0,yt=J.getAttributes();for(let ot in yt)if(yt[ot].location>=0){let Ct=ft[ot];Ct===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor));let Pt={};Pt.attribute=Ct,Ct&&Ct.data&&(Pt.data=Ct.data),et[ot]=Pt,st++}r.attributes=et,r.attributesNum=st,r.index=X}function v(){let w=r.newAttributes;for(let G=0,J=w.length;G<J;G++)w[G]=0}function p(w){d(w,0)}function d(w,G){let J=r.newAttributes,X=r.enabledAttributes,et=r.attributeDivisors;J[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),et[w]!==G&&(i.vertexAttribDivisor(w,G),et[w]=G)}function T(){let w=r.newAttributes,G=r.enabledAttributes;for(let J=0,X=G.length;J<X;J++)G[J]!==w[J]&&(i.disableVertexAttribArray(J),G[J]=0)}function M(w,G,J,X,et,ft,st){st===!0?i.vertexAttribIPointer(w,G,J,et,ft):i.vertexAttribPointer(w,G,J,X,et,ft)}function S(w,G,J,X){v();let et=X.attributes,ft=J.getAttributes(),st=G.defaultAttributeValues;for(let yt in ft){let ot=ft[yt];if(ot.location>=0){let xt=et[yt];if(xt===void 0&&(yt==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),yt==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){let Ct=xt.normalized,Pt=xt.itemSize,se=t.get(xt);if(se===void 0)continue;let Ht=se.buffer,lt=se.type,At=se.bytesPerElement,Yt=lt===i.INT||lt===i.UNSIGNED_INT||xt.gpuType===Dl;if(xt.isInterleavedBufferAttribute){let Ft=xt.data,Wt=Ft.stride,oe=xt.offset;if(Ft.isInstancedInterleavedBuffer){for(let Qt=0;Qt<ot.locationSize;Qt++)d(ot.location+Qt,Ft.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let Qt=0;Qt<ot.locationSize;Qt++)p(ot.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Qt=0;Qt<ot.locationSize;Qt++)M(ot.location+Qt,Pt/ot.locationSize,lt,Ct,Wt*At,(oe+Pt/ot.locationSize*Qt)*At,Yt)}else{if(xt.isInstancedBufferAttribute){for(let Ft=0;Ft<ot.locationSize;Ft++)d(ot.location+Ft,xt.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ft=0;Ft<ot.locationSize;Ft++)p(ot.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Ft=0;Ft<ot.locationSize;Ft++)M(ot.location+Ft,Pt/ot.locationSize,lt,Ct,Pt*At,Pt/ot.locationSize*Ft*At,Yt)}}else if(st!==void 0){let Ct=st[yt];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(ot.location,Ct);break;case 3:i.vertexAttrib3fv(ot.location,Ct);break;case 4:i.vertexAttrib4fv(ot.location,Ct);break;default:i.vertexAttrib1fv(ot.location,Ct)}}}}T()}function O(){F();for(let w in n){let G=n[w];for(let J in G){let X=G[J];for(let et in X)u(X[et].object),delete X[et];delete G[J]}delete n[w]}}function R(w){if(n[w.id]===void 0)return;let G=n[w.id];for(let J in G){let X=G[J];for(let et in X)u(X[et].object),delete X[et];delete G[J]}delete n[w.id]}function P(w){for(let G in n){let J=n[G];if(J[w.id]===void 0)continue;let X=J[w.id];for(let et in X)u(X[et].object),delete X[et];delete J[w.id]}}function F(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:C,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:p,disableUnusedAttributes:T}}function K_(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];e.update(m,n,1)}function c(l,u,f,g){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,g,0,f);let x=0;for(let v=0;v<f;v++)x+=u[v]*g[v];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function j_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==_i&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let F=P===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Di&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ui&&!F)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:g,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:O,maxSamples:R}}function Q_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ki,a=new be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let m=f.length!==0||g||n!==0||s;return s=g,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,m){let x=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let T=r?0:n,M=T*4,S=d.clippingState||null;c.value=S,S=u(x,g,M,m);for(let O=0;O!==M;++O)S[O]=e[O];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,g,m,x){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,x!==!0||p===null){let d=m+v*4,T=g.matrixWorldInverse;a.getNormalMatrix(T),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,S=m;M!==v;++M,S+=4)o.copy(f[M]).applyMatrix4(T,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function tv(i){let t=new WeakMap;function e(o,a){return a===co?o.mapping=ur:a===Ll&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===co||a===Ll)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var go=4,om=[.125,.215,.35,.446,.526,.582],xr=20,wf=new Aa,am=new de,Ef=null,Tf=0,Af=0,Cf=!1,gr=(1+Math.sqrt(5))/2,mo=1/gr,cm=[new K(-gr,mo,0),new K(gr,mo,0),new K(-mo,0,gr),new K(mo,0,gr),new K(0,gr,-mo),new K(0,gr,mo),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],ev=new K,gh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ev}=r;Ef=this._renderer.getRenderTarget(),Tf=this._renderer.getActiveCubeFace(),Af=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ef,Tf,Af),this._renderer.xr.enabled=Cf,t.scissorTest=!1,ph(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ur||t.mapping===fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ef=this._renderer.getRenderTarget(),Tf=this._renderer.getActiveCubeFace(),Af=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:ho,format:_i,colorSpace:sr,depthBuffer:!1},s=lm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nv(r)),this._blurMaterial=iv(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,wf)}_sceneToCubeUV(t,e,n,s,r){let c=new An(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,g=f.autoClear,m=f.toneMapping;f.getClearColor(am),f.toneMapping=ls,f.autoClear=!1;let x=new gi({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),v=new Ce(new Ps,x),p=!1,d=t.background;d?d.isColor&&(x.color.copy(d),t.background=null,p=!0):(x.color.copy(am),p=!0);for(let T=0;T<6;T++){let M=T%3;M===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[T],r.y,r.z)):M===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[T]));let S=this._cubeSize;ph(s,M*S,T>2?S:0,S,S),f.setRenderTarget(s),p&&f.render(v,c),f.render(t,c)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=m,f.autoClear=g,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ur||t.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ph(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,wf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cm[(s-r-1)%cm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ce(this._lodPlanes[s],l),g=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xr-1),v=r/x,p=isFinite(r)?1+Math.floor(u*v):xr;p>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xr}`);let d=[],T=0;for(let P=0;P<xr;++P){let F=P/v,C=Math.exp(-F*F/2);d.push(C),P===0?T+=C:P<p&&(T+=2*C)}for(let P=0;P<d.length;P++)d[P]=d[P]/T;g.envMap.value=t.texture,g.samples.value=p,g.weights.value=d,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:M}=this;g.dTheta.value=x,g.mipInt.value=M-n;let S=this._sizeLods[s],O=3*S*(s>M-go?s-M+go:0),R=4*(this._cubeSize-S);ph(e,O,R,3*S,2*S),c.setRenderTarget(e),c.render(f,wf)}};function nv(i){let t=[],e=[],n=[],s=i,r=i-go+1+om.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-go?c=om[o-i+go-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,f=1+l,g=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,v=3,p=2,d=1,T=new Float32Array(v*x*m),M=new Float32Array(p*x*m),S=new Float32Array(d*x*m);for(let R=0;R<m;R++){let P=R%3*2/3-1,F=R>2?0:-1,C=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];T.set(C,v*x*R),M.set(g,p*x*R);let w=[R,R,R,R,R,R];S.set(w,d*x*R)}let O=new qe;O.setAttribute("position",new Jn(T,v)),O.setAttribute("uv",new Jn(M,p)),O.setAttribute("faceIndex",new Jn(S,d)),t.push(O),s>go&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lm(i,t,e){let n=new Gi(i,t,e);return n.texture.mapping=Ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ph(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function iv(i,t,e){let n=new Float32Array(xr),s=new K(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Of(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function hm(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Of(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function um(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Of(){return`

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
	`}function sv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===co||c===Ll,u=c===ur||c===fr;if(l||u){let f=t.get(a),g=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new gh(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new gh(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){let s={},r=new WeakMap;function o(f){let g=f.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let m=r.get(g);m&&(t.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(f,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(f){let g=f.attributes;for(let m in g)t.update(g[m],i.ARRAY_BUFFER)}function l(f){let g=[],m=f.index,x=f.attributes.position,v=0;if(m!==null){let T=m.array;v=m.version;for(let M=0,S=T.length;M<S;M+=3){let O=T[M+0],R=T[M+1],P=T[M+2];g.push(O,R,R,P,P,O)}}else if(x!==void 0){let T=x.array;v=x.version;for(let M=0,S=T.length/3-1;M<S;M+=3){let O=M+0,R=M+1,P=M+2;g.push(O,R,R,P,P,O)}}else return;let p=new(_f(g)?ra:sa)(g,1);p.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function u(f){let g=r.get(f);if(g){let m=f.index;m!==null&&g.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function av(i,t,e){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,m){i.drawElements(n,m,r,g*o),e.update(m,n,1)}function l(g,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,g*o,x),e.update(m,n,x))}function u(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,g,0,x);let p=0;for(let d=0;d<x;d++)p+=m[d];e.update(p,n,1)}function f(g,m,x,v){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<g.length;d++)l(g[d]/o,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,g,0,v,0,x);let d=0;for(let T=0;T<x;T++)d+=m[T]*v[T];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function cv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lv(i,t,e){let n=new WeakMap,s=new Be;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,g=n.get(a);if(g===void 0||g.count!==f){let C=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],M=0;m===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let S=a.attributes.position.count*M,O=1;S>t.maxTextureSize&&(O=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*O*4*f),P=new na(R,S,O,f);P.type=Ui,P.needsUpdate=!0;let F=M*4;for(let w=0;w<f;w++){let G=p[w],J=d[w],X=T[w],et=S*O*4*w;for(let ft=0;ft<G.count;ft++){let st=ft*F;m===!0&&(s.fromBufferAttribute(G,ft),R[et+st+0]=s.x,R[et+st+1]=s.y,R[et+st+2]=s.z,R[et+st+3]=0),x===!0&&(s.fromBufferAttribute(J,ft),R[et+st+4]=s.x,R[et+st+5]=s.y,R[et+st+6]=s.z,R[et+st+7]=0),v===!0&&(s.fromBufferAttribute(X,ft),R[et+st+8]=s.x,R[et+st+9]=s.y,R[et+st+10]=s.z,R[et+st+11]=X.itemSize===4?s.w:1)}}g={count:f,texture:P,size:new Gt(S,O)},n.set(a,g),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function hv(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Im=new Ln,fm=new ua(1,1),Pm=new na,Lm=new Kc,zm=new aa,dm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function _o(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _h(i,t){let e=pm[t];e===void 0&&(e=new Int32Array(t),pm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;xm.set(n),i.uniformMatrix2fv(this.addr,!1,xm),gn(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;gm.set(n),i.uniformMatrix3fv(this.addr,!1,gm),gn(e,n)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;mm.set(n),i.uniformMatrix4fv(this.addr,!1,mm),gn(e,n)}}function _v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fm.compareFunction=gf,r=fm):r=Im,e.setTexture2D(t||r,s)}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lm,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zm,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pm,s)}function Iv(i){switch(i){case 5126:return uv;case 35664:return fv;case 35665:return dv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=_o(t,this.size,2);i.uniform2fv(this.addr,e)}function zv(i,t){let e=_o(t,this.size,3);i.uniform3fv(this.addr,e)}function Dv(i,t){let e=_o(t,this.size,4);i.uniform4fv(this.addr,e)}function Uv(i,t){let e=_o(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nv(i,t){let e=_o(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fv(i,t){let e=_o(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ov(i,t){i.uniform1iv(this.addr,t)}function Bv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function qv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Im,r[o])}function Yv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lm,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zm,r[o])}function Jv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pm,r[o])}function $v(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return zv;case 35666:return Dv;case 35674:return Uv;case 35675:return Nv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}var If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},Pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}},Lf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function _m(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),o=Rf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_m(e,l===void 0?new If(a,i,t):new Pf(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Lf(a),_m(e,f)),e=f}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jv=37297,Qv=0;function ty(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ym=new be;function ey(i){Ne._getMatrix(ym,Ne.workingColorSpace,i);let t=`mat3( ${ym.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case ta:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ty(i.getShaderSource(t),o)}else return s}function ny(i,t){let e=ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iy(i,t){let e;switch(t){case Lp:e="Linear";break;case zp:e="Reinhard";break;case Dp:e="Cineon";break;case Pl:e="ACESFilmic";break;case Np:e="AgX";break;case Fp:e="Neutral";break;case Up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mh=new K;function sy(){Ne.getLuminanceCoefficients(mh);let i=mh.x.toFixed(4),t=mh.y.toFixed(4),e=mh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function oy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ay(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Na(i){return i!==""}function Sm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(i){return i.replace(cy,hy)}var ly=new Map;function hy(i,t){let e=we[t];if(e===void 0){let n=ly.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zf(e)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(i){return i.replace(uy,fy)}function fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function py(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case fr:t="ENVMAP_TYPE_CUBE";break;case Ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function my(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fr:t="ENVMAP_MODE_REFRACTION";break}return t}function gy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case of:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Pp:t="ENVMAP_BLENDING_ADD";break}return t}function xy(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _y(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dy(e),l=py(e),u=my(e),f=gy(e),g=xy(e),m=ry(e),x=oy(r),v=s.createProgram(),p,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Na).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Na).join(`
`),d.length>0&&(d+=`
`)):(p=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),d=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?we.tonemapping_pars_fragment:"",e.toneMapping!==ls?iy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,ny("linearToOutputTexel",e.outputColorSpace),sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),o=zf(o),o=Sm(o,e),o=bm(o,e),a=zf(a),a=Sm(a,e),a=bm(a,e),o=wm(o),a=wm(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=T+p+o,S=T+d+a,O=vm(s,s.VERTEX_SHADER,M),R=vm(s,s.FRAGMENT_SHADER,S);s.attachShader(v,O),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(G){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(v).trim(),X=s.getShaderInfoLog(O).trim(),et=s.getShaderInfoLog(R).trim(),ft=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,O,R);else{let yt=Mm(s,O,"vertex"),ot=Mm(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+J+`
`+yt+`
`+ot)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(X===""||et==="")&&(st=!1);st&&(G.diagnostics={runnable:ft,programLog:J,vertexShader:{log:X,prefix:p},fragmentShader:{log:et,prefix:d}})}s.deleteShader(O),s.deleteShader(R),F=new xo(s,v),C=ay(s,v)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,jv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=R,this}var vy=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uf(t),e.set(t,n)),n}},Uf=class{constructor(t){this.id=vy++,this.code=t,this.usedTimes=0}};function yy(i,t,e,n,s,r,o){let a=new ia,c=new Df,l=new Set,u=[],f=s.logarithmicDepthBuffer,g=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(C){return l.add(C),C===0?"uv":`uv${C}`}function p(C,w,G,J,X){let et=J.fog,ft=X.geometry,st=C.isMeshStandardMaterial?J.environment:null,yt=(C.isMeshStandardMaterial?e:t).get(C.envMap||st),ot=yt&&yt.mapping===Ra?yt.image.height:null,xt=x[C.type];C.precision!==null&&(m=s.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));let Ct=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Pt=Ct!==void 0?Ct.length:0,se=0;ft.morphAttributes.position!==void 0&&(se=1),ft.morphAttributes.normal!==void 0&&(se=2),ft.morphAttributes.color!==void 0&&(se=3);let Ht,lt,At,Yt;if(xt){let ge=Yi[xt];Ht=ge.vertexShader,lt=ge.fragmentShader}else Ht=C.vertexShader,lt=C.fragmentShader,c.update(C),At=c.getVertexShaderID(C),Yt=c.getFragmentShaderID(C);let Ft=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),oe=X.isInstancedMesh===!0,Qt=X.isBatchedMesh===!0,Ee=!!C.map,Pe=!!C.matcap,ye=!!yt,$=!!C.aoMap,re=!!C.lightMap,Re=!!C.bumpMap,Te=!!C.normalMap,Jt=!!C.displacementMap,pe=!!C.emissiveMap,te=!!C.metalnessMap,_e=!!C.roughnessMap,Se=C.anisotropy>0,k=C.clearcoat>0,E=C.dispersion>0,it=C.iridescence>0,_t=C.sheen>0,bt=C.transmission>0,dt=Se&&!!C.anisotropyMap,$t=k&&!!C.clearcoatMap,zt=k&&!!C.clearcoatNormalMap,Zt=k&&!!C.clearcoatRoughnessMap,Kt=it&&!!C.iridescenceMap,Et=it&&!!C.iridescenceThicknessMap,Vt=_t&&!!C.sheenColorMap,ae=_t&&!!C.sheenRoughnessMap,ne=!!C.specularMap,Mt=!!C.specularColorMap,q=!!C.specularIntensityMap,Y=bt&&!!C.transmissionMap,It=bt&&!!C.thicknessMap,pt=!!C.gradientMap,Xt=!!C.alphaMap,Tt=C.alphaTest>0,mt=!!C.alphaHash,Ot=!!C.extensions,ee=ls;C.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Le={shaderID:xt,shaderType:C.type,shaderName:C.name,vertexShader:Ht,fragmentShader:lt,defines:C.defines,customVertexShaderID:At,customFragmentShaderID:Yt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:Qt,batchingColor:Qt&&X._colorsTexture!==null,instancing:oe,instancingColor:oe&&X.instanceColor!==null,instancingMorph:oe&&X.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:sr,alphaToCoverage:!!C.alphaToCoverage,map:Ee,matcap:Pe,envMap:ye,envMapMode:ye&&yt.mapping,envMapCubeUVHeight:ot,aoMap:$,lightMap:re,bumpMap:Re,normalMap:Te,displacementMap:g&&Jt,emissiveMap:pe,normalMapObjectSpace:Te&&C.normalMapType===Vp,normalMapTangentSpace:Te&&C.normalMapType===mf,metalnessMap:te,roughnessMap:_e,anisotropy:Se,anisotropyMap:dt,clearcoat:k,clearcoatMap:$t,clearcoatNormalMap:zt,clearcoatRoughnessMap:Zt,dispersion:E,iridescence:it,iridescenceMap:Kt,iridescenceThicknessMap:Et,sheen:_t,sheenColorMap:Vt,sheenRoughnessMap:ae,specularMap:ne,specularColorMap:Mt,specularIntensityMap:q,transmission:bt,transmissionMap:Y,thicknessMap:It,gradientMap:pt,opaque:C.transparent===!1&&C.blending===nr&&C.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Tt,alphaHash:mt,combine:C.combine,mapUv:Ee&&v(C.map.channel),aoMapUv:$&&v(C.aoMap.channel),lightMapUv:re&&v(C.lightMap.channel),bumpMapUv:Re&&v(C.bumpMap.channel),normalMapUv:Te&&v(C.normalMap.channel),displacementMapUv:Jt&&v(C.displacementMap.channel),emissiveMapUv:pe&&v(C.emissiveMap.channel),metalnessMapUv:te&&v(C.metalnessMap.channel),roughnessMapUv:_e&&v(C.roughnessMap.channel),anisotropyMapUv:dt&&v(C.anisotropyMap.channel),clearcoatMapUv:$t&&v(C.clearcoatMap.channel),clearcoatNormalMapUv:zt&&v(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&v(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&v(C.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&v(C.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&v(C.sheenColorMap.channel),sheenRoughnessMapUv:ae&&v(C.sheenRoughnessMap.channel),specularMapUv:ne&&v(C.specularMap.channel),specularColorMapUv:Mt&&v(C.specularColorMap.channel),specularIntensityMapUv:q&&v(C.specularIntensityMap.channel),transmissionMapUv:Y&&v(C.transmissionMap.channel),thicknessMapUv:It&&v(C.thicknessMap.channel),alphaMapUv:Xt&&v(C.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Te||Se),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ft.attributes.uv&&(Ee||Xt),fog:!!et,useFog:C.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Wt,skinning:X.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Ee&&C.map.isVideoTexture===!0&&Ne.getTransfer(C.map.colorSpace)===ke,decodeVideoTextureEmissive:pe&&C.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(C.emissiveMap.colorSpace)===ke,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===on,flipSided:C.side===Gn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Ot&&C.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&C.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function d(C){let w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(let G in C.defines)w.push(G),w.push(C.defines[G]);return C.isRawShaderMaterial===!1&&(T(w,C),M(w,C),w.push(i.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function T(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function M(C,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),C.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),C.push(a.mask)}function S(C){let w=x[C.type],G;if(w){let J=Yi[w];G=tm.clone(J.uniforms)}else G=C.uniforms;return G}function O(C,w){let G;for(let J=0,X=u.length;J<X;J++){let et=u[J];if(et.cacheKey===w){G=et,++G.usedTimes;break}}return G===void 0&&(G=new _y(i,w,C,r),u.push(G)),G}function R(C){if(--C.usedTimes===0){let w=u.indexOf(C);u[w]=u[u.length-1],u.pop(),C.destroy()}}function P(C){c.remove(C)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:S,acquireProgram:O,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:F}}function My(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,g,m,x,v,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:g,material:m,groupOrder:x,renderOrder:f.renderOrder,z:v,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=g,d.material=m,d.groupOrder=x,d.renderOrder=f.renderOrder,d.z=v,d.group=p),t++,d}function a(f,g,m,x,v,p){let d=o(f,g,m,x,v,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,g,m,x,v,p){let d=o(f,g,m,x,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,g){e.length>1&&e.sort(f||Sy),n.length>1&&n.sort(g||Tm),s.length>1&&s.sort(g||Tm)}function u(){for(let f=t,g=i.length;f<g;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function by(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Am,i.set(n,[o])):s>=r.length?(o=new Am,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new de};break;case"SpotLight":e={position:new K,direction:new K,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ty=0;function Ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cy(i){let t=new wy,e=Ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new We,o=new We;function a(l){let u=0,f=0,g=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let m=0,x=0,v=0,p=0,d=0,T=0,M=0,S=0,O=0,R=0,P=0;l.sort(Ay);for(let C=0,w=l.length;C<w;C++){let G=l[C],J=G.color,X=G.intensity,et=G.distance,ft=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)u+=J.r*X,f+=J.g*X,g+=J.b*X;else if(G.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(G.sh.coefficients[st],X);P++}else if(G.isDirectionalLight){let st=t.get(G);if(st.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let yt=G.shadow,ot=e.get(G);ot.shadowIntensity=yt.intensity,ot.shadowBias=yt.bias,ot.shadowNormalBias=yt.normalBias,ot.shadowRadius=yt.radius,ot.shadowMapSize=yt.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=ft,n.directionalShadowMatrix[m]=G.shadow.matrix,T++}n.directional[m]=st,m++}else if(G.isSpotLight){let st=t.get(G);st.position.setFromMatrixPosition(G.matrixWorld),st.color.copy(J).multiplyScalar(X),st.distance=et,st.coneCos=Math.cos(G.angle),st.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),st.decay=G.decay,n.spot[v]=st;let yt=G.shadow;if(G.map&&(n.spotLightMap[O]=G.map,O++,yt.updateMatrices(G),G.castShadow&&R++),n.spotLightMatrix[v]=yt.matrix,G.castShadow){let ot=e.get(G);ot.shadowIntensity=yt.intensity,ot.shadowBias=yt.bias,ot.shadowNormalBias=yt.normalBias,ot.shadowRadius=yt.radius,ot.shadowMapSize=yt.mapSize,n.spotShadow[v]=ot,n.spotShadowMap[v]=ft,S++}v++}else if(G.isRectAreaLight){let st=t.get(G);st.color.copy(J).multiplyScalar(X),st.halfWidth.set(G.width*.5,0,0),st.halfHeight.set(0,G.height*.5,0),n.rectArea[p]=st,p++}else if(G.isPointLight){let st=t.get(G);if(st.color.copy(G.color).multiplyScalar(G.intensity),st.distance=G.distance,st.decay=G.decay,G.castShadow){let yt=G.shadow,ot=e.get(G);ot.shadowIntensity=yt.intensity,ot.shadowBias=yt.bias,ot.shadowNormalBias=yt.normalBias,ot.shadowRadius=yt.radius,ot.shadowMapSize=yt.mapSize,ot.shadowCameraNear=yt.camera.near,ot.shadowCameraFar=yt.camera.far,n.pointShadow[x]=ot,n.pointShadowMap[x]=ft,n.pointShadowMatrix[x]=G.shadow.matrix,M++}n.point[x]=st,x++}else if(G.isHemisphereLight){let st=t.get(G);st.skyColor.copy(G.color).multiplyScalar(X),st.groundColor.copy(G.groundColor).multiplyScalar(X),n.hemi[d]=st,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=g;let F=n.hash;(F.directionalLength!==m||F.pointLength!==x||F.spotLength!==v||F.rectAreaLength!==p||F.hemiLength!==d||F.numDirectionalShadows!==T||F.numPointShadows!==M||F.numSpotShadows!==S||F.numSpotMaps!==O||F.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,F.directionalLength=m,F.pointLength=x,F.spotLength=v,F.rectAreaLength=p,F.hemiLength=d,F.numDirectionalShadows=T,F.numPointShadows=M,F.numSpotShadows=S,F.numSpotMaps=O,F.numLightProbes=P,n.version=Ty++)}function c(l,u){let f=0,g=0,m=0,x=0,v=0,p=u.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let M=l[d];if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Cm(i){let t=new Cy(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ry(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cm(i),t.set(s,[a])):r>=o.length?(a=new Cm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`;function Ly(i,t,e){let n=new no,s=new Gt,r=new Gt,o=new Be,a=new ll({depthPacking:kp}),c=new hl,l={},u=e.maxTextureSize,f={[rs]:Gn,[Gn]:rs,[on]:on},g=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Iy,fragmentShader:Py}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let x=new qe;x.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(x,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nf;let d=this.type;this.render=function(R,P,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let C=i.getRenderTarget(),w=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),J=i.state;J.setBlending(cs),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let X=d!==Xi&&this.type===Xi,et=d===Xi&&this.type!==Xi;for(let ft=0,st=R.length;ft<st;ft++){let yt=R[ft],ot=yt.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",yt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let xt=ot.getFrameExtents();if(s.multiply(xt),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,ot.mapSize.y=r.y)),ot.map===null||X===!0||et===!0){let Pt=this.type!==Xi?{minFilter:$n,magFilter:$n}:{};ot.map!==null&&ot.map.dispose(),ot.map=new Gi(s.x,s.y,Pt),ot.map.texture.name=yt.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let Ct=ot.getViewportCount();for(let Pt=0;Pt<Ct;Pt++){let se=ot.getViewport(Pt);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),J.viewport(o),ot.updateMatrices(yt,Pt),n=ot.getFrustum(),S(P,F,ot.camera,yt,this.type)}ot.isPointLightShadow!==!0&&this.type===Xi&&T(ot,F),ot.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(C,w,G)};function T(R,P){let F=t.update(v);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gi(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,F,g,v,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,F,m,v,null)}function M(R,P,F,C){let w=null,G=F.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(G!==void 0)w=G;else if(w=F.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let J=w.uuid,X=P.uuid,et=l[J];et===void 0&&(et={},l[J]=et);let ft=et[X];ft===void 0&&(ft=w.clone(),et[X]=ft,P.addEventListener("dispose",O)),w=ft}if(w.visible=P.visible,w.wireframe=P.wireframe,C===Xi?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:f[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let J=i.properties.get(w);J.light=F}return w}function S(R,P,F,C,w){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===Xi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,R.matrixWorld);let X=t.update(R),et=R.material;if(Array.isArray(et)){let ft=X.groups;for(let st=0,yt=ft.length;st<yt;st++){let ot=ft[st],xt=et[ot.materialIndex];if(xt&&xt.visible){let Ct=M(R,xt,C,w);R.onBeforeShadow(i,R,P,F,X,Ct,ot),i.renderBufferDirect(F,null,X,Ct,R,ot),R.onAfterShadow(i,R,P,F,X,Ct,ot)}}}else if(et.visible){let ft=M(R,et,C,w);R.onBeforeShadow(i,R,P,F,X,ft,null),i.renderBufferDirect(F,null,X,ft,R,null),R.onAfterShadow(i,R,P,F,X,ft,null)}}let J=R.children;for(let X=0,et=J.length;X<et;X++)S(J[X],P,F,C,w)}function O(R){R.target.removeEventListener("dispose",O);for(let F in l){let C=l[F],w=R.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}var zy={[wl]:El,[Tl]:Rl,[Al]:Il,[ir]:Cl,[El]:wl,[Rl]:Tl,[Il]:Al,[Cl]:ir};function Dy(i,t){function e(){let Y=!1,It=new Be,pt=null,Xt=new Be(0,0,0,0);return{setMask:function(Tt){pt!==Tt&&!Y&&(i.colorMask(Tt,Tt,Tt,Tt),pt=Tt)},setLocked:function(Tt){Y=Tt},setClear:function(Tt,mt,Ot,ee,Le){Le===!0&&(Tt*=ee,mt*=ee,Ot*=ee),It.set(Tt,mt,Ot,ee),Xt.equals(It)===!1&&(i.clearColor(Tt,mt,Ot,ee),Xt.copy(It))},reset:function(){Y=!1,pt=null,Xt.set(-1,0,0,0)}}}function n(){let Y=!1,It=!1,pt=null,Xt=null,Tt=null;return{setReversed:function(mt){if(It!==mt){let Ot=t.get("EXT_clip_control");mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),It=mt;let ee=Tt;Tt=null,this.setClear(ee)}},getReversed:function(){return It},setTest:function(mt){mt?Ft(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(mt){pt!==mt&&!Y&&(i.depthMask(mt),pt=mt)},setFunc:function(mt){if(It&&(mt=zy[mt]),Xt!==mt){switch(mt){case wl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=mt}},setLocked:function(mt){Y=mt},setClear:function(mt){Tt!==mt&&(It&&(mt=1-mt),i.clearDepth(mt),Tt=mt)},reset:function(){Y=!1,pt=null,Xt=null,Tt=null,It=!1}}}function s(){let Y=!1,It=null,pt=null,Xt=null,Tt=null,mt=null,Ot=null,ee=null,Le=null;return{setTest:function(ge){Y||(ge?Ft(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(ge){It!==ge&&!Y&&(i.stencilMask(ge),It=ge)},setFunc:function(ge,On,vn){(pt!==ge||Xt!==On||Tt!==vn)&&(i.stencilFunc(ge,On,vn),pt=ge,Xt=On,Tt=vn)},setOp:function(ge,On,vn){(mt!==ge||Ot!==On||ee!==vn)&&(i.stencilOp(ge,On,vn),mt=ge,Ot=On,ee=vn)},setLocked:function(ge){Y=ge},setClear:function(ge){Le!==ge&&(i.clearStencil(ge),Le=ge)},reset:function(){Y=!1,It=null,pt=null,Xt=null,Tt=null,mt=null,Ot=null,ee=null,Le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},g=new WeakMap,m=[],x=null,v=!1,p=null,d=null,T=null,M=null,S=null,O=null,R=null,P=new de(0,0,0),F=0,C=!1,w=null,G=null,J=null,X=null,et=null,ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,yt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),st=yt>=1):ot.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),st=yt>=2);let xt=null,Ct={},Pt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),Ht=new Be().fromArray(Pt),lt=new Be().fromArray(se);function At(Y,It,pt,Xt){let Tt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(Y,mt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<pt;Ot++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,Xt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(It+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return mt}let Yt={};Yt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Yt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Yt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ft(i.DEPTH_TEST),o.setFunc(ir),Re(!1),Te(ef),Ft(i.CULL_FACE),$(cs);function Ft(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function Wt(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function oe(Y,It){return f[Y]!==It?(i.bindFramebuffer(Y,It),f[Y]=It,Y===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=It),Y===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=It),!0):!1}function Qt(Y,It){let pt=m,Xt=!1;if(Y){pt=g.get(It),pt===void 0&&(pt=[],g.set(It,pt));let Tt=Y.textures;if(pt.length!==Tt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Ot=Tt.length;mt<Ot;mt++)pt[mt]=i.COLOR_ATTACHMENT0+mt;pt.length=Tt.length,Xt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Xt=!0);Xt&&i.drawBuffers(pt)}function Ee(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}let Pe={[Cs]:i.FUNC_ADD,[dp]:i.FUNC_SUBTRACT,[pp]:i.FUNC_REVERSE_SUBTRACT};Pe[mp]=i.MIN,Pe[gp]=i.MAX;let ye={[xp]:i.ZERO,[_p]:i.ONE,[vp]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[bp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[wp]:i.ONE_MINUS_DST_COLOR,[Sp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Cp]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function $(Y,It,pt,Xt,Tt,mt,Ot,ee,Le,ge){if(Y===cs){v===!0&&(Wt(i.BLEND),v=!1);return}if(v===!1&&(Ft(i.BLEND),v=!0),Y!==fp){if(Y!==p||ge!==C){if((d!==Cs||S!==Cs)&&(i.blendEquation(i.FUNC_ADD),d=Cs,S=Cs),ge)switch(Y){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}T=null,M=null,O=null,R=null,P.set(0,0,0),F=0,p=Y,C=ge}return}Tt=Tt||It,mt=mt||pt,Ot=Ot||Xt,(It!==d||Tt!==S)&&(i.blendEquationSeparate(Pe[It],Pe[Tt]),d=It,S=Tt),(pt!==T||Xt!==M||mt!==O||Ot!==R)&&(i.blendFuncSeparate(ye[pt],ye[Xt],ye[mt],ye[Ot]),T=pt,M=Xt,O=mt,R=Ot),(ee.equals(P)===!1||Le!==F)&&(i.blendColor(ee.r,ee.g,ee.b,Le),P.copy(ee),F=Le),p=Y,C=!1}function re(Y,It){Y.side===on?Wt(i.CULL_FACE):Ft(i.CULL_FACE);let pt=Y.side===Gn;It&&(pt=!pt),Re(pt),Y.blending===nr&&Y.transparent===!1?$(cs):$(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Xt=Y.stencilWrite;a.setTest(Xt),Xt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),pe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ft(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(Y){w!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),w=Y)}function Te(Y){Y!==hp?(Ft(i.CULL_FACE),Y!==G&&(Y===ef?i.cullFace(i.BACK):Y===up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),G=Y}function Jt(Y){Y!==J&&(st&&i.lineWidth(Y),J=Y)}function pe(Y,It,pt){Y?(Ft(i.POLYGON_OFFSET_FILL),(X!==It||et!==pt)&&(i.polygonOffset(It,pt),X=It,et=pt)):Wt(i.POLYGON_OFFSET_FILL)}function te(Y){Y?Ft(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function _e(Y){Y===void 0&&(Y=i.TEXTURE0+ft-1),xt!==Y&&(i.activeTexture(Y),xt=Y)}function Se(Y,It,pt){pt===void 0&&(xt===null?pt=i.TEXTURE0+ft-1:pt=xt);let Xt=Ct[pt];Xt===void 0&&(Xt={type:void 0,texture:void 0},Ct[pt]=Xt),(Xt.type!==Y||Xt.texture!==It)&&(xt!==pt&&(i.activeTexture(pt),xt=pt),i.bindTexture(Y,It||Yt[Y]),Xt.type=Y,Xt.texture=It)}function k(){let Y=Ct[xt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function zt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Kt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Vt(Y){Ht.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ht.copy(Y))}function ae(Y){lt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),lt.copy(Y))}function ne(Y,It){let pt=l.get(It);pt===void 0&&(pt=new WeakMap,l.set(It,pt));let Xt=pt.get(Y);Xt===void 0&&(Xt=i.getUniformBlockIndex(It,Y.name),pt.set(Y,Xt))}function Mt(Y,It){let Xt=l.get(It).get(Y);c.get(It)!==Xt&&(i.uniformBlockBinding(It,Xt,Y.__bindingPointIndex),c.set(It,Xt))}function q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xt=null,Ct={},f={},g=new WeakMap,m=[],x=null,v=!1,p=null,d=null,T=null,M=null,S=null,O=null,R=null,P=new de(0,0,0),F=0,C=!1,w=null,G=null,J=null,X=null,et=null,Ht.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ft,disable:Wt,bindFramebuffer:oe,drawBuffers:Qt,useProgram:Ee,setBlending:$,setMaterial:re,setFlipSided:Re,setCullFace:Te,setLineWidth:Jt,setPolygonOffset:pe,setScissorTest:te,activeTexture:_e,bindTexture:Se,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:it,texImage2D:Kt,texImage3D:Et,updateUBOMapping:ne,uniformBlockBinding:Mt,texStorage2D:zt,texStorage3D:Zt,texSubImage2D:_t,texSubImage3D:bt,compressedTexSubImage2D:dt,compressedTexSubImage3D:$t,scissor:Vt,viewport:ae,reset:q}}function Uy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,u=new WeakMap,f,g=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,E){return m?new OffscreenCanvas(k,E):jr("canvas")}function v(k,E,it){let _t=1,bt=Se(k);if((bt.width>it||bt.height>it)&&(_t=it/Math.max(bt.width,bt.height)),_t<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let dt=Math.floor(_t*bt.width),$t=Math.floor(_t*bt.height);f===void 0&&(f=x(dt,$t));let zt=E?x(dt,$t):f;return zt.width=dt,zt.height=$t,zt.getContext("2d").drawImage(k,0,0,dt,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+dt+"x"+$t+")."),zt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),k;return k}function p(k){return k.generateMipmaps}function d(k){i.generateMipmap(k)}function T(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(k,E,it,_t,bt=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let dt=E;if(E===i.RED&&(it===i.FLOAT&&(dt=i.R32F),it===i.HALF_FLOAT&&(dt=i.R16F),it===i.UNSIGNED_BYTE&&(dt=i.R8)),E===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.R8UI),it===i.UNSIGNED_SHORT&&(dt=i.R16UI),it===i.UNSIGNED_INT&&(dt=i.R32UI),it===i.BYTE&&(dt=i.R8I),it===i.SHORT&&(dt=i.R16I),it===i.INT&&(dt=i.R32I)),E===i.RG&&(it===i.FLOAT&&(dt=i.RG32F),it===i.HALF_FLOAT&&(dt=i.RG16F),it===i.UNSIGNED_BYTE&&(dt=i.RG8)),E===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RG8UI),it===i.UNSIGNED_SHORT&&(dt=i.RG16UI),it===i.UNSIGNED_INT&&(dt=i.RG32UI),it===i.BYTE&&(dt=i.RG8I),it===i.SHORT&&(dt=i.RG16I),it===i.INT&&(dt=i.RG32I)),E===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),it===i.UNSIGNED_INT&&(dt=i.RGB32UI),it===i.BYTE&&(dt=i.RGB8I),it===i.SHORT&&(dt=i.RGB16I),it===i.INT&&(dt=i.RGB32I)),E===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),it===i.UNSIGNED_INT&&(dt=i.RGBA32UI),it===i.BYTE&&(dt=i.RGBA8I),it===i.SHORT&&(dt=i.RGBA16I),it===i.INT&&(dt=i.RGBA32I)),E===i.RGB&&it===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),E===i.RGBA){let $t=bt?ta:Ne.getTransfer(_t);it===i.FLOAT&&(dt=i.RGBA32F),it===i.HALF_FLOAT&&(dt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(dt=$t===ke?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function S(k,E){let it;return k?E===null||E===Ns||E===uo?it=i.DEPTH24_STENCIL8:E===Ui?it=i.DEPTH32F_STENCIL8:E===lo&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ns||E===uo?it=i.DEPTH_COMPONENT24:E===Ui?it=i.DEPTH_COMPONENT32F:E===lo&&(it=i.DEPTH_COMPONENT16),it}function O(k,E){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==$n&&k.minFilter!==Pi?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function R(k){let E=k.target;E.removeEventListener("dispose",R),F(E),E.isVideoTexture&&u.delete(E)}function P(k){let E=k.target;E.removeEventListener("dispose",P),w(E)}function F(k){let E=n.get(k);if(E.__webglInit===void 0)return;let it=k.source,_t=g.get(it);if(_t){let bt=_t[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&C(k),Object.keys(_t).length===0&&g.delete(it)}n.remove(k)}function C(k){let E=n.get(k);i.deleteTexture(E.__webglTexture);let it=k.source,_t=g.get(it);delete _t[E.__cacheKey],o.memory.textures--}function w(k){let E=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(E.__webglFramebuffer[_t]))for(let bt=0;bt<E.__webglFramebuffer[_t].length;bt++)i.deleteFramebuffer(E.__webglFramebuffer[_t][bt]);else i.deleteFramebuffer(E.__webglFramebuffer[_t]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[_t])}else{if(Array.isArray(E.__webglFramebuffer))for(let _t=0;_t<E.__webglFramebuffer.length;_t++)i.deleteFramebuffer(E.__webglFramebuffer[_t]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let _t=0;_t<E.__webglColorRenderbuffer.length;_t++)E.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[_t]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=k.textures;for(let _t=0,bt=it.length;_t<bt;_t++){let dt=n.get(it[_t]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(it[_t])}n.remove(k)}let G=0;function J(){G=0}function X(){let k=G;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),G+=1,k}function et(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function ft(k,E){let it=n.get(k);if(k.isVideoTexture&&te(k),k.isRenderTargetTexture===!1&&k.version>0&&it.__version!==k.version){let _t=k.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(it,k,E);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+E)}function st(k,E){let it=n.get(k);if(k.version>0&&it.__version!==k.version){Yt(it,k,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+E)}function yt(k,E){let it=n.get(k);if(k.version>0&&it.__version!==k.version){Yt(it,k,E);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+E)}function ot(k,E){let it=n.get(k);if(k.version>0&&it.__version!==k.version){Ft(it,k,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+E)}let xt={[mi]:i.REPEAT,[As]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},Ct={[$n]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[Pi]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},Pt={[Gp]:i.NEVER,[Zp]:i.ALWAYS,[Hp]:i.LESS,[gf]:i.LEQUAL,[Wp]:i.EQUAL,[Yp]:i.GEQUAL,[Xp]:i.GREATER,[qp]:i.NOTEQUAL};function se(k,E){if(E.type===Ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pi||E.magFilter===zl||E.magFilter===Ia||E.magFilter===qi||E.minFilter===Pi||E.minFilter===zl||E.minFilter===Ia||E.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,xt[E.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,xt[E.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,xt[E.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Ct[E.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Ct[E.minFilter]),E.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$n||E.minFilter!==Ia&&E.minFilter!==qi||E.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(k,E){let it=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",R));let _t=E.source,bt=g.get(_t);bt===void 0&&(bt={},g.set(_t,bt));let dt=et(E);if(dt!==k.__cacheKey){bt[dt]===void 0&&(bt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,it=!0),bt[dt].usedTimes++;let $t=bt[k.__cacheKey];$t!==void 0&&(bt[k.__cacheKey].usedTimes--,$t.usedTimes===0&&C(E)),k.__cacheKey=dt,k.__webglTexture=bt[dt].texture}return it}function lt(k,E,it){return Math.floor(Math.floor(k/it)/E)}function At(k,E,it,_t){let dt=k.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,it,_t,E.data);else{dt.sort((Et,Vt)=>Et.start-Vt.start);let $t=0;for(let Et=1;Et<dt.length;Et++){let Vt=dt[$t],ae=dt[Et],ne=Vt.start+Vt.count,Mt=lt(ae.start,E.width,4),q=lt(Vt.start,E.width,4);ae.start<=ne+1&&Mt===q&&lt(ae.start+ae.count-1,E.width,4)===Mt?Vt.count=Math.max(Vt.count,ae.start+ae.count-Vt.start):(++$t,dt[$t]=ae)}dt.length=$t+1;let zt=i.getParameter(i.UNPACK_ROW_LENGTH),Zt=i.getParameter(i.UNPACK_SKIP_PIXELS),Kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Et=0,Vt=dt.length;Et<Vt;Et++){let ae=dt[Et],ne=Math.floor(ae.start/4),Mt=Math.ceil(ae.count/4),q=ne%E.width,Y=Math.floor(ne/E.width),It=Mt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,q),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(i.TEXTURE_2D,0,q,Y,It,pt,it,_t,E.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,zt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Kt)}}function Yt(k,E,it){let _t=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(_t=i.TEXTURE_3D);let bt=Ht(k,E),dt=E.source;e.bindTexture(_t,k.__webglTexture,i.TEXTURE0+it);let $t=n.get(dt);if(dt.version!==$t.__version||bt===!0){e.activeTexture(i.TEXTURE0+it);let zt=Ne.getPrimaries(Ne.workingColorSpace),Zt=E.colorSpace===hs?null:Ne.getPrimaries(E.colorSpace),Kt=E.colorSpace===hs||zt===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Et=v(E.image,!1,s.maxTextureSize);Et=_e(E,Et);let Vt=r.convert(E.format,E.colorSpace),ae=r.convert(E.type),ne=M(E.internalFormat,Vt,ae,E.colorSpace,E.isVideoTexture);se(_t,E);let Mt,q=E.mipmaps,Y=E.isVideoTexture!==!0,It=$t.__version===void 0||bt===!0,pt=dt.dataReady,Xt=O(E,Et);if(E.isDepthTexture)ne=S(E.format===fo,E.type),It&&(Y?e.texStorage2D(i.TEXTURE_2D,1,ne,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,ne,Et.width,Et.height,0,Vt,ae,null));else if(E.isDataTexture)if(q.length>0){Y&&It&&e.texStorage2D(i.TEXTURE_2D,Xt,ne,q[0].width,q[0].height);for(let Tt=0,mt=q.length;Tt<mt;Tt++)Mt=q[Tt],Y?pt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,ae,Mt.data):e.texImage2D(i.TEXTURE_2D,Tt,ne,Mt.width,Mt.height,0,Vt,ae,Mt.data);E.generateMipmaps=!1}else Y?(It&&e.texStorage2D(i.TEXTURE_2D,Xt,ne,Et.width,Et.height),pt&&At(E,Et,Vt,ae)):e.texImage2D(i.TEXTURE_2D,0,ne,Et.width,Et.height,0,Vt,ae,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Y&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,ne,q[0].width,q[0].height,Et.depth);for(let Tt=0,mt=q.length;Tt<mt;Tt++)if(Mt=q[Tt],E.format!==_i)if(Vt!==null)if(Y){if(pt)if(E.layerUpdates.size>0){let Ot=bf(Mt.width,Mt.height,E.format,E.type);for(let ee of E.layerUpdates){let Le=Mt.data.subarray(ee*Ot/Mt.data.BYTES_PER_ELEMENT,(ee+1)*Ot/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,ee,Mt.width,Mt.height,1,Vt,Le)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,Et.depth,Vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,ne,Mt.width,Mt.height,Et.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,Mt.width,Mt.height,Et.depth,Vt,ae,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,ne,Mt.width,Mt.height,Et.depth,0,Vt,ae,Mt.data)}else{Y&&It&&e.texStorage2D(i.TEXTURE_2D,Xt,ne,q[0].width,q[0].height);for(let Tt=0,mt=q.length;Tt<mt;Tt++)Mt=q[Tt],E.format!==_i?Vt!==null?Y?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,ne,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?pt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Mt.width,Mt.height,Vt,ae,Mt.data):e.texImage2D(i.TEXTURE_2D,Tt,ne,Mt.width,Mt.height,0,Vt,ae,Mt.data)}else if(E.isDataArrayTexture)if(Y){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,ne,Et.width,Et.height,Et.depth),pt)if(E.layerUpdates.size>0){let Tt=bf(Et.width,Et.height,E.format,E.type);for(let mt of E.layerUpdates){let Ot=Et.data.subarray(mt*Tt/Et.data.BYTES_PER_ELEMENT,(mt+1)*Tt/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,Et.width,Et.height,1,Vt,ae,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Vt,ae,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,Et.width,Et.height,Et.depth,0,Vt,ae,Et.data);else if(E.isData3DTexture)Y?(It&&e.texStorage3D(i.TEXTURE_3D,Xt,ne,Et.width,Et.height,Et.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Vt,ae,Et.data)):e.texImage3D(i.TEXTURE_3D,0,ne,Et.width,Et.height,Et.depth,0,Vt,ae,Et.data);else if(E.isFramebufferTexture){if(It)if(Y)e.texStorage2D(i.TEXTURE_2D,Xt,ne,Et.width,Et.height);else{let Tt=Et.width,mt=Et.height;for(let Ot=0;Ot<Xt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,ne,Tt,mt,0,Vt,ae,null),Tt>>=1,mt>>=1}}else if(q.length>0){if(Y&&It){let Tt=Se(q[0]);e.texStorage2D(i.TEXTURE_2D,Xt,ne,Tt.width,Tt.height)}for(let Tt=0,mt=q.length;Tt<mt;Tt++)Mt=q[Tt],Y?pt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Vt,ae,Mt):e.texImage2D(i.TEXTURE_2D,Tt,ne,Vt,ae,Mt);E.generateMipmaps=!1}else if(Y){if(It){let Tt=Se(Et);e.texStorage2D(i.TEXTURE_2D,Xt,ne,Tt.width,Tt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,ae,Et)}else e.texImage2D(i.TEXTURE_2D,0,ne,Vt,ae,Et);p(E)&&d(_t),$t.__version=dt.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function Ft(k,E,it){if(E.image.length!==6)return;let _t=Ht(k,E),bt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+it);let dt=n.get(bt);if(bt.version!==dt.__version||_t===!0){e.activeTexture(i.TEXTURE0+it);let $t=Ne.getPrimaries(Ne.workingColorSpace),zt=E.colorSpace===hs?null:Ne.getPrimaries(E.colorSpace),Zt=E.colorSpace===hs||$t===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,Vt=[];for(let mt=0;mt<6;mt++)!Kt&&!Et?Vt[mt]=v(E.image[mt],!0,s.maxCubemapSize):Vt[mt]=Et?E.image[mt].image:E.image[mt],Vt[mt]=_e(E,Vt[mt]);let ae=Vt[0],ne=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),q=M(E.internalFormat,ne,Mt,E.colorSpace),Y=E.isVideoTexture!==!0,It=dt.__version===void 0||_t===!0,pt=bt.dataReady,Xt=O(E,ae);se(i.TEXTURE_CUBE_MAP,E);let Tt;if(Kt){Y&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,q,ae.width,ae.height);for(let mt=0;mt<6;mt++){Tt=Vt[mt].mipmaps;for(let Ot=0;Ot<Tt.length;Ot++){let ee=Tt[Ot];E.format!==_i?ne!==null?Y?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,0,0,ee.width,ee.height,ne,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,q,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,0,0,ee.width,ee.height,ne,Mt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot,q,ee.width,ee.height,0,ne,Mt,ee.data)}}}else{if(Tt=E.mipmaps,Y&&It){Tt.length>0&&Xt++;let mt=Se(Vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,q,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(Et){Y?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Vt[mt].width,Vt[mt].height,ne,Mt,Vt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,q,Vt[mt].width,Vt[mt].height,0,ne,Mt,Vt[mt].data);for(let Ot=0;Ot<Tt.length;Ot++){let Le=Tt[Ot].image[mt].image;Y?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,0,0,Le.width,Le.height,ne,Mt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,q,Le.width,Le.height,0,ne,Mt,Le.data)}}else{Y?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ne,Mt,Vt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,q,ne,Mt,Vt[mt]);for(let Ot=0;Ot<Tt.length;Ot++){let ee=Tt[Ot];Y?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,0,0,ne,Mt,ee.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ot+1,q,ne,Mt,ee.image[mt])}}}p(E)&&d(i.TEXTURE_CUBE_MAP),dt.__version=bt.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function Wt(k,E,it,_t,bt,dt){let $t=r.convert(it.format,it.colorSpace),zt=r.convert(it.type),Zt=M(it.internalFormat,$t,zt,it.colorSpace),Kt=n.get(E),Et=n.get(it);if(Et.__renderTarget=E,!Kt.__hasExternalTextures){let Vt=Math.max(1,E.width>>dt),ae=Math.max(1,E.height>>dt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,dt,Zt,Vt,ae,E.depth,0,$t,zt,null):e.texImage2D(bt,dt,Zt,Vt,ae,0,$t,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,bt,Et.__webglTexture,0,Jt(E)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,bt,Et.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(k,E,it){if(i.bindRenderbuffer(i.RENDERBUFFER,k),E.depthBuffer){let _t=E.depthTexture,bt=_t&&_t.isDepthTexture?_t.type:null,dt=S(E.stencilBuffer,bt),$t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=Jt(E);pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,dt,E.width,E.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,k)}else{let _t=E.textures;for(let bt=0;bt<_t.length;bt++){let dt=_t[bt],$t=r.convert(dt.format,dt.colorSpace),zt=r.convert(dt.type),Zt=M(dt.internalFormat,$t,zt,dt.colorSpace),Kt=Jt(E);it&&pe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Zt,E.width,E.height):pe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Zt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Zt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=n.get(E.depthTexture);_t.__renderTarget=E,(!_t.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ft(E.depthTexture,0);let bt=_t.__webglTexture,dt=Jt(E);if(E.depthTexture.format===Kr)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,bt,0);else if(E.depthTexture.format===fo)pe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Ee(k){let E=n.get(k),it=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let _t=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),_t){let bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,_t.removeEventListener("dispose",bt)};_t.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=_t}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");let _t=k.texture.mipmaps;_t&&_t.length>0?Qt(E.__webglFramebuffer[0],k):Qt(E.__webglFramebuffer,k)}else if(it){E.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[_t]),E.__webglDepthbuffer[_t]===void 0)E.__webglDepthbuffer[_t]=i.createRenderbuffer(),oe(E.__webglDepthbuffer[_t],k,!1);else{let bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,dt)}}else{let _t=k.texture.mipmaps;if(_t&&_t.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),oe(E.__webglDepthbuffer,k,!1);else{let bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,dt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(k,E,it){let _t=n.get(k);E!==void 0&&Wt(_t.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&Ee(k)}function ye(k){let E=k.texture,it=n.get(k),_t=n.get(E);k.addEventListener("dispose",P);let bt=k.textures,dt=k.isWebGLCubeRenderTarget===!0,$t=bt.length>1;if($t||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=E.version,o.memory.textures++),dt){it.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(E.mipmaps&&E.mipmaps.length>0){it.__webglFramebuffer[zt]=[];for(let Zt=0;Zt<E.mipmaps.length;Zt++)it.__webglFramebuffer[zt][Zt]=i.createFramebuffer()}else it.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){it.__webglFramebuffer=[];for(let zt=0;zt<E.mipmaps.length;zt++)it.__webglFramebuffer[zt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if($t)for(let zt=0,Zt=bt.length;zt<Zt;zt++){let Kt=n.get(bt[zt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&pe(k)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let zt=0;zt<bt.length;zt++){let Zt=bt[zt];it.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[zt]);let Kt=r.convert(Zt.format,Zt.colorSpace),Et=r.convert(Zt.type),Vt=M(Zt.internalFormat,Kt,Et,Zt.colorSpace,k.isXRRenderTarget===!0),ae=Jt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Vt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,it.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(it.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),se(i.TEXTURE_CUBE_MAP,E);for(let zt=0;zt<6;zt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)Wt(it.__webglFramebuffer[zt][Zt],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Zt);else Wt(it.__webglFramebuffer[zt],k,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);p(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let zt=0,Zt=bt.length;zt<Zt;zt++){let Kt=bt[zt],Et=n.get(Kt);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),se(i.TEXTURE_2D,Kt),Wt(it.__webglFramebuffer,k,Kt,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),p(Kt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(zt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,_t.__webglTexture),se(zt,E),E.mipmaps&&E.mipmaps.length>0)for(let Zt=0;Zt<E.mipmaps.length;Zt++)Wt(it.__webglFramebuffer[Zt],k,E,i.COLOR_ATTACHMENT0,zt,Zt);else Wt(it.__webglFramebuffer,k,E,i.COLOR_ATTACHMENT0,zt,0);p(E)&&d(zt),e.unbindTexture()}k.depthBuffer&&Ee(k)}function $(k){let E=k.textures;for(let it=0,_t=E.length;it<_t;it++){let bt=E[it];if(p(bt)){let dt=T(k),$t=n.get(bt).__webglTexture;e.bindTexture(dt,$t),d(dt),e.unbindTexture()}}}let re=[],Re=[];function Te(k){if(k.samples>0){if(pe(k)===!1){let E=k.textures,it=k.width,_t=k.height,bt=i.COLOR_BUFFER_BIT,dt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(k),zt=E.length>1;if(zt)for(let Kt=0;Kt<E.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer);let Zt=k.texture.mipmaps;Zt&&Zt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Kt=0;Kt<E.length;Kt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Kt]);let Et=n.get(E[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,it,_t,0,0,it,_t,bt,i.NEAREST),c===!0&&(re.length=0,Re.length=0,re.push(i.COLOR_ATTACHMENT0+Kt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(re.push(dt),Re.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let Kt=0;Kt<E.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[Kt]);let Et=n.get(E[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let E=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Jt(k){return Math.min(s.maxSamples,k.samples)}function pe(k){let E=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function te(k){let E=o.render.frame;u.get(k)!==E&&(u.set(k,E),k.update())}function _e(k,E){let it=k.colorSpace,_t=k.format,bt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||it!==sr&&it!==hs&&(Ne.getTransfer(it)===ke?(_t!==_i||bt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),E}function Se(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=J,this.setTexture2D=ft,this.setTexture2DArray=st,this.setTexture3D=yt,this.setTextureCube=ot,this.rebindTextures=Pe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=pe}function Ny(i,t){function e(n,s=hs){let r,o=Ne.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.BYTE;if(n===lf)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===Ns)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===ho)return i.HALF_FLOAT;if(n===uf)return i.ALPHA;if(n===ff)return i.RGB;if(n===_i)return i.RGBA;if(n===Kr)return i.DEPTH_COMPONENT;if(n===fo)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===df)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===Pa||n===La||n===za||n===Da)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Gl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===Jl||n===$l||n===Kl||n===jl||n===Ql||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===ch||n===lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pf||n===hh||n===uh||n===fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===uo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zi({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ff=class extends os{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,g=null,m=null,x=null,v=new Nf,p=e.getContextAttributes(),d=null,T=null,M=[],S=[],O=new Gt,R=null,P=new An;P.viewport=new Be;let F=new An;F.viewport=new Be;let C=[P,F],w=new Ml,G=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let At=M[lt];return At===void 0&&(At=new to,M[lt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(lt){let At=M[lt];return At===void 0&&(At=new to,M[lt]=At),At.getGripSpace()},this.getHand=function(lt){let At=M[lt];return At===void 0&&(At=new to,M[lt]=At),At.getHandSpace()};function X(lt){let At=S.indexOf(lt.inputSource);if(At===-1)return;let Yt=M[At];Yt!==void 0&&(Yt.update(lt.inputSource,lt.frame,l||o),Yt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function et(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",ft);for(let lt=0;lt<M.length;lt++){let At=S[lt];At!==null&&(S[lt]=null,M[lt].disconnect(At))}G=null,J=null,v.reset(),t.setRenderTarget(d),m=null,g=null,f=null,s=null,T=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(lt){l=lt},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",et),s.addEventListener("inputsourceschange",ft),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(O),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,Ft=null,Wt=null;p.depth&&(Wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=p.stencil?fo:Kr,Ft=p.stencil?uo:Ns);let oe={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};f=new XRWebGLBinding(s,e),g=f.createProjectionLayer(oe),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),T=new Gi(g.textureWidth,g.textureHeight,{format:_i,type:Di,depthTexture:new ua(g.textureWidth,g.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Gi(m.framebufferWidth,m.framebufferHeight,{format:_i,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ft(lt){for(let At=0;At<lt.removed.length;At++){let Yt=lt.removed[At],Ft=S.indexOf(Yt);Ft>=0&&(S[Ft]=null,M[Ft].disconnect(Yt))}for(let At=0;At<lt.added.length;At++){let Yt=lt.added[At],Ft=S.indexOf(Yt);if(Ft===-1){for(let oe=0;oe<M.length;oe++)if(oe>=S.length){S.push(Yt),Ft=oe;break}else if(S[oe]===null){S[oe]=Yt,Ft=oe;break}if(Ft===-1)break}let Wt=M[Ft];Wt&&Wt.connect(Yt)}}let st=new K,yt=new K;function ot(lt,At,Yt){st.setFromMatrixPosition(At.matrixWorld),yt.setFromMatrixPosition(Yt.matrixWorld);let Ft=st.distanceTo(yt),Wt=At.projectionMatrix.elements,oe=Yt.projectionMatrix.elements,Qt=Wt[14]/(Wt[10]-1),Ee=Wt[14]/(Wt[10]+1),Pe=(Wt[9]+1)/Wt[5],ye=(Wt[9]-1)/Wt[5],$=(Wt[8]-1)/Wt[0],re=(oe[8]+1)/oe[0],Re=Qt*$,Te=Qt*re,Jt=Ft/(-$+re),pe=Jt*-$;if(At.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(pe),lt.translateZ(Jt),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert(),Wt[10]===-1)lt.projectionMatrix.copy(At.projectionMatrix),lt.projectionMatrixInverse.copy(At.projectionMatrixInverse);else{let te=Qt+Jt,_e=Ee+Jt,Se=Re-pe,k=Te+(Ft-pe),E=Pe*Ee/_e*te,it=ye*Ee/_e*te;lt.projectionMatrix.makePerspective(Se,k,E,it,te,_e),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}}function xt(lt,At){At===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(At.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let At=lt.near,Yt=lt.far;v.texture!==null&&(v.depthNear>0&&(At=v.depthNear),v.depthFar>0&&(Yt=v.depthFar)),w.near=F.near=P.near=At,w.far=F.far=P.far=Yt,(G!==w.near||J!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),G=w.near,J=w.far),P.layers.mask=lt.layers.mask|2,F.layers.mask=lt.layers.mask|4,w.layers.mask=P.layers.mask|F.layers.mask;let Ft=lt.parent,Wt=w.cameras;xt(w,Ft);for(let oe=0;oe<Wt.length;oe++)xt(Wt[oe],Ft);Wt.length===2?ot(w,P,F):w.projectionMatrix.copy(P.projectionMatrix),Ct(lt,w,Ft)};function Ct(lt,At,Yt){Yt===null?lt.matrix.copy(At.matrixWorld):(lt.matrix.copy(Yt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(At.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(At.projectionMatrix),lt.projectionMatrixInverse.copy(At.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Zc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(g===null&&m===null))return c},this.setFoveation=function(lt){c=lt,g!==null&&(g.fixedFoveation=lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Pt=null;function se(lt,At){if(u=At.getViewerPose(l||o),x=At,u!==null){let Yt=u.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let Ft=!1;Yt.length!==w.cameras.length&&(w.cameras.length=0,Ft=!0);for(let Qt=0;Qt<Yt.length;Qt++){let Ee=Yt[Qt],Pe=null;if(m!==null)Pe=m.getViewport(Ee);else{let $=f.getViewSubImage(g,Ee);Pe=$.viewport,Qt===0&&(t.setRenderTargetTextures(T,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(T))}let ye=C[Qt];ye===void 0&&(ye=new An,ye.layers.enable(Qt),ye.viewport=new Be,C[Qt]=ye),ye.matrix.fromArray(Ee.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ee.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Qt===0&&(w.matrix.copy(ye.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ft===!0&&w.cameras.push(ye)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Qt=f.getDepthInformation(Yt[0]);Qt&&Qt.isValid&&Qt.texture&&v.init(t,Qt,s.renderState)}}for(let Yt=0;Yt<M.length;Yt++){let Ft=S[Yt],Wt=M[Yt];Ft!==null&&Wt!==void 0&&Wt.update(Ft,At,l||o)}Pt&&Pt(lt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),x=null}let Ht=new Rm;Ht.setAnimationLoop(se),this.setAnimationLoop=function(lt){Pt=lt},this.dispose=function(){}}},mr=new Li,By=new We;function ky(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,vf(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,T,M,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),g(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,T,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Gn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Gn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let T=t.get(d),M=T.envMap,S=T.envMapRotation;M&&(p.envMap.value=M,mr.copy(S),mr.x*=-1,mr.y*=-1,mr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(mr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,T,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*T,p.scale.value=M*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function g(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,T){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let T=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,M){let S=M.program;n.uniformBlockBinding(T,S)}function l(T,M){let S=s[T.id];S===void 0&&(x(T),S=u(T),s[T.id]=S,T.addEventListener("dispose",p));let O=M.program;n.updateUBOMapping(T,O);let R=t.render.frame;r[T.id]!==R&&(g(T),r[T.id]=R)}function u(T){let M=f();T.__bindingPointIndex=M;let S=i.createBuffer(),O=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(T){let M=s[T.id],S=T.uniforms,O=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,P=S.length;R<P;R++){let F=Array.isArray(S[R])?S[R]:[S[R]];for(let C=0,w=F.length;C<w;C++){let G=F[C];if(m(G,R,C,O)===!0){let J=G.__offset,X=Array.isArray(G.value)?G.value:[G.value],et=0;for(let ft=0;ft<X.length;ft++){let st=X[ft],yt=v(st);typeof st=="number"||typeof st=="boolean"?(G.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,J+et,G.__data)):st.isMatrix3?(G.__data[0]=st.elements[0],G.__data[1]=st.elements[1],G.__data[2]=st.elements[2],G.__data[3]=0,G.__data[4]=st.elements[3],G.__data[5]=st.elements[4],G.__data[6]=st.elements[5],G.__data[7]=0,G.__data[8]=st.elements[6],G.__data[9]=st.elements[7],G.__data[10]=st.elements[8],G.__data[11]=0):(st.toArray(G.__data,et),et+=yt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,M,S,O){let R=T.value,P=M+"_"+S;if(O[P]===void 0)return typeof R=="number"||typeof R=="boolean"?O[P]=R:O[P]=R.clone(),!0;{let F=O[P];if(typeof R=="number"||typeof R=="boolean"){if(F!==R)return O[P]=R,!0}else if(F.equals(R)===!1)return F.copy(R),!0}return!1}function x(T){let M=T.uniforms,S=0,O=16;for(let P=0,F=M.length;P<F;P++){let C=Array.isArray(M[P])?M[P]:[M[P]];for(let w=0,G=C.length;w<G;w++){let J=C[w],X=Array.isArray(J.value)?J.value:[J.value];for(let et=0,ft=X.length;et<ft;et++){let st=X[et],yt=v(st),ot=S%O,xt=ot%yt.boundary,Ct=ot+xt;S+=xt,Ct!==0&&O-Ct<yt.storage&&(S+=O-Ct),J.__data=new Float32Array(yt.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=S,S+=yt.storage}}}let R=S%O;return R>0&&(S+=O-R),T.__size=S,T.__cache={},this}function v(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function p(T){let M=T.target;M.removeEventListener("dispose",p);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var xh=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,O=!1;this._outputColorSpace=Ve;let R=0,P=0,F=null,C=-1,w=null,G=new Be,J=new Be,X=null,et=new de(0),ft=0,st=e.width,yt=e.height,ot=1,xt=null,Ct=null,Pt=new Be(0,0,st,yt),se=new Be(0,0,st,yt),Ht=!1,lt=new no,At=!1,Yt=!1,Ft=new We,Wt=new We,oe=new K,Qt=new Be,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function ye(){return F===null?ot:1}let $=n;function re(y,N){return e.getContext(y,N)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sl}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),$===null){let N="webgl2";if($=re(N,y),$===null)throw re(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Re,Te,Jt,pe,te,_e,Se,k,E,it,_t,bt,dt,$t,zt,Zt,Kt,Et,Vt,ae,ne,Mt,q,Y;function It(){Re=new rv($),Re.init(),Mt=new Ny($,Re),Te=new j_($,Re,t,Mt),Jt=new Dy($,Re),Te.reverseDepthBuffer&&g&&Jt.buffers.depth.setReversed(!0),pe=new cv($),te=new My,_e=new Uy($,Re,Jt,te,Te,Mt,pe),Se=new tv(S),k=new sv(S),E=new p1($),q=new $_($,E),it=new ov($,E,pe,q),_t=new hv($,it,E,pe),Vt=new lv($,Te,_e),Zt=new Q_(te),bt=new yy(S,Se,k,Re,Te,q,Zt),dt=new ky(S,te),$t=new by,zt=new Ry(Re),Et=new J_(S,Se,k,Jt,_t,m,c),Kt=new Ly(S,_t,Te),Y=new Vy($,pe,Te,Jt),ae=new K_($,Re,pe),ne=new av($,Re,pe),pe.programs=bt.programs,S.capabilities=Te,S.extensions=Re,S.properties=te,S.renderLists=$t,S.shadowMap=Kt,S.state=Jt,S.info=pe}It();let pt=new Ff(S,$);this.xr=pt,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let y=Re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(y){y!==void 0&&(ot=y,this.setSize(st,yt,!1))},this.getSize=function(y){return y.set(st,yt)},this.setSize=function(y,N,V=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=y,yt=N,e.width=Math.floor(y*ot),e.height=Math.floor(N*ot),V===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(st*ot,yt*ot).floor()},this.setDrawingBufferSize=function(y,N,V){st=y,yt=N,ot=V,e.width=Math.floor(y*V),e.height=Math.floor(N*V),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(G)},this.getViewport=function(y){return y.copy(Pt)},this.setViewport=function(y,N,V,Z){y.isVector4?Pt.set(y.x,y.y,y.z,y.w):Pt.set(y,N,V,Z),Jt.viewport(G.copy(Pt).multiplyScalar(ot).round())},this.getScissor=function(y){return y.copy(se)},this.setScissor=function(y,N,V,Z){y.isVector4?se.set(y.x,y.y,y.z,y.w):se.set(y,N,V,Z),Jt.scissor(J.copy(se).multiplyScalar(ot).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(y){Jt.setScissorTest(Ht=y)},this.setOpaqueSort=function(y){xt=y},this.setTransparentSort=function(y){Ct=y},this.getClearColor=function(y){return y.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,V=!0){let Z=0;if(y){let B=!1;if(F!==null){let tt=F.texture.format;B=tt===kl||tt===Bl||tt===Ol}if(B){let tt=F.texture.type,at=tt===Di||tt===Ns||tt===lo||tt===uo||tt===Ul||tt===Nl,ct=Et.getClearColor(),gt=Et.getClearAlpha(),vt=ct.r,St=ct.g,ut=ct.b;at?(x[0]=vt,x[1]=St,x[2]=ut,x[3]=gt,$.clearBufferuiv($.COLOR,0,x)):(v[0]=vt,v[1]=St,v[2]=ut,v[3]=gt,$.clearBufferiv($.COLOR,0,v))}else Z|=$.COLOR_BUFFER_BIT}N&&(Z|=$.DEPTH_BUFFER_BIT),V&&(Z|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Et.dispose(),$t.dispose(),zt.dispose(),te.dispose(),Se.dispose(),k.dispose(),_t.dispose(),q.dispose(),Y.dispose(),bt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",bn),pt.removeEventListener("sessionend",Qn),en.stop()};function Xt(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let y=pe.autoReset,N=Kt.enabled,V=Kt.autoUpdate,Z=Kt.needsUpdate,B=Kt.type;It(),pe.autoReset=y,Kt.enabled=N,Kt.autoUpdate=V,Kt.needsUpdate=Z,Kt.type=B}function mt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ot(y){let N=y.target;N.removeEventListener("dispose",Ot),ee(N)}function ee(y){Le(y),te.remove(y)}function Le(y){let N=te.get(y).programs;N!==void 0&&(N.forEach(function(V){bt.releaseProgram(V)}),y.isShaderMaterial&&bt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,V,Z,B,tt){N===null&&(N=Ee);let at=B.isMesh&&B.matrixWorld.determinant()<0,ct=gs(y,N,V,Z,B);Jt.setMaterial(Z,at);let gt=V.index,vt=1;if(Z.wireframe===!0){if(gt=it.getWireframeAttribute(V),gt===void 0)return;vt=2}let St=V.drawRange,ut=V.attributes.position,wt=St.start*vt,Lt=(St.start+St.count)*vt;tt!==null&&(wt=Math.max(wt,tt.start*vt),Lt=Math.min(Lt,(tt.start+tt.count)*vt)),gt!==null?(wt=Math.max(wt,0),Lt=Math.min(Lt,gt.count)):ut!=null&&(wt=Math.max(wt,0),Lt=Math.min(Lt,ut.count));let Nt=Lt-wt;if(Nt<0||Nt===1/0)return;q.setup(B,Z,ct,V,gt);let Ut,jt=ae;if(gt!==null&&(Ut=E.get(gt),jt=ne,jt.setIndex(Ut)),B.isMesh)Z.wireframe===!0?(Jt.setLineWidth(Z.wireframeLinewidth*ye()),jt.setMode($.LINES)):jt.setMode($.TRIANGLES);else if(B.isLine){let qt=Z.linewidth;qt===void 0&&(qt=1),Jt.setLineWidth(qt*ye()),B.isLineSegments?jt.setMode($.LINES):B.isLineLoop?jt.setMode($.LINE_LOOP):jt.setMode($.LINE_STRIP)}else B.isPoints?jt.setMode($.POINTS):B.isSprite&&jt.setMode($.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let qt=B._multiDrawStarts,me=B._multiDrawCounts,ce=B._multiDrawCount,Je=gt?E.get(gt).bytesPerElement:1,Ge=te.get(Z).currentProgram.getUniforms();for(let je=0;je<ce;je++)Ge.setValue($,"_gl_DrawID",je),jt.render(qt[je]/Je,me[je])}else if(B.isInstancedMesh)jt.renderInstances(wt,Nt,B.count);else if(V.isInstancedBufferGeometry){let qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,me=Math.min(V.instanceCount,qt);jt.renderInstances(wt,Nt,me)}else jt.render(wt,Nt)};function ge(y,N,V){y.transparent===!0&&y.side===on&&y.forceSinglePass===!1?(y.side=Gn,y.needsUpdate=!0,ei(y,N,V),y.side=rs,y.needsUpdate=!0,ei(y,N,V),y.side=on):ei(y,N,V)}this.compile=function(y,N,V=null){V===null&&(V=y),d=zt.get(V),d.init(N),M.push(d),V.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),y!==V&&y.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();let Z=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let tt=B.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){let ct=tt[at];ge(ct,V,B),Z.add(ct)}else ge(tt,V,B),Z.add(tt)}),d=M.pop(),Z},this.compileAsync=function(y,N,V=null){let Z=this.compile(y,N,V);return new Promise(B=>{function tt(){if(Z.forEach(function(at){te.get(at).currentProgram.isReady()&&Z.delete(at)}),Z.size===0){B(y);return}setTimeout(tt,10)}Re.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let On=null;function vn(y){On&&On(y)}function bn(){en.stop()}function Qn(){en.start()}let en=new Rm;en.setAnimationLoop(vn),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(y){On=y,pt.setAnimationLoop(y),y===null?en.stop():en.start()},pt.addEventListener("sessionstart",bn),pt.addEventListener("sessionend",Qn),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(N),N=pt.getCamera()),y.isScene===!0&&y.onBeforeRender(S,y,N,F),d=zt.get(y,M.length),d.init(N),M.push(d),Wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),lt.setFromProjectionMatrix(Wt),Yt=this.localClippingEnabled,At=Zt.init(this.clippingPlanes,Yt),p=$t.get(y,T.length),p.init(),T.push(p),pt.enabled===!0&&pt.isPresenting===!0){let tt=S.xr.getDepthSensingMesh();tt!==null&&ti(tt,N,-1/0,S.sortObjects)}ti(y,N,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(xt,Ct),Pe=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Pe&&Et.addToRenderList(p,y),this.info.render.frame++,At===!0&&Zt.beginShadows();let V=d.state.shadowsArray;Kt.render(V,y,N),At===!0&&Zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,B=p.transmissive;if(d.setupLights(),N.isArrayCamera){let tt=N.cameras;if(B.length>0)for(let at=0,ct=tt.length;at<ct;at++){let gt=tt[at];Si(Z,B,y,gt)}Pe&&Et.render(y);for(let at=0,ct=tt.length;at<ct;at++){let gt=tt[at];ps(p,y,gt,gt.viewport)}}else B.length>0&&Si(Z,B,y,N),Pe&&Et.render(y),ps(p,y,N);F!==null&&P===0&&(_e.updateMultisampleRenderTarget(F),_e.updateRenderTargetMipmap(F)),y.isScene===!0&&y.onAfterRender(S,y,N),q.resetDefaultState(),C=-1,w=null,M.pop(),M.length>0?(d=M[M.length-1],At===!0&&Zt.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function ti(y,N,V,Z){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||lt.intersectsSprite(y)){Z&&Qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Wt);let at=_t.update(y),ct=y.material;ct.visible&&p.push(y,at,ct,V,Qt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||lt.intersectsObject(y))){let at=_t.update(y),ct=y.material;if(Z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Qt.copy(y.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Qt.copy(at.boundingSphere.center)),Qt.applyMatrix4(y.matrixWorld).applyMatrix4(Wt)),Array.isArray(ct)){let gt=at.groups;for(let vt=0,St=gt.length;vt<St;vt++){let ut=gt[vt],wt=ct[ut.materialIndex];wt&&wt.visible&&p.push(y,at,wt,V,Qt.z,ut)}}else ct.visible&&p.push(y,at,ct,V,Qt.z,null)}}let tt=y.children;for(let at=0,ct=tt.length;at<ct;at++)ti(tt[at],N,V,Z)}function ps(y,N,V,Z){let B=y.opaque,tt=y.transmissive,at=y.transparent;d.setupLightsView(V),At===!0&&Zt.setGlobalState(S.clippingPlanes,V),Z&&Jt.viewport(G.copy(Z)),B.length>0&&bi(B,N,V),tt.length>0&&bi(tt,N,V),at.length>0&&bi(at,N,V),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function Si(y,N,V,Z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new Gi(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?ho:Di,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let tt=d.state.transmissionRenderTarget[Z.id],at=Z.viewport||G;tt.setSize(at.z*S.transmissionResolutionScale,at.w*S.transmissionResolutionScale);let ct=S.getRenderTarget();S.setRenderTarget(tt),S.getClearColor(et),ft=S.getClearAlpha(),ft<1&&S.setClearColor(16777215,.5),S.clear(),Pe&&Et.render(V);let gt=S.toneMapping;S.toneMapping=ls;let vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),At===!0&&Zt.setGlobalState(S.clippingPlanes,Z),bi(y,V,Z),_e.updateMultisampleRenderTarget(tt),_e.updateRenderTargetMipmap(tt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ut=0,wt=N.length;ut<wt;ut++){let Lt=N[ut],Nt=Lt.object,Ut=Lt.geometry,jt=Lt.material,qt=Lt.group;if(jt.side===on&&Nt.layers.test(Z.layers)){let me=jt.side;jt.side=Gn,jt.needsUpdate=!0,ms(Nt,V,Z,Ut,jt,qt),jt.side=me,jt.needsUpdate=!0,St=!0}}St===!0&&(_e.updateMultisampleRenderTarget(tt),_e.updateRenderTargetMipmap(tt))}S.setRenderTarget(ct),S.setClearColor(et,ft),vt!==void 0&&(Z.viewport=vt),S.toneMapping=gt}function bi(y,N,V){let Z=N.isScene===!0?N.overrideMaterial:null;for(let B=0,tt=y.length;B<tt;B++){let at=y[B],ct=at.object,gt=at.geometry,vt=at.group,St=at.material;St.allowOverride===!0&&Z!==null&&(St=Z),ct.layers.test(V.layers)&&ms(ct,N,V,gt,St,vt)}}function ms(y,N,V,Z,B,tt){y.onBeforeRender(S,N,V,Z,B,tt),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(S,N,V,Z,y,tt),B.transparent===!0&&B.side===on&&B.forceSinglePass===!1?(B.side=Gn,B.needsUpdate=!0,S.renderBufferDirect(V,N,Z,B,y,tt),B.side=rs,B.needsUpdate=!0,S.renderBufferDirect(V,N,Z,B,y,tt),B.side=on):S.renderBufferDirect(V,N,Z,B,y,tt),y.onAfterRender(S,N,V,Z,B,tt)}function ei(y,N,V){N.isScene!==!0&&(N=Ee);let Z=te.get(y),B=d.state.lights,tt=d.state.shadowsArray,at=B.state.version,ct=bt.getParameters(y,B.state,tt,N,V),gt=bt.getProgramCacheKey(ct),vt=Z.programs;Z.environment=y.isMeshStandardMaterial?N.environment:null,Z.fog=N.fog,Z.envMap=(y.isMeshStandardMaterial?k:Se).get(y.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,vt===void 0&&(y.addEventListener("dispose",Ot),vt=new Map,Z.programs=vt);let St=vt.get(gt);if(St!==void 0){if(Z.currentProgram===St&&Z.lightsStateVersion===at)return Oi(y,ct),St}else ct.uniforms=bt.getUniforms(y),y.onBeforeCompile(ct,S),St=bt.acquireProgram(ct,gt),vt.set(gt,St),Z.uniforms=ct.uniforms;let ut=Z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ut.clippingPlanes=Zt.uniform),Oi(y,ct),Z.needsLights=D(y),Z.lightsStateVersion=at,Z.needsLights&&(ut.ambientLightColor.value=B.state.ambient,ut.lightProbe.value=B.state.probe,ut.directionalLights.value=B.state.directional,ut.directionalLightShadows.value=B.state.directionalShadow,ut.spotLights.value=B.state.spot,ut.spotLightShadows.value=B.state.spotShadow,ut.rectAreaLights.value=B.state.rectArea,ut.ltc_1.value=B.state.rectAreaLTC1,ut.ltc_2.value=B.state.rectAreaLTC2,ut.pointLights.value=B.state.point,ut.pointLightShadows.value=B.state.pointShadow,ut.hemisphereLights.value=B.state.hemi,ut.directionalShadowMap.value=B.state.directionalShadowMap,ut.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ut.spotShadowMap.value=B.state.spotShadowMap,ut.spotLightMatrix.value=B.state.spotLightMatrix,ut.spotLightMap.value=B.state.spotLightMap,ut.pointShadowMap.value=B.state.pointShadowMap,ut.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=St,Z.uniformsList=null,St}function Fi(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=xo.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function Oi(y,N){let V=te.get(y);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function gs(y,N,V,Z,B){N.isScene!==!0&&(N=Ee),_e.resetTextureUnits();let tt=N.fog,at=Z.isMeshStandardMaterial?N.environment:null,ct=F===null?S.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:sr,gt=(Z.isMeshStandardMaterial?k:Se).get(Z.envMap||at),vt=Z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,St=!!V.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ut=!!V.morphAttributes.position,wt=!!V.morphAttributes.normal,Lt=!!V.morphAttributes.color,Nt=ls;Z.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Nt=S.toneMapping);let Ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,jt=Ut!==void 0?Ut.length:0,qt=te.get(Z),me=d.state.lights;if(At===!0&&(Yt===!0||y!==w)){let nn=y===w&&Z.id===C;Zt.setState(Z,y,nn)}let ce=!1;Z.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==me.state.version||qt.outputColorSpace!==ct||B.isBatchedMesh&&qt.batching===!1||!B.isBatchedMesh&&qt.batching===!0||B.isBatchedMesh&&qt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&qt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&qt.instancing===!1||!B.isInstancedMesh&&qt.instancing===!0||B.isSkinnedMesh&&qt.skinning===!1||!B.isSkinnedMesh&&qt.skinning===!0||B.isInstancedMesh&&qt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&qt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&qt.instancingMorph===!1&&B.morphTexture!==null||qt.envMap!==gt||Z.fog===!0&&qt.fog!==tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Zt.numPlanes||qt.numIntersection!==Zt.numIntersection)||qt.vertexAlphas!==vt||qt.vertexTangents!==St||qt.morphTargets!==ut||qt.morphNormals!==wt||qt.morphColors!==Lt||qt.toneMapping!==Nt||qt.morphTargetsCount!==jt)&&(ce=!0):(ce=!0,qt.__version=Z.version);let Je=qt.currentProgram;ce===!0&&(Je=ei(Z,N,B));let Ge=!1,je=!1,Zi=!1,ze=Je.getUniforms(),wn=qt.uniforms;if(Jt.useProgram(Je.program)&&(Ge=!0,je=!0,Zi=!0),Z.id!==C&&(C=Z.id,je=!0),Ge||w!==y){Jt.buffers.depth.getReversed()?(Ft.copy(y.projectionMatrix),Kp(Ft),jp(Ft),ze.setValue($,"projectionMatrix",Ft)):ze.setValue($,"projectionMatrix",y.projectionMatrix),ze.setValue($,"viewMatrix",y.matrixWorldInverse);let Ie=ze.map.cameraPosition;Ie!==void 0&&Ie.setValue($,oe.setFromMatrixPosition(y.matrixWorld)),Te.logarithmicDepthBuffer&&ze.setValue($,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ze.setValue($,"isOrthographic",y.isOrthographicCamera===!0),w!==y&&(w=y,je=!0,Zi=!0)}if(B.isSkinnedMesh){ze.setOptional($,B,"bindMatrix"),ze.setOptional($,B,"bindMatrixInverse");let nn=B.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),ze.setValue($,"boneTexture",nn.boneTexture,_e))}B.isBatchedMesh&&(ze.setOptional($,B,"batchingTexture"),ze.setValue($,"batchingTexture",B._matricesTexture,_e),ze.setOptional($,B,"batchingIdTexture"),ze.setValue($,"batchingIdTexture",B._indirectTexture,_e),ze.setOptional($,B,"batchingColorTexture"),B._colorsTexture!==null&&ze.setValue($,"batchingColorTexture",B._colorsTexture,_e));let Hn=V.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&Vt.update(B,V,Je),(je||qt.receiveShadow!==B.receiveShadow)&&(qt.receiveShadow=B.receiveShadow,ze.setValue($,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(wn.envMap.value=gt,wn.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&N.environment!==null&&(wn.envMapIntensity.value=N.environmentIntensity),je&&(ze.setValue($,"toneMappingExposure",S.toneMappingExposure),qt.needsLights&&I(wn,Zi),tt&&Z.fog===!0&&dt.refreshFogUniforms(wn,tt),dt.refreshMaterialUniforms(wn,Z,ot,yt,d.state.transmissionRenderTarget[y.id]),xo.upload($,Fi(qt),wn,_e)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(xo.upload($,Fi(qt),wn,_e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ze.setValue($,"center",B.center),ze.setValue($,"modelViewMatrix",B.modelViewMatrix),ze.setValue($,"normalMatrix",B.normalMatrix),ze.setValue($,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let nn=Z.uniformsGroups;for(let Ie=0,wi=nn.length;Ie<wi;Ie++){let Ji=nn[Ie];Y.update(Ji,Je),Y.bind(Ji,Je)}}return Je}function I(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function D(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(y,N,V){let Z=te.get(y);Z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),te.get(y.texture).__webglTexture=N,te.get(y.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:V,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let V=te.get(y);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};let H=$.createFramebuffer();this.setRenderTarget=function(y,N=0,V=0){F=y,R=N,P=V;let Z=!0,B=null,tt=!1,at=!1;if(y){let gt=te.get(y);if(gt.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer($.FRAMEBUFFER,null),Z=!1;else if(gt.__webglFramebuffer===void 0)_e.setupRenderTarget(y);else if(gt.__hasExternalTextures)_e.rebindTextures(y,te.get(y.texture).__webglTexture,te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ut=y.depthTexture;if(gt.__boundDepthTexture!==ut){if(ut!==null&&te.has(ut)&&(y.width!==ut.image.width||y.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(y)}}let vt=y.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(at=!0);let St=te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(St[N])?B=St[N][V]:B=St[N],tt=!0):y.samples>0&&_e.useMultisampledRTT(y)===!1?B=te.get(y).__webglMultisampledFramebuffer:Array.isArray(St)?B=St[V]:B=St,G.copy(y.viewport),J.copy(y.scissor),X=y.scissorTest}else G.copy(Pt).multiplyScalar(ot).floor(),J.copy(se).multiplyScalar(ot).floor(),X=Ht;if(V!==0&&(B=H),Jt.bindFramebuffer($.FRAMEBUFFER,B)&&Z&&Jt.drawBuffers(y,B),Jt.viewport(G),Jt.scissor(J),Jt.setScissorTest(X),tt){let gt=te.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,V)}else if(at){let gt=te.get(y.texture),vt=N;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,gt.__webglTexture,V,vt)}else if(y!==null&&V!==0){let gt=te.get(y.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,gt.__webglTexture,V)}C=-1},this.readRenderTargetPixels=function(y,N,V,Z,B,tt,at,ct=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt){Jt.bindFramebuffer($.FRAMEBUFFER,gt);try{let vt=y.textures[ct],St=vt.format,ut=vt.type;if(!Te.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-Z&&V>=0&&V<=y.height-B&&(y.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ct),$.readPixels(N,V,Z,B,Mt.convert(St),Mt.convert(ut),tt))}finally{let vt=F!==null?te.get(F).__webglFramebuffer:null;Jt.bindFramebuffer($.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(y,N,V,Z,B,tt,at,ct=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&at!==void 0&&(gt=gt[at]),gt)if(N>=0&&N<=y.width-Z&&V>=0&&V<=y.height-B){Jt.bindFramebuffer($.FRAMEBUFFER,gt);let vt=y.textures[ct],St=vt.format,ut=vt.type;if(!Te.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.bufferData($.PIXEL_PACK_BUFFER,tt.byteLength,$.STREAM_READ),y.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ct),$.readPixels(N,V,Z,B,Mt.convert(St),Mt.convert(ut),0);let Lt=F!==null?te.get(F).__webglFramebuffer:null;Jt.bindFramebuffer($.FRAMEBUFFER,Lt);let Nt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await $p($,Nt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,tt),$.deleteBuffer(wt),$.deleteSync(Nt),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,V=0){let Z=Math.pow(2,-V),B=Math.floor(y.image.width*Z),tt=Math.floor(y.image.height*Z),at=N!==null?N.x:0,ct=N!==null?N.y:0;_e.setTexture2D(y,0),$.copyTexSubImage2D($.TEXTURE_2D,V,0,0,at,ct,B,tt),Jt.unbindTexture()};let Q=$.createFramebuffer(),nt=$.createFramebuffer();this.copyTextureToTexture=function(y,N,V=null,Z=null,B=0,tt=null){tt===null&&(B!==0?(rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=B,B=0):tt=0);let at,ct,gt,vt,St,ut,wt,Lt,Nt,Ut=y.isCompressedTexture?y.mipmaps[tt]:y.image;if(V!==null)at=V.max.x-V.min.x,ct=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,vt=V.min.x,St=V.min.y,ut=V.isBox3?V.min.z:0;else{let Hn=Math.pow(2,-B);at=Math.floor(Ut.width*Hn),ct=Math.floor(Ut.height*Hn),y.isDataArrayTexture?gt=Ut.depth:y.isData3DTexture?gt=Math.floor(Ut.depth*Hn):gt=1,vt=0,St=0,ut=0}Z!==null?(wt=Z.x,Lt=Z.y,Nt=Z.z):(wt=0,Lt=0,Nt=0);let jt=Mt.convert(N.format),qt=Mt.convert(N.type),me;N.isData3DTexture?(_e.setTexture3D(N,0),me=$.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(_e.setTexture2DArray(N,0),me=$.TEXTURE_2D_ARRAY):(_e.setTexture2D(N,0),me=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,N.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,N.unpackAlignment);let ce=$.getParameter($.UNPACK_ROW_LENGTH),Je=$.getParameter($.UNPACK_IMAGE_HEIGHT),Ge=$.getParameter($.UNPACK_SKIP_PIXELS),je=$.getParameter($.UNPACK_SKIP_ROWS),Zi=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ut.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ut.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,vt),$.pixelStorei($.UNPACK_SKIP_ROWS,St),$.pixelStorei($.UNPACK_SKIP_IMAGES,ut);let ze=y.isDataArrayTexture||y.isData3DTexture,wn=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let Hn=te.get(y),nn=te.get(N),Ie=te.get(Hn.__renderTarget),wi=te.get(nn.__renderTarget);Jt.bindFramebuffer($.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ji=0;Ji<gt;Ji++)ze&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(y).__webglTexture,B,ut+Ji),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(N).__webglTexture,tt,Nt+Ji)),$.blitFramebuffer(vt,St,at,ct,wt,Lt,at,ct,$.DEPTH_BUFFER_BIT,$.NEAREST);Jt.bindFramebuffer($.READ_FRAMEBUFFER,null),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||te.has(y)){let Hn=te.get(y),nn=te.get(N);Jt.bindFramebuffer($.READ_FRAMEBUFFER,Q),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,nt);for(let Ie=0;Ie<gt;Ie++)ze?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Hn.__webglTexture,B,ut+Ie):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Hn.__webglTexture,B),wn?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,nn.__webglTexture,tt,Nt+Ie):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,nn.__webglTexture,tt),B!==0?$.blitFramebuffer(vt,St,at,ct,wt,Lt,at,ct,$.COLOR_BUFFER_BIT,$.NEAREST):wn?$.copyTexSubImage3D(me,tt,wt,Lt,Nt+Ie,vt,St,at,ct):$.copyTexSubImage2D(me,tt,wt,Lt,vt,St,at,ct);Jt.bindFramebuffer($.READ_FRAMEBUFFER,null),Jt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else wn?y.isDataTexture||y.isData3DTexture?$.texSubImage3D(me,tt,wt,Lt,Nt,at,ct,gt,jt,qt,Ut.data):N.isCompressedArrayTexture?$.compressedTexSubImage3D(me,tt,wt,Lt,Nt,at,ct,gt,jt,Ut.data):$.texSubImage3D(me,tt,wt,Lt,Nt,at,ct,gt,jt,qt,Ut):y.isDataTexture?$.texSubImage2D($.TEXTURE_2D,tt,wt,Lt,at,ct,jt,qt,Ut.data):y.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,tt,wt,Lt,Ut.width,Ut.height,jt,Ut.data):$.texSubImage2D($.TEXTURE_2D,tt,wt,Lt,at,ct,jt,qt,Ut);$.pixelStorei($.UNPACK_ROW_LENGTH,ce),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Je),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),$.pixelStorei($.UNPACK_SKIP_ROWS,je),$.pixelStorei($.UNPACK_SKIP_IMAGES,Zi),tt===0&&N.generateMipmaps&&$.generateMipmap(me),Jt.unbindTexture()},this.copyTextureToTexture3D=function(y,N,V=null,Z=null,B=0){return rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,V,Z,B)},this.initRenderTarget=function(y){te.get(y).__webglFramebuffer===void 0&&_e.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?_e.setTextureCube(y,0):y.isData3DTexture?_e.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?_e.setTexture2DArray(y,0):_e.setTexture2D(y,0),Jt.unbindTexture()},this.resetState=function(){R=0,P=0,F=null,Jt.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Gy="#38575b",vh="#527875",_r="#cfb286",Fs="#e6d3ac",yh="#b77f6d",Hy="#495975";function Bf(i=!1,t=!1){let e=document.createElement("canvas"),n=i?768:512,s=i?256:512;e.width=n,e.height=s;let r=e.getContext("2d");r.fillStyle=t?Hy:Gy,r.fillRect(0,0,n,s);let o=(m,x,v=2)=>{r.strokeStyle=x,r.lineWidth=v,r.strokeRect(m,m,n-m*2,s-m*2)};for(let[m,x,v]of[[4,Fs,3],[11,_r,5],[19,vh,10],[28,yh,4],[33,Fs,1.8],[39,_r,2],[49,Fs,1.2]])o(m,x,v);function a(m,x,v,p,d,T=0){r.beginPath(),r.ellipse(m,x,v,p,0,0,Math.PI*2),r.fillStyle=d,r.fill(),T&&(r.strokeStyle=_r,r.lineWidth=T,r.stroke())}function c(m,x,v,p,d){r.save(),r.translate(m,x),r.rotate(v),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-p*.88,-p*.85,-p*.69,-p*1.72,0,-p*1.97),r.bezierCurveTo(p*.76,-p*1.67,p*.8,-p*.67,0,0),r.fillStyle=d,r.fill(),r.lineWidth=1.5,r.strokeStyle=_r,r.stroke(),r.beginPath(),r.moveTo(0,-p*.4),r.quadraticCurveTo(p*.13,-p,p*.025,-p*1.65),r.strokeStyle=Fs,r.lineWidth=1,r.stroke(),r.restore()}function l(m,x,v){for(let p=0;p<8;p++)c(m,x,p*Math.PI/4,v,[Fs,vh,yh,vh][p%4]);for(let p=0;p<6;p++)c(m,x,p*Math.PI/3+.15,v*.63,p%2?yh:_r);a(m,x,v*.24,v*.24,_r,1.7),a(m,x,v*.1,v*.1,Fs)}function u(m,x,v,p=1){r.save(),r.translate(m,x),r.rotate(v),r.scale(p,p),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=_r,r.lineWidth=3,r.stroke(),c(41,8,.95,13,vh),c(55,4,2.4,10,yh),c(23,23,2.2,10,Fs),r.restore()}let f=(m,x,v,p,d=23)=>{r.beginPath(),r.roundRect(m,x,v,p,[d,d,d,d]),r.strokeStyle=Fs,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(i){f(88,56,n-176,s-112,42),u(136,128,-.18,1.7),u(n-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(n-239,136,Math.PI+.72,.92),l(n/2,s/2,36);for(let m of[70,n-70])for(let x of[81,s-81])l(m,x,9.5)}else{f(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let m=0;m<4;m++){let x=m*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let m of[75,437])for(let x of[75,437])l(m,x,12)}for(let m=0;m<11e3;m++){let x=Math.sin(m*51.41+4.2)*9754.012%1,v=Math.sin(m*13.8+9)*5347.58%1;r.fillStyle=m%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*n,Math.abs(v)*s,m%4*.52+.36,m%3*.65+.55)}let g=new kn(e);return g.colorSpace=Ve,g.anisotropy=4,g}function Wy(){let i=[],t=(r,o,a,c)=>i.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,f=c-o,g=Math.hypot(u,f);if(g<5e-4)return;let m=-f/g,x=u/g,v=5,p=(d,T,M)=>{let S=d*2*Math.PI/v;return[T+m*l*Math.cos(S),M+x*l*Math.cos(S),l*Math.sin(S)]};for(let d=0;d<v;d++)t(p(d,r,o),p(d+1,r,o),p(d,a,c),p(d+1,a,c))},n=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};n([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}n(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}n(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];n([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new qe;return s.setAttribute("position",new fe(i,3)),s.computeVertexNormals(),s}function Dm({box:i,block:t,cyl:e,surface:n,wood:s,stone:r,boxG:o}){let a=Bf(!0),c=Bf(),l=Bf(!1,!0),u=[c,l].map(O=>n("#eadcc4",O,.83,.03,{emissive:"#d6c6ab",emissiveMap:O,emissiveIntensity:.42})),f=n("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=n("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),m=n("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=n("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),v=n("#b7b7a3",r,.9),p=n("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),d=n("#9f826b",s,.86),T=Wy();function M(O,R,P,F,C,w=3.35,{trim:G=!0,steps:J=!0,blush:X=!1}={}){let et=Math.hypot(P-O,F-R);if(et<2.1)return;let ft=Math.atan2(R-F,P-O),st=Math.cos(ft),yt=Math.sin(ft),ot=(Ht,lt)=>[O+st*Ht+yt*lt,R-yt*Ht+st*lt],xt=(Ht,lt,At,Yt,Ft,Wt,oe)=>{let[Qt,Ee]=ot(Ht,At);i(Qt,lt,Ee,Yt,Ft,Wt,oe,ft)},Ct=Math.max(1,Math.ceil(et/2.83)),Pt=et/Ct,se=C*2;for(let Ht=0;Ht<Ct;Ht++){let lt=(Ht+.5)*Pt;xt(lt,w-.032,0,Pt-.062,.053,se-.08,u[Ht%2]),xt(Ht*Pt+.046,w-.13,0,.146,.212,se+.12,x),xt(Ht*Pt+.046,w-.237,0,.093,.037,se+.1,p);for(let At of[-1,1]){let Yt=At*(C-.094),Ft=Math.min(.59,(Pt-.35)*.27);xt(lt,w-.2,Yt,Pt-.17,.225,.07,f);for(let Wt of[-1,1])xt(lt+Wt*(Pt*.5-.176),w-.36,Yt,.103,.38,.2,m),xt(lt+Wt*(Pt*.5-.176),w-.503,Yt,.168,.085,.23,p);if(G)for(let Wt of[-1,0,1]){let[oe,Qt]=ot(lt+Wt*Ft,Yt);t(oe,w-.495,Qt,Ft*.89,.158,.52,p,ft,T)}}}for(let Ht of[-1,1]){let lt=Ht*(C+.006);xt(et/2,w-.087,lt,et-.08,.075,.103,p),xt(et/2,w-.34,lt,et-.1,.076,.112,X?g:x),G&&xt(et/2,w-.598,lt,et-.16,.053,.088,d)}}function S(O,R,P=3.38,F=!1){i(O,.133,R,.39,.244,.39,v),e(O,(P+.24)*.5,R,.124,P-.24,F?m:g),i(O,P-.16,R,.31,.167,.35,x),i(O,P-.035,R,.39,.085,.42,p)}return{segment:M,column:S}}function Um({block:i,surface:t,stone:e,wood:n}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,v,p,d)=>s[x].push(...v,...p,...d),o=(x,v,p,d,T)=>{r(x,v,p,d),r(x,d,p,T)},a=Math.PI*2,c=(x,v,p)=>[Math.cos(v)*x,p,Math.sin(v)*x];function l(x,v,p=6,d=Math.PI/6){for(let T=1;T<v.length;T++)for(let M=0;M<p;M++){let S=M*a/p+d,O=(M+1)*a/p+d,[R,P]=v[T-1],[F,C]=v[T];o(x,c(P,S,R),c(C,S,F),c(P,O,R),c(C,O,F))}for(let[T,[M,S]]of v.entries())if(T===0||T===v.length-1)for(let O=0;O<p;O++){let R=c(S,O*a/p+d,M),P=c(S,(O+1)*a/p+d,M);T===0?r(x,[0,M,0],R,P):r(x,[0,M,0],P,R)}}function u(x,v,p,d,T=5){let M=p.map((G,J)=>G-v[J]),S=Math.hypot(...M);if(S<1e-4)return;for(let G=0;G<3;G++)M[G]/=S;let O=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(G,J)=>[G[1]*J[2]-G[2]*J[1],G[2]*J[0]-G[0]*J[2],G[0]*J[1]-G[1]*J[0]],P=R(M,O),F=Math.hypot(...P);for(let G=0;G<3;G++)P[G]/=F;let C=R(M,P),w=(G,J)=>J.map((X,et)=>X+d*(P[et]*Math.cos(G*a/T)+C[et]*Math.sin(G*a/T)));for(let G=0;G<T;G++)o(x,w(G,v),w(G+1,v),w(G,p),w(G+1,p))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let f=.418;for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,p=(x+1)*a/6+Math.PI/6;u("metal",c(.385,v,2.18),c(.432,v,3.027),.024);let d=(T,M)=>{let S=c(f,v,M),O=c(f,p,M),R=S.map((P,F)=>P+(O[F]-P)*T);return R[0]*=1.006,R[2]*=1.006,R};for(let[T,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let S=(T+M)/2;u("metal",d(T,2.84),d(S,2.97),.009,4),u("metal",d(S,2.97),d(M,2.84),.009,4),u("metal",d(T,2.84),d(S,2.74),.009,4),u("metal",d(S,2.74),d(M,2.84),.009,4)}for(let[T,M,S]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",d(T,2.24),d(T,S),.009,4),u("metal",d(T,S),d(M,2.24),.009,4);for(let[T,M,S,O]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(S,v,T),c(O,v+.12,M),.049),u("metal",c(S-.014,v,T+.022),c(O-.017,v+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let v=x*a/6+Math.PI/6,p=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let d=1;d<p.length;d++){let[T,M]=p[d],[S,O]=p[d-1];u("gold",c(S,v,O),c(T,v,M),d<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",n,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},m=Object.entries(s).map(([x,v])=>{let p=new qe,d=[];for(let T=0;T<v.length;T+=3)d.push(v[T]+v[T+2],v[T+1]);return p.setAttribute("position",new fe(v,3)),p.setAttribute("uv",new fe(d,2)),p.computeVertexNormals(),[p,g[x]]});return(x,v,p=0)=>{for(let[d,T]of m)i(x,p,v,.86,.86,.86,T,0,d)}}function Nm({block:i,surface:t,wood:e}){let n={frame:[],gilt:[],pane:[],thread:[]},s=(f,g,m,x,v)=>n[f].push(...g,...m,...x,...x,...m,...v),r=(f,g,m)=>[Math.cos(g)*f,m,Math.sin(g)*f],o=Math.PI*2;function a(f,g,m=6,x=Math.PI/6){for(let v=1;v<g.length;v++)for(let p=0;p<m;p++){let d=p*o/m+x,T=(p+1)*o/m+x,[M,S]=g[v-1],[O,R]=g[v];s(f,r(S,d,M),r(R,d,O),r(S,T,M),r(R,T,O))}}function c(f,g,m,x,v=5){let p=m.map((F,C)=>F-g[C]),d=Math.hypot(...p);if(d<1e-4)return;for(let F=0;F<3;F++)p[F]/=d;let T=Math.abs(p[1])<.9?[0,1,0]:[1,0,0],M=(F,C)=>[F[1]*C[2]-F[2]*C[1],F[2]*C[0]-F[0]*C[2],F[0]*C[1]-F[1]*C[0]],S=M(p,T),O=Math.hypot(...S);for(let F=0;F<3;F++)S[F]/=O;let R=M(p,S),P=(F,C)=>C.map((w,G)=>w+x*(S[G]*Math.cos(F*o/v)+R[G]*Math.sin(F*o/v)));for(let F=0;F<v;F++)s(f,P(F,g),P(F+1,g),P(F,m),P(F+1,m))}for(let f=0;f<5;f++)for(let g=0;g<8;g++){let m=g*o/8,x=(g+1)*o/8,v=p=>[f%2?0:Math.cos(p)*.018,-.028-f*.049+Math.sin(p)*.033,f%2?Math.cos(p)*.018:0];c("frame",v(m),v(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let f=0;f<6;f++){let g=f*o/6+Math.PI/6,m=(f+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(S,O,R=.324)=>{let P=r(R,g,O),F=r(R,m,O);return P.map((C,w)=>C+(F[w]-C)*S)};for(let[S,O]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(S+O)*.5;c("gilt",x(S,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(O,-.345),.006,4),c("gilt",x(S,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(O,-.96),.006,4)}let v=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let S=1;S<v.length;S++)c("gilt",r(v[S-1][0],g,v[S-1][1]),r(v[S][0],g,v[S][1]),.015,5);let[p,d,T]=r(.423,g,-.383),M=S=>[p,S,T];c("thread",M(d),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let S=0;S<5;S++)c("thread",[p+Math.cos(S*o/5)*.021,-1.272,T+Math.sin(S*o/5)*.021],[p+Math.cos(S*o/5)*.024,-1.309,T+Math.sin(S*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(n).map(([f,g])=>{let m=new qe,x=[];for(let v=0;v<g.length;v+=3)x.push(g[v]+g[v+2],g[v+1]);return m.setAttribute("position",new fe(g,3)),m.setAttribute("uv",new fe(x,2)),m.computeVertexNormals(),[m,l[f]]});return(f,g,m=3.98)=>{for(let[x,v]of u)i(f,m,g,.89,.89,.89,v,0,x)}}var Mh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),vi=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;var Fm=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],kf=(i,t,e,n,s)=>{let r=i.wall+Math.min(n*i.inward,s*i.inward),o=i.wall+Math.max(n*i.inward,s*i.inward);return i.axis==="x"?Mh(t,r,e,o):Mh(r,t,o,e)},Vf=Fm.map(i=>({...i,b:kf(i,i.lo-1.44,i.hi+1.44,-1.44,1.44)})),Om=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(i=>({...i,b:Mh(i.x-1.44,i.z-1.44,i.x+1.44,i.z+1.44)})),Fa=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([i,t,e,n])=>{let s=Fm.find(r=>r.id===i);return{...s,t,id:e,label:n,run:kf(s,t-1.94,t+1.94,3.74,23.74),landing:kf(s,t-1.94,t+1.94,1.3,3.76)}}),Xy=Mh(193.25,-426.38,501.5,-423.51),Gf={level:8.77,half:1.44,segments:Vf,corners:Om,stairs:Fa};function us(i,t){for(let e of Vf)if(vi(e.b,i,t))return 8.77;for(let{run:e,landing:n,axis:s,wall:r,inward:o}of Fa){if(vi(n,i,t))return 8.77;if(vi(e,i,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:i)-r)*o)/20))}return null}function Bm(i,t){return vi(Xy,i,t)||Fa.slice(0,2).some(e=>vi(e.run,i,t)||vi(e.landing,i,t))}function km(i,t){for(let e of Om)if(vi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Vf)if(vi(e.b,i,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:n,id:s,label:r}of Fa)if(vi(e,i,t)||vi(n,i,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Hf=(i,t)=>Fa.some(e=>vi(e.run,i,t)||vi(e.landing,i,t));var vo=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Vm=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,qy=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function Gm(i,t,e,{wall:n,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:f,rockeries:g,water:m,keypoints:x},v,p){let d=+i.split("-").at(-1),T=i.startsWith("east"),[M,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],O=d%2?"w":"e",R=d%2?"e":"w",P=O==="w"?1:-1,F=e.z1-Math.min(11,(e.z1-e.z0)*.25),C=e.z0+10.2,w=S+.4,G=R==="w"?e.x0:e.x1,J={id:i,name:t,b:e,wing:T?"east-palaces":"west-palaces",frontZ:F,backZ:C,entryX:O==="w"?e.x0:e.x1,wx:G,mid:w,theme:qy[d]};v.push(J);let X=e.x1-e.x0;o(i+":main",vo(M-X*.255,e.z0+2.68,M+X*.255,e.z0+8.13),"ladies","s",!0),o(i+":chamber",vo(M+P*X*.13-3.1,e.z1-5,M+P*X*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,w,e.x1,w,[{at:M,half:1.43}],2.19,.42),r(i+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,w,"z",1,!1);let et=[[J.entryX,F],[M,F],[M,w],[M,C],[G,C]];a(et,1.34,"residence"),a([[M,e.z0+8.14],[M,C]],1.18,"residence");let ft=M-P*X*.3,st=w-1.44;a([[ft,e.z0+3.7],[ft,st]],1.35,"ladies",!0),a([[ft,st],[M,st]],.98,"residence");let yt=vo(M-X*.26,w+.94,M-X*.1,F-1.43),ot=vo(M+X*.1,w+.94,M+X*.26,F-1.43);for(let se of[yt,ot])se.z1-se.z0>.55&&c(se,0);let xt=M+P*X*.3,Ct=w-2.85,Pt=vo(xt-3.3,Ct-2.2,xt+3.3,Ct+2);if(c(Pt,0),p.plots.push({x:xt,z:Ct,kind:d===3?"bamboo":d===1?"rock":d===2||d===5?"pond":d===4?"pavilion":"peony",n:d,wing:J.wing}),d===2||d===5){let se=vo(xt-3.04,Ct-1.84,xt+3.04,Ct+1.57);m.push({id:i+":pond",b:se})}else d===4?f.push({x:xt-2.2,z:Ct,a:xt+2.2,b:Ct,w:1.45,pavilion:!0,carved:!0}):d===1?g.push({x:xt+.7,z:Ct,r:1.32,h:1.27},{x:xt-1.43,z:Ct+.35,r:.61,h:.58}):d===0&&l.push({x:xt+1.8,z:Ct+.68,s:.68});for(let se of[-1,1]){let Ht=M+se*X*.25;p.benches.push({x:Ht,z:e.z1-2,w:1.9,d:.56}),u.push([M+se*2.35,w-1.55],[M+se*2.43,e.z0+8.8])}return x.push({id:i+":forecourt",x:M,z:F},{id:i+":back-garden",x:M,z:C}),J}function Hm(i,t,e){let n=i.find(r=>Vm(r.b,t,e));if(!n)return null;let s=e<n.mid;return{id:n.id+(s?":garden":":courtyard"),zone:n.wing,label:n.name+" \xB7 "+(s?n.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function Wm(i,t,e){if(!t||!i.some(n=>Vm(n.b,t.x,t.z)))return null;for(let n=.25;n<12;n+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*n,a=t.z+Math.sin(r)*n;if(e(o,a))return{...t,x:o,z:a}}return null}var Sh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Wf=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,Xm={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},qm=Object.keys(Xm);function Ym(i,t,{hall:e,track:n,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[f,g,m,x]=Xm[i],v=t.x1-t.x0,p=t.z1-t.z0,d=(t.x0+t.x1)*.5,T=(t.z0+t.z1)*.5,M=Math.min(11,p*.21),S=Math.min(23,v*.32),O=t.z0+2.9,R=t.z1-2.9,P=d-v*.27,F=d+v*.27;e(i+":store",Sh(P-S*.5,O,P+S*.5,O+M),"service","s",!0),e(i+":work",Sh(F-S*.5,R-M,F+S*.5,R),"service","n",!0);let C=[d,t.z1-6.1],w={id:i,b:t,front:f,back:g,x:d,z:T,entry:C};l.push(w),n([[d,t.z0],[d,t.z1]],Math.min(v*.09,3.8),"service"),n([[t.x0,t.z1-Math.min(11,p*.25)],[t.x1,t.z1-Math.min(11,p*.25)]],1.49,"service");for(let[J,X]of[[P,1],[F,-1]]){let et=J+(J<d?-1:1)*S*.42,ft=X===1?O+M+3.3:t.z0+4,st=X===1?t.z1-12:R-M-3.3;st-ft>6.1&&(n([[et,ft],[et,st]],1.63,"service",!0),n([[et,(ft+st)/2],[d,(ft+st)/2]],1.37,"service"))}let G=[[P,T+p*.095,m],[F,T-p*.095,x]];for(let[J,X,et]of G){let ft=Sh(J-3.05,X-2.02,J+3.05,X+2.02);u.push({kind:et,x:J,z:X,b:ft}),a.push([J-3.47,X+2.2],[J+3.47,X-2.23])}if(p>45)for(let J of[-1,1]){let X=d+J*v*.12,et=t.z0+p*.22;r(Sh(X-2.2,et-2.05,X+2.2,et+2.05),0),o.push({x:X,z:et,s:.73})}c.push({id:i+":service-front",x:d,z:t.z1-6.1},{id:i+":service-back",x:d,z:t.z0+6.1})}function Zm(i,t,e){let n=i.find(s=>Wf(s.b,t,e));return n?{id:n.id+(e<n.z?":back":":front"),label:e<n.z?n.back:n.front,zone:n.id==="east-service-small"?"east-palaces":n.id}:null}function Jm(i,t,e){if(!t||!i.some(s=>Wf(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let n=i.find(s=>Wf(s.b,t.x,t.z));return{...t,x:n.entry[0],z:n.entry[1]}}var bh=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),$m=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],Km=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],an={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:$m,side:Km,portals:[...$m,...Km],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:bh(109,522,215,550),inner:bh(115,464,209,514),bridgeLandings:[bh(124,431,200,440.9),bh(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var jm=[229,432];var t0={x0:-338,x1:633,z0:-541,z1:638},Vs=([i,t])=>[i-jm[0],t-jm[1]],Ue=(i,t,e,n)=>({x0:i,z0:t,x1:e,z1:n}),Mr=(i,t,e,n)=>Ue(i-229,t-432,e-229,n-432),ai=(i,t,e,n=0)=>t>=i.x0-n&&t<=i.x1+n&&e>=i.z0-n&&e<=i.z1+n,Xf=i=>[(i.x0+i.x1)/2,(i.z0+i.z1)/2],Yy=(i,t,e,n,s)=>Ue(Math.min(i,e)-s,Math.min(t,n)-s,Math.max(i,e)+s,Math.max(t,n)+s);var e0=[Ue(-14,-103,119,24),Ue(108,-32,255,-9),Ue(231,-144,286,-18)],qf=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],yr=[],wh=[],Ba=[],n0=[],ks=[],So=[],Yf=[],bo=[],Va=[],Bs=[],li=[],Mo=[],i0=[],Ga=[],ka=[],Ni={},yi=[],Ha=[],Zf={plots:[],benches:[]},Eh=[],Jf=[],Mi={ritual:[],ritualObjects:[],links:[],paving:[]};function cn(i,t,e="street",n=!1){let s=[];for(let r=1;r<i.length;r++){let[o,a]=i[r-1],[c,l]=i[r],u=Yy(o,a,c,l,t);ks.push(u),s.push(u),n&&Mo.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&i0.push({line:i,kind:e}),s}var Ye=(i,t,e="street",n=!1)=>cn(i.map(Vs),t,e,n);function Oa(i,t,e,n,s=3.1,r=.68){if(Math.hypot(e-i,n-t)<.1)return;let o=t===n?Ue(Math.min(i,e),t-r*.5,Math.max(i,e),t+r*.5):Ue(i-r*.5,Math.min(t,n),i+r*.5,Math.max(t,n));yr.push({x:i,z:t,a:e,b:n,h:s,d:r,area:o})}function yo(i,t,e,n,s,r=1,o=!1,a=!0){let c={id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o,connected:a};return wh.push(c),c}function ci(i,t,e,n,s=[],r=3.1,o=.68){let a=t===n,c=a?i:t;for(let{at:l,half:u}of s.slice().sort((f,g)=>f.at-g.at))a?Oa(c,t,l-u,t,r,o):Oa(i,c,i,l-u,r,o),c=l+u;a?Oa(c,t,e,t,r,o):Oa(i,c,i,n,r,o)}function Os(i,t,e="residence",n="s",s=!0){let[r,o]=Xf(t),a=t.x1-t.x0,c=t.z1-t.z0;Ba.push({id:i,x:r,z:o,w:a,d:c,b:t,kind:e,face:n}),s&&n0.push({x:r,z:n==="s"?t.z1:t.z0,face:n})}function vr(i,t=3){Yf.push(i);for(let e=0;e<t;e++){let n=(e*.618+.16)%1,s=(e*.377+.29)%1;Bs.push({x:i.x0+(i.x1-i.x0)*(.15+.7*n),z:i.z0+(i.z1-i.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Wa(i,t,e,n="sn",s="residence"){let r=Mr(...e);Ni[i]=t,So.push({id:i,b:r,style:s});let[o,a]=Xf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,O,R,P,F,C)=>n.includes(S)?(yo(i+":"+S,t,R,P,F,C,S==="s"),cn(F==="z"?[[R,P-3],[R,P+3]]:[[R-3,P],[R+3,P]],1.37),[{at:O,half:1.43}]):[],f=i==="imperial-garden"?162:o,g=i==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),m=s==="ladies",x=m&&!n.includes("w")?r.z0+10.2:g,v=m&&!n.includes("e")?r.z0+10.2:g,p=()=>u("w",x,r.x0,x,"x",1),d=()=>u("e",v,r.x1,v,"x",-1);if(m&&(n+="we"),ci(r.x0,r.z0,r.x1,r.z0,u("n",f,f,r.z0,"z",1)),ci(r.x0,r.z1,r.x1,r.z1,u("s",f,f,r.z1,"z",-1)),ci(r.x0,r.z0,r.x0,r.z1,p()),ci(r.x1,r.z0,r.x1,r.z1,d()),m)return Gm(i,t,r,{wall:Oa,edge:ci,gate:yo,hall:Os,track:cn,lawn:vr,trees:Bs,lanterns:li,galleries:Mo,rockeries:ka,water:bo,keypoints:yi},Ha,Zf),r;if(qm.includes(i))return Ym(i,r,{hall:Os,track:cn,galleries:Mo,lawn:vr,trees:Bs,lanterns:li,keypoints:yi},Eh,Jf),r;if(Dd(i,r,{track:cn,edge:ci,gate:yo,hall:Os,lawn:vr,trees:Bs,rockeries:ka,lanterns:li,keypoints:yi},Mi)||(yi.push({id:i,x:o,z:r.z1-4}),s==="garden")||s==="plaza")return r;let T=Math.min(c*.57,45),M=Math.min(l*.25,16);if(Os(i+":main",Ue(o-T/2,r.z0+5,o+T/2,r.z0+5+M),s),c>28&&l>27){let S=Math.min(l*.44,30),O=Math.min(8,c*.17),R=a+1,P=n.includes("w")?4.6:3,F=n.includes("e")?4.6:3;Os(i+":west",Ue(r.x0+P,R-S/2,r.x0+P+O,R+S/2),s,"s",!1),Os(i+":east",Ue(r.x1-F-O,R-S/2,r.x1-F,R+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let O=o+S*c*.23,R=Ue(O-c*.105,r.z1-l*.32,O+c*.105,r.z1-4);vr(R,3)}return li.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function Zy(i,t,e=null){bo.push({id:i,b:t,span:e}),e&&(Va.push({id:i+":bridge",b:e}),ks.push(e))}function Th(i,t,e,n="sn",s=!1){let r=Wa(i,t,e,n,"garden"),[o,a]=Xf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=i==="imperial-garden",f=u?162:o;cn([[f,r.z0],[f,r.z1]],7*.5,"garden");let m=u?o-c*.13:f+(s?-1:1)*c*.22,x=c*.142,v=l*.18,p=Ue(m-x,a-v,m+x,a+v);Zy(i+":pond",p,Ue(p.x0-2,a-1.6,p.x1+2,a+1.6)),cn([[f,a],[m+Math.sign(m-f)*(x+4),a]],1.6,"garden");for(let T of[-1,1]){let M=o+T*c*.24;vr(Ue(M-c*.16,r.z0+4,M+c*.16,a-v-2),5),vr(Ue(M-c*.16,a+v+2,M+c*.16,r.z1-4),5),li.push([f+T*4.4,a-l*.32],[f+T*4.4,a+l*.32])}let d=u?f+21:f-(s?-1:1)*c*.22;return cn([[f,a],[d,a]],1.5,"garden"),Mo.push({x:d-3,z:a,a:d+3,b:a,w:2.25,pavilion:!0}),r}var Dn=391;for(let[i,t,e,n,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=i.startsWith("family-"),o=Mr(Dn-n/2,e-s/2,Dn+n/2,e+s/2),a=r?1.52:i==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,f=Ue(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:Ue(Dn-229-u,f.z1,Dn-229+u,f.z1+l)},{face:"n",b:Ue(Dn-229-u,f.z0-l,Dn-229+u,f.z0)}];Ga.push({id:i,top:f,ramps:g,h:a}),Os(i,o,"royal","s",!1),Ba.at(-1).base=a,Ba.at(-1).monument=!0;let m=Mr(Dn-n/2-14,e-s/2-15,Dn+n/2+14,e+s/2+15);So.push({id:r?"imperial-family":i,b:m,style:"plaza"}),Ni[r?"imperial-family":i]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,yi.push({id:i,x:Dn-229,z:e+s/2+4-432})}Mi.links=Pd(Ga,162);Mi.paving.push(Mr(265,478,517,819));for(let[i,t,e]of[[107,298,"west-promenade"],[216,298,"east-promenade"]])cn([[i,295],[i,124]],2.15,"ceremony",!0),yi.push({id:e,x:i,z:t});for(let[i,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Mi.ritualObjects.push({x:i,z:t,r:.78,kind:"bronze"});Wa("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let i=yr.length-4;i<yr.length;i++)i>=0&&(yr[i].remove=!0);for(let[i,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[n,s]=Vs([Dn,t]);yo(i,e,n,s,"z",-1,!0),ci(n-42,s,n+42,s,[{at:n,half:1.43}],4.1,.85),So.push({id:i,b:Mr(Dn-48,t-8,Dn+48,t+8),style:"plaza"}),Ni[i]=e,yi.push({id:i,x:n,z:s+3})}Ye([[Dn,950],[Dn,145]],5.5,"axis");for(let i of[281,501])for(let t of[735,755,775,793])li.push(Vs([i,t]));for(let i of[306,476])for(let t of[748,780]){let[e,n]=Vs([i,t]);Bs.push({x:e,z:n,s:1.04})}for(let i of[382,400])for(let t of[727,752,783])li.push(Vs([i,t]));Ye([[Dn,44],[Dn,9]],5.8,"axis");Ye([[280,728],[280,793]],2.45,"gallery",!0);Ye([[502,728],[502,793]],2.45,"gallery",!0);for(let i of[300,486])Ye([[i,910],[i,165]],3.5,"axis");for(let i of[907,840,759,706,637,563,474,420,340,270,169,100,34])Ye([[35,i],[714,i]],2.6,"cross");Ye([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let i of[168,229,607,695])Ye([[i,38],[i,916]],2.25,"cross");var Jy=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"se","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"sn","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"sw","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"sn","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let i of Jy)Wa(...i);var s0=[[[46,272],[46,309],[162,309],[286,309],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352,10],[352,-4]],[[252,-4],[226,-4],[226,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let i of s0)cn(i,1.81,"ceremony");Mi.walks=s0;for(let i of Mi.ritual)Mi.paving.push(i.b);var r0=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let i of r0)cn(i,2.14,"service-lane");for(let i of Eh)for(let t of wh.filter(e=>e.id.startsWith(i.id+":")&&e.axis==="x")){let e=t.x<i.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;cn([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&Mo.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var $y=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?269:184,e=174+Math.floor(i/2)*45;Wa("west-palaces-"+i,$y[i],[t,e,t+62,e+35],i%2?"w":"e","ladies")}Ye([[259,166],[259,319]],3.25,"ladies",!0);Ye([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Ye([[259,161],[242,156],[242,112]],1.65,"garden");for(let i of Ha.filter(t=>t.wing==="west-palaces"))cn([[i.wx,i.backZ],[i.wx<30?-54:110,i.backZ]],1.32,"residence");var Ky=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let i=0;i<6;i++){let t=i%2?531:471,e=182+Math.floor(i/2)*37;Wa("east-palaces-"+i,Ky[i],[t,e,t+40,e+30],i%2?"w":"e","ladies")}Ye([[521,163],[521,339]],3.4,"east");Ye([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Ye([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let i of Ha.filter(t=>t.wing==="east-palaces"))cn([[i.wx,i.backZ],[i.wx<292?234:347,i.backZ]],1.32,"residence");Ye([[521,338],[521,357],[475,357]],2.1,"cross",!0);Ye([[516,171],[516,265]],1.25,"ladies",!0);Ye([[526,273],[526,335]],1.25,"ladies",!0);for(let i of[177,193,213,226,250,275,296,318])for(let t of[515,527])li.push(Vs([t,i]));Th("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[i,t,e,n]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=Vs([i,t]);ka.push({x:s,z:r,r:e,h:n})}Ye([[331,61],[331,75],[302,75]],1.5,"garden");Th("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);Th("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"sn");Th("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Ye([[391,143],[391,169]],2.75,"garden");Ye([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Ye([[665,245],[665,278]],2.15,"garden",!0);Ye([[101,451],[101,466]],2.25,"garden",!0);Ye([[159,414],[169,414],[169,501],[152,501]],2.1,"garden");Ye([[581,417],[607,417],[607,475]],2.25,"cross",!0);var jy=Mr(42,875,711,892);bo.push({id:"bridges",b:jy});for(let i of[362,376.5,391,405.5,420]){let t=i===391?3.72:2.8,e=Mr(i-t,872,i+t,895);Va.push({id:"golden-water-"+i,b:e,axis:"z"}),ks.push(e)}Ye([[31,870],[721,870]],2.6,"riverbank");Ye([[31,899],[721,899]],2.6,"riverbank");for(let[i,t,e,n]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=Vs([t,e]),o=yo(i,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[i],s,r,n,i==="south-gate"||i==="east-gate"?-1:1,!0);o.perimeter=!0,i==="south-gate"&&Object.assign(o,an.fronts[1],{monument:"umen"}),yi.push({id:i,x:s+(n==="x"?i==="west-gate"?4:-4:0),z:r+(n==="z"?i==="north-gate"?4:-4:0)})}ci(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);ci(-222,521,an.base.x0,521,[],8.7,4.2);ci(an.base.x1,521,517,521,[],8.7,4.2);function o0(...i){let t=yr.length;ci(...i);for(let e of yr.slice(t))e.umen=!0}o0(an.base.x0,521,an.base.x1,521,an.fronts.map(i=>({at:i.x,half:1.43})),8.77,an.base.d);for(let i of an.side)o0(i.x,an.wing.z0,i.x,an.wing.z1,[{at:i.z,half:1.43}],8.77,an.wing.d);for(let i of[...an.fronts.filter(t=>t.id!=="south-gate"),...an.side]){let t=yo(i.id,i.label,i.x,i.z,i.axis,i.axis==="x"?i.x<162?-1:1:-1,!0);t.monument="umen",yi.push({id:i.id,x:i.x,z:i.axis==="z"?i.z-8:i.z})}ks.push(an.apron,an.inner,...an.bridgeLandings);for(let i of an.bridgeXs){cn([[i,429],[i,443]],1.35,"ceremonial"),cn([[i,460],[i,475]],1.35,"ceremonial");for(let t of[-1,1])li.push([i+t*3.14,439.3],[i+t*3.14,463.6])}So.push({id:"umen-court",b:an.inner,style:"plaza"},{id:"umen-approach",b:an.apron,style:"plaza"});Ni["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";ci(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);ci(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[i,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])Os("wall-tower",Ue(i-7,t-7,i+7,t+7),"tower","s",!1);for(let[i,t,e,n]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])bo.push({id:"moat",b:Ue(i,t,e,n)});var Qy=Ue(-305,-508,600,605),a0=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];cn(a0,2.25,"embankment");for(let[i,t,e,n,s,r]of[["north",162,-425,162,-495,Ue(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ue(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ue(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ue(521.5,180.7,579,185.3)]]){let o=t===n?"z":"x";Va.push({id:"moat-"+i,b:r,axis:o,overMoat:!0}),ks.push(r),cn([[t,e],[n,s]],1.34,"embankment");let a=o==="z"?Ue(n-10,s-5,n+10,s+5):Ue(n-5,s-10,n+5,s+10);ks.push(a);for(let c of[-1,1]){let l=c*4.4;li.push(o==="z"?[n+l,s-2]:[n-2,s+l]),li.push(o==="z"?[n+l,s+2]:[n+2,s+l])}yi.push({id:"embankment-"+i,x:n,z:s})}var c0=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[i,t,e,n]of c0){let s=Math.hypot(e-i,n-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=i+(e-i)*a,l=t+(n-t)*a;if(i===e&&Math.abs(l-183)<11||t===n&&Math.abs(c-162)<11)continue;let u=i===e?i<0?-5:5:0,f=t===n?t<0?-5:5:0;Bs.push({x:c+u,z:l+f,s:1+o%4*.11})}}for(let[i,t,e,n]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])vr(Ue(i,t,e,n),5);for(let i of qf)cn(i.line,1.34,i.id.startsWith("waiting")?"ladies":"original",!0);Ni.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ni["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:i,wall:t,inward:e,t:n,id:s}of Gf.stairs){let r=(c,l)=>i==="x"?[n+c,t+e*l]:[t+e*l,n+c],[o,a]=r(0,25.5);yi.push({id:s,x:o,z:a}),cn([r(0,23.74),r(0,31),r(n<0?6:-6,31)],2.2,"patrol"),li.push(r(-3.52,26.5),r(3.52,26.5))}Ni.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var l0=yr.filter(i=>!i.remove),Qm=i=>i.startsWith("west-palaces-")?"west-palaces":i.startsWith("east-palaces-")||i==="east-garden-court"||i==="east-service-small"?"east-palaces":i,t2=qf.flatMap(i=>i.line.slice(1).map(([t,e],n)=>{let[s,r]=i.line[n];return Math.abs(t-s)<.001?Ue(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ue(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),e2=l0.map(i=>i.area).concat(Ba.map(i=>i.b),Mi.ritualObjects.map(({x:i,z:t,r:e})=>Ue(i-e,t-e,i+e,t+e)),Jf.map(i=>i.b),Zf.benches.map(({x:i,z:t,w:e,d:n})=>Ue(i-e/2,t-n/2,i+e/2,t+n/2)),ka.map(({x:i,z:t,r:e})=>Ue(i-e*.65,t-e*.57,i+e*.65,t+e*.57)));function Ah(i,t=30){let e=new Map;for(let n of i)for(let s=Math.floor((n.x0-.22)/t);s<=Math.floor((n.x1+.22)/t);s++)for(let r=Math.floor((n.z0-.22)/t);r<=Math.floor((n.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(n)}return(n,s)=>e.get(Math.floor(n/t)+","+Math.floor(s/t))||[]}var n2=Ah(e2),i2=Ah(ks),s2=Ah(So.map(i=>({...i.b,zone:i}))),r2=Ah(Bs.map(i=>({...Ue(i.x-.43,i.z-.43,i.x+.43,i.z+.43),t:i}))),h0=Qy;function Ch(i,t,e=!1,n){let s=n!==!1&&km(i,t);if(s)return e?!0:s;if(!ai(h0,i,t)||n2(i,t).some(x=>ai(x,i,t,.14)))return null;for(let x of Ga){let v=x.top;if(!ai(v,i,t,.23))continue;if((i<v.x0+.37||i>v.x1-.37||t<v.z0+.37||t>v.z1-.37)&&![...x.ramps,...x.joins||[]].some(d=>ai(d.b,i,t,.51)))return null}let r=zd(Mi.links,i,t);if(r===!1)return null;if(r)return e?!0:r;let o=t2.some(x=>ai(x,i,t));if(!o&&e0.some(x=>ai(x,i,t))||r2(i,t).some(({t:x})=>Math.hypot(x.x-i,x.z-t)<.38))return null;let a=Va.find(x=>ai(x.b,i,t));if(!a&&bo.some(x=>ai(x.b,i,t,.22)))return null;if(e)return!0;let c=s2(i,t).find(x=>ai(x,i,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":Qm(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Hm(Ha,i,t)||Zm(Eh,i,t)||Ud(Mi.ritual,i,t);if(l)return{...l,surface:Yf.some(x=>ai(x,i,t))?"grass":"stone"};let u=wh.find(x=>Math.hypot(x.x-i,x.z-t)<8),f=Math.min(i+222,517-i,t+425,521-t)<16,g=i<-222||i>517||t<-425||t>521,m=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(i-162)<58?"south-gate":f?"north-wall":i>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:m,zone:m.startsWith("umen-")?"south-gate":Qm(m==="east-avenue"?"east-palaces":m),label:Ni[m]??u?.label??(m==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:i2(i,t).some(x=>ai(x,i,t))||c?.style==="plaza"?"stone":"grass"}}function u0(i,t,e){let n=e===!1?null:us(i,t);if(n!==null)return n;let s=Ld(Mi.links,i,t);if(s!==null)return s;for(let r of Ga){if(ai(r.top,i,t))return r.h;for(let o of r.ramps)if(ai(o.b,i,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var Me={umen:an,patrol:Gf,formal:Mi,ladies:Ha,ladiesDecor:Zf,service:Eh,serviceProps:Jf,serviceLanes:r0,terraces:Ga,rockeries:ka,reserves:e0,thresholds:qf,playable:h0,borderWater:c0,outerWalk:a0,paths:ks,courts:So,lawns:Yf,water:bo,bridges:Va,walls:l0,gates:wh,halls:Ba,doors:n0,trees:Bs,lanterns:li,galleries:Mo,branches:i0,keypoints:yi,labels:Ni};function Xa(i,t=[]){let e=i.concat(t),n=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=n("x"),r=n("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],f=(l+u)/2,g=null;for(let m=1;m<=s.length;m++){let x=(s[m-1]+s[m])/2,v=m<s.length&&i.some(p=>a(x,f,p))&&!t.some(p=>a(x,f,p));v&&g===null&&(g=s[m-1]),!v&&g!==null&&(o.push({x0:g,x1:s[m-1],z0:l,z1:u}),g=null)}}return o}function f0(i){let{box:t,block:e,cyl:n,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:f,shutGate:g,door:m,streetLamp:x,galleryLamp:v,ladiesStyle:p,guardModel:d,red:T,plinth:M,pavingMat:S,scene:O,addGardenPondLife:R,fullTrees:P,rockShape:F}=i,C=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),w=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),G=S,J=r("#aa9f89",o,.89),X=r("#d0c3a6",o,.86),et=r("#874e42",o,.96),ft=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),st=r("#bb674a",a,.76),yt=r("#534731",o,.86),ot=r("#8e7042",a,.72),xt=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Ct=r("#8f7045",o,.84),Pt=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),se=r("#2d2424",a,.96),Ht=r("#674d3d",a,.92),lt=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),At=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Yt=r("#4d4438",a,1),Ft=["#455c45","#54684c","#69765a","#747851"].map(I=>r(I,null,1)),Wt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),oe=(I,D,H,Q)=>{let nt=[],y=[];for(let N of Xa(I,D)){let V=nt.length/3;nt.push(N.x0,H,N.z0,N.x0,H,N.z1,N.x1,H,N.z0,N.x1,H,N.z1),y.push(V,V+1,V+2,V+1,V+3,V+2)}nt.length&&s(nt,y,Q)},Qt=Me.water.map(I=>I.b),Ee=Me.paths.concat(Me.courts.filter(I=>I.style!=="garden").map(I=>I.b)),Pe=[...Me.reserves,...Qt,...Me.lawns],ye=Xa(Ee,[...Pe,...Me.formal.paving]),$=r("#696b6c",G.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});oe(ye,[],-.008,G),oe(Me.formal.paving,Pe,-.009,$),oe(Me.thresholds.flatMap(I=>I.line.slice(1).map(([D,H],Q)=>{let[nt,y]=I.line[Q];return{x0:Math.min(D,nt)-(D===nt?1.31:0),x1:Math.max(D,nt)+(D===nt?1.31:0),z0:Math.min(H,y)-(H===y?1.31:0),z1:Math.max(H,y)+(H===y?1.31:0)}})),[],.001,G),oe(Me.lawns,Me.reserves,-.017,w),oe([t0],[...Me.reserves,...Qt],-.057,C);let re=(I,D,H,Q,nt,y,N,V)=>{let Z=Math.hypot(H-I,Q-D);Z>.005&&t((I+H)/2,N+nt/2,(D+Q)/2,Z,nt,y,V,Math.atan2(D-Q,H-I))};function Re(I){let D=I.h>5,H=I.h,Q=I.d;if(re(I.x,I.z,I.a,I.b,H-.5,Q,.02,et),re(I.x,I.z,I.a,I.b,D?1.16:.65,Q+.18,.02,J),re(I.x,I.z,I.a,I.b,.13,Q+.26,H-.61,Ht),re(I.x,I.z,I.a,I.b,D?.38:.19,Q+.49,H-.45,yt),D){let nt=Math.max(1,Math.ceil(Math.hypot(I.a-I.x,I.b-I.z)/18));for(let y=0;y<nt;y++){let N=(y+.52)/nt,V=I.x+(I.a-I.x)*N,Z=I.z+(I.b-I.z)*N;t(V,H-.16,Z,.94,.33,.94,et)}}}for(let I of Me.walls)I.umen||Re(I);let Te=Me.reserves,Jt=[...new Set(Te.flatMap(I=>[I.x0,I.x1]))].sort((I,D)=>I-D),pe=[...new Set(Te.flatMap(I=>[I.z0,I.z1]))].sort((I,D)=>I-D),te=(I,D)=>Te.some(H=>I>H.x0&&I<H.x1&&D>H.z0&&D<H.z1);function _e(I,D,H,Q){let nt=[];for(let{line:N}of Me.thresholds)for(let V=1;V<N.length;V++){let[Z,B]=N[V-1],[tt,at]=N[V];Q&&Z===tt&&Math.min(B,at)<=I&&Math.max(B,at)>=I&&nt.push(Z),!Q&&B===at&&Math.min(Z,tt)<=I&&Math.max(Z,tt)>=I&&nt.push(B)}let y=D;for(let N of nt.filter(V=>V>D-1.6&&V<H+1.6).sort((V,Z)=>V-Z)){let V=Math.min(H,N-1.72);V>y&&(Q?re(y,I,V,I,2.4,.51,0,et):re(I,y,I,V,2.4,.51,0,et)),y=Math.max(y,N+1.72)}H>y&&(Q?(re(y,I,H,I,2.4,.51,0,et),re(y,I,H,I,.17,.73,2.42,yt)):(re(I,y,I,H,2.4,.51,0,et),re(I,y,I,H,.17,.73,2.42,yt)))}for(let I of Jt)for(let D=1;D<pe.length;D++){let H=pe[D-1],Q=pe[D],nt=(H+Q)/2;te(I-.01,nt)!==te(I+.01,nt)&&_e(I,H,Q,!1)}for(let I of pe)for(let D=1;D<Jt.length;D++){let H=Jt[D-1],Q=Jt[D],nt=(H+Q)/2;te(nt,I-.01)!==te(nt,I+.01)&&_e(I,H,Q,!0)}function Se(I,D,H,Q,nt,y,N,V=0,Z=!1){let B=Q*.5;for(let tt of[-1,1]){let at=B+.67,ct=B*.44,gt=(me,ce)=>[I+Math.sin(V)*tt*me,ce,D+Math.cos(V)*tt*me],[vt,St,ut]=gt((at+ct)/2,nt+y*.26),[wt,Lt,Nt]=gt(ct/2,nt+y*.76);e(vt,St,ut,H+1.6,.24,Math.hypot(at-ct,y*.52)+.08,N,V,u,tt*Math.atan2(y*.52,at-ct)),e(wt,Lt,Nt,H+.98,.24,Math.hypot(ct,y*.48)+.09,N,V,u,tt*Math.atan2(y*.48,ct));let[Ut,jt,qt]=gt(at-.03,nt+.045);if(t(Ut,jt,qt,H+1.63,.18,.17,ot,V),Z){let me=Math.max(8,Math.min(96,Math.ceil(H/1.05)));for(let ce=0;ce<me;ce++){let Je=(ce+.5-me/2)*(H+.7)/me,Ge=Math.cos(V)*Je,je=-Math.sin(V)*Je;e(vt+Ge,St+.13,ut+je,.055,.04,Math.hypot(at-ct,y*.52),Ct,V,u,tt*Math.atan2(y*.52,at-ct)),e(wt+Ge,nt+y*.76+.13,Nt+je,.055,.04,Math.hypot(ct,y*.48),Ct,V,u,tt*Math.atan2(y*.48,ct))}}for(let me of[-1,1]){let ce=Ut+me*(H+.98)*.5*Math.cos(V),Je=qt-me*(H+.98)*.5*Math.sin(V);e(ce,nt+.225,Je,.52,.22,.33,ot,V,u,0,.24*me)}}t(I,nt+y+.12,D,H+1.12,.24,.25,ot,V)}function k(I,D,H,Q,nt){re(I,D,H,Q,.16,.28,nt+.71,X),re(I,D,H,Q,.14,.27,nt+.1,J);let y=Math.max(1,Math.ceil(Math.hypot(H-I,Q-D)/3.2));for(let N=0;N<=y;N++){let V=N/y,Z=I+(H-I)*V,B=D+(Q-D)*V;t(Z,nt+.43,B,.21,.84,.21,X),t(Z,nt+.88,B,.28,.14,.28,J)}}for(let I of Me.terraces){let{top:D,h:H,ramps:Q}=I,nt=(D.x0+D.x1)/2,y=(D.z0+D.z1)/2,N=D.x1-D.x0,V=D.z1-D.z0,Z=I.id.startsWith("outer");for(let B=0;B<3;B++){let tt=(2-B)*(Z?1.18:.32),at=(B+.5)*H/3;if(t(nt,at,y,N+tt,H/3-.016,V+tt,Z||B===1?X:J),Z)for(let ct of[-1,1]){let gt=y+ct*(V+tt)*.5,vt=nt+ct*(N+tt)*.5;re(nt-(N+tt)*.5,gt,nt+(N+tt)*.5,gt,.112,.24,at+H/6-.09,J),re(vt,y-(V+tt)*.5,vt,y+(V+tt)*.5,.112,.24,at+H/6-.09,J);for(let St=0;St<Math.floor(N/4.2);St++){let ut=nt-N*.47+(St+.5)*4.2;t(ut,at-.08,gt+ct*.021,3.54,.43,.06,X),t(ut,at-.3,gt+ct*.04,3.68,.041,.086,J)}}}oe([D],[],H+.012,G);for(let B of[D.x0+.14,D.x1-.14])k(B,D.z0+.12,B,D.z1-.12,H);for(let{face:B,b:tt}of Q){let at=B==="s"?D.z1-.13:D.z0+.13;k(D.x0+.13,at,tt.x0-.15,at,H),k(tt.x1+.15,at,D.x1-.13,at,H);let ct=tt.z1-tt.z0,gt=Math.ceil(H/.155);for(let St=0;St<gt;St++){let ut=(St+.5)/gt,wt=(St+1)*H/gt,Lt=B==="s"?tt.z1-ut*ct:tt.z0+ut*ct;t(nt,wt/2,Lt,tt.x1-tt.x0,wt,ct/gt-.014,X)}for(let St of[tt.x0+.09,tt.x1-.09]){let ut=(B==="s"?1:-1)*Math.atan2(H,ct);e(St,H/2+.63,(tt.z0+tt.z1)/2,.23,.17,Math.hypot(H,ct),X,0,u,ut);for(let wt=0;wt<5;wt++){let Lt=wt/5,Nt=B==="s"?tt.z1-Lt*ct:tt.z0+Lt*ct;t(St,Lt*H+.29,Nt,.21,.6,.21,J)}}let vt=B==="s"?tt.z1+1.5:tt.z0-1.5;d([nt,vt,B==="s"?0:Math.PI,1],-1),d([nt,vt,B==="s"?0:Math.PI,1],1)}for(let{face:B,b:tt}of I.joins||[]){let at=B==="s"?D.z1-.13:D.z0+.13;k(D.x0+.13,at,tt.x0-.15,at,H),k(tt.x1+.15,at,D.x1-.13,at,H)}}for(let{b:I,h0:D,h1:H}of Me.formal.links){let Q=I.x1-I.x0,nt=(I.x0+I.x1)*.5,y=Math.max(1,Math.ceil(Math.abs(H-D)/.145)),N=(I.z1-I.z0)/y;for(let V=0;V<y;V++){let Z=D+(H-D)*(V+.5)/y,B=I.z0+(V+.5)*N;t(nt,Z*.5-.028,B,Q,Z+.008,N-.003,X),oe([{x0:I.x0+.09,x1:I.x1-.09,z0:B-N*.5+.002,z1:B+N*.5-.002}],[],Z+.012,G)}for(let V of[I.x0+.12,I.x1-.12]){let Z=H-D,B=I.z1-I.z0,tt=-Math.atan2(Z,B);e(V,(D+H)*.5+.81,(I.z0+I.z1)*.5,.24,.135,Math.hypot(B,Z),X,0,u,tt);let at=Math.ceil(B/2.5);for(let ct=0;ct<=at;ct++){let gt=ct/at,vt=I.z0+gt*B,St=D+gt*Z;t(V,St+.412,vt,.24,.808,.24,X),t(V,St+.9,vt,.3,.13,.3,J)}}}let{level:E,segments:it,stairs:_t,corners:bt}=Me.patrol,dt=r("#a78369",o,.91),$t=r("#b7a08a",o,.82),zt=(I,D,H,Q,nt,y=.31)=>re(I,D,H,Q,.128,y,nt,$t),Zt=(I,D,H)=>I.axis==="x"?[D,I.wall+I.inward*H]:[I.wall+I.inward*H,D],Kt=(I,D,H,Q)=>t((I.x0+I.x1)*.5,D,(I.z0+I.z1)*.5,I.x1-I.x0,H,I.z1-I.z0,Q),Et=(I,D,H,Q,nt=!1)=>{if(H-D<.08)return;let y=Zt(I,D,Q),N=Zt(I,H,Q);re(...y,...N,nt?.68:.76,nt?.44:.35,E,et),zt(...y,...N,E+(nt?.68:.76),nt?.57:.43)};for(let I of it){let{lo:D,hi:H,b:Q}=I;Kt(Q,E-.12,.237,dt),Et(I,D-1.58,H+1.58,-1.55,!0);for(let y=D+1.8;y<H-.6;y+=3.05){let[N,V]=Zt(I,y,-1.55),Z=I.axis==="x";t(N,E+.91,V,Z?1.26:.51,.46,Z?.51:1.26,et),t(N,E+1.16,V,Z?1.35:.6,.105,Z?.6:1.35,$t)}let nt=D+1.56;for(let y of _t.filter(N=>N.wall===I.wall&&N.axis===I.axis).sort((N,V)=>N.t-V.t))Et(I,nt,y.t-2.13,1.55),nt=y.t+2.13;Et(I,nt,H-1.56,1.55);for(let y=D+11;y<H-6;y+=29){let[N,V]=Zt(I,y,1.53);x(N,V,E)}}oe(it.map(I=>I.b),[],E+.012,G);for(let I of _t){let{t:D,axis:H,inward:Q,run:nt,landing:y}=I,N=(ut,wt)=>Zt(I,D+ut,wt),V=H==="x";Kt(y,E/2-.022,E,et),oe([y],[...it.map(ut=>ut.b)],E+.012,G);let Z=58,B=20/Z,tt=E/Z;for(let ut=0;ut<Z;ut++){let wt=tt*(ut+1),Lt=23.74-(ut+.5)*B,[Nt,Ut]=N(0,Lt),[jt,qt]=N(0,Lt+B*.4);t(Nt,wt*.5-.041,Ut,V?4.25:B-.004,wt+.08,V?B-.004:4.25,dt),t(jt,wt-.022,qt,V?4.255:.059,.059,V?.059:4.255,$t)}for(let ut of[-2.08,2.08]){let[wt,Lt]=N(ut,13.74),Nt=Math.atan2(E,20)*Q,Ut=V?0:Math.PI/2;e(wt,E*.5+.39,Lt,.39,.73,Math.hypot(20,E)+.12,et,Ut,u,Nt),e(wt,E*.5+.78,Lt,.5,.13,Math.hypot(20,E)+.12,$t,Ut,u,Nt);let jt=N(ut,1.31),qt=N(ut,3.75);re(...jt,...qt,.76,.37,E,et),zt(...jt,...qt,E+.76,.47);for(let[me,ce]of[[23.78,0],[3.74,E]]){let[Je,Ge]=N(ut,me);t(Je,ce+.54,Ge,.6,1.07,.59,X),t(Je,ce+1.102,Ge,.7,.136,.69,$t)}}let[at,ct]=N(0,25.25),gt=V?Q>0?0:Math.PI:Q>0?Math.PI/2:-Math.PI/2;d([at,ct,gt,1],-1),d([at,ct,gt,1],1);let[vt,St]=N(0,27.5);oe([{x0:vt-(V?5:3.75),z0:St-(V?3.75:5),x1:vt+(V?5:3.75),z1:St+(V?3.75:5)}],[],.018,G)}for(let{x:I,z:D}of bt){for(let H of[-2.11,2.11])for(let Q of[-2.11,2.11])t(I+H,E+.22,D+Q,.66,.42,.66,X),n(I+H,E+1.85,D+Q,.21,3.37,st);t(I,E+3.46,D,5.25,.25,5.25,ot),Se(I,D,5.98,5.52,E+3.65,1.33,Pt,0,!0),Se(I,D,4,3.76,E+4.9,1.21,Pt,Math.PI/2)}for(let I of Me.halls){let{x:D,z:H,w:Q,d:nt,kind:y}=I,N=y==="royal",V=y==="tower",Z=y==="ladies",B=I.base||0,tt=B+(N?1.05:V?3.5:Z?.43:.32);if(V){t(D,3.36,H,Q,6.73,nt,et),t(D,.45,H,Q+.32,.91,nt+.32,J);continue}let at=I.id==="outer-middle",ct=I.id==="outer-north",gt=I.id==="outer-south",vt=at?5.8:ct?7.4:I.monument?9.8:N?5.1:V?5:3.34;t(D,(tt+B)*.5-.04,H,Q+1.56,tt-B,nt+1.55,J),t(D,tt+vt*.5,H,Q-.95,vt,nt-.95,ft);let St=Math.min(15,Math.max(3,Math.floor(Q/(I.monument?8:N?5.5:3.5)))|1);for(let ut of[-1,1]){let wt=H+ut*nt*.497,Lt=(Q-.8)/St;for(let Nt=0;Nt<=St;Nt++){let Ut=D+(Nt-St*.5)*Lt;if(n(Ut,tt+vt*.49,wt,N?.25:.14,vt,st),t(Ut,tt+.16,wt,.52,.31,.52,X),Nt===St)continue;let jt=Ut+Lt*.5;t(jt,tt+vt*.56,wt-ut*.1,Lt-.47,vt*.59,.16,Ht);for(let qt of[-.25,.25])t(jt+Lt*qt,tt+vt*.56,wt-ut*.194,.057,vt*.56,.045,st);(I.monument||Z)&&Nt%2===0&&(t(jt,tt+vt*.2,wt-ut*.055,Lt-.28,.1,.08,X),t(jt,tt+vt*.86,wt-ut*.035,Lt-.24,.23,.24,ot));for(let qt of[.28,.58,.82])t(jt,tt+vt*qt,wt-ut*.205,Lt-.39,.064,.045,st)}t(D,tt+vt-.09,wt,Q+.42,.23,.27,ot)}if(I.monument)for(let ut of[-1,1]){let wt=H+ut*(nt*.5+.15),Lt=tt+vt-.52;t(D,Lt,wt,Q+.3,.39,.45,lt),t(D,Lt+.22,wt,Q+.36,.088,.47,ot);for(let Nt=0;Nt<St;Nt++){let Ut=D+(Nt-(St-1)*.5)*Q/St;t(Ut,Lt-.24,wt,.52,.33,.62,ot);for(let jt of[-.26,0,.26])t(Ut+jt,Lt+.03,wt+.31*ut,.075,.22,.11,lt);Nt%2===0&&(gt||ct||at?v(Ut,wt+ut*.38,Lt-.36):(n(Ut,Lt-.87,wt+ut*.29,.14,.56,ot),t(Ut,Lt-1.11,wt+ut*.29,.4,.48,.39,At)))}}if(at){let ut=tt+vt+.14,wt=[],Lt=[],Nt=[],Ut=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let jt=1;jt<Ut.length;jt++)for(let qt of[0,1])for(let me of[-1,1]){let ce=Ut[jt-1],Je=Ut[jt],Ge=wt.length/3,je=(ze,wn)=>[D+Q*.5*ze[1]*(qt?me:wn),ut+ze[0],H+nt*.5*ze[1]*(qt?wn:me)];for(let ze of[je(ce,-1),je(ce,1),je(Je,-1),je(Je,1)])wt.push(...ze),Nt.push(ze[0]*.15,ze[2]*.15);let Zi=qt?me===1:me===-1;Lt.push(...Zi?[Ge,Ge+2,Ge+1,Ge+1,Ge+2,Ge+3]:[Ge,Ge+1,Ge+2,Ge+1,Ge+3,Ge+2])}s(wt,Lt,Pt,Nt);for(let jt of[-1,1])t(D,ut-.03,H+jt*nt*.527,Q*1.065,.16,.28,ot),t(D+jt*Q*.527,ut-.03,H,.28,.16,nt*1.065,ot);n(D,ut+4.22,H,.27,.39,ot),n(D,ut+4.49,H,.13,.2,Pt)}else if(Se(D,H,Q,nt,tt+vt+.12,ct?3.48:I.monument?4.4:N?2.45:1.55,N||V?Pt:Z?lt:yt,0,!!I.monument||Z),N||V){let ut=tt+vt+(ct?3.61:I.monument?4.78:N?1.87:1.27);I.monument&&t(D,ut-.92,H,Q*.78,1.85,nt*.68,ft),Se(D,H,Q*.82,nt*(I.monument?.72:.62),ut,ct?2.57:N?3.25:1.64,Pt,0,!!I.monument)}if(N)for(let ut=0;ut<4;ut++)t(D,B+.105+ut*.198,H+nt/2+1.4-ut*.26,Math.min(Q*.31,23),.24+ut*.15,.36,X)}for(let I of Me.galleries){let{x:D,z:H,a:Q,b:nt,w:y,pavilion:N,carved:V}=I,Z=Math.hypot(Q-D,nt-H);if(Z<2.2)continue;let B=Math.atan2(H-nt,Q-D),tt=(Q+D)/2,at=(nt+H)/2;Se(tt,at,Z,N?5.3:y*2+.15,3.54,N?1.14:.68,V?lt:yt,B),t(tt,3.43,at,Z+.04,.16,y*2+.37,xt,B),V&&p.segment(D,H,Q,nt,y,3.35,{blush:D%2>1});for(let gt of[-1,1]){let vt=(y+.11)*gt;t(tt+Math.sin(B)*vt,3.31,at+Math.cos(B)*vt,Z+.23,.17,.22,st,B)}let ct=Math.max(1,Math.ceil(Z/(N?2.8:5.7)));for(let gt=0;gt<=ct;gt++){let vt=(gt+.07)/(ct+.14),St=D+(Q-D)*vt,ut=H+(nt-H)*vt;if(V||t(St,3.32,ut,.17,.21,y*2+.38,ot,B),gt%2===0&&gt!==ct){let wt=1.77/Z;v(St+(Q-D)*wt,ut+(nt-H)*wt,3.35)}for(let wt of[-1,1]){let Lt=(y+.11)*wt,Nt=D+(Q-D)*vt+Math.sin(B)*Lt,Ut=H+(nt-H)*vt+Math.cos(B)*Lt;V?p.column(Nt,Ut,3.39,H<-175):(n(Nt,1.73,Ut,.112,3.4,st),t(Nt,.15,Ut,.32,.28,.32,J))}}}let Vt=Me.umen,ae=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),ne=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),Mt=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),q=r("#c59756",a,.69);for(let I of Me.walls.filter(D=>D.umen))re(I.x,I.z,I.a,I.b,8.52,I.d,0,ae),re(I.x,I.z,I.a,I.b,.64,I.d+.3,-.025,J),re(I.x,I.z,I.a,I.b,.115,I.d+.32,.62,X),re(I.x,I.z,I.a,I.b,.34,I.d+.4,8.43,$t);for(let I of Vt.portals){let D=I.axis==="z",H=D?Vt.base.d:Vt.wing.d,Q=1.43,nt=3.54,y=18,N=[],V=[],Z=[],B=(at,ct,gt)=>[I.x+(D?at:gt),ct,I.z+(D?gt:at)],tt=(at,ct,gt=!1)=>{let vt=N.length/3;for(let St of at)N.push(...St),Z.push(St[D?0:2]/4.24,(gt?St[D?2:0]:St[1])/4.24);V.push(...ct?[vt,vt+2,vt+1,vt+1,vt+2,vt+3]:[vt,vt+1,vt+2,vt+1,vt+3,vt+2])};for(let at=0;at<y;at++){let ct=-Q*Math.cos(Math.PI*at/y),gt=-Q*Math.cos(Math.PI*(at+1)/y),vt=nt+Math.sqrt(Math.max(0,Q*Q-ct*ct)),St=nt+Math.sqrt(Math.max(0,Q*Q-gt*gt)),ut=H*.5;for(let wt of[-1,1])tt([B(ct,vt,wt*ut),B(gt,St,wt*ut),B(ct,8.77,wt*ut),B(gt,8.77,wt*ut)],wt<0===D);tt([B(ct,vt,-ut),B(gt,St,-ut),B(ct,vt,ut),B(gt,St,ut)],!D,!0)}s(N,V,ae,Z);for(let at of[-1,1]){let ct=at*(H*.5+.011);for(let St of[-1,1]){let ut=I.x+(D?St*1.57:ct),wt=I.z+(D?ct:St*1.57);t(ut,1.8,wt,.28,3.54,D?.23:.33,ne),t(ut,3.51,wt,.39,.19,.39,X)}for(let St=0;St<15;St++){let ut=(St+.5)*Math.PI/15,wt=Q+.16,Lt=wt*Math.cos(ut),Nt=nt+wt*Math.sin(ut),Ut=I.x+(D?Lt:ct),jt=I.z+(D?ct:Lt);e(Ut,Nt,jt,.312,.329,.205,St===7?X:ne,D?0:-Math.PI/2,u,0,ut)}let gt=I.z+(D?ct*1.027:0),vt=I.x+(D?0:ct*1.03);for(let St of[-2.4,2.4])t(vt+(D?St:0),3.49,gt+(D?0:St),.35,.48,.35,At),t(vt+(D?St:0),3.77,gt+(D?0:St),.46,.079,.46,ot)}m([I.x,I.z,D?0:Math.PI/2],{outer:!0,open:!0})}function Y(I,D,H,Q,nt,y=0,N=!1){let V=(tt,at)=>[I+Math.cos(y)*tt+Math.sin(y)*at,D-Math.sin(y)*tt+Math.cos(y)*at],Z=N?11:5,B=N?5.3:3.85;t(I,nt+.1,D,H+.7,.21,Q+.55,J,y),t(I,nt+B+.035,D,H+.57,.21,Q+.52,xt,y);for(let tt of[-1,1])for(let at=0;at<=Z;at++){let ct=(at/Z-.5)*H,[gt,vt]=V(ct,tt*Q*.44);n(gt,nt+B*.5,vt,N?.21:.16,B,Mt),t(gt,nt+.17,vt,.66,.29,.66,X,y);let St=tt*Q*.453;if(at===0)for(let[ut,wt]of[[B-.22,lt],[B+.105,q],[B+.28,ot]]){let[Lt,Nt]=V(0,St);t(Lt,nt+ut,Nt,H+.47,.135,.32,wt,y)}for(let ut of[-.22,.22]){let[wt,Lt]=V(ct+ut,tt*(Q*.45+.09));t(wt,nt+B-.38,Lt,.185,.34,.52,lt,y)}if(at%2===1&&at!==Z||!N&&at===2){let[ut,wt]=V(ct+.77,tt*Q*.44);t(ut,nt+B-1.11,wt,.32,.49,.32,At,y),t(ut,nt+B-.815,wt,.37,.09,.38,ot,y)}}if(Se(I,D,H,Q,nt+B+.31,N?2.36:1.55,Pt,y,!0),N){t(I,nt+B+1.66,D,H*.82,1.68,Q*.66,ft,y),Se(I,D,H*.88,Q*.73,nt+B+2.42,2.19,Pt,y,!0);let[tt,at]=V(0,Q*.47);t(tt,nt+B-.52,at,4,.83,.31,lt,y),t(tt,nt+B-.52,at+.17,3.44,.52,.06,q,y)}}Y(162,521,48.8,12.42,8.79,0,!0);for(let I of[122,202])Y(I,528,19.5,6.45,8.77,Math.PI/2),Y(I,543,12.1,10.48,8.77,0),Se(I,543,10.2,8.8,14.4,1.8,Pt,Math.PI/2,!0);let It=Vt.apron;for(let[I,D,H,Q]of[[It.x0,529,It.x0,It.z1],[It.x1,529,It.x1,It.z1],[It.x0,It.z1,159.55,It.z1],[164.45,It.z1,It.x1,It.z1]])re(I,D,H,Q,.56,.47,-.29,J);for(let I of[442.3,460.7]){let D=124;for(let H of Vt.bridgeXs){let Q=H===162?4.04:3.1;H-Q>D&&k(D,I,H-Q,I,.015),D=H+Q}k(D,I,200,I,.015)}for(let I of[473,484,495,505])for(let D of[132.2,191.8])x(D,I);for(let I of Me.gates){if(I.monument==="umen")continue;let D=I.axis==="x"?Math.PI/2:0;if(g(I.x,I.z,D,I.connected,{id:I.id,label:I.label,requires:I.requires||[]}),I.id==="taihe-gate"||I.id==="inner-gate"){t(I.x,4.52,I.z,23.5,.27,5.6,ot),Se(I.x,I.z,22.9,5,4.68,1.85,Pt);for(let H of[-9,-5,5,9])n(I.x+H,2.24,I.z-1.48,.18,4.43,st),t(I.x+H,3.55,I.z-1.5,.38,.48,.37,At)}if(I.perimeter){let H=I.axis==="x",Q=H?13:15;Se(I.x,I.z,Q,7.2,12.25,2.1,Pt,D),t(I.x,7.699,I.z,H?5.55:Q-.9,2.1,H?Q-.9:5.55,ft);for(let nt of[-1,1])for(let y of[-1,1]){let N=I.x+(H?y*2.83:nt*5.28),V=I.z+(H?nt*5.28:y*2.83);n(N,E+1.71,V,.22,3.45,st)}}}for(let{x:I,z:D,face:H}of Me.doors)d([I,D+(H==="s"?.42:-.42),H==="s"?0:Math.PI,1],1);let pt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],Xt=r("#586745",null,.94),Tt=r("#76625a",o,.9);function mt(I,D,H,Q){n(I,H*.5,D,.026,H,Xt);for(let nt=0;nt<5;nt++){let y=nt*Math.PI*.4;e(I+Math.cos(y)*Q*.45,H+Math.sin(y)*Q*.2,D+Math.sin(y)*Q*.45,Q*.49,Q*.39,Q*.47,pt[nt%3],y,F,.19,.11)}e(I,H,D,Q*.26,Q*.24,Q*.27,X,0,F)}for(let I of Me.ladiesDecor.benches){let{x:D,z:H,w:Q,d:nt}=I;t(D,.49,H,Q,.16,nt+.18,X);for(let y of[-1,1])t(D+y*(Q*.5-.34),.231,H,.43,.45,nt,J)}for(let{x:I,z:D,kind:H,n:Q}of Me.ladiesDecor.plots){if(H==="bamboo")for(let nt=0;nt<14;nt++){let y=2.399*nt,N=.21+1.63*Math.sqrt(nt/14),V=I+Math.cos(y)*N,Z=D+Math.sin(y)*N*.77,B=1.86+nt%5*.24;n(V,B*.5,Z,.038,B,Xt);for(let tt=0;tt<4;tt++){let at=y+tt*1.73,ct=B*(.51+.115*tt);e(V+Math.cos(at)*.21,ct,Z+Math.sin(at)*.21,.56,.052,.18,Xt,at,F,.12,.19)}}else if(H==="peony"||H==="pavilion")for(let nt=0;nt<10;nt++){let y=2.399*nt,N=.45+.21*nt,V=I+Math.cos(y)*N,Z=D+Math.sin(y)*N*.67;e(V,.24,Z,.47,.45,.39,Xt,y,F),mt(V,Z,.52+nt%3*.07,.23)}if(H!=="pond")for(let nt of[-1,1]){let y=I+nt*2.85,N=D+1.93;n(y,.24,N,.29,.45,Tt),n(y,.45,N,.34,.11,J),mt(y,N,.79,.27)}}for(let[I,D]of Me.rockeries.entries()){let H=I%3===0?X:J;e(D.x,D.h*.42,D.z,D.r,D.h,D.r*.82,H,I*1.12,F,.19,.15);for(let Q=0;Q<3;Q++){let nt=I+Q*2.39,y=D.r*(Q*.16+.32);e(D.x+Math.cos(nt)*D.r*.48,D.h*(.19+Q*.105),D.z+Math.sin(nt)*D.r*.42,y,D.h*(.47+Q*.055),y*.77,H,nt,F,.17,-.28)}}for(let[I,D]of Me.trees.entries())if(P.push([D.x,D.z,4.35*D.s+I%5*.24,I]),I%4===0)for(let H=0;H<3;H++){let Q=H*2.39+I,nt=.37+H*.29;e(D.x+Math.cos(Q)*1.24,.15+nt*.21,D.z+Math.sin(Q)*1.24,nt,.29+nt*.3,nt*.82,J,Q,F,.19,.12)}for(let[I,D]of Me.lanterns)x(I,D);let Ot=r("#99704f",a,.88),ee=r("#624634",a,.93),Le=r("#95654b",o,.9),ge=r("#6c796d",o,.82),On=r("#9a8b69",null,.94),vn=r("#665747",null,.92);function bn(I,D,H,Q=.84,nt=.6,y=.53){t(I,H+y/2,D,Q,y,nt,Ot);for(let N of[-1,1])t(I+N*Q*.383,H+y*.51,D,.09,y+.04,nt+.045,ee),t(I,H+y+.018,D+N*nt*.37,Q+.04,.047,.096,ee);for(let N of[-1,0,1])t(I+N*Q*.21,H+y*.52,D+nt*.501,.014,y*.92,.012,ee)}function Qn(I,D,H=1,Q=Le){let nt=[.64,.81,.95,1,.95,.77,.48,.52];for(let y=0;y<nt.length;y++)n(I,H*(.064+y*.113),D,nt[y]*.32*H,.124*H,y===nt.length-1?ee:Q);n(I,H*.876,D,.122*H,.025,Ht)}function en(I,D,H,Q=.76){e(I,Q*.38,D,Q,Q*.8,Q*.8,On,H,F,.1,.11),n(I,Q*.71,D,.146*Q,.11,vn)}function ti(I,D,H,Q){t(I,.52,D,H,.16,Q,ps);for(let nt of[-1,1])t(I+nt*(H*.5-.24),.232,D,.23,.47,Q*.79,ee)}let ps=r("#77543d",a,.81);function Si(I,D){t(I,.6,D,2.1,.19,1.18,Ot),t(I,.45,D,.34,.19,1.68,ee);for(let H of[-1,1]){let Q=D+H*.75;n(I,.44,Q,.49,.14,ee,"z"),n(I,.44,Q+H*.08,.37,.075,Ot,"z");for(let nt=0;nt<6;nt++)e(I,.44,Q+H*.13,.065,.66,.067,ee,0,u,0,nt*Math.PI/6);n(I,.44,Q+H*.15,.107,.081,q,"z"),t(I+.93,.69,D+H*.34,2.85,.075,.09,ee)}bn(I-.62,D,.71,.64,.56,.47)}for(let{kind:I,x:D,z:H}of Me.serviceProps)if(I==="cargo"||I==="food"){bn(D-1.42,H-.59,0,1.17,.82,.62),bn(D-.21,H-.52,0,.98,.79,.51),bn(D-1.45,H-.59,.62,.75,.66,.47);for(let Q=0;Q<3;Q++)en(D+Q*.56,H+.55,Q*.71,.81-.07*Q);I==="food"&&(Qn(D+1.6,H-.61,.91,ge),Qn(D+2.25,H-.47,.65),en(D+1.6,H+.57,1.32,.68))}else if(I==="jar"){let Q=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let nt=0;nt<Q.length;nt++){let[y,N,V]=Q[nt];Qn(D+y,H+N,V,nt%3?Le:ge)}for(let nt of[-2.27,2.24])bn(D+nt,H+.65,0,.64,.61,.41)}else if(I==="cart")Si(D,H),en(D-1.68,H+.71,.81,.79),en(D-2.27,H+.63,.36,.78);else if(I==="records")ti(D,H,3.8,1.01),bn(D-1.13,H,.6,.84,.69,.32),bn(D+.21,H,.6,.91,.72,.28),en(D+1.18,H,.12,.58),t(D,.5,H-1.18,4.2,.15,.37,ee);else if(I==="timber"){for(let Q=0;Q<8;Q++)t(D+Q%2*.11,.22+Math.floor(Q/2)*.135,H-1.04+Q%2*.26,4.45,.133,.24,Ot);for(let Q of[-1,1])t(D+Q*1.45,.13,H-.88,.22,.21,.77,ee);ti(D,H+.69,3.8,.66)}else if(I==="workbench"){ti(D,H,4.65,.91),t(D-1.3,.65,H-.16,1.75,.083,.32,Ot),bn(D+.82,H,.61,.68,.54,.27);for(let Q of[-2.42,2.32])en(D+Q,H+.71,Q,.72)}else ti(D-.22,H-.59,4.4,.74),ti(D-.22,H+.51,4.4,.74),bn(D+2.5,H,0,.68,.58,.4);let bi=r("#756345",null,.65,.38);for(let{x:I,z:D,r:H}of Me.formal.ritualObjects){t(I,.133,D,H*1.72,.24,H*1.71,X);for(let Q=0;Q<3;Q++){let nt=Q*Math.PI*2/3;n(I+Math.cos(nt)*H*.38,.396,D+Math.sin(nt)*H*.38,.087,.52,bi)}for(let Q=0;Q<7;Q++){let nt=.55+Q*.118,y=H*(.44+.4*Math.sin(Q/6*Math.PI*.66));n(I,nt,D,y,.133,bi)}n(I,1.345,D,H*.77,.125,bi),n(I,1.426,D,H*.55,.079,Ht)}let ms=[];for(let I of Me.water){let{b:D,id:H}=I,Q=D.x1-D.x0,nt=D.z1-D.z0,y=(D.x0+D.x1)/2,N=(D.z0+D.z1)/2;if(H.endsWith(":pond")){let V=Q/2,Z=nt/2;oe([D],[],-.57,Wt),ms.push(R(O,{x:y,z:N,rx:V,rz:Z,y:-.18,clusters:[[-V*.65,-Z*.54,.76,0],[V*.48,Z*.5,.69,1]],lanes:[[0,0,V*.57,Z*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[B,tt,at,ct]of[[D.x0,D.z0,D.x1,D.z0],[D.x0,D.z1,D.x1,D.z1],[D.x0,D.z0,D.x0,D.z1],[D.x1,D.z0,D.x1,D.z1]])re(B,tt,at,ct,.13,.24,-.05,X)}else if(oe([D],[],-.34,Wt),H==="bridges")for(let V of[D.z0,D.z1])re(D.x0,V,D.x1,V,.38,.32,-.28,J)}for(let[I,D,H,Q]of Me.borderWater){let nt=I===H,y=nt?183:162;nt?(re(I,D,H,y-2.38,.29,.45,-.04,J),re(H,y+2.38,H,Q,.29,.45,-.04,J)):(re(I,D,y-2.38,Q,.29,.45,-.04,J),re(y+2.38,Q,H,Q,.29,.45,-.04,J))}let{x0:ei,x1:Fi,z0:Oi,z1:gs}=Me.playable;for(let[I,D,H,Q]of[[ei,Oi,Fi,Oi],[Fi,Oi,Fi,gs],[ei,gs,Fi,gs],[ei,Oi,ei,gs]]){re(I,D,H,Q,.47,.59,-.04,J);let nt=Math.ceil(Math.hypot(H-I,Q-D)/8);for(let y=0;y<=nt;y++){let N=y/nt,V=I+(H-I)*N,Z=D+(Q-D)*N;t(V,.33,Z,.52,.73,.52,X)}re(I,D,H,Q,.095,.24,.68,X)}for(let{b:I,axis:D,overMoat:H,id:Q}of Me.bridges){let nt=(I.x0+I.x1)/2,y=(I.z0+I.z1)/2,N=I.x1-I.x0,V=I.z1-I.z0;t(nt,-.17,y,N,.36,V,J),oe([I],[],.023,G);for(let Z of[-1,1])if(D==="z"){let B=nt+Z*(N*.5-.14),tt=Q.startsWith("golden-water-");re(B,I.z0,B,I.z1,tt?.145:.12,tt?.24:.17,.57,X),tt&&re(B,I.z0,B,I.z1,.16,.28,.05,ne);let at=H?Math.ceil(V/2.5):tt?11:7;for(let ct=0;ct<at;ct++){let gt=I.z0+(ct+.5)*V/at;t(B,.287,gt,tt?.26:.22,.58,tt?.24:.22,X),tt&&(t(B,.695,gt,.3,.15,.29,X),(ct===0||ct===at-1)&&(t(B,.52,gt,.39,1.05,.4,J),n(B,1.1,gt,.18,.2,X)))}}else{let B=y+Z*(V*.5-.13);re(I.x0,B,I.x1,B,.12,.17,.57,X);let tt=H?Math.ceil(N/2.5):7;for(let at=0;at<tt;at++)t(I.x0+(at+.5)*N/tt,.28,B,.22,.57,.22,X)}}return ms}var ln=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),Ke=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1,o2={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},d0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function p0(i,t){if(!Ke(ln.bounds,i,t)&&!Ke(d0,i,t)||i<10.58&&!Ke(d0,i,t)||ln.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||ln.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27))return null;let e=ln.bridges.find(s=>Ke(s,i,t));if(e)return{id:e.id,surface:"bridge"};if(Ke(o2,i,t))return null;let n=ln.lawns.find(s=>Ke(s,i,t));return n?{id:n.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Gs(i,t){let e=ln.bridges.find(s=>Ke(s,i,t));if(!e)return 0;let n=(i-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*n)**2}var Mn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Rh(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=Mn;return e(n.bounds)?i<45.15&&(t<-18.83||t>-16.06)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)?null:{id:"residence",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var xn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(i,t)=>-42.55+t*1.96).filter(i=>Math.abs(i+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Ih(i,t){let e=s=>i>=s.x0&&i<=s.x1&&t>=s.z0&&t<=s.z1,n=xn;return e(n.bounds)?t>-31.52&&(i<53.04||i>55.64)||n.arcade.some(s=>Math.hypot(i-46.1,t-s)<.31||Math.hypot(i-47.24,t-s)<.31)||n.posts.some(([s,r])=>Math.hypot(i-s,t-r)<.27)||n.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:n.lawns.some(e)?"grass":"stone"}:n.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Sr={x:60.39,z:-61.95,r:1.88},tn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Sr,columns:Array.from({length:6},(i,t)=>[Sr.x+Math.cos(t*Math.PI/3+Math.PI/6)*Sr.r,Sr.z+Math.sin(t*Math.PI/3+Math.PI/6)*Sr.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function $f(i,t,e){let n=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,f=Math.max(0,Math.min(1,((i-r)*l+(t-o)*u)/(l*l+u*u)));n=Math.min(n,Math.hypot(i-r-l*f,t-o-u*f))}return n}function Ph(i,t){let e=r=>i>=r.x0&&i<=r.x1&&t>=r.z0&&t<=r.z1,n=tn;if(!e(n.bounds))return n.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(i<53.05||i>55.64))return null;let s=n.pond;return Math.hypot((i-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...n.trees,...n.rocks].some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||n.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)||n.pavilion.columns.some(([r,o])=>Math.hypot(i-r,t-o)<.31)?null:Math.hypot(i-Sr.x,t-Sr.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:n.paths.some(r=>$f(i,t,r)<=n.pathHalfWidth)?"stone":"grass"}}var m0=tn.eastGate,Kn=Object.freeze({approach:{x0:64.39,x1:68.35,z0:m0.z-1.11,z1:m0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),wo=(i,t,e)=>t>=i.x0&&t<=i.x1&&e>=i.z0&&e<=i.z1;function Lh(i,t){let e=Kn,n=e.bridge;if(!wo(e.bounds,i,t))return wo(e.approach,i,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(i<e.bounds.x0+.45&&!wo(e.approach,e.approach.x1,t))return null;if(wo(n,i,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return wo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},i,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>$f(i,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function br(i,t){let e=Kn.bridge;if(!wo(e,i,t))return 0;let n=(i-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*n)**2*e.height}var a2=Kn.eastGate,_0=94.46,v0=97.42,Kf=-82.52,g0=-64.22,x0=(_0+v0)/2,wr=Object.freeze({entry:a2,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:Kf+.12,z1:g0-.12}],frame:{west:_0,east:v0,north:Kf,south:g0,center:x0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:x0,z:Kf,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function zh(i,t){let e=wr;return!e.arms.some(n=>i>=n.x0&&i<=n.x1&&t>=n.z0&&t<=n.z1)||i<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Ze=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Un=(i,t,e=!0,n="")=>({side:i,axis:t,open:e,label:n}),Nn=(i,t,e)=>({x:i,z:t,r:.45,variant:e});function Hs(i,t,e,n=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:n,f=a===e.length-2?.42:n;if(c===r){let m=Math.sign(o-l);return Ze(r-n,r+n,Math.min(l-m*u,o+m*f),Math.max(l-m*u,o+m*f))}let g=Math.sign(r-c);return Ze(Math.min(c-g*u,r+g*f),Math.max(c-g*u,r+g*f),o-n,o+n)});return{id:i,label:t,line:e,w:n,arms:s}}var Dh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(16.7,48.2,-.68,17.92),gates:[Un("n",26.92),Un("e",4.25),Un("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Ze(18.14,23.93,1.3,7.85),Ze(35.35,45.55,1.12,3),Ze(33.8,45.55,6.35,9.2)],trees:[Nn(20.3,5.08,1),Nn(38.57,2,2),Nn(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Ze(19.2,31.72,10,16.62),door:Un("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Ze(36.03,45.51,11.02,16.53),door:Un("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Ze(9.84,40.02,-43.96,-25.34),gates:[Un("s",18.25),Un("e",-36.73),Un("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Ze(11.98,15.92,-32.95,-26.96),Ze(21.05,28.42,-32.67,-27.14),Ze(33,38.67,-34.51,-27.22),Ze(27.5,35.86,-42.42,-38.76)],trees:[Nn(13.71,-29.3,3),Nn(26.45,-29.53,0),Nn(35.29,-31.32,2),Nn(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Ze(11.53,25.24,-42.35,-34.62),door:Un("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Ze(68.22,93.49,-49.76,-11.72),gates:[Un("w",-17.44),Un("w",-36.73),Un("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Ze(70.14,76.37,-48.12,-39.42),Ze(79.8,91.74,-47.62,-38.86),Ze(69.53,72.19,-32.22,-22.05),Ze(80.04,91.09,-18.96,-13.02)],trees:[Nn(72.57,-44.12,1),Nn(87.87,-43.83,0),Nn(70.69,-27.49,4),Nn(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Ze(79.03,91.63,-29.82,-20.3),door:Un("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(53.03,100.29,-94.76,-85.35),gates:[Un("s",54.34),Un("s",95.94),Un("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Ze(57.28,69.94,-93.47,-90.96),Ze(79.25,92.89,-93.47,-90.96),Ze(61.35,71.22,-88.16,-86.29),Ze(78.81,91.72,-88.16,-86.29)],trees:[Nn(60.32,-92.05,4),Nn(67.59,-92.07,0),Nn(82.57,-92.06,2),Nn(90.03,-92.03,3),Nn(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],jf=[Hs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),Hs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),Hs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),Hs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),Hs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),Hs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),Hs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),Hs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Uh=Object.freeze({courts:Dh,links:jf}),Qf=Object.fromEntries([...Dh,...jf,...Dh.flatMap(i=>i.rooms)].map(({id:i,label:t})=>[i,t])),y0=(i,t,e,n=.2)=>[t-i.x0<n&&"w",i.x1-t<n&&"e",e-i.z0<n&&"n",i.z1-e<n&&"s"].filter(Boolean),c2=(i,t,e)=>i==="w"||i==="e"?e:t,M0=(i,t,e,n)=>t?.open&&t.side===i&&Math.abs(c2(i,e,n)-t.axis)<1.13;function Nh(i,t){for(let e of jf)if(e.arms.some(n=>Ke(n,i,t)))return{id:e.id,surface:"stone"};for(let e of Dh){let n=e.bounds;if(Ke(n,i,t)){if(y0(n,i,t,.32).some(s=>!e.gates.some(r=>M0(s,r,i,t)))||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(i-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if(Ke(Ze(r.x0-o,r.x1+o,r.z0-o,r.z1+o),i,t))return!y0(r,i,t,.21).every(a=>M0(a,s.door,i,t))||s.furniture.some(a=>Math.abs(i-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>Ke(s,i,t))?"grass":"stone"}}}return null}var Fn=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n}),Ya=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Er=2.16,l2=Ya.slice(1).map(([i,t],e)=>{let[n,s]=Ya[e],r=e===0?.34:Er,o=e===Ya.length-2?.34:Er;if(i===n){let c=Math.sign(t-s);return Fn(i-Er,i+Er,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(i-n);return Fn(Math.min(n-a*r,i+a*o),Math.max(n-a*r,i+a*o),t-Er,t+Er)}),td=Fn(240.13,258.53,-104.05,-91.35),h2=Fn(241.37,257.24,-112.24,-103.98),u2=Fn(240.94,258.05,-107.08,-103.98),Oh=Fn(252.56,257.86,-112.33,-107.08),Fh=249.34,qa=254.48,f2=[{id:"juniorRoomWest",x:243.68,bounds:Fn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Fn(246.43,252.56,-112.33,-107.08)}],jn=(i,t,e,n,s,r,o=!1)=>({id:i,label:t,x:e,z:n,axis:s,guardSide:r,pair:o}),d2=1.51,Eo=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:d2,arms:[Fn(258.18,275.51,-102.51,-99.49),Fn(272.49,275.51,-114.34,-99.49)],bounds:Fn(260,285,-134,-114),lawns:[Fn(261.12,269.02,-126.44,-115.6),Fn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function p2(i,t){let e=Eo;if(e.arms.some(s=>Ke(s,i,t)))return{id:"shinSideWalk",surface:"stone"};let n=e.bounds;return!Ke(n,i,t)||t<n.z0+.25||i<n.x0+.23||i>n.x1-.23||t>n.z1-.32&&Math.abs(i-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(i-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(i-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(i-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>Ke(s,i,t))?"grass":"stone"}}var Ws=Object.freeze({line:Ya,arms:l2,w:Er,court:td,room:Oh,threshold:qa,gallery:u2,courtyardEntry:Fh,adjacentRooms:f2,lawns:[Fn(241.66,246.31,-101.98,-94.48),Fn(252.03,257.07,-102.72,-101.78),Fn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[jn("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),jn("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),jn("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),jn("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),jn("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),jn("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),jn("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),jn("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),jn("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),jn("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),jn("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Fh,td.z0,"z",1),{...jn("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",qa,Oh.z1,"z",0),portal:"quarters"},jn("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),jn("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...Ya,[244.7,-95.12],[249.34,-99.7],[Fh,td.z0],[Fh,-105.65],[qa,-105.65],[qa,Oh.z1]]});function Za(i,t){let e=Ws;if(e.arms.some(r=>Ke(r,i,t)))return t<-23&&i>238?{id:"shinEast",surface:"stone"}:i>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let n=e.court,s=e.gallery;return Ke(s,i,t)?i<s.x0+.23||i>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(i-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:Ke(n,i,t)?t<n.z0+.3&&Math.abs(i-e.courtyardEntry)>1.08||t>n.z1-.33&&Math.abs(i-244.7)>1.11||i<n.x0+.24||i>n.x1-.24&&Math.abs(t-Eo.line[0][1])>1.12||e.trees.some(r=>Math.hypot(i-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(i-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>Ke(r,i,t))?"grass":"stone"}:p2(i,t)}function S0(i){if(!i)return null;let{x:t,z:e,label:n}=i;return!Ke(h2,t,e)&&!Ke(Oh,t,e)?null:!Za(t,e)||n==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:qa,z:-105.74,yaw:0,pitch:-.04}:null}function Bh(i,t,e,n=!1){let s=e.axis==="x"?i-e.x:t-e.z,r=e.axis==="x"?t-e.z:i-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(n?3.7:3.2)&&a<(n?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function b0(i,t,e,n=!1){let s=t?1:0;return n?s:Math.min(1,Math.max(0,i+Math.max(-2.2*e,Math.min(3.75*e,s-i))))}var Ja={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:Mn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:Mn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:xn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:tn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:tn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:wr.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[ln.exits.east.x,0,ln.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[Mn.entries.toCourt.x,0,Mn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[xn.entry.x,0,xn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[tn.entry.x,0,tn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[tn.eastGate.x,0,tn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[wr.entry.x,0,wr.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},m2=({x0:i,x1:t,z0:e,z1:n},s,r)=>s>=i&&s<=t&&r>=e&&r<=n,ed=p0;var w0=(i,t,e)=>Gs(i,t)+br(i,t)+u0(i,t,e);function Tr(i,t,e){return e===!0?us(i,t)!==null:e===!1&&Hf(i,t)&&(us(i,t)??0)>.19?!1:!!Za(i,t)||!!Nh(i,t)||!!zh(i,t)||!!Lh(i,t)||!!Ph(i,t)||!!Ih(i,t)||!!Rh(i,t)||!!ed(i,t)||Ja.rooms.gallery.walkable.some(n=>m2(n,i,t))||!!Ch(i,t,!0,e)}function E0(i,t,e,n,s=()=>!0,r=!1){function o(a,c){let l=us(a,c),u=r?us(i,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){i=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&Hf(a,c)){i=a,t=c,r=!0;return}Tr(a,c,!1)&&s(a,c)&&(i=a,t=c,r=!1)}return o(i+e,t),o(i,t+n),[i,t,r]}function T0(i,t){return i.connected!==!0?"unbuilt":i.portal?"portal":"open"}function A0(i,{open:t=!1,outer:e=!1,id:n,label:s,requires:r=[]}={},o){let[a,c,l]=i,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??n??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var C0={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function R0(i,t,e){return i<=e.x0-.021||i>=e.x1+.021||t<C0.z0||t>C0.z1?null:{x:i<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function g2(i,t=!1){let e=t?.28:(.28+i*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var fs=(i,t={})=>new cr({color:i,roughness:.84,...t});function Ar(i,t,e,n){let s=new qe;return s.setIndex(t),s.setAttribute("position",new fe(i,3)),n&&s.setAttribute("color",new fe(n,3)),s.computeVertexNormals(),new Ce(s,e)}function I0(i={}){let t=new Pn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],n=[],s=[],r=[],o=36,a=new de(i.base??"#f4dec2"),c=new de(i.spots??"#e57432"),l=new de("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let v=0;v<o;v++){let[p,d,T]=e[x],M=v/o*Math.PI*2;n.push(p,Math.cos(M)*d,Math.sin(M)*T);let S=4;for(let[P,F,C,w]of u){let G=Math.atan2(Math.sin(M-F),Math.cos(M-F));S=Math.min(S,Math.hypot((p-P)/C,G/w)+Math.sin(M*7+p*51)*.066+Math.cos(M*4-p*28)*.06)}let O=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(p*193+Math.sin(M*7)*.49)*Math.sin(M*51+p*66);if(O.multiplyScalar(.98+.053*R),p>.19&&p<.25&&Math.cos(M)>.94&&O.lerp(l,.2),r.push(O.r,O.g,O.b),x){let P=(x-1)*o+v,F=(x-1)*o+(v+1)%o;s.push(P,P+o,F,F,P+o,F+o)}}let f=Ar(n,s,fs("#fff",{vertexColors:!0,side:on,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(f);let g=fs("#d6a177",{side:on,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),m=new Pn;m.position.x=-.37,m.add(Ar([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(m);for(let x of[-1,1]){let v=Ar([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(v);let p=new Ce(new Wi(.016,10,7),fs("#31211d",{roughness:.57}));p.position.set(.248,.038,x*.081),t.add(p)}return t.add(Ar([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:m}}function P0(i,t,e){let n=new Pn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new de(e%2?"#3e623d":"#557747"),f=new de("#87a36e"),g=new de("#7d7250"),m=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let v=0;v<=c;v++){let p=x/l,d=t+a+m*v/c,T=i*p*(.973+Math.cos(v*.39)*.032+Math.sin(v*.11)*.02),M=.004+.012*p*p*Math.sin(v*.25)-.004*p;s.push(Math.cos(d)*T,M,Math.sin(d)*T);let S=u.clone().lerp(g,p**8*.27),O=Math.pow(Math.max(0,Math.cos(v*Math.PI/6+p*.47)),30)*(.4+p*.6);if(S.lerp(f,O*.27+Math.sin(v*.3+p*7)**2*.093),o.push(S.r,S.g,S.b),x&&v){let R=x*(c+1)+v,P=(x-1)*(c+1)+v;r.push(P-1,P,R-1,P,R,R-1)}}return n.add(Ar(s,r,fs("#fff",{vertexColors:!0,side:on,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),n}function L0(i="#d68698"){let t=new Pn,e=new Pn,n=fs("#fff",{vertexColors:!0,side:on,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=fs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ce(new Wi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,f=.018+.009*(l%3),g=new Ce(new Wi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*f,.067+.004*(l%3),Math.cos(u)*f),e.add(g)}let o=new de("#f6e5cb"),a=new de(i),c=new de("#e9b69f");for(let[l,u,f,g,m]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],v=[],p=[];for(let M=0;M<l;M++){let S=m+M/l*Math.PI*2+.046*Math.sin(M*2.3),O=x.length/3,R=Math.cos(S),P=Math.sin(S),F=1+.088*Math.sin(M*2.41);for(let C=0;C<=12;C++){let w=C/12,G=.025+u*w*F,J=f*(.036+.964*Math.sin(Math.PI*w)**.73);for(let X=0;X<=6;X++){let et=X/6*2-1,ft=.017+g*w**1.18+et*et*.021*Math.sin(w*Math.PI)-.017*Math.pow(w,6);x.push(R*G-P*J*et,ft,P*G+R*J*et);let st=Math.exp(-et*et*62)*.07,yt=o.clone().lerp(c,(1-w)**3*.52).lerp(a,.06+.4*Math.pow(w,2.1)+Math.abs(et)**3*.25+st);if(p.push(yt.r,yt.g,yt.b),C&&X){let ot=O+C*7+X,xt=ot-7;v.push(xt-1,xt,ot-1,xt,ot,ot-1)}}}}e.add(Ar(x,v,n,p))}return t.add(e),t}function x2(i,t,e){let n=document.createElement("canvas");n.width=128,n.height=256;let s=n.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new kn(n);o.colorSpace=Ve,o.minFilter=qi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,f,g],m)=>{let x=new Ce(new xi(f,g),new gi({map:o,color:m%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(m-1.42),x.renderOrder=3,i.add(x),x});return(l,u)=>{for(let f=0;f<c.length;f++)c[f].material.opacity=.26+(u?0:Math.sin(l*.00115+f*.79)*.022)}}function z0(i,t,e,n,s,r,o){let a=new Ce(t(),fs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,n),a.rotation.x=-Math.PI*.5,a.renderOrder=1,i.add(a);let c=new Ce(t(),fs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,n),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,i.add(c)}function D0(i,t,e,{lit:n=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;z0(i,()=>new xi(t.x1-t.x0,t.z1-t.z0),s,r,o,e,n);let a=x2(i,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([m,x,v,p],d)=>{let T=P0(v,p,d);return T.position.set(m,o+.012,x),i.add(T),T}),u=L0();u.position.set(20.24,o+.025,-10.14),i.add(u);let{fish:f,tail:g}=I0();return i.add(f),m=>{let x=m===null,v=m??0,p=g2(v,x);f.position.set(p.x,p.y,p.z),f.rotation.y=p.yaw,g.rotation.y=x?.09:Math.sin(v*.0072)*.34,a(v,x);for(let d=0;d<l.length;d++)l[d].position.y=o+.013+(x?0:Math.sin(v*.0012+d)*.005);u.position.y=o+.026+(x?0:Math.sin(v*.00135+.7)*.006)}}function kh(i,t,e,{lit:n=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:f}=t;z0(i,()=>{let R=l?new fa(1,72):new xi(2,2);return R.scale(o,a,1),R},s,r,c,e,n);let m=l?Array.from({length:72},(R,P)=>[o*Math.cos(P*Math.PI/36),a*Math.sin(P*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],v=[];for(let[R,P]of m)x.push(s+R,c+.012,r+P,s+R,c-.477,r+P);for(let R=0;R<m.length;R++){let P=2*R,F=2*((R+1)%m.length);v.push(P,P+1,F,F,P+1,F+1)}let p=Ar(x,v,fs("#3c4642",{side:on,emissive:"#122326",emissiveIntensity:.31}));i.add(p);let d=[],T=[],M=[];for(let[R,P]of u.entries()){let[F,C,w,G]=P;for(let[X,et]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ft,st,yt]=et,ot=P0(yt*w,1.3*(R+X),R+X);ot.position.set(s+F+ft*w,c+.012,r+C+st*w),i.add(ot),d.push(ot)}let J=L0(G);J.scale.setScalar(w),J.position.set(s+F,c+.035,r+C),i.add(J),T.push(J)}let S=new ya(.91,1,44);for(let[R,P]of f.entries()){let F=I0(R%2?{base:"#e4b466",spots:"#c75d38"}:{});F.fish.scale.setScalar(P[4]),i.add(F.fish);let C=new Ce(S,new gi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:on}));C.rotation.x=-Math.PI*.5,C.position.y=c+.005,C.renderOrder=2,i.add(C),M.push({...F,lane:P,wake:C})}let O=!1;return(R,P=s,F=r)=>{if(O&&Math.hypot(P-s,F-r)>34)return;O=!0;let C=R===null,w=R??0;for(let[G,{fish:J,tail:X,wake:et,lane:ft}]of M.entries()){let[st,yt,ot,xt,Ct,Pt,se]=ft,Ht=Pt+w*se,lt=Math.cos(Ht),At=Math.sin(Ht);J.position.set(s+st+ot*lt,c-.133+Math.sin(Ht*2)*.012,r+yt+xt*At),J.rotation.y=Math.atan2(-xt*lt,-ot*At),X.rotation.y=C?.08:Math.sin(w*.0069+G*1.1)*.29;let Yt=(w*7e-4+G*.37)%1;et.position.x=J.position.x,et.position.z=J.position.z,et.scale.setScalar((.12+.22*Yt)*Ct),et.material.opacity=(1-Yt)*.19}for(let[G,J]of d.entries())J.position.y=c+.013+(C?0:Math.sin(w*.0012+G)*.005);for(let[G,J]of T.entries())J.position.y=c+.035+(C?0:Math.sin(w*.00135+G*.7)*.006)}}var Sn=i=>document.getElementById(i),ds=Sn("view"),hi=Sn("walk"),Cr=Sn("guide"),ui=Sn("stick"),nd=Sn("portal"),U0=Sn("enter"),Vh=matchMedia("(prefers-reduced-motion: reduce)").matches,_n;try{_n=new xh({canvas:ds,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{Sn("unsupported").hidden=!1,Sn("controls").hidden=!0,Sn("help").hidden=!0,ui.style.display="none"}if(_n)try{_2()}catch(i){Sn("unsupported").hidden=!1,Sn("controls").hidden=!0,Sn("help").hidden=!0,ui.style.display="none",console.error(i)}function _2(){let i=new la;i.background=new de("#425064"),i.fog=new ca("#425064",.0265);let t=new An(65,1,.065,70);t.rotation.order="YXZ",_n.outputColorSpace=Ve,_n.toneMapping=Pl,_n.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(_n.shadowMap.enabled=!0,_n.shadowMap.type=bl);let n=()=>{let h=hi.clientWidth,_=hi.clientHeight;!h||!_||(t.aspect=h/_,t.fov=h<_?74:61,t.updateProjectionMatrix(),_n.setPixelRatio(Math.min(devicePixelRatio,h<_?1.5:1.55)),_n.setSize(h,_,!1))};addEventListener("resize",n),n();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let _=document.createElement("canvas");_.width=_.height=256;let b=_.getContext("2d");if(h==="wood"){b.fillStyle="#98644d",b.fillRect(0,0,256,256);for(let z=0;z<520;z++){let L=s(z)*256,U=s(z+100)*256;b.strokeStyle=z%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",b.lineWidth=.25+s(z+65)*1.25,b.beginPath(),b.moveTo(L,U),b.bezierCurveTo(L-3,U+50,L+4,U+125,L-1,U+210),b.stroke()}for(let z=0;z<3800;z++)b.fillStyle=z%2?"#25140b0d":"#fff0c20c",b.fillRect(s(z+1e3)*256,s(z+1943)*256,s(z+19)*5+1,s(z+83)*2+1)}else if(h==="stone"){b.fillStyle="#8c8a83",b.fillRect(0,0,256,256);for(let z=0;z<7e3;z++){let L=s(z+583)*.1;b.fillStyle=z%2?"rgba(25,27,34,"+L+")":"rgba(255,235,204,"+L+")";let U=1+s(z+443)*5;b.fillRect(s(z+1e3)*256,s(z+1943)*256,U,U*.77)}for(let z=0;z<14;z++){let L=b.createRadialGradient(s(z+14)*256,s(z+21)*256,0,s(z+14)*256,s(z+21)*256,45);L.addColorStop(0,z%2?"#f7dab821":"#181f2a2a"),L.addColorStop(1,"#71666f00"),b.fillStyle=L,b.fillRect(0,0,256,256)}}else{let z=b.createRadialGradient(128,128,0,128,128,128);z.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),z.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),z.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),b.fillStyle=z,b.fillRect(0,0,256,256)}let A=new kn(_);return A.colorSpace=Ve,A.wrapS=A.wrapT=mi,A.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy()),A}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new wa,f=0;hi.dataset.artCount="0";function g(){e&&(_n.shadowMap.needsUpdate=!0),hi.dataset.artCount=String(++f)}function m(h,_,{bump:b=0,repeatX:A=1,repeatY:z=1}={}){return u.load("textures/"+h,L=>{L.colorSpace=Ve,L.wrapS=L.wrapT=mi,L.repeat.set(A,z),L.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());for(let U of _)U.map=L,b>0&&(U.bumpMap=L,U.bumpScale=b),U.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let _=h.getContext("2d"),b=_.createRadialGradient(63,132,5,63,132,132);b.addColorStop(0,"#fff2cb"),b.addColorStop(.44,"#eec18b"),b.addColorStop(.78,"#b27650"),b.addColorStop(1,"#754027"),_.fillStyle=b,_.fillRect(0,0,128,256);for(let z=0;z<3900;z++)_.fillStyle=z%3?"#5e3a221d":"#fff4d818",_.fillRect(s(z+700)*128,s(z+21)*256,.6+s(z+38)*1.3,1+s(z+447)*5);let A=new kn(h);return A.colorSpace=Ve,A.wrapS=mi,A}let v=document.createElement("canvas");v.width=1024,v.height=512;let p=v.getContext("2d"),d=p.createLinearGradient(0,0,0,512);for(let[h,_]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])d.addColorStop(h,_);p.fillStyle=d,p.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let _=s(h+518)*1024,b=165+s(h+701)*100,A=12+s(h+629)*84,z=p.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),z.addColorStop(1,"#51596400"),p.save(),p.translate(_,b),p.scale(A,3+s(h+859)*7),p.fillStyle=z,p.fillRect(-1,-1,2,2),p.restore()}let T=new kn(v);T.colorSpace=Ve,T.mapping=co,i.background=T;let M=(h,_=null,b=.76,A=0,z={})=>new cr({color:h,map:_,roughness:b,metalness:A,...z}),S=M("#d6b3ab",o,.47),O=M("#e0b7a0",o,.54),R=M("#66504a",o,.57),P=M("#d7b092",o,.49),F=M("#58483b",o,.61),C=M("#91735b",o,.59),w=M("#427575",o,.73),G=M("#3d515e",o),J=M("#748d6a",o,.75),X=M("#cf9849",null,.51,.32),et=M("#5d513d",null,.44,.49),ft=M("#c4bcb0",a,.73),st=M("#9f9690",a,.74),yt=M("#8e7770",a,.89),ot=document.createElement("canvas");ot.width=ot.height=512;let xt=ot.getContext("2d");xt.fillStyle="#a5a29a",xt.fillRect(0,0,512,512),xt.globalAlpha=.34,xt.drawImage(a.image,0,0,512,512),xt.globalAlpha=1;for(let h=0;h<24;h++){let _=s(h+307)*512,b=s(h+408)*512,A=22+s(h+587)*65,z=xt.createRadialGradient(_,b,0,_,b,A);z.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),z.addColorStop(1,"#00000000"),xt.fillStyle=z,xt.fillRect(_-A,b-A,A*2,A*2)}for(let h=0;h<4;h++){let _=h*128,b=h%2?128:0;for(let A=-1;A<2;A++){let z=A*256+b,L=h*2+(A+2)%2+2e3;xt.fillStyle=s(L)>.5?"#d9d3c712":"#635f5816",xt.fillRect(z,_,256,128),xt.fillStyle="#46423b34",xt.fillRect(z,_,256,2),xt.fillRect(z,_,2,128),xt.fillStyle="#e7ded124",xt.fillRect(z,_+2,256,1),xt.fillRect(z+2,_,1,128)}}let Ct=new kn(ot);Ct.colorSpace=Ve,Ct.wrapS=Ct.wrapT=mi,Ct.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());let Pt=M("#c6c1b6",Ct,.94),se=M("#bcb7aa",Ct,.92),Ht=[],lt=[];function At(h,_,b=Pt,A=null){let z=new qe,L=A||[];if(!A)for(let j=0;j<h.length;j+=3)L.push(h[j]/4.24,-h[j+2]/4.24);z.setIndex(_),z.setAttribute("position",new fe(h,3)),z.setAttribute("uv",new fe(L,2)),z.computeVertexNormals();let U=new Ce(z,b);U.receiveShadow=e,i.add(U)}function Yt(){let h=[],_=[];for(let b of Xa(Ht,lt)){let A=h.length/3,z=.004;h.push(b.x0,z,b.z0,b.x0,z,b.z1,b.x1,z,b.z0,b.x1,z,b.z1),_.push(A,A+1,A+2,A+1,A+3,A+2)}At(h,_)}function Ft(h,_){let b=[],A=[];for(let L=0;L<=32;L++){let U=h.x0+(h.x1-h.x0)*L/32,j=(h.z0+h.z1)/2,W=_(U,j)+.032;if(b.push(U,W,h.z0,U,W,h.z1),L){let rt=L*2;A.push(rt-2,rt-1,rt,rt-1,rt+1,rt)}}At(b,A,se)}let Wt=M("#777878",a,.84),oe=M("#777d80",a,.86),Qt=document.createElement("canvas");Qt.width=Qt.height=256;let Ee=Qt.getContext("2d");Ee.fillStyle="#46533b",Ee.fillRect(0,0,256,256);for(let h=0;h<26;h++){let _=s(h+871)*256,b=s(h+187)*256,A=21+s(h+31)*26,z=Ee.createRadialGradient(_,b,0,_,b,A);z.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),z.addColorStop(1,"#0000"),Ee.fillStyle=z,Ee.fillRect(_-A,b-A,A*2,A*2)}for(let h=0;h<3600;h++){let _=s(h+100)*256,b=s(h+1387)*256;Ee.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Ee.lineWidth=.6+s(h+57)*.8,Ee.beginPath(),Ee.moveTo(_,b),Ee.lineTo(_+s(h+11)*3-1.6,b+s(h+576)*3.9),Ee.stroke()}let Pe=new kn(Qt);Pe.colorSpace=Ve,Pe.wrapS=Pe.wrapT=mi,Pe.repeat.set(3.1,2.4),Pe.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy());let ye=M("#aab78e",Pe,1),$=x(),re=M("#b9a184",$,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:$}),Re=M("#e9c78e",$,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:$}),Te=M("#f3d9b8",null,.52,.09),Jt=M("#f4d0a6",null,.62,.08),pe=M("#e5b97c",null,.53,.13);m("lacquer.webp",[S,O,P],{bump:.02}),m("stone.webp",[ft,st],{bump:.019}),m("plaster.webp",[yt],{bump:.014}),m("filigree.webp",[Te,pe,Jt],{bump:.01});let te=M("#843a2b",null,.88),_e=M("#813d42",o,.88),Se=M("#af8852",null,.62,.18),k=M("#343e46",null,.83),E=M("#6e6445",null,.79),it=new Ps(1,1,1),_t=new Vn(1,1,1,16),bt=new Wi(1,16,10),dt=new xi(1,1),$t=new Vn(.226,.315,1,6),zt=new Vn(.245,.224,1,6),Zt=new Vn(.208,.177,.455,6),Kt=[],Et=[],Vt=[],ae=[],ne=[];function Mt(h,_,b,A,z,L,U,j=0,W=it,rt=0,ht=0){Kt.push({x:h,y:_,z:b,w:A,h:z,d:L,m:U,rot:j,g:W,rx:rt,rz:ht})}function q(...h){Mt(...h)}function Y(h,_,b,A,z,L,U="y"){Mt(h,_,b,A,z,A,L,0,_t,U==="z"?Math.PI/2:0,U==="x"?Math.PI/2:0)}function It(h,_,b){let[A,z,L]=h;return[A+Math.cos(L)*_+Math.sin(L)*b,z-Math.sin(L)*_+Math.cos(L)*b]}function pt(h,_,b,A,z,L,U,j,W=0){let[rt,ht]=It(h,_,A);q(rt,b,ht,z,L,U,j,h[2]+W)}function Xt(h,_,b,A,z,L,U=0){let j=new Ce(new Sa(A,z,5,20),L);return j.position.set(h,_,b),j.rotation.y=U,i.add(j),j}function Tt(h,_,b,A,z,L=!1,U=1,j=0){let W=new gi({map:z,transparent:!0,opacity:L?.37:.56,color:L?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...L?{blending:ao}:{}}),rt=new Ce(dt,W);rt.position.set(h,_,b),rt.rotation.x=-Math.PI/2,rt.rotation.z=j,rt.scale.set(A*U,A,1),rt.renderOrder=L?2:1,i.add(rt)}function mt(h,_,b=4.03){q(h,.119,_,.66,.23,.66,st),q(h,.255,_,.57,.1,.57,ft),Y(h,.385,_,.268,.17,et),Y(h,2.1,_,.223,3.54,S),Y(h,3.78,_,.238,.14,P),q(h,3.98,_,.67,.26,.67,O);for(let[A,z,L]of[[.78,4.12,w],[.63,4.23,J],[.87,4.32,R]])q(h,z,_,A,.12,A,L);Tt(h,.014,_,1.42,l),Y(h,.422,_,.252,.04,X),Y(h,3.719,_,.253,.034,X);for(let A of[.552,3.64]){let z=new Ce(new Vn(.226,.226,.143,23,1,!0),Te);z.position.set(h,A,_),i.add(z)}}function Ot(h,_,b,A,z=!0){let L=Math.min(.072,_*.092,b*.095),U=L*.72;z&&pt(h,0,A+b/2,.055,_,b,.05,re);for(let W of[A,A+b])pt(h,0,W,0,_+L,.072,.097,R),pt(h,0,W,-.054,_-L,.012,.014,pe);for(let W of[-1,1])pt(h,W*_*.5,A+b*.5,0,L,b,.096,P),pt(h,W*_*.5,A+b*.5,-.053,L*.19,b-.07,.014,pe);let j=_>1.75?7:_>1.04?5:3;for(let W=1;W<=j;W++){let rt=_*(W/(j+1)-.5);pt(h,rt,A+b*.5,0,U*.58,b-.066,.059,P)}for(let W of[.205,.795])pt(h,0,A+b*W,-.013,_-L,U*.7,.091,R)}let ee=Nm({block:Mt,surface:M,wood:o}),Le=Dm({box:q,block:Mt,cyl:Y,surface:M,wood:o,stone:a,boxG:it});function ge(h,_,b){ee(h,_,3.98),Tt(h-.12,.022,_,3.52,c,!0,.86)}function On(h,_,b){let z=b*.77;Y(h,3.88,_,.015,.55,et),Mt(h,3.14+.3,_,1,.125,1,R,.26,$t),Mt(h,3.14-.265,_,.91,.086,.91,R,.26,zt);let L=new Ce(Zt,Re.clone());L.position.set(h,3.14,_),L.rotation.y=.26,i.add(L),Et.push([L,z]),Mt(h,3.14+.215,_,1.02,.049,1.02,Se,.26,zt),Mt(h,3.14-.224,_,.87,.037,.87,Se,.26,zt);for(let j=0;j<6;j++){let W=j*Math.PI/3+.26;Y(h+Math.sin(W)*.214,3.14,_+Math.cos(W)*.214,.014,.47,P)}Y(h,3.14+.39,_,.065,.09,Se),Y(h,3.14-.34,_,.052,.09,Se),Y(h,3.14-.43,_,.034,.14,te),Y(h,3.14-.545,_,.031,.13,_e),Y(h,3.14-.625,_,.023,.079,Se);let U=new Ce(new xi(1.09,1.09),new gi({map:c,transparent:!0,opacity:.27,blending:ao,depthWrite:!1}));U.position.set(h,3.14,_),i.add(U),Et.push([U,z,!0]),Tt(h-.12,.022,_,3.72,c,!0,.86)}function vn(h,_,b,A=!1){for(let[z,L,U]of[[3.89,.13,X],[4.01,.26,R],[4.17,.102,w],[4.26,.085,J],[4.39,.2,S]])q(h,z,_,A?b:L,.1,A?L:b,U);for(let z of[-1,1]){let L=z*.137;q(h+(A?0:L),4.082,_+(A?L:0),A?b-.16:.035,.194,A?.035:b-.16,Te),q(h+(A?0:L*1.12),4.225,_+(A?L*1.12:0),A?b-.16:.022,.048,A?.022:b-.16,pe)}}function bn(h,_={}){let{outer:b=!1}=_;Me.thresholds.find(U=>Math.hypot(h[0]-U.x,h[1]-U.z)<.09)&&(_={..._,open:!0});let z=A0(h,_,y(h[0],h[1])),L=b?S:P;for(let U of[-1,1])pt(h,U*1.41,1.77,0,.2,3.54,.34,L),pt(h,U*1.41,.2,0,.37,.31,.39,st);pt(h,0,3.38,0,3.03,.22,.41,L),pt(h,0,3.54,0,3.26,.145,.49,X),pt(h,0,3.71,0,3.3,.155,.48,w),pt(h,0,.065,0,2.64,.12,.43,C),H(h,z)}q(0,-.17,-2.61,4.52,.27,24.76,Wt),q(5.22,-.171,-12.95,10.48,.27,4.57,Wt),Ht.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),q(-2.27,.005,-2.64,.13,.025,24.5,oe),q(2.27,.005,-.59,.13,.025,20.56,oe),q(4.1,.005,-15.19,12.76,.025,.13,oe),q(6.34,.005,-10.71,8.2,.025,.13,oe);let Qn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of Qn)mt(-2.2,h),h>=-9.08&&mt(2.2,h);mt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])mt(h,-15.18),h>2.2&&mt(h,-10.73);for(let h=0;h<Qn.length-1;h++){let _=(Qn[h]+Qn[h+1])/2,b=Qn[h]-Qn[h+1];if(q(-2.32,1.88,_,.19,3.7,b,yt),q(-2.31,4.082,_,.2,.727,b,R),q(-2.19,.47,_,.11,.73,b-.19,S),q(-2.15,.85,_,.13,.1,b-.28,P),Ot([-2.16,_,-Math.PI/2],b-.62,1.88,1.04,!0),q(-2.086,3.112,_,.077,.32,b-.37,Te),q(-2.082,3.289,_,.067,.039,b-.34,X),Tt(-.65,.018,_+.035,3.1,c,!0,1.06,.08),vn(-2.16,_,b),_>-10.4){vn(2.16,_,b),q(2.21,.5,_,.22,.11,b-.3,P),q(2.21,.14,_,.22,.12,b-.28,st);for(let A=-2;A<=2;A++)q(2.21,.34,_+A*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let _=h<-14?2.16:2.28,b=10.14;for(let A=0;A<3;A++){let z=_+(b-_)*A/3,L=_+(b-_)*(A+1)/3,U=(z+L)/2,j=L-z;if(vn(U,h,j,!0),h<-14)q(U,1.9,h,j,3.72,.17,yt),q(U,.44,h,j-.2,.72,.15,S),Ot([U,h+.17,Math.PI],j-.58,1.78,1.04,!0);else{q(U,.51,h,j-.24,.12,.24,P),q(U,.12,h,j-.27,.12,.22,st);for(let W=-2;W<=2;W++)q(U+W*.43,.33,h,.083,.32,.083,R)}}}q(0,1.84,-15.22,4.51,3.68,.22,yt),Ot([0,-14.99,Math.PI],2.65,1.78,1.03,!0),q(0,4.054,-15.16,4.51,.79,.18,R),q(0,3.814,-15.03,4.22,.216,.104,Te),q(0,3.971,-14.99,4.43,.04,.06,X);for(let h of[-1,1])q(h*1.8,1.67,9.47,.94,3.34,.2,S),q(h*1.43,1.65,10.1,.19,3.3,1.34,P);q(0,3.9,9.47,4.51,1.46,.2,R),q(0,-.074,10.16,2.88,.15,1.52,Wt),q(0,3.33,10.16,2.88,.17,1.52,P),q(0,1.64,10.94,2.89,3.31,.16,R),Ot([0,10.79,0],2.42,1.78,1.03,!0);let en=[],ti=new Map,ps=M("#474954",o,.88),Si=M("#4b2824",o,.79),bi=M("#534a41",null,.59,.16),ms=M("#a7836f",null,.91),ei=M("#846650",null,.91),Fi=M("#261d1e",null,.93),Oi=new Vn(.91,.7,1,7),gs=new Vn(.79,1,1,9),I=new Set;function D(h,_){let[b,A]=It(h,_*1.93,h[3]*.71),z=[b,A,h[2]+(h[3]<0?Math.PI:0)],L=(j,W,rt,ht,Rt,Dt,Bt)=>pt(z,j,W,rt,ht,Rt,Dt,Bt),U=(j,W,rt,ht,Rt,Dt,Bt,he=bt,ve=0,xe=0)=>{let[dn,sn]=It(z,j,rt);Mt(dn,W,sn,ht,Rt,Dt,Bt,z[2],he,ve,xe)};for(let j of[-1,1])L(j*.105,.042,.032,.136,.075,.237,et),U(j*.105,.114,.055,.076,.092,.139,ps),U(j*.108,.199,-.026,.061,.14,.066,et);L(-.117,.295,0,.123,.064,.148,Se),L(.117,.295,0,.123,.064,.148,Se),U(0,.64,-.006,.288,.68,.193,ps,Oi),U(0,1.08,-.012,.33,.52,.201,Si,Oi);for(let j=0;j<6;j++)for(let W of[-.178,.175]){let rt=.891+j*.068,ht=.266+.012*j;L(0,rt,W,ht,.049,.044,j%2?bi:Si);for(let Rt of[-1,1])L(Rt*ht*.34,rt,W+Math.sign(W)*.027,.023,.024,.016,Se)}for(let j of[-1,1])U(j*.192,1.25,-.004,.113,.139,.151,Si),U(j*.216,1.254,.064,.088,.072,.089,bi),U(j*.202,1.025,.06,.094,.212,.086,ps,bt,0,j*.26),U(j*.109,.848,.178,.043,.066,.059,ms);L(0,.871,.035,.347,.091,.315,Si),L(0,.876,.199,.092,.057,.032,Se),U(0,1.357,.004,.064,.074,.061,ei),U(0,1.515,.03,.106,.133,.105,ms),U(0,1.48,.112,.032,.049,.036,ei);for(let j of[-1,1])U(j*.107,1.512,.031,.023,.037,.026,ei),L(j*.041,1.537,.126,.026,.008,.013,Fi);return U(0,1.616,.023,.116,.112,.114,Fi),U(0,1.658,.025,.129,.125,.125,Si,gs),L(0,1.611,.042,.26,.034,.251,et),U(0,1.733,.024,.047,.065,.044,Si),L(0,1.65,.145,.041,.046,.017,Se),[b,A]}function H(h,_){if(I.has(_.id))return;I.add(_.id);let b=new Pn,A=[],z=[],L=[];b.position.set(_.x,0,_.z),b.rotation.y=h[2];let U=(j,W,rt,ht,Rt,Dt,Bt,he)=>{let ve=new pn;ve.position.set(W,rt,ht),ve.scale.set(Rt,Dt,Bt),j.add(ve);let xe=Me.gates.some(Yn=>Yn.id===_.id)?Math.floor(_.x/66)+","+Math.floor(_.z/66):"legacy",dn=he.id+"|"+xe,sn=ti.get(dn);sn||(sn={mat:he,parts:[],mesh:null},ti.set(dn,sn));let qn={node:ve,batch:sn,i:sn.parts.length};sn.parts.push(qn),L.push(qn)};for(let j of[-1,1]){let W=new Pn;W.position.x=j*1.28,b.add(W),A.push({pivot:W,side:j});let rt=-j*.64;U(W,rt,1.657,0,1.267,2.994,.119,S),_.portal&&j===1&&U(W,-1.279,1.657,0,.061,2.994,.142,P);for(let ht of[-1,1]){let Rt=ht*.068;U(W,rt,1,Rt,1.046,1.015,.026,P),U(W,rt,2.43,Rt,1.046,1.007,.026,P);for(let Dt of[1.5,1.69,2.92])U(W,rt,Dt,Rt,1.206,.047,.081,R);for(let Dt of[-1,1])U(W,rt+Dt*.503,2.43,Rt,.031,1.02,.051,pe),U(W,rt+Dt*.491,1,Rt,.025,.99,.047,C);for(let Dt of[-.31,0,.31])U(W,rt+Dt,2.43,Rt,.031,.896,.051,R);U(W,-j*1.03,1.387,Rt,.126,.163,.052,Se),U(W,-j*1.036,1.347,ht*.107,.059,.071,.047,et)}}if(_.guardSide)for(let j of _.pair?[-1,1]:[1])z.push(D([...h,_.guardSide],j));b.updateMatrixWorld(!0),en.push({gate:_,group:b,parts:L,angle:h[2],hinges:A,guards:z,open:0,waiting:!1,swing:1,access:"unbuilt"})}function Q(){for(let h of ti.values()){let _=new eo(it,h.mat,h.parts.length);for(let b of h.parts)_.setMatrixAt(b.i,b.node.matrixWorld);_.receiveShadow=e,_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),_.boundingSphere.radius+=1.55,h.mesh=_,i.add(_)}}function nt(h){for(let{pivot:_,side:b}of h.hinges)_.rotation.y=b*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:_,batch:b,i:A}of h.parts)b.mesh.setMatrixAt(A,_.matrixWorld),b.mesh.instanceMatrix.needsUpdate=!0}function y(h,_){return Ws.gates.find(b=>Math.hypot(h-b.x,_-b.z)<.15)||Me.gates.find(b=>Math.hypot(h-b.x,_-b.z)<.1)||Me.thresholds.filter(b=>Math.hypot(h-b.x,_-b.z)<.1).map(b=>({...b,label:b.name,guardSide:1,pair:!0}))[0]}function N(h,_,b,A=!1){for(let z of en){if(!z.open&&!z.waiting&&Math.abs(z.gate.x-h)>4.4&&z.access!=="portal"||!z.open&&!z.waiting&&Math.abs(z.gate.z-_)>4.4&&z.access!=="portal")continue;let L=Bh(h,_,z.gate,z.waiting),U=z.access==="open"&&(L.near||!L.clear&&z.open>.55);if(U&&!z.waiting&&z.open<.02){let W=(h-z.gate.x)*Math.sin(z.angle)+(_-z.gate.z)*Math.cos(z.angle);z.swing=z.gate.id==="cabinet"||W<=0?1:-1}z.waiting=U;let j=b0(z.open,U,b,Vh||A);z.open!==j&&(z.open=j,nt(z))}}function V(h,_){return en.every(b=>{let A=b.gate;if(Math.abs(A.x-h)>3.2||Math.abs(A.z-_)>3.2)return!0;let z=Bh(h,_,A);return(A.id==="cross"||A.id==="screen")&&Math.abs(z.along)<.19&&Math.abs(z.cross)>1.23&&Math.abs(z.cross)<Ws.w+.06?!1:(b.access==="open"&&b.open>=.78||z.clear)&&b.guards.every(([U,j])=>Math.hypot(h-U,_-j)>.27)})}bn([0,9.3,0]),bn([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])ge(-.1,h,h+8);ge(4.3,-12.95,6),ge(8.35,-12.95,7);let Z=M("#625e57",o,.86),B=M("#536a69",o,.86);function tt(h,_,b,A,z,L=!1){if(A<.33||z<.44)return;let U=(W,rt,ht,Rt,Dt,Bt,he=0)=>q(h+(L?rt:W),b+he,_+(L?W:rt),L?Dt:Rt,ht,L?Rt:Dt,Bt);U(0,0,.048,z*.64,A,Z);for(let W of[-1,1])U(W*z*.33,0,.071,.085,A,B,-.014),U(W*z*.371,0,.094,.035,A,pe,-.022);let j=Math.max(1,Math.floor(A/2.8));for(let W=0;W<j;W++){let rt=(W+.5)*A/j-A*.5;U(0,rt,.088,z*.71,.175,R,-.017),U(0,rt,.096,z*.59,.047,B,-.021)}}q(0,4.56,-2.66,4.7,.26,24.8,R),q(6.26,4.56,-12.95,8.1,.26,4.6,R),tt(0,-2.57,4.404,23.72,4.4),tt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let _=9.18-.714*h;q(0,4.35,_,4.66,.136,.105,h%4===0?w:C),h%4===0&&q(0,4.22,_,4.68,.07,.25,R)}for(let h=0;h<12;h++){let _=2.24+h*.707;q(_,4.35,-12.95,.1,.133,4.64,h%4===0?w:C),h%4===0&&q(_,4.24,-12.95,.19,.09,4.56,R)}let at=M("#737d81",a);m("stone.webp",[at],{bump:.012,repeatX:8,repeatY:8}),q(6.8,-.52,3.6,8.9,.61,20.5,at),q(6.77,-.534,-8.7,8.91,.54,4.35,at);let ct=M("#aeaa9b",a,.61),gt=M("#686c6c",a,.8),vt=document.createElement("canvas");vt.width=256,vt.height=128;let St=vt.getContext("2d"),ut=St.createLinearGradient(0,0,256,128);ut.addColorStop(0,"#1c3032"),ut.addColorStop(.52,"#304448"),ut.addColorStop(1,"#243c40"),St.fillStyle=ut,St.fillRect(0,0,256,128);for(let h=0;h<320;h++){let _=s(h+4)*256,b=s(h+25)*128,A=6+s(h+378)*26;St.strokeStyle=h%4?"#99bbc115":"#e7d4a924",St.lineWidth=.25+s(h+51)*.65,St.beginPath(),St.moveTo(_,b),St.quadraticCurveTo(_+A*.6,b+1.6,_+A,b-.47),St.stroke()}let wt=new kn(vt);wt.colorSpace=Ve,wt.wrapS=wt.wrapT=mi,wt.repeat.set(2.2,1.8);let Lt=(h,_,b,A)=>q((h.x0+h.x1)*.5,_,(h.z0+h.z1)*.5,h.x1-h.x0,b,h.z1-h.z0,A),Nt=ln.bounds,Ut=ln.pool,jt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...jt,x1:Ut.x0},{...jt,x0:Ut.x1},{x0:Ut.x0,x1:Ut.x1,z0:jt.z0,z1:Ut.z0},{x0:Ut.x0,x1:Ut.x1,z0:Ut.z1,z1:jt.z1}])Lt(h,-.34,.34,at);Ht.push(Nt),lt.push(Ut,...ln.lawns);for(let h of ln.lawns)Lt(h,-.045,.106,ye);let qt=D0(i,Ut,wt,{lit:e}),me=M("#c0b9ab",a,.77),ce=M("#928773",a,.83),Je=M("#a1865f",a,.71,.13),Ge=M("#8b7c65",a,.89),je=new Vn(.093,.099,1,16),Zi=new Wi(1,8,6);function ze(h,_,b,A){Mt(h,_,b,.99,.029,.99,Ge,0,je,Math.PI/2),Mt(h,_,b+A*.021,.027,.03,.023,Je,0,bt);for(let z=0;z<5;z++){let L=z*Math.PI*2/5;Mt(h+Math.cos(L)*.045,_+Math.sin(L)*.045,b+A*.022,.028,.015,.016,Je,0,Zi,0,L)}}let wn=new Vn(.071,.109,1,6),Hn=new Vn(.087,.054,1,8);function nn(h,_,b,A,{bridge:z=!1,height:L=.43,finish:U=()=>0}={}){let j=b-h,W=A-_,rt=Math.hypot(j,W);if(rt<.075)return;let ht=-Math.atan2(W,j),Rt=j/rt,Dt=W/rt,Bt=z?.5:.65,he=Math.max(1,Math.round(rt/Bt)),ve=rt/he,xe=(L-.119)/.311,dn=sn=>.119+(sn-.119)*xe;for(let sn=0;sn<he;sn++){let qn=(sn+.5)*ve,Yn=h+qn*Rt,Ai=_+qn*Dt,fu=U(Yn,Ai),du=z?Math.atan2(U(Yn+.015,Ai)-U(Yn-.015,Ai),.03):0;Mt(Yn,fu+L,Ai,ve+(z?.012:.003),.101,.129,me,ht,it,0,du),Mt(Yn,fu+L-.067,Ai,ve-.009,.035,.109,ce,ht,it,0,du),Mt(Yn,fu+.119,Ai,ve-.011,.059,.139,ct,ht,it,0,du);for(let lg of[-1,1]){let Id=qn+lg*ve*.24,xc=h+Id*Rt,_c=_+Id*Dt,pu=U(xc,_c);Mt(xc,pu+dn(.204),_c,.98,.131*xe,.98,me,ht,wn),Mt(xc,pu+dn(.284),_c,1,.088*xe,1,ce,ht,Hn),q(xc,pu+dn(.352),_c,.111,.075*xe,.111,ct,ht)}}for(let sn of[0,rt]){let qn=h+sn*Rt,Yn=_+sn*Dt,Ai=U(qn,Yn);q(qn,Ai+.096,Yn,.24,.14,.24,ct,ht),q(qn,Ai+L*.56,Yn,.183,L*.76,.183,me,ht),q(qn,Ai+L+.032,Yn,.235,.079,.235,ce,ht),Mt(qn,Ai+L+.113,Yn,.106,.074,.106,me,ht,bt)}}let Ie=ln.bridges[0],wi=(Ie.z0+Ie.z1)/2,Ji=Ie.z1-Ie.z0;for(let h of[Ut.x0,Ut.x1]){let _=(Ut.z0+Ut.z1)/2,b=Ut.z1-Ut.z0,A=h===Ut.x0?.062:-.062;q(h,-.258,_,.29,.61,b+.13,gt),q(h,.056,_,.291,.113,b+.18,ct),q(h,.118,_,.326,.047,b+.18,ce);for(let[z,L]of[[Ut.z0+.2,Ie.z0-.43],[Ie.z1+.39,-10.51],[-9.21,Ut.z1-.21]])nn(h+A,z,h+A,L)}for(let h of[Ut.z0,Ut.z1]){let _=(Ut.x0+Ut.x1)*.5,b=Ut.x1-Ut.x0,A=h===Ut.z0?.073:-.073;q(_,-.258,h,b,.6,.24,gt),q(_,.057,h,b-.19,.112,.29,ct),q(_,.116,h,b-.23,.047,.31,ce),nn(Ut.x0+.24,h+A,Ut.x1-.24,h+A)}Ft(Ie,Gs);let id=21,$a=(Ie.x1-Ie.x0)/id;for(let h=0;h<id;h++){let _=Ie.x0+(h+.5)*$a,b=Gs(_,wi),A=Math.atan2(Gs(_+.01,wi)-Gs(_-.01,wi),.02);Mt(_,b-.209,wi,$a+.022,.362,Ji+.3,gt,0,it,0,A);for(let z of[Ie.z0-.155,Ie.z1+.155])Mt(_,b-.062,z,$a-.013,.173,.129,h%4?ct:me,0,it,0,A),Mt(_,b+.028,z,$a+.004,.044,.159,ce,0,it,0,A),h%3===1&&ze(_,b-.033,z+(z>wi?.071:-.071),z>wi?1:-1)}for(let h of[Ie.z0-.106,Ie.z1+.106]){let _=A=>Gs(A,wi),b=[Ie.x0+.05,Ie.x0+1.5,(Ie.x0+Ie.x1)*.5,Ie.x1-1.5,Ie.x1-.05];nn(b[0],h,b.at(-1),h,{bridge:!0,height:.69,finish:_});for(let A of b.slice(1,-1)){let z=_(A);q(A,z+.379,h,.162,.757,.206,me),q(A,z+.749,h,.224,.098,.253,ce),Mt(A,z+.831,h,.122,.109,.122,me,0,bt)}}function Wn(h,_,b,A){q(h,-.05,_,b+.6,.42,A+.75,st),q(h,1.53,_,b,2.7,A,yt);let z=_+A/2+.065;for(let U=-Math.floor(b/2);U<=Math.floor(b/2);U+=2)q(h+U,1.43,z,.15,2.63,.18,S),Ot([h+U+.82,z,Math.PI],1.28,1.71,.76,!0);let L=Math.atan2(1.06,A/2);for(let U of[-1,1])Mt(h,3.34,_+U*A*.26,b+.85,.16,Math.hypot(A/2,1.06)+.65,k,0,it,U*L),q(h,2.83,_+U*(A/2+.35),b+.94,.16,.17,E);q(h,3.91,_,b+.46,.17,.15,E)}let Ka=document.createElement("canvas");Ka.width=512,Ka.height=128;let fi=Ka.getContext("2d");fi.fillStyle="#938e80",fi.fillRect(0,0,512,128),fi.globalAlpha=.38,fi.drawImage(a.image,0,0,512,128),fi.globalAlpha=1;for(let h=0;h<2;h++){let _=h*64,b=h*64;for(let A=-1;A<4;A++){let z=A*128+b;fi.fillStyle=A%3?"#615b5015":"#e0d7b921",fi.fillRect(z,_,128,64),fi.fillStyle="#504b413e",fi.fillRect(z,_,128,2),fi.fillRect(z,_,2,64),fi.fillStyle="#d5cec01f",fi.fillRect(z+2,_,1,64)}}let To=new kn(Ka);To.colorSpace=Ve,To.wrapS=To.wrapT=mi,To.anisotropy=Math.min(8,_n.capabilities.getMaxAnisotropy());let N0=M("#ada99e",To,.94,0,{side:on}),ja=[],sd=[],rd=[];function F0(h,_,b,A){for(let z of[-1,1]){let L=z*.218,U=.035,j=.375,W=b*.5,rt=ja.length/3,ht=A?h-W:_-W,Rt=ht+b;A?ja.push(ht,U,_+L,Rt,U,_+L,ht,j,_+L,Rt,j,_+L):ja.push(h+L,U,ht,h+L,U,Rt,h+L,j,ht,h+L,j,Rt),sd.push(ht/2.86,0,Rt/2.86,0,ht/2.86,1,Rt/2.86,1),rd.push(rt,rt+1,rt+2,rt+2,rt+1,rt+3)}}function O0(){let h=new qe;h.setIndex(rd),h.setAttribute("position",new fe(ja,3)),h.setAttribute("uv",new fe(sd,2)),h.computeVertexNormals();let _=new Ce(h,N0);_.receiveShadow=e,i.add(_)}function od(h,_,b,A){if(b<.08)return;let z=(U,j,W,rt,ht,Rt)=>q(h+(A?U:0),j,_+(A?0:U),A?W:ht,rt,A?ht:W,Rt);z(0,.202,b,.4,.408,st),F0(h,_,b,A),z(0,.415,b,.087,.445,ct),z(0,2.38,b,.051,.365,P),z(0,2.528,b+.035,.073,.485,C);for(let U of[-1,1])q(h+(A?0:U*.255),2.581,_+(A?U*.255:0),A?b+.04:.14,.07,A?.14:b+.04,E);let L=Math.floor(b/3.25);for(let U=1;U<=L;U++)z((U/(L+1)-.5)*b,.21,.115,.38,.451,ct)}function He(h,_,b){let A=(_+b)/2,z=b-_;q(h,1.18,A,.29,2.52,z,yt),od(h,A,z,!1),q(h,2.52,A,.53,.17,z+.12,k),q(h-.13,2.43,A,.17,.061,z+.1,E)}function Oe(h,_,b){let A=(_+b)/2,z=b-_;q(A,1.18,h,z,2.52,.29,yt),od(A,h,z,!0),q(A,2.52,h,z+.12,.17,.53,k),q(A,2.42,h+.13,z+.1,.058,.17,E)}let Ao=ln.exits.east,Rr=ln.exits.south,Co=ln.exits.north;He(Nt.x1+.3,Nt.z0,Ao.z-1.42),He(Nt.x1+.3,Ao.z+1.42,Nt.z1),Oe(Nt.z1-.24,Nt.x0,Rr.x-1.42),Oe(Nt.z1-.24,Rr.x+1.42,Nt.x1+.34),Oe(Nt.z0-.23,Nt.x0,Co.x-1.42),Oe(Nt.z0-.23,Co.x+1.42,Nt.x1+.34),He(Nt.x0+.225,Nt.z0,-14.91),He(Nt.x0+.225,-10.97,Nt.z1);function rn(h,_,b,A=!1,z={}){let L=[h,_,b];bn(L,{outer:!0,open:A,...z});let U=Math.cos(b),j=-Math.sin(b);for(let W of[-1,1])mt(h+W*1.76*U,_+W*1.76*j,4.03);for(let W=-2;W<=2;W++){let rt=W*.22;pt(L,0,4.512-Math.abs(W)*.123,rt,4.31+Math.abs(W)*.14,.122,.277,k)}pt(L,0,4.67,0,4.48,.082,.15,E),pt(L,0,4.09,0,4.1,.15,.916,w)}rn(Nt.x1+.26,Ao.z,Math.PI/2,!0),rn(Rr.x,Nt.z1-.17,0,Rr.open,{id:"yardSouth",label:Rr.label}),rn(Co.x,Nt.z0-.16,Math.PI,Co.open,{id:"yardNorth",label:Co.label});let $i=[Nt.x1+.26,Ao.z,Math.PI/2],Qa=M("#a78350",null,.61,.29),B0=M("#4e382c",o,.69);pt($i,0,3.98,-.53,2.038,.78,.145,B0),pt($i,0,3.982,-.61,1.77,.753,.032,Jt);for(let h of[3.59,4.37])pt($i,0,h,-.608,2.11,.039,.096,Qa);for(let h of[-1,1]){let _=h*1.196;pt($i,_,3.945,-.57,.246,.63,.089,S),pt($i,_,4.31,-.567,.332,.07,.155,Qa),pt($i,h*1.56,4.22,-.427,.294,.13,.28,w),pt($i,h*1.56,4.13,-.431,.225,.06,.237,Qa),pt($i,h*1.57,3.65,-.396,.401,.12,.27,P)}for(let h=0;h<12;h++){let _=(h-5.5)*.291;pt($i,_,4.315,-.654,.093,.083,.05,[w,Qa,C][h%3])}let Gh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,_,b]of e?Gh:[Gh[0],Gh[3]]){let A=new Ta("#ffbb78",b,5.6,2);A.position.set(h,1.71,_),i.add(A),Tt(h+.38,.012,_,1.24,l,!1,.73,.11)}let k0=new Ls(1,1),V0=M("#4e5441",a,.99),G0=M("#5c584c",a,.96);for(let h of ln.trees){for(let _=0;_<7;_++){let b=_*2.399+h.variant*.58,A=.14+s(_+h.variant*27)*.11,z=h.x+Math.cos(b)*A,L=h.z+Math.sin(b)*A;Mt(z,.038,L,.093+s(_+19)*.043,.071+s(_+10)*.055,.084,_%3?G0:V0,b,k0,.16,.22)}Tt(h.x,.019,h.z,2.14,l,!1,.67,.34)}let ad=Um({block:Mt,surface:M,stone:a,wood:o});function xs(h,_){ad(h,_),Tt(h,.028,_,3.63,c,!0,.77)}for(let[h,_]of ln.posts)xs(h,_);let Bn=Mn.bounds,Hh=Bn.x1+.19,Wh=Bn.z0-.18,Xh=Bn.z1+.18;function Cn(h,_,b,A,z=!1){let L=_===A,U=L?b-h:A-_,j=(h+b)*.5,W=(_+A)*.5;q(j,1.9,W,L?U:.185,3.8,L?.185:U,yt),q(j,.49,W,L?U:.214,.78,L?.214:U,R),q(j,.91,W,L?U:.227,.084,L?.227:U,P);let rt=Math.max(1,Math.floor(U/1.13));if(U>.39)for(let ht=0;ht<rt;ht++)for(let Rt of[-.118,.118]){let Dt=((ht+.5)/rt-.5)*U,Bt=U/rt-.091;q(j+(L?Dt:Rt),.47,W+(L?Rt:Dt),L?Bt:.043,.47,L?.043:Bt,P),q(j+(L?Dt:Rt*1.22),.47,W+(L?Rt*1.22:Dt),L?Bt-.068:.018,.36,L?.018:Bt-.068,R)}for(let ht of[3.51,3.65,3.87])q(j,ht,W,L?U:.22,.075,L?.22:U,ht===3.65?Te:P);if(!z)for(let[ht,Rt]of[[.23,1],[.77,-1]]){let Dt=L?h+U*ht:h,Bt=L?_:_+U*ht,he=Math.min(1.05,U*.36);q(Dt,2.035,Bt,L?he:.226,1.35,L?.226:he,R);let ve=L?[Dt,Bt+.173,Math.PI]:[Dt+.173,Bt,-Math.PI/2],xe=L?[Dt,Bt-.173,0]:[Dt-.173,Bt,Math.PI/2];Ot(ve,he-.11,1.29,1.39,!0),Ot(xe,he-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])Cn(...h);function Xs(h,_,b,A){let z=j=>Array.from(new Set(h.flatMap(W=>[W[j+"0"],W[j+"1"]]))).sort((W,rt)=>W-rt),L=z("x"),U=z("z");for(let j=1;j<L.length;j++)for(let W=1;W<U.length;W++){let[rt,ht,Rt,Dt]=[L[j-1],L[j],U[W-1],U[W]],Bt=(rt+ht)*.5,he=(Rt+Dt)*.5;h.some(ve=>Ke(ve,Bt,he))&&Lt({x0:rt,x1:ht,z0:Rt,z1:Dt},_,b,A)}}let cd=Mn.approach.slice(0,4);Ht.push(...Mn.approach),Xs(cd,4.14,.28,R),tt(37.22,-12.95,4.017,4.77,2.45,!0),tt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let _=0;_<8;_++){let b=34.55+(h+.5)*1.01,A=-19.12+(_+.5)*1;if(!cd.some(L=>Ke(L,b,A)))continue;q(b,4,A,1.02,.105,.17,(_+h)%4===0?S:C)}for(let[h,_,b]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])ge(h,_,b);Ht.push(Bn),lt.push(...Mn.lawns);for(let h of Mn.lawns)Lt(h,-.045,.106,ye);He(Bn.x0-.16,Bn.z0,-18.8),He(Bn.x0-.16,-16.08,Bn.z1),rn(Bn.x0-.13,Mn.entries.toCourt.z,Math.PI/2,!0);let Ro=Mn.exits.east,Io=Mn.exits.north,Po=Mn.exits.south;He(Hh,Bn.z0,Ro.z-1.42),He(Hh,Ro.z+1.42,Bn.z1),Oe(Wh,Bn.x0,Io.x-1.42),Oe(Wh,Io.x+1.42,Bn.x1+.19),Oe(Xh,Bn.x0,Po.x-1.42),Oe(Xh,Po.x+1.42,Bn.x1+.19),rn(Hh,Ro.z,Math.PI/2,Ro.open),rn(Io.x,Wh,Math.PI,Io.open,{id:"residenceNorth",label:Io.label}),rn(Po.x,Xh,0,Po.open,{id:"residenceSouth",label:Po.label}),Wn(47.22,-28.54,8.63,3.71),Wn(60.35,-4.75,6.65,3.66);for(let[h,_]of Mn.posts)xs(h,_);let ni=xn.bounds,Ir=xn.northGate,Lo=xn.eastGate,qh=ni.z0-.18,Yh=ni.z1+.18,Zh=ni.x1+.18,Jh=ni.x0-.15,zo=54.34,ld=52.92,hd=55.76;Ht.push(...xn.approach),Xs(xn.approach,4.18,.24,R),tt(zo,-28.05,4.061,5.27,2.67);for(let h of[ld,hd])Cn(h,-31,h,-24.83);for(let h=0;h<6;h++){let _=-30.61+h*1.03;q(zo,4.03,_,2.91,.132,.179,h%2?C:w)}ge(zo,-28.16,18),Ht.push(ni),lt.push(...xn.lawns);for(let h of xn.lawns)Lt(h,-.045,.106,ye);Oe(Yh,ni.x0,ld),Oe(Yh,hd,ni.x1),rn(zo,Yh,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),Oe(qh,ni.x0,Ir.x-1.42),Oe(qh,Ir.x+1.42,ni.x1),He(Zh,ni.z0,Lo.z-1.42),He(Zh,Lo.z+1.42,ni.z1),rn(Ir.x,qh,Math.PI,Ir.open,{id:"northCourtNorth",label:Ir.label}),rn(Zh,Lo.z,Math.PI/2,Lo.open,{id:"northCourtEast",label:Lo.label});let Do=xn.westGate;He(Jh,ni.z0,Do.z-1.42),He(Jh,Do.z+1.42,ni.z1),rn(Jh,Do.z,-Math.PI/2,Do.open,{id:"northCourtWest",label:Do.label});for(let h=0;h<xn.arcade.length;h++){let _=xn.arcade[h];if(mt(46.1,_,3.81),mt(47.24,_,3.81),xn.arcade[h+1]-_<2.1){let b=_+.98;vn(46.14,b,1.96),q(46.64,4.35,b,1.73,.27,2,R),q(46.64,4.52,b,2.06,.17,2.05,k)}}Wn(47.47,-47.33,8.95,3.92),Wn(60.49,-48.16,8.48,3.89);for(let[h,_]of xn.posts)xs(h,_);let Xe=tn.bounds,hn=tn.pond,Pr=tn.northGate,qs=tn.eastGate,tc=tn.entry.x,ud=52.88,fd=55.8;Ht.push(...tn.approach),Xs(tn.approach,4.23,.23,R),tt(tc,-48.46,4.114,6.37,2.63);for(let h of[ud,fd])Cn(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let _=-50.94+h*1.03;q(tc,4.07,_,2.87,.135,.178,h%3?C:w)}ge(tc,-48.23,21),Oe(Xe.z1+.15,Xe.x0,ud),Oe(Xe.z1+.15,fd,Xe.x1),rn(tc,Xe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),Oe(Xe.z0-.18,Xe.x0,Pr.x-1.42),Oe(Xe.z0-.18,Pr.x+1.42,Xe.x1+.19),He(Xe.x1+.18,Xe.z0,qs.z-1.42),He(Xe.x1+.18,qs.z+1.42,Xe.z1),He(Xe.x0-.16,Xe.z0,Xe.z1),rn(Pr.x,Xe.z0-.18,Math.PI,Pr.open,{id:"gardenNorth",label:Pr.label}),rn(Xe.x1+.18,qs.z,Math.PI/2,qs.open,{id:"gardenEast",label:qs.label});let Ys=new so;Ys.moveTo(Xe.x0,-Xe.z0),Ys.lineTo(Xe.x1,-Xe.z0),Ys.lineTo(Xe.x1,-Xe.z1),Ys.lineTo(Xe.x0,-Xe.z1),Ys.closePath();let dd=new or;dd.absellipse(hn.x,-hn.z,hn.rx+.08,hn.rz+.08,0,Math.PI*2,!0),Ys.holes.push(dd);let pd=new Ma(Ys,42),ec=pd.attributes.uv;for(let h=0;h<ec.count;h++)ec.setXY(h,ec.getX(h)*.12,ec.getY(h)*.12);let nc=new Ce(pd,ye);nc.rotation.x=-Math.PI*.5,nc.position.y=.008,nc.receiveShadow=e,i.add(nc);let H0=kh(i,{x:hn.x,z:hn.z,rx:hn.rx+.045,rz:hn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},wt,{lit:e}),W0=new Ls(1,1);for(let[h,_,b]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let A=hn.x+Math.cos(h)*(hn.rx-.22),z=hn.z+Math.sin(h)*(hn.rz-.27);Mt(A,b*.27-.077,z,_,b*.68,_*.81,h>2&&h<3?st:ct,h,W0,.12,.34)}for(let h=0;h<56;h++){let _=h/56*Math.PI*2,b=(h+1)/56*Math.PI*2,A=hn.x+Math.cos(_)*(hn.rx+.105),z=hn.x+Math.cos(b)*(hn.rx+.105),L=hn.z+Math.sin(_)*(hn.rz+.105),U=hn.z+Math.sin(b)*(hn.rz+.105),j=Math.hypot(z-A,U-L),W=-Math.atan2(U-L,z-A),rt=(A+z)*.5,ht=(L+U)*.5;q(rt,-.163,ht,j+.02,.25,.174,st,W),q(rt,-.029,ht,j+.009,.132,.197,h%5===0?st:ct,W),q(rt,.043,ht,j+.004,.031,.15,me,W)}let X0=M("#c0bcab",Ct,.94,0,{side:on});function md(h){for(let _ of h.paths){let b=[],A=[],z=[];for(let j=0;j<_.length;j++){let[W,rt]=_[j],[ht,Rt]=_[Math.max(0,j-1)],[Dt,Bt]=_[Math.min(_.length-1,j+1)],he=Math.hypot(Dt-ht,Bt-Rt),ve=h.pathHalfWidth;for(let xe of[-1,1]){let dn=W+(Bt-Rt)/he*ve*xe,sn=rt-(Dt-ht)/he*ve*xe;b.push(dn,.026,sn),A.push(dn/4.24,-sn/4.24)}if(j>0){let xe=j*2;z.push(xe-2,xe-1,xe,xe,xe-1,xe+1)}}let L=new qe;L.setIndex(z),L.setAttribute("position",new fe(b,3)),L.setAttribute("uv",new fe(A,2)),L.computeVertexNormals();let U=new Ce(L,X0);U.receiveShadow=e,i.add(U)}}md(tn);let $h=tn.pavilion,Kh=$h.x,jh=$h.z,_s=(h,_,b,A,z)=>{let L=new Ce(new Vn(_,b,A,6),z);L.rotation.y=Math.PI/6,L.position.set(Kh,h,jh),L.castShadow=e,L.receiveShadow=e,i.add(L)};_s(-.04,2.38,2.41,.1,ct),_s(.01,2.35,2.39,.06,st);for(let[h,_]of $h.columns)mt(h,_);_s(4.24,2.61,2.62,.16,Te),_s(4.38,2.86,2.89,.12,E),_s(4.55,2.98,3.12,.213,k),_s(4.89,2.35,2.98,.49,k),_s(5.34,1.08,2.36,.41,k),_s(5.62,.4,1.08,.22,E),Y(Kh,5.88,jh,.115,.39,X),ge(Kh,jh,26);for(let[h,_]of tn.lamps)xs(h,_);let ic=new Ls(1,1);for(let[h,_]of tn.rocks.entries())Mt(_.x,_.h*.34,_.z,_.r,_.h*.67,_.r*.77,h%2?st:ct,h*.86,ic,.19,.28);Wn(48.05,-75.25,8.8,4),Wn(60.16,-75.14,8.9,3.85);let En=Kn.bounds,q0=Kn.approach,Fe=Kn.water,di=Kn.bridge,Lr=En.x0-.16,Zs=En.x1+.18,Uo=qs.z;Ht.push(q0);for(let h of[Uo-1.41,Uo+1.41])Oe(h,qs.x,Lr);He(Lr,En.z0,Uo-1.42),He(Lr,Uo+1.42,En.z1),rn(Lr,Uo,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),Oe(En.z0-.16,Lr,Zs),Oe(En.z1+.16,Lr,Zs);let Ei=Kn.eastGate;He(Zs,En.z0,Ei.z-1.42),He(Zs,Ei.z+1.42,En.z1);let sc=(h,_,b,A)=>q((h+_)/2,-.019,(b+A)/2,_-h,.052,A-b,ye);sc(En.x0,Fe.x0,En.z0,En.z1),sc(Fe.x1,En.x1,En.z0,En.z1),sc(Fe.x0,Fe.x1,En.z0,Fe.z0),sc(Fe.x0,Fe.x1,Fe.z1,En.z1);let Y0=kh(i,{x:(Fe.x0+Fe.x1)*.5,z:(Fe.z0+Fe.z1)*.5,rx:(Fe.x1-Fe.x0)*.5,rz:(Fe.z1-Fe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},wt,{lit:e});for(let h of[Fe.x0,Fe.x1])for(let[_,b]of[[Fe.z0,di.z0],[di.z1,Fe.z1]]){let A=Math.ceil((b-_)/.76),z=(b-_)/A,L=h===Fe.x0?1:-1;for(let j=0;j<A;j++){let W=_+(j+.5)*z;q(h,-.137,W,.22,.21,z+.005,st),q(h+L*.025,-.03,W,.215,.164,z-.013,j%4?ct:st),q(h+L*.025,.06,W,.235,.034,z-.006,me)}let U=h+L*.09;nn(U,_+.23,U,_+Math.min(1.63,(b-_)*.41),{height:.38}),nn(U,b-Math.min(1.74,(b-_)*.42),U,b-.24,{height:.38})}for(let h of[Fe.z0,Fe.z1]){let _=(Fe.x0+Fe.x1)*.5;q(_,-.048,h,Fe.x1-Fe.x0,.22,.22,ct),q(_,.064,h,Fe.x1-Fe.x0+.1,.035,.23,me),nn(Fe.x0+.13,h,Fe.x1-.13,h,{height:.38})}md(Kn),Ft(di,br);let rc=(di.z0+di.z1)/2,Z0=di.z1-di.z0,Qh=18,tu=(di.x1-di.x0)/Qh;for(let h=0;h<Qh;h++){let _=di.x0+(h+.5)*tu,b=br(_,rc),A=Math.atan2(br(_+.01,rc)-br(_-.01,rc),.02);q(_,b-.18,rc,tu+.016,.31,Z0+.21,st,0,it,0,A);for(let z of[di.z0-.077,di.z1+.077])q(_,b+.27,z,tu+.012,.113,.126,ct,0,it,0,A),(h%4===0||h===Qh-1)&&q(_,b+.143,z,.123,.36,.15,st)}for(let[h,_]of Kn.lamps)xs(h,_);for(let[h,_]of Kn.rocks.entries())Mt(_.x,_.h*.39,_.z,_.r,_.h*.71,_.r*.85,h%2?st:ct,h*.86,ic,.19,.28);let Xn=wr,ie=Xn.frame;rn(Zs,Ei.z,Math.PI/2,Ei.open,{id:"eastGardenEast",label:Ei.label}),Ht.push(...Xn.arms);let J0=[{x0:Ei.x-.14,x1:ie.west+.02,z0:ie.neckNorth-.18,z1:ie.neckSouth+.2},{x0:ie.west-.18,x1:ie.east+.2,z0:ie.north-.14,z1:ie.south+.17}];Xs(J0,4.52,.23,R),Cn(Ei.x,ie.neckNorth,ie.west,ie.neckNorth),Cn(Ei.x,ie.neckSouth,ie.west,ie.neckSouth),Oe(ie.south,ie.west,ie.east),He(ie.east,ie.north,ie.south);let oc=ie.south-ie.north,ac=(ie.north+ie.south)/2;q(ie.east,3.54,ac,.265,1.96,oc,yt),q(ie.east-.155,3.94,ac,.128,.21,oc,R),q(ie.east-.18,3.86,ac,.07,.042,oc,pe),q(ie.east-.16,2.77,ac,.08,.102,oc,P);for(let h=0;h<Xn.bays.length;h++){let _=Xn.bays[h];mt(ie.west,_),h&&vn(ie.west,(_+Xn.bays[h-1])/2,_-Xn.bays[h-1]);let b=[ie.east-.14,_,Math.PI/2];pt(b,0,1.52,.143,1.72,1.79,.154,R),Ot(b,1.58,1.27,1.03,!0)}let cc=ie.west+.03,$0=[[ie.north,ie.neckNorth],[ie.neckSouth,ie.south]];for(let[h,_]of $0){if(_-h<.25)continue;let b=(h+_)*.5,A=_-h;q(cc,.143,b,.38,.28,A,st),q(cc,.8,b,.225,.129,A,P),q(cc,.34,b,.19,.09,A,R);let z=Math.floor(A/.47);for(let L=0;L<z;L++)q(cc,.57,h+(L+.5)*A/z,.1,.46,.104,L%5===0?S:P)}for(let h=0;h<15;h++){let _=ie.north+.54+h*1.22;q(ie.center,4.21,_,3.54,.15,.143,h%3?C:w)}for(let[h,_]of Xn.lanterns.entries())ge(ie.center,_,31+h);ge(91.37,Ei.z,30);let eu=ie.south-ie.north+.52,lc=(ie.north+ie.south)/2;for(let h of[-1,1]){let _=ie.center+h*1.03;Mt(_,4.91,lc,2.24,.19,eu,k,0,it,0,-h*.345),q(ie.center+h*2.087,4.57,lc,.108,.13,eu+.07,E),q(91.91,4.64,Ei.z+h*1.72,4.95,.15,.16,k)}q(ie.center,5.25,lc,.198,.16,eu+.2,E),tt(ie.center,lc,4.343,ie.south-ie.north-.49,ie.east-ie.west-.19),Oe(ie.north,ie.west-.05,Xn.end.x-1.42),Oe(ie.north,Xn.end.x+1.42,ie.east+.05),rn(Xn.end.x,Xn.end.z,Math.PI,Xn.end.open,{id:"sideGalleryNorth",label:Xn.end.label}),q(92.1,-.07,-74.7,5.32,.14,14.95,ye),He(Zs,ie.north,En.z0-.16),Oe(ie.north,Zs,ie.west-.04),Wn(106.6,-86.86,7.4,4.1);function hc(h,_,{room:b=!1,id:A,label:z}={}){for(let[L,U,j,W,rt]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ht=_.filter(Bt=>Bt.side===L).sort((Bt,he)=>Bt.axis-he.axis),Rt=(Bt,he)=>{if(!(he-Bt<.025))if(b){rt==="z"?Cn(Bt,U,he,U):Cn(U,Bt,U,he);let ve=rt==="z",xe=(Bt+he)*.5;q(ve?xe:U,3.98,ve?U:xe,ve?he-Bt:.204,.4,ve?.204:he-Bt,R),q(ve?xe:U,4.11,ve?U:xe,ve?he-Bt:.234,.046,ve?.234:he-Bt,pe)}else rt==="z"?Oe(U,Bt,he):He(U,Bt,he)},Dt=j;for(let Bt of ht){Rt(Dt,Math.max(j,Bt.axis-1.42)),Dt=Bt.axis+1.42;let he=rt==="z"?Bt.axis:U,ve=rt==="z"?U:Bt.axis,xe=L==="n"?Math.PI:L==="s"?0:L==="e"?Math.PI/2:-Math.PI/2;Bt.skip||rn(he,ve,xe,Bt.open,{id:b?A:A&&`${A}:${L}:${Bt.axis}`,label:Bt.label||z,requires:Bt.requires})}Rt(Dt,W)}}function gd(h,_=!1){Ht.push(...h.arms),Xs(h.arms,4.32,.22,R);let b=[...new Set(h.arms.flatMap(W=>[W.x0,W.x1]))].sort((W,rt)=>W-rt),A=[...new Set(h.arms.flatMap(W=>[W.z0,W.z1]))].sort((W,rt)=>W-rt),z=(W,rt)=>h.arms.some(ht=>W>ht.x0&&W<ht.x1&&rt>ht.z0&&rt<ht.z1),L=(W,rt,ht)=>[0,h.line.length-1].some(Rt=>{let[Dt,Bt]=h.line[Rt],[he,ve]=h.line[Rt?Rt-1:1];return ht==="z"?he===Dt&&Math.abs(rt-Bt)<.6&&Math.abs(W-Dt)<=h.w:ve===Bt&&Math.abs(W-Dt)<.6&&Math.abs(rt-Bt)<=h.w}),U=(W,rt,ht)=>{if(L((rt+ht)/2,W,"z"))return;let Rt=Math.ceil((ht-rt)/4.3);for(let Dt=0;Dt<Rt;Dt++)Cn(rt+(ht-rt)*Dt/Rt,W,rt+(ht-rt)*(Dt+1)/Rt,W)},j=(W,rt,ht)=>{if(L(W,(rt+ht)/2,"x"))return;let Rt=Math.ceil((ht-rt)/4.3);for(let Dt=0;Dt<Rt;Dt++)Cn(W,rt+(ht-rt)*Dt/Rt,W,rt+(ht-rt)*(Dt+1)/Rt)};for(let W of b)for(let rt=1;rt<A.length;rt++){let ht=A[rt-1],Rt=A[rt],Dt=(ht+Rt)/2;z(W-.008,Dt)!==z(W+.008,Dt)&&j(W,ht,Rt)}for(let W of A)for(let rt=1;rt<b.length;rt++){let ht=b[rt-1],Rt=b[rt],Dt=(ht+Rt)/2;z(Dt,W-.008)!==z(Dt,W+.008)&&U(W,ht,Rt)}for(let W=1;W<h.line.length;W++){let[rt,ht]=h.line[W-1],[Rt,Dt]=h.line[W],Bt=Math.hypot(rt-Rt,ht-Dt),he=Math.max(1,Math.floor(Bt/1.3));for(let xe=0;xe<he;xe++){let dn=(xe+.5)/he,sn=rt+(Rt-rt)*dn,qn=ht+(Dt-ht)*dn;q(sn,4.14,qn,rt===Rt?h.w*2+.12:.17,.14,rt===Rt?.17:h.w*2+.12,xe%3===0?w:C)}_?Le.segment(rt,ht,Rt,Dt,h.w-.08,4.08,{blush:!0}):Bt>1.4&&tt((rt+Rt)/2,(ht+Dt)/2,4.192,Bt-.39,h.w*2-.21,rt!==Rt);let ve=Math.max(1,Math.floor(Bt/5.6));for(let xe=0;xe<ve;xe++){let dn=(xe+.5)/ve;ge(rt+(Rt-rt)*dn,ht+(Dt-ht)*dn,40+W+xe)}}}let xd=M("#53624f",o,.83),_d=M("#765354",o,.87),K0=M("#aa865f",o,.91);function nu(h){let{x:_,z:b,w:A,d:z,kind:L}=h;if(L==="bookWall"){q(_,1.05,b,A,1.98,.081,R);for(let U of[-1,0,1])q(_+U*(A*.5-.056),1.01,b,.114,2,z+.06,P);for(let U of[.21,.59,1,1.43,1.89])if(q(_,U,b,A,.071,z+.16,P),U<1.6)for(let j=0;j<11;j++){let W=_-A*.435+j*A*.086,rt=.165+j*7%5*.021;q(W,U+.04+rt*.5,b+z*.13,.16+j%4*.025,rt,z*.7,[re,J,P,w][(j+Math.round(U*8))%4])}}else if(L==="rack"){q(_,1.08,b,A,.16,z,R),q(_,2.01,b,A+.12,.14,z+.1,P);for(let U of[-1,1])q(_,1.02,b+U*(z-.11)*.5,A,2.03,.12,R);for(let U of[.23,.61,1.05,1.51])q(_,U,b,A,.072,z,P);for(let U=0;U<8;U++){let j=b-z*.36+U*z*.103;q(_,.84+U%2*.025,j,A*.68,.32,.115,[re,w,P][U%3]),q(_,1.27+U%3*.035,j,A*.6,.29,.135,[re,J,P][U%3])}}else if(L==="chest")q(_,.33,b,A,.64,z,R),q(_,.68,b,A+.07,.11,z+.07,P),q(_,.41,b+z*.52,A*.16,.12,.038,X);else if(L==="bed"){q(_,.23,b,A,.39,z,R),q(_,.46,b,A-.19,.2,z-.17,xd),q(_-.55,.6,b+.03,A*.64,.12,z*.83,_d);for(let U of[-1,1])for(let j of[-1,1])q(_+U*(A*.5-.07),1.25,b+j*(z*.5-.07),.13,2.5,.13,P);q(_,2.49,b,A+.13,.14,z+.13,P),q(_-A*.46,1.49,b,.08,1.81,z-.02,te)}else if(L==="screen"){q(_,.12,b,A+.2,.19,z+.23,R),q(_,1.06,b,A,1.65,z,P);for(let U=-1;U<=1;U++)Ot([_+U*A/3,b+z*.55,Math.PI],A/3-.17,1.25,.44,!0)}else{let U=L==="bench"?.46:.76;q(_,U,b,A+.065,.12,z+.065,P);for(let j of[-1,1])for(let W of[-1,1])q(_+j*A*.37,U*.48,b+W*z*.34,.13,U*.98,.13,R);L==="table"&&(q(_+.37,U+.086,b+.04,.73,.041,.33,re),q(_-.67,U+.095,b-.053,.26,.115,.23,et))}}function j0(h){let _=h.bounds,b=(_.x0+_.x1)/2,A=(_.z0+_.z1)/2,z=_.x1-_.x0,L=_.z1-_.z0;hc(_,[h.door],{room:!0,id:h.id,label:h.label}),q(b,4.28,A,z+.66,.28,L+.51,R),q(b,4.41,A,z+.98,.16,L+.83,w);for(let U of[-1,1]){let j=(L+1.16)*.5;Mt(b,4.93,A+U*j*.48,z+1.36,.19,j+.24,k,0,it,U*.26,0),q(b,4.56,A+U*(j+.08),z+1.44,.14,.12,E)}q(b,5.29,A,z+1.53,.145,.16,E),tt(b,A,4.123,z-.57,L-.4,!0);for(let U=_.x0+.95;U<_.x1-.4;U+=1.36)q(U,4.03,A,.145,.15,L+.3,C);for(let U of[b-z*.23,b+z*.23])On(U,A,Math.round(U)%31);if(h.style!=="guard"){let U=h.style==="private"||h.style==="reading"?xd:_d;q(b,.004,A,z*.53,.032,L*.54,K0),q(b,.018,A,z*.53-.2,.022,L*.54-.2,U)}for(let U of h.furniture)nu(U)}for(let h of Uh.links)gd(h);for(let h of Uh.courts){let _=h.bounds;Ht.push(_),lt.push(...h.lawns);for(let b of h.lawns)Lt(b,-.045,.106,ye);hc(_,h.gates,{id:h.id});for(let[b,A]of h.lamps)xs(b,A);for(let b of h.rooms)j0(b)}let De=Ws,iu=M("#564739",a,.91),Q0=M("#6d554b",o,.83);function tg(){Ht.push(...De.arms),Xs(De.arms,4.33,.231,R);let h=[];for(let L of De.arms)h.push({x0:L.x0-11.1,x1:L.x1+11.1,z0:L.z0-9.4,z1:L.z1+9.4});Xs(h,-.188,.164,iu),Oe(-30.63,120.4,232.3),Oe(-10.35,120.4,234),He(234,-81.4,-30.6),He(255.12,-80.4,-30.4),He(120.41,-29.6,-24.8),Oe(-41.12,97.32,114.3),Wn(132.03,-33.95,9.12,4.85),Wn(154.7,-34.86,12.5,5.1),Wn(187.14,-34.7,11.8,5),Wn(218.83,-7.42,12.1,4.9),Wn(260.96,-58.63,9.5,4.9),Wn(228.4,-69.3,10.3,5.5);let _=[...new Set(De.arms.flatMap(L=>[L.x0,L.x1]))].sort((L,U)=>L-U),b=[...new Set(De.arms.flatMap(L=>[L.z0,L.z1]))].sort((L,U)=>L-U),A=(L,U)=>De.arms.some(j=>L>j.x0&&L<j.x1&&U>j.z0&&U<j.z1);function z(L,U,j,W){let rt=U-L,ht=(L+U)*.5;if(rt<.015||!W&&Math.abs(j-De.line[0][0])<.52&&Math.abs(ht-De.line[0][1])<=De.w||W&&Math.abs(j-De.line.at(-1)[1])<.62&&Math.abs(ht-De.line.at(-1)[0])<=De.w)return;q(W?ht:j,.68,W?j:ht,W?rt:.2,1.37,W?.2:rt,yt),q(W?ht:j,.158,W?j:ht,W?rt:.3,.3,W?.3:rt,iu),q(W?ht:j,1.376,W?j:ht,W?rt:.33,.12,W?.33:rt,me);let Rt=Math.max(1,Math.ceil(rt/3.62)),Dt=rt/Rt;for(let Bt=0;Bt<Rt;Bt++){let he=L+(Bt+.5)*Dt,ve=W?he:j,xe=W?j:he;q(ve,.21,xe,.34,.34,.35,ct),Y(ve,2.07,xe,.132,3.54,S),q(ve,3.96,xe,.47,.23,.47,Q0),q(ve,4.103,xe,.53,.105,.52,w)}q(W?ht:j,4.09,W?j:ht,W?rt:.24,.23,W?.24:rt,P),q(W?ht:j,4.263,W?j:ht,W?rt+.07:.52,.112,W?.52:rt+.07,k)}for(let L of _)for(let U=1;U<b.length;U++){let j=b[U-1],W=b[U],rt=(j+W)*.5;A(L-.008,rt)!==A(L+.008,rt)&&z(j,W,L,!1)}for(let L of b)for(let U=1;U<_.length;U++){let j=_[U-1],W=_[U],rt=(j+W)*.5;A(rt,L-.008)!==A(rt,L+.008)&&z(j,W,L,!0)}for(let L=1;L<De.line.length;L++){let[U,j]=De.line[L-1],[W,rt]=De.line[L],ht=Math.hypot(W-U,rt-j),Rt=Math.max(1,Math.ceil(ht/2.42));for(let Bt=0;Bt<Rt;Bt++){let he=(Bt+.5)/Rt,ve=U+(W-U)*he,xe=j+(rt-j)*he;q(ve,4.16,xe,U===W?De.w*2+.18:.128,.133,U===W?.128:De.w*2+.18,Bt%3?C:w)}L===De.line.length-1&&Le.segment(U,j,W,rt,De.w-.1,4.09,{blush:!0});let Dt=Math.max(1,Math.round(ht/8.1));for(let Bt=0;Bt<Dt;Bt++){let he=(Bt+.5)/Dt;ge(U+(W-U)*he,j+(rt-j)*he,60+L*7+Bt)}}for(let L of De.gates.filter(U=>U.id==="cross"||U.id==="screen")){L.axis==="x"?(He(L.x,L.z-De.w,L.z-1.42),He(L.x,L.z+1.42,L.z+De.w)):(Oe(L.z,L.x-De.w,L.x-1.42),Oe(L.z,L.x+1.42,L.x+De.w)),rn(L.x,L.z,L.axis==="x"?Math.PI/2:Math.PI,!0);let U=[L.x,L.z,L.axis==="x"?Math.PI/2:Math.PI];pt(U,0,3.94,-.49,1.87,.3,.103,R),pt(U,0,3.78,-.56,1.91,.039,.096,pe)}}function eg(){let h=De.court,_=De.room,b=De.gallery,A=De.threshold;Ht.push(h,b),lt.push(...De.lawns);for(let ht of De.lawns)Lt(ht,-.045,.106,ye);hc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:De.courtyardEntry,open:!0},{side:"e",axis:Eo.line[0][1],open:!0}]);for(let[ht,Rt]of De.posts)xs(ht,Rt);for(let ht of[b.x0,b.x1])Cn(ht,b.z0,ht,h.z0,!0);let z=(b.x0+b.x1)*.5,L=b.x1-b.x0,U=(_.z0+h.z0)*.5,j=h.z0-_.z0;Cn(b.x0,_.z0,b.x1,_.z0,!0),Cn(b.x0,_.z0,b.x0,b.z0,!0),Cn(b.x1,_.z0,b.x1,b.z0,!0);for(let ht of De.adjacentRooms)Cn(ht.bounds.x1,_.z0,ht.bounds.x1,b.z0,!0);let W=[...De.adjacentRooms,{id:"shinRoom",x:A,bounds:_}],rt=b.x0;for(let ht of W){Cn(rt,b.z0,ht.x-1.42,b.z0,!0);let Rt=ht.id==="shinRoom";rn(ht.x,b.z0,0,!1,{id:ht.id,label:Rt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),rt=ht.x+1.42}Cn(rt,b.z0,b.x1,b.z0,!0);for(let ht of[_.z0,b.z0,h.z0])q(z,3.97,ht,L+.075,.43,.186,R),q(z,4.105,ht,L+.11,.051,.23,C);q(z,4.28,U,L+.45,.251,j+.43,R);for(let ht of[-1,1])Mt(z,4.86,U+ht*j*.26,L+.8,.154,j*.547+.33,k,0,it,ht*.275,0);q(z,5.25,U,L+.9,.138,.146,E),Le.segment(b.x0+.14,-105.6,b.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ht of[243.68,249.4,254.48])ge(ht,-105.67,Math.round(ht))}function ng(){let h=Eo,_=h.bounds,[b]=h.line.at(-1);gd(h,!0),Ht.push(_),lt.push(...h.lawns),hc(_,[{side:"s",axis:b,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let L of h.lawns)Lt(L,-.045,.106,ye);for(let[L,U]of h.lamps)xs(L,U);for(let[L,U]of h.pillars)mt(L,U,3.54);let A=h.hall;Le.segment(A.x-A.w/2+.19,A.z,A.x+A.w/2-.19,A.z,A.d*.5-.28,4.045,{blush:!0}),Ht.push({x0:A.x-A.w/2,x1:A.x+A.w/2,z0:A.z-A.d/2,z1:A.z+A.d/2});for(let L of[-1,1]){let U=A.z+L*A.d*.47;vn(A.x,U,A.w,!0),q(A.x,3.82,U,A.w+.32,.13,.2,Te),q(A.x,3.93,U,A.w+.45,.094,.24,w),Mt(A.x,4.52,A.z+L*A.d*.245,A.w+.82,.154,A.d*.525,k,0,it,L*.275,0),q(A.x,4.1,A.z+L*A.d*.515,A.w+.96,.102,.164,E)}q(A.x,4.99,A.z,A.w+1,.157,.184,E),q(A.x,4.16,A.z,A.w,.183,A.d,R);for(let[L,U]of[[266.04,-128.88],[274.19,-128.88]])ge(L,U,Math.round(L));for(let L of h.benches)nu({...L,kind:"bench"});nu({...h.screen,kind:"screen"});for(let[L,U,j,W]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Mt(L,W*.24,U,j,W*.61,j*.74,ct,.72,ic,.18,.24);Wn(265.61,-140.97,7.68,3.89),Lt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,iu)}tg(),eg(),ng(),Yt(),O0();let ig=Kt.length,vd=[],sg=f0({box:q,block:Mt,cyl:Y,meshPaving:At,surface:M,stone:a,wood:o,meadowMap:Pe,waterMap:wt,boxG:it,sphere:bt,shutGate:rn,door:bn,streetLamp:ad,galleryLamp:ee,ladiesStyle:Le,guardModel:D,red:S,plinth:st,pavingMat:Pt,scene:i,addGardenPondLife:kh,fullTrees:vd,rockShape:ic}),su=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>M(h,null,1)),rg=new Ls(1,1),yd=F.clone();function No(h,_,b){Vt.push([h,_,b]),Y(h,1.2,_,.115,2.64,yd);for(let A=0;A<6;A++){let z=A*2.39+b,L=h+Math.cos(z)*(.75+.43*s(A+10)),U=_+Math.sin(z)*(.59+.45*s(A+117)),j=2.42+s(A+1)*1.25,W=new K(h,1.66+s(A+35)*.7,_),rt=new K(L,j,U),ht=rt.clone().sub(W),Rt=new Ce(_t,F);Rt.position.copy(W.clone().addScaledVector(ht,.5)),Rt.scale.set(.047,ht.length(),.047),Rt.quaternion.setFromUnitVectors(new K(0,1,0),ht.normalize()),i.add(Rt),ae.push(Rt);for(let Dt=0;Dt<20;Dt++){let Bt=Dt*2.39,he=.22+s(Dt+A*37+b*9)*.58,ve=L+Math.sin(Bt)*he,xe=U+Math.cos(Bt)*he,dn=j+s(Dt+72+A*59)*.62-.29;Mt(ve,dn,xe,.22+s(Dt+52)*.28,.16+s(Dt+73)*.2,.26+s(Dt+624)*.16,su[(b+A+Dt)%su.length],Bt,rg)}}}No(92.11,-73.72,1),No(92.04,-79.24,2),No(5.54,4.9,0),No(5.67,-3,1);for(let h of[...ln.trees,...Mn.trees,...xn.trees,...tn.trees,...Kn.trees,...Uh.courts.flatMap(_=>_.trees),...Ws.trees,...Eo.trees])No(h.x,h.z,h.variant);for(let[h,_]of[[5.49,-3],[5.54,4.9]])q(h,-.11,_,1.88,.18,1.63,st),q(h,-.016,_,1.6,.07,1.35,J);i.add(new Ea("#b8bfd5","#755641",1.21),new Ca("#c4aa8d",.25));let Ki=new Us("#a3bedf",1.08);if(Ki.position.set(5,12,2),Ki.target.position.set(0,0,-3),i.add(Ki,Ki.target),e){Ki.castShadow=!0;let h=Ki.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,Ki.shadow.mapSize.set(1024,1024),Ki.shadow.bias=-15e-5,Ki.shadow.normalBias=.026,_n.shadowMap.autoUpdate=!1,_n.shadowMap.needsUpdate=!0}let Md=new Us("#ffc284",1.06);Md.position.set(-5,5,9),i.add(Md);let uc=new Us("#ebd5af",0);uc.position.set(-5,12,6),i.add(uc);let Sd=new Us("#ffad62",.53);Sd.position.set(1,2,-14),i.add(Sd);let fc=new Map;for(let h=0;h<Kt.length;h++){let _=Kt[h];_.newGround=h>=ig;let b=_.newGround?Math.floor(_.x/68)+","+Math.floor(_.z/68):"original",A=_.g.id+"-"+_.m.id+"-"+b;fc.has(A)||fc.set(A,[]),fc.get(A).push(_)}let Fo=new pn;for(let h of fc.values()){let _=new eo(h[0].g,h[0].m,h.length);h.forEach((b,A)=>{Fo.position.set(b.x,b.y,b.z),Fo.rotation.set(b.rx,b.rot,b.rz,h[0].newGround?"YXZ":"XYZ"),Fo.scale.set(b.w,b.h,b.d),Fo.updateMatrix(),_.setMatrixAt(A,Fo.matrix)}),_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere(),i.add(_),e&&(_.castShadow=_.material!==at&&_.material!==Wt&&_.material!==Pt,_.receiveShadow=!0),(su.includes(_.material)||_.material===yd)&&ne.push(_)}let ru=[];u.load("textures/pine.webp",h=>{h.colorSpace=Ve,h.anisotropy=Math.min(5,_n.capabilities.getMaxAnisotropy());let _=new gi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:on,toneMapped:!1});for(let[b,A,z]of Vt){let L=3.63+z%3*.22,U=h.image.width/h.image.height,j=new Ce(dt,_);j.position.set(b,L*.5-.045,A),j.scale.set(L*U*(z%2?-1:1),L,1),i.add(j),ru.push(j)}for(let[b,A,z,L]of vd){let U=new Ce(dt,_);U.position.set(b,z*.5-.053,A),U.scale.set(z*(h.image.width/h.image.height)*(L%2?-1:1),z,1),i.add(U),ru.push(U)}for(let b of[...ne,...ae])b.visible=!1;g()},void 0,()=>{}),Q(),i.updateMatrixWorld(!0);let{x:ue,z:le,yaw:un}=Ja.route.spawn,Js=-.037,$s=!1,Oo=0,Bo=0,ko=0,Bi=null,zr=null,ou=!1,bd=0,Vo=window.PTASHKA_PROGRESS,Tn=new URLSearchParams(location.search),au=Vo?.read(),dc=Tn.get("preview")==="patrol"||Tn.get("preview")==="ring"||Tn.get("preview")==="umen"||Tn.get("preview")==="ladies"||Tn.get("preview")==="service"||Tn.get("preview")==="carving"||Tn.get("preview")==="formal";if(dc&&(ue=208,le=-394.5,un=0),Tn.get("preview")==="ring"&&(ue=20,le=491,un=Math.PI),Tn.get("preview")==="umen"&&(ue=162,le=567,un=0),Tn.get("preview")==="ladies"&&(ue=292,le=-138,un=0),Tn.get("preview")==="service"&&(un=Math.PI,ue=-111.5,le=121),Tn.get("preview")==="carving"&&(ue=297,le=-128,un=0,Js=.12),Tn.get("preview")==="formal"&&(ue=162,le=311,un=0,Js=.035),!dc&&Tn.get("start")==="umen"&&(ue=162,le=514,un=0),!dc&&Tn.get("from")!=="cabinet"&&(Tn.get("resume")==="1"||au?.active==="walk")){let h=au?.walk,_=!!h&&(h.layer==="wall"||h.layer==null&&Bm(h.x,h.z))&&us(h.x,h.z)!==null,b=h&&(S0(h)||(Tr(h.x,h.z,_)?h:Wm(Me.ladies,h,(A,z)=>Tr(A,z,!1))??Jm(Me.service,h,(A,z)=>Tr(A,z,!1))??Nd(Me.formal.ritual,h,(A,z)=>Tr(A,z,!1))??R0(h.x,h.z,Ut)));b&&Tr(b.x,b.z,b===h&&_)&&(ue=b.x,le=b.z,$s=b===h&&_,un=b.yaw??h.yaw,Js=Math.max(-.62,Math.min(.59,b.pitch??h.pitch)))}let pc=!1,mc=0,wd="";function Dr(h=!1){if(dc)return;let _={x:+ue.toFixed(5),z:+le.toFixed(5),yaw:+Math.atan2(Math.sin(un),Math.cos(un)).toFixed(5),pitch:+Js.toFixed(5),layer:$s?"wall":"ground",label:Sn("place").textContent},b=JSON.stringify(_);!h&&(!pc||wd===b)||Vo?.save("walk",_,{claim:h})&&(wd=b,pc=!0)}function cu(h){for(let _ of en)_.access=T0(_.gate,h)}cu(au),addEventListener("storage",h=>{(h.key===Vo?.key||h.key===null)&&cu(Vo?.read())}),addEventListener("pageshow",()=>cu(Vo?.read())),N(ue,le,0,!0),hi.dataset.doorLayout=JSON.stringify(en.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let og=1.67,Ti=new Set,lu=new Gt,vs=new Gt,Ur=new Gt,Ed=new Gt,hu=()=>Sn("controls").classList.add("faded"),ag=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function Td(){ou&&(Dr(),location.assign(Ja.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Dr()),addEventListener("keydown",h=>{Cr.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&Td(),ag.includes(h.code)&&(h.preventDefault(),Ti.add(h.code),hu()))}),addEventListener("keyup",h=>Ti.delete(h.code));let gc=()=>{Ti.clear(),Ur.set(0,0),Bi=null,zr=null,Oo=Bo=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"),ds.classList.remove("grabbing")};addEventListener("blur",()=>{Dr(),gc()}),document.addEventListener("visibilitychange",()=>{ko=0,document.hidden&&(Dr(),gc())}),ds.addEventListener("pointerdown",h=>{h.button!==0||Bi||(Bi={id:h.pointerId,x:h.clientX,y:h.clientY},ds.setPointerCapture(h.pointerId),ds.classList.add("grabbing"),hu())}),ds.addEventListener("pointermove",h=>{Bi?.id===h.pointerId&&(un-=(h.clientX-Bi.x)*.0046,Js=Math.max(-.62,Math.min(.59,Js-(h.clientY-Bi.y)*.00385)),Bi.x=h.clientX,Bi.y=h.clientY)});let cg=h=>{Bi?.id===h.pointerId&&(Bi=null,ds.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])ds.addEventListener(h,cg);function Ad(h){let _=ui.getBoundingClientRect(),b=_.width*.335,A=(h.clientX-(_.left+_.width*.5))/b,z=(h.clientY-(_.top+_.height*.5))/b,L=Math.hypot(A,z);L>1&&(A/=L,z/=L);let U=.13,j=Math.min(1,L);if(j<U)Oo=Bo=0;else{let W=(j-U)/(j*(1-U));Oo=A*W,Bo=z*W}ui.style.setProperty("--jx",A*b+"px"),ui.style.setProperty("--jy",z*b+"px")}ui.addEventListener("pointerdown",h=>{zr===null&&(zr=h.pointerId,ui.setPointerCapture(h.pointerId),Ad(h),hu())}),ui.addEventListener("pointermove",h=>{zr===h.pointerId&&Ad(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])ui.addEventListener(h,_=>{zr===_.pointerId&&(zr=null,Oo=Bo=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"))});U0.onclick=Td,Sn("help").onclick=()=>{gc(),Cr.showModal()},Sn("close").onclick=()=>Cr.close(),Cr.addEventListener("click",h=>{h.target===Cr&&Cr.close()});let uu="",ji=null;function Cd(){let h=Ja.portals.cabinetDoor;ou=Math.hypot(ue-h.at[0],le-h.at[2])<2.1&&(Math.cos(un)<-.22||le>8.38);let b=Za(ue,le)||Nh(ue,le)||(ue>89.21?zh(ue,le):null)||(ue>64.38?Lh(ue,le):null)||(le<-44.28?Ph(ue,le):null)||(le<-24.62?Ih(ue,le):null)||(ue>34.54?Rh(ue,le):null),A=b||(ue>10.23?ed(ue,le):null),z=Math.abs(ue)<2.06&&le>=-15.15&&le<=9.44||ue>=-2.05&&ue<=10.25&&le>=-15.05&&le<=-10.95;ji=!A&&!z?Ch(ue,le,!1,$s):null,ji&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),i.fog.density=.0068,uc.intensity=.84):!ji&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),i.fog.density=.0265,uc.intensity=0);let L=ji?.id||(Ws.labels[b?.id]||Qf[b?.id]?b.id:b?.id==="sideGallery"?"sideGallery":b?.id==="eastGardenPassage"?"eastGardenPassage":b?.id==="eastGarden"?b.surface==="bridge"?"eastGardenBridge":"eastGarden":b?.id==="gardenPassage"?"gardenPassage":b?.id==="gardenPavilion"?"gardenPavilion":b?.id==="garden"?"garden":b?.id==="northPassage"?"northPassage":b?.id==="privateCourt"?"privateCourt":b?.id==="eastPassage"?"eastPassage":b?.id==="residence"?"residence":A?.surface==="bridge"?"bridge":A?.surface==="grass"?"lawn":A?"courtyard":ue>8.04?"gate":ue>1.92||le<-10.9?"turn":le>6.1?"cabinet":"gallery");uu!==L&&(uu=L,Sn("place").textContent=ji?.label||{...Ws.labels,...Qf,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[uu]),U0.hidden=!ou;let U=en.filter(W=>W.access==="open"?Bh(ue,le,W.gate,W.waiting).near:Math.hypot(ue-W.gate.x,le-W.gate.z)<2.1).sort((W,rt)=>Math.hypot(ue-W.gate.x,le-W.gate.z)-Math.hypot(ue-rt.gate.x,le-rt.gate.z))[0],j=L==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":U?U.gate.label+(U.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":U.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":U.access==="portal"?"":U.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):L==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":L==="courtyard"&&ue>33.37&&Math.abs(le-Ao.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":L==="privateCourt"&&le<-43&&Math.abs(ue-Ir.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":L==="garden"&&le<-70.3&&Math.abs(ue-Pr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":L==="eastGarden"&&ue>88.1&&Math.abs(le-Ei.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":L==="sideGallery"&&le<Xn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":L==="residence"&&le<-23.45&&Math.abs(ue-zo)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":L==="residence"&&ue>60.1&&Math.abs(le-Ro.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":L==="courtyard"&&le>-5.68&&Math.abs(ue-Rr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";hi.dataset.surface=ji?.surface||A?.surface||"stone",hi.dataset.district=ji?.id||(L==="eastGardenBridge"?L:b?.id||""),hi.dataset.groundsZone=ji?.zone||"",hi.dataset.groundsLabel=ji?.label||"",hi.dataset.routeDoors=JSON.stringify(en.map(W=>[W.gate.id,+W.open.toFixed(3),W.guards.length,W.access])),j!==nd.textContent&&(nd.textContent=j,nd.hidden=!j)}function Rd(h){if(requestAnimationFrame(Rd),document.hidden){ko=0;return}let _=ko?Math.min((h-ko)/1e3,.12):0;if(ko=h,!Cr.open){un+=(Number(Ti.has("ArrowLeft"))-Number(Ti.has("ArrowRight")))*_*1.68;let A=Number(Ti.has("KeyW")||Ti.has("ArrowUp"))-Number(Ti.has("KeyS")||Ti.has("ArrowDown"))-Bo,z=Number(Ti.has("KeyD"))-Number(Ti.has("KeyA"))+Oo;vs.set(z,A),vs.lengthSq()>1&&vs.normalize(),lu.set(-Math.sin(un),-Math.cos(un)),Ed.set(lu.x*vs.y+Math.cos(un)*vs.x,lu.y*vs.y-Math.sin(un)*vs.x).multiplyScalar(3),N(ue,le,_);let L=Math.max(1,Math.ceil(_/.016)),U=_/L,j=1-Math.exp(-U/(vs.lengthSq()>.001?.085:.05));for(let W=0;W<L;W++){Ur.lerp(Ed,j),Ur.lengthSq()<2e-5&&Ur.set(0,0);let[rt,ht,Rt]=E0(ue,le,Ur.x*U,Ur.y*U,V,$s);ue=rt,le=ht,$s=Rt}if(t.position.set(ue,og+w0(ue,le,$s),le),t.rotation.set(Js,un,0,"YXZ"),h>bd)if(bd=h+90,Cd(),hi.dataset.position=[ue,le,un].map(W=>W.toFixed(3)).join(","),hi.dataset.eyeHeight=t.position.y.toFixed(3),hi.dataset.walkLayer=$s?"wall":"ground",!pc&&mc===0){if(Dr(!0),mc=h+800,pc&&Tn.get("from")==="cabinet"){let W=new URL(location.href);W.searchParams.delete("from"),history.replaceState(null,"",W)}}else h>=mc&&(mc=h+800,Dr())}for(let A of ru)A.rotation.y=Math.atan2(t.position.x-A.position.x,t.position.z-A.position.z);for(let[A,z,L]of Et){let U=Vh?0:Math.sin(h*.0029+z)*.01+Math.sin(h*.0057+z)*.005;L?(A.quaternion.copy(t.quaternion),A.material.opacity=.24+U):A.material.emissiveIntensity=1.75+U}let b=Vh?null:h;qt(b),H0(b,ue,le),Y0(b,ue,le);for(let A of sg)A(b,ue,le);Vh||(wt.offset.x=h*7e-6%1,wt.offset.y=h*11e-6%1),_n.render(i,t)}ds.addEventListener("webglcontextlost",h=>{h.preventDefault(),gc(),Sn("unsupported").hidden=!1},{once:!0}),Cd(),requestAnimationFrame(Rd)}})();
