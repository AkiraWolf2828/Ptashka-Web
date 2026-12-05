(()=>{var y1={princes:{names:["\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432","\u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E \xB7 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.23,0,.23],kind:"residence",split:.52},"north-east-princes":{names:["\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438 \u043F\u0440\u0438\u043D\u0446\u0435\u0432 \xB7 \u0437\u0430\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440"],gate:[-.21,.19],kind:"residence",split:.54},retirement:{names:["\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440","\u041D\u0438\u043D\u0448\u043E\u0443 \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u0441\u0430\u0434\u0443"],gate:[0],kind:"royal",split:.63,rear:.28},"queen-mother":{names:["\u0426\u044B\u043D\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440","\u0426\u044B\u043D\u0438\u043D \xB7 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440"],gate:[0],kind:"residence",split:.5}},Ho=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Ud=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Nd(n,t,e,i){let s=y1[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,lanterns:u,keypoints:d}=e,{x0:g,x1:m,z0:x,z1:_}=t,p=(g+m)/2,f=m-g,A=_-x,M=x+A*s.split,S=s.rear?x+A*s.rear:null,k=S?[S,M]:[M];for(let[P,D]of k.entries()){let T=s.gate.map(b=>({at:p+b*f,half:1.43}));o(g,D,m,D,T,2.7,.67);for(let[b,O]of T.entries())a(n+":division-"+P+"-"+b,s.names[0],O.at,D,"z",1,b===0),r([[O.at,D-6],[O.at,D+6]],1.37,"residential"),d.push({id:n+":crossing-"+P+"-"+b,x:O.at,z:D-4})}let R=[x,...k,_];for(let P=0;P<R.length-1;P++){let D=R[P],T=R[P+1],b=(D+T)/2,O=s.names[R.length-2-P];if(n==="princes"&&P===1){let X=[g,p-f*.115,p+f*.115,m],nt=["\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0439","\u0421\u0440\u0435\u0434\u043D\u0438\u0439","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439"];for(let ct=0;ct<3;ct++){let[it,_t]=X.slice(ct,ct+2),ot=(it+_t)/2;i.push({id:n,room:n+":south-"+ct,name:nt[ct]+" \u0434\u0432\u043E\u0440 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",b:Ho(it,D,_t,T),x:ot,z:b}),d.push({id:n+":south-"+ct,x:ot,z:b}),ct&&(o(it,D+.5,it,T-.5,[{at:b,half:1.43}],2.2,.58),a(n+":side-"+ct,"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438 \u041D\u0430\u043D\u044C\u0441\u0430\u043D\u044C\u0441\u043E",it,b,"x",ct===1?1:-1))}}else i.push({id:n,room:n+":yard-"+P,name:O,b:Ho(g,D,m,T),x:p,z:b}),d.push({id:n+":yard-"+P,x:p,z:b});r([[g+9,b],[m-9,b]],1.6,"residential");let Y=s.gate.map(X=>p+X*f);for(let X of Y)r([[X,D],[X,T]],1.68,"residential");r([[p,D+4],[p,T-4]],1.35,"residential");for(let X of[-1,1]){let nt=p+X*(f*.39);c(n+":wing-"+P+"-"+X,Ho(nt-3.1,b-8,nt+3.1,b-2),s.kind,"s",!1);let ct=p+X*(f*.31);l(Ho(ct-2.7,b+3,ct+2.7,T-5),2),u.push([p+X*3.4,b+2]);let it=p+X*(f*.44);r([[it,b+5],[it,T-4]],1.38,"residential",!0)}if(P===0||s.kind==="royal")for(let X of[-1,1]){let nt=p+X*f*.11;c(n+":hall-"+P+"-"+X,Ho(nt-3.1,b-12,nt+3.1,b-4),s.kind)}}return!0}function Fd(n,t,e){let i=n.find(s=>Ud(s.b,t,e));return i?{id:i.room,zone:i.id,label:i.name}:null}function Od(n,t,e){if(!n.some(i=>Ud(i.b,t.x,t.z)))return null;for(let i=.5;i<=30;i+=.5){let s=Math.ceil(i*6);for(let r=0;r<s;r++){let o=r*Math.PI*2/s,a=t.x+i*Math.cos(o),c=t.z+i*Math.sin(o);if(e(a,c))return{...t,x:a,z:c}}}return null}var Sc=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),bc=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,M1={"west-culture":{front:"\u0423\u0438\u043D \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0423\u0438\u043D \xB7 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u043F\u0435\u0447\u0430\u0442\u0438",garden:"pine"},"east-culture":{front:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u043F\u0435\u0440\u0435\u0434 \u0437\u0430\u043B\u043E\u043C",back:"\u0412\u044D\u043D\u044C\u0445\u0443\u0430 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u043A\u043D\u0438\u0436\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",garden:"stone"},ancestral:{front:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",back:"\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432 \xB7 \u0434\u0432\u043E\u0440 \u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u0444\u0430\u0441\u0430\u0434\u0430",garden:"ritual"}};function Bd(n,t){let e=n.filter(s=>s.id.startsWith("outer")).sort((s,r)=>s.top.z0-r.top.z0);if(e.length!==3)throw Error("Three ceremonial terraces required");let i=[];for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s],a=Sc(t-7.15,r.top.z1,t+7.15,o.top.z0),c={b:a,h0:r.h,h1:o.h,zone:o.id};i.push(c),r.ramps=r.ramps.filter(l=>l.face!=="s"),o.ramps=o.ramps.filter(l=>l.face!=="n"),(r.joins??=[]).push({face:"s",b:a}),(o.joins??=[]).push({face:"n",b:a})}return i}function kd(n,t,e){let i=n.find(s=>bc(s.b,t,e));return i?i.h0+(i.h1-i.h0)*(e-i.b.z0)/(i.b.z1-i.b.z0):null}function Vd(n,t,e){let i=n.find(r=>bc(r.b,t,e,.22));if(!i)return null;let{b:s}=i;return e>=s.z0-.075&&e<=s.z1+.075&&(t<s.x0+.22||t>s.x1-.22)?!1:e<s.z0||e>s.z1?null:{id:"formal-link:"+i.zone,zone:i.zone,label:"\u0411\u0435\u043B\u043E\u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043B\u0430\u043C\u0438",surface:"stone"}}function Gd(n,t,e,i){let s=M1[n];if(!s)return!1;let{track:r,edge:o,gate:a,hall:c,lawn:l,trees:u,rockeries:d,lanterns:g,keypoints:m,exits:x}=e,_=(t.x0+t.x1)*.5,p=(t.z0+t.z1)*.5,f=t.z1-t.z0,A=t.x1-t.x0,M=t.z0+f*.615,S=t.z0+f*.49,k=n==="ancestral"?Math.max(_-A*.36,291.5):_-A*.36;i.ritual.push({id:n,b:t,x:_,z:p,split:M,...s}),c(n+":principal",Sc(_-A*.305,t.z0+4.4,_+A*.305,t.z0+Math.min(18,f*.252)),"royal","s",!0);for(let D of[-1,1]){let T=_+D*A*.31,b=D<0?k:_+A*.36;if(c(n+":wing:"+D,Sc(T-3.1,t.z1-f*.24,T+3.1,t.z1-3.4),"ritual","n",!1),r([[b,t.z0+f*.41],[b,M-3.3]],1.25,"ceremony",!0),r([[b,M-3.3],[b,M+3.3]],1.23,"ceremony"),r([[b,M+3.3],[b,t.z1-f*.24-1.6]],1.25,"ceremony",!0),r([[b,S],[_,S]],1.29,"ceremony"),g.push([_+D*5.1,M+3.46],[_+D*5.1,M-5.3]),n!=="ancestral"){let O=_+D*A*.215;l(Sc(O-4.1,S-5.2,O+4.1,S+3.1),0),s.garden==="pine"?u.push({x:O+.12,z:S-2.7,s:.92}):d.push({x:O+.21,z:S-1.6,r:1.55,h:1.33})}else{let O={x:_+D*6.6,z:S-2.4,r:.66};i.ritualObjects.push({...O,kind:"bronze"})}}{o(t.x0,M,t.x1,M,[{at:_,half:1.43},{at:k,half:1.43},{at:_+A*.36,half:1.43}],2.24,.46);for(let[D,T]of[[_,"axis"],[k,"west"],[_+A*.36,"east"]])a(n+":inner:"+T,s.back,D,M,"z",1,!1)}r([[_,t.z0+f*.274],[_,t.z1]],2.62,"ceremony");let R=t.z1-(n==="ancestral"?5:Math.min(11,f*.25)),P=t.z1-1.56;for(let D of[-1,1]){if(!x.includes(D<0?"w":"e"))continue;let T=D<0?t.x0:t.x1,b=T-D*2.15;r([[T,R],[b,R],[b,P],[_,P]],1.13,"ceremony")}return m.push({id:n+":ritual-front",x:_,z:M+7},{id:n+":ritual-back",x:_,z:S-3.1}),!0}function Hd(n,t,e){let i=n.find(s=>bc(s.b,t,e));return i?{id:i.id+(e<i.split?":inner":":forecourt"),zone:i.id,label:e<i.split?i.back:i.front}:null}function Wd(n,t,e){if(!t||!n.some(i=>bc(i.b,t.x,t.z)))return null;for(let i=.25;i<13;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var El="177";var _p=0,sf=1,vp=2;var rf=1,Tl=2,Xi=3,cs=0,Wn=1,an=2,us=0,rr=1,lo=2,of=3,af=4,yp=5,Ls=100,Mp=101,Sp=102,bp=103,wp=104,Ep=200,Tp=201,Ap=202,Cp=203,Yc=204,Zc=205,Rp=206,Ip=207,Pp=208,Lp=209,zp=210,Dp=211,Up=212,Np=213,Fp=214,Al=0,Cl=1,Rl=2,or=3,Il=4,Pl=5,Ll=6,zl=7,cf=0,Op=1,Bp=2,fs=0,kp=1,Vp=2,Gp=3,Dl=4,Hp=5,Wp=6,Xp=7;var lf=300,pr=301,mr=302,ho=303,Ul=304,Pa=306,gi=1e3,Ps=1001,Jc=1002,jn=1003,qp=1004;var La=1005;var Pi=1006,Nl=1007;var qi=1008;var Di=1009,hf=1010,uf=1011,uo=1012,Fl=1013,ks=1014,Ui=1015,fo=1016,Ol=1017,Bl=1018,po=1020,ff=35902,df=1021,pf=1022,vi=1023,Qr=1026,mo=1027,kl=1028,Vl=1029,mf=1030,Gl=1031;var Hl=1033,za=33776,Da=33777,Ua=33778,Na=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Jl=37492,$l=37496,Kl=37808,jl=37809,Ql=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,ch=37819,lh=37820,hh=37821,Fa=36492,uh=36494,fh=36495,gf=36283,dh=36284,ph=36285,mh=36286;var ea=2300,$c=2301,qc=2302,Xu=2400,qu=2401,Yu=2402;var Yp=3200,Zp=3201;var xf=0,Jp=1,ds="",He="srgb",ar="srgb-linear",na="linear",Ge="srgb";var sr=7680;var Zu=519,$p=512,Kp=513,jp=514,_f=515,Qp=516,tm=517,em=518,nm=519,Ju=35044;var vf="300 es",Vi=2e3,ia=2001;var ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,Kc=180/Math.PI;function go(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function S1(n,t){return(n%t+t)%t}function _u(n,t,e){return(1-e)*n+e*t}function Wo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ht=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hs=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],g=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=g,t[e+1]=m,t[e+2]=x,t[e+3]=_;return}if(d!==_||c!==g||l!==m||u!==x){let p=1-a,f=c*g+l*m+u*x+d*_,A=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let k=Math.sqrt(M),R=Math.atan2(k,f*A);p=Math.sin(p*R)/k,a=Math.sin(a*R)/k}let S=a*A;if(c=c*p+g*S,l=l*p+m*S,u=u*p+x*S,d=d*p+_*S,p===1-a){let k=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=k,l*=k,u*=k,d*=k}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],g=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+u*d+c*m-l*g,t[e+1]=c*x+u*g+l*d-a*m,t[e+2]=l*x+u*m+a*g-c*d,t[e+3]=u*x-a*d-c*g-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),g=c(i/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=g*u*d+l*m*x,this._y=l*m*d-g*u*x,this._z=l*u*x+g*m*d,this._w=l*u*d-g*m*x;break;case"YXZ":this._x=g*u*d+l*m*x,this._y=l*m*d-g*u*x,this._z=l*u*x-g*m*d,this._w=l*u*d+g*m*x;break;case"ZXY":this._x=g*u*d-l*m*x,this._y=l*m*d+g*u*x,this._z=l*u*x+g*m*d,this._w=l*u*d-g*m*x;break;case"ZYX":this._x=g*u*d-l*m*x,this._y=l*m*d+g*u*x,this._z=l*u*x-g*m*d,this._w=l*u*d+g*m*x;break;case"YZX":this._x=g*u*d+l*m*x,this._y=l*m*d+g*u*x,this._z=l*u*x-g*m*d,this._w=l*u*d-g*m*x;break;case"XZY":this._x=g*u*d-l*m*x,this._y=l*m*d-g*u*x,this._z=l*u*x+g*m*d,this._w=l*u*d+g*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],d=e[10],g=i+a+d;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-e)*u)/l,g=Math.sin(e*u)/l;return this._w=o*d+this._w*g,this._x=i*d+this._x*g,this._y=s*d+this._y*g,this._z=r*d+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vu.copy(this).projectOnVector(t),this.sub(vu)}reflect(t){return this.sub(vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new j,Xd=new hs,we=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],g=i[2],m=i[5],x=i[8],_=s[0],p=s[3],f=s[6],A=s[1],M=s[4],S=s[7],k=s[2],R=s[5],P=s[8];return r[0]=o*_+a*A+c*k,r[3]=o*p+a*M+c*R,r[6]=o*f+a*S+c*P,r[1]=l*_+u*A+d*k,r[4]=l*p+u*M+d*R,r[7]=l*f+u*S+d*P,r[2]=g*_+m*A+x*k,r[5]=g*p+m*M+x*R,r[8]=g*f+m*S+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=u*o-a*l,g=a*c-u*r,m=l*r-o*c,x=e*d+i*g+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*l-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=g*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yu.makeScale(t,e)),this}rotate(t){return this.premultiply(yu.makeRotation(-t)),this}translate(t,e){return this.premultiply(yu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yu=new we;function yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function im(){let n=to("canvas");return n.style.display="block",n}var qd={};function cr(n){n in qd||(qd[n]=!0,console.warn(n))}function sm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function rm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function om(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yd=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){let n={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ar]:{primaries:t,whitePoint:i,transfer:na,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var Ne=b1();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Or,jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Or===void 0&&(Or=to("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=as(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(as(e[i]/255)*255):e[i]=as(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w1=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=go(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mu(s[o].image)):r.push(Mu(s[o]))}else r=Mu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var E1=0,Su=new j,Dn=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ps,s=Ps,r=Pi,o=qi,a=vi,c=Di,l=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=go(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case Jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case Jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=lf;Dn.DEFAULT_ANISOTROPY=1;var Ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],g=c[1],m=c[5],x=c[9],_=c[2],p=c[6],f=c[10];if(Math.abs(u-g)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+g)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,S=(m+1)/2,k=(f+1)/2,R=(u+g)/4,P=(d+_)/4,D=(x+p)/4;return M>S&&M>k?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=P/i):S>k?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=R/s,r=D/s):k<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),i=P/r,s=D/r),this.set(i,s,r,e),this}let A=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(p-x)/A,this.y=(d-_)/A,this.z=(g-u)/A,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Dn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new eo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},sa=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wc.copy(i.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),Ec.subVectors(this.max,Xo),Br.subVectors(t.a,Xo),kr.subVectors(t.b,Xo),Vr.subVectors(t.c,Xo),ws.subVectors(kr,Br),Es.subVectors(Vr,kr),tr.subVectors(Br,Vr);let e=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-tr.z,tr.y,ws.z,0,-ws.x,Es.z,0,-Es.x,tr.z,0,-tr.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-tr.y,tr.x,0];return!bu(e,Br,kr,Vr,Ec)||(e=[1,0,0,0,1,0,0,0,1],!bu(e,Br,kr,Vr,Ec))?!1:(Tc.crossVectors(ws,Es),e=[Tc.x,Tc.y,Tc.z],bu(e,Br,kr,Vr,Ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new j,new j,new j,new j,new j,new j,new j,new j],Ci=new j,wc=new Hi,Br=new j,kr=new j,Vr=new j,ws=new j,Es=new j,tr=new j,Xo=new j,Ec=new j,Tc=new j,er=new j;function bu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){er.fromArray(n,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),c=t.dot(er),l=e.dot(er),u=i.dot(er);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var T1=new Hi,qo=new j,wu=new j,zs=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):T1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);let e=qo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(wu)),this.expandByPoint(qo.copy(t.center).sub(wu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},is=new j,Eu=new j,Ac=new j,Ts=new j,Tu=new j,Cc=new j,Au=new j,el=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Eu.copy(t).add(e).multiplyScalar(.5),Ac.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ac),a=Ts.dot(this.direction),c=-Ts.dot(Ac),l=Ts.lengthSq(),u=Math.abs(1-o*o),d,g,m,x;if(u>0)if(d=o*c-a,g=o*a-c,x=r*u,d>=0)if(g>=-x)if(g<=x){let _=1/u;d*=_,g*=_,m=d*(d+o*g+2*a)+g*(o*d+g+2*c)+l}else g=r,d=Math.max(0,-(o*g+a)),m=-d*d+g*(g+2*c)+l;else g=-r,d=Math.max(0,-(o*g+a)),m=-d*d+g*(g+2*c)+l;else g<=-x?(d=Math.max(0,-(-o*r+a)),g=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+g*(g+2*c)+l):g<=x?(d=0,g=Math.min(Math.max(-r,-c),r),m=g*(g+2*c)+l):(d=Math.max(0,-(o*r+a)),g=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+g*(g+2*c)+l);else g=o>0?-r:r,d=Math.max(0,-(o*g+a)),m=-d*d+g*(g+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Eu).addScaledVector(Ac,g),m}intersectSphere(t,e){is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,g=this.origin;return l>=0?(i=(t.min.x-g.x)*l,s=(t.max.x-g.x)*l):(i=(t.max.x-g.x)*l,s=(t.min.x-g.x)*l),u>=0?(r=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-g.z)*d,c=(t.max.z-g.z)*d):(a=(t.max.z-g.z)*d,c=(t.min.z-g.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){Tu.subVectors(e,t),Cc.subVectors(i,t),Au.crossVectors(Tu,Cc);let o=this.direction.dot(Au),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,t);let c=a*this.direction.dot(Cc.crossVectors(Ts,Cc));if(c<0)return null;let l=a*this.direction.dot(Tu.cross(Ts));if(l<0||c+l>o)return null;let u=-a*Ts.dot(Au);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class n{constructor(t,e,i,s,r,o,a,c,l,u,d,g,m,x,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,d,g,m,x,_,p)}set(t,e,i,s,r,o,a,c,l,u,d,g,m,x,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=g,f[3]=m,f[7]=x,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let g=o*u,m=o*d,x=a*u,_=a*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=m+x*l,e[5]=g-_*l,e[9]=-a*c,e[2]=_-g*l,e[6]=x+m*l,e[10]=o*c}else if(t.order==="YXZ"){let g=c*u,m=c*d,x=l*u,_=l*d;e[0]=g+_*a,e[4]=x*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=m*a-x,e[6]=_+g*a,e[10]=o*c}else if(t.order==="ZXY"){let g=c*u,m=c*d,x=l*u,_=l*d;e[0]=g-_*a,e[4]=-o*d,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*u,e[9]=_-g*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let g=o*u,m=o*d,x=a*u,_=a*d;e[0]=c*u,e[4]=x*l-m,e[8]=g*l+_,e[1]=c*d,e[5]=_*l+g,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let g=o*c,m=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=_-g*d,e[8]=x*d+m,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=m*d+x,e[10]=g-_*d}else if(t.order==="XZY"){let g=o*c,m=o*l,x=a*c,_=a*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=g*d+_,e[5]=o*u,e[9]=m*d-x,e[2]=x*d-m,e[6]=a*u,e[10]=_*d+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A1,t,C1)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),As.crossVectors(i,si),As.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),As.crossVectors(i,si)),As.normalize(),Rc.crossVectors(si,As),s[0]=As.x,s[4]=Rc.x,s[8]=si.x,s[1]=As.y,s[5]=Rc.y,s[9]=si.y,s[2]=As.z,s[6]=Rc.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],g=i[9],m=i[13],x=i[2],_=i[6],p=i[10],f=i[14],A=i[3],M=i[7],S=i[11],k=i[15],R=s[0],P=s[4],D=s[8],T=s[12],b=s[1],O=s[5],Y=s[9],X=s[13],nt=s[2],ct=s[6],it=s[10],_t=s[14],ot=s[3],St=s[7],Rt=s[11],Ot=s[15];return r[0]=o*R+a*b+c*nt+l*ot,r[4]=o*P+a*O+c*ct+l*St,r[8]=o*D+a*Y+c*it+l*Rt,r[12]=o*T+a*X+c*_t+l*Ot,r[1]=u*R+d*b+g*nt+m*ot,r[5]=u*P+d*O+g*ct+m*St,r[9]=u*D+d*Y+g*it+m*Rt,r[13]=u*T+d*X+g*_t+m*Ot,r[2]=x*R+_*b+p*nt+f*ot,r[6]=x*P+_*O+p*ct+f*St,r[10]=x*D+_*Y+p*it+f*Rt,r[14]=x*T+_*X+p*_t+f*Ot,r[3]=A*R+M*b+S*nt+k*ot,r[7]=A*P+M*O+S*ct+k*St,r[11]=A*D+M*Y+S*it+k*Rt,r[15]=A*T+M*X+S*_t+k*Ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],d=t[6],g=t[10],m=t[14],x=t[3],_=t[7],p=t[11],f=t[15];return x*(+r*c*d-s*l*d-r*a*g+i*l*g+s*a*m-i*c*m)+_*(+e*c*m-e*l*g+r*o*g-s*o*m+s*l*u-r*c*u)+p*(+e*l*d-e*a*m-r*o*d+i*o*m+r*a*u-i*l*u)+f*(-s*a*u-e*c*d+e*a*g+s*o*d-i*o*g+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],d=t[9],g=t[10],m=t[11],x=t[12],_=t[13],p=t[14],f=t[15],A=d*p*l-_*g*l+_*c*m-a*p*m-d*c*f+a*g*f,M=x*g*l-u*p*l-x*c*m+o*p*m+u*c*f-o*g*f,S=u*_*l-x*d*l+x*a*m-o*_*m-u*a*f+o*d*f,k=x*d*c-u*_*c-x*a*g+o*_*g+u*a*p-o*d*p,R=e*A+i*M+s*S+r*k;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=A*P,t[1]=(_*g*r-d*p*r-_*s*m+i*p*m+d*s*f-i*g*f)*P,t[2]=(a*p*r-_*c*r+_*s*l-i*p*l-a*s*f+i*c*f)*P,t[3]=(d*c*r-a*g*r-d*s*l+i*g*l+a*s*m-i*c*m)*P,t[4]=M*P,t[5]=(u*p*r-x*g*r+x*s*m-e*p*m-u*s*f+e*g*f)*P,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*f-e*c*f)*P,t[7]=(o*g*r-u*c*r+u*s*l-e*g*l-o*s*m+e*c*m)*P,t[8]=S*P,t[9]=(x*d*r-u*_*r-x*i*m+e*_*m+u*i*f-e*d*f)*P,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*f+e*a*f)*P,t[11]=(u*a*r-o*d*r-u*i*l+e*d*l+o*i*m-e*a*m)*P,t[12]=k*P,t[13]=(u*_*s-x*d*s+x*i*g-e*_*g-u*i*p+e*d*p)*P,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*p-e*a*p)*P,t[15]=(o*d*s-u*a*s+u*i*c-e*d*c-o*i*g+e*a*g)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,d=a+a,g=r*l,m=r*u,x=r*d,_=o*u,p=o*d,f=a*d,A=c*l,M=c*u,S=c*d,k=i.x,R=i.y,P=i.z;return s[0]=(1-(_+f))*k,s[1]=(m+S)*k,s[2]=(x-M)*k,s[3]=0,s[4]=(m-S)*R,s[5]=(1-(g+f))*R,s[6]=(p+A)*R,s[7]=0,s[8]=(x+M)*P,s[9]=(p-A)*P,s[10]=(1-(g+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);let l=1/r,u=1/o,d=1/a;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,e.setFromRotationMatrix(Ri),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Vi){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),g=(i+s)/(i-s),m,x;if(a===Vi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ia)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Vi){let c=this.elements,l=1/(e-t),u=1/(i-s),d=1/(o-r),g=(e+t)*l,m=(i+s)*u,x,_;if(a===Vi)x=(o+r)*d,_=-2*d;else if(a===ia)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-g,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gr=new j,Ri=new Xe,A1=new j(0,0,0),C1=new j(1,1,1),As=new j,Rc=new j,si=new j,Jd=new Xe,$d=new hs,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],g=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(g,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R1=0,Kd=new j,Hr=new hs,ss=new Xe,Ic=new j,Yo=new j,I1=new j,P1=new hs,jd=new j(1,0,0),Qd=new j(0,1,0),tp=new j(0,0,1),ep={type:"added"},L1={type:"removed"},Wr={type:"childadded",child:null},Cu={type:"childremoved",child:null},gn=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Li,i=new hs,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new we}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ic.copy(t):Ic.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Yo,Ic,this.up):ss.lookAt(Ic,Yo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(ss),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L1),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,I1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,P1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),d=o(t.shapes),g=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),g.length>0&&(i.skeletons=g),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};gn.DEFAULT_UP=new j(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new j,rs=new j,Ru=new j,os=new j,Xr=new j,qr=new j,np=new j,Iu=new j,Pu=new j,Lu=new j,zu=new Ve,Du=new Ve,Uu=new Ve,Is=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),rs.subVectors(i,e),Ru.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(rs),c=Ii.dot(Ru),l=rs.dot(rs),u=rs.dot(Ru),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let g=1/d,m=(l*c-a*u)*g,x=(o*u-a*c)*g;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return zu.setScalar(0),Du.setScalar(0),Uu.setScalar(0),zu.fromBufferAttribute(t,e),Du.fromBufferAttribute(t,i),Uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zu,r.x),o.addScaledVector(Du,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),rs.subVectors(t,e),Ii.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ii.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,i),qr.subVectors(r,i),Iu.subVectors(t,i);let c=Xr.dot(Iu),l=qr.dot(Iu);if(c<=0&&l<=0)return e.copy(i);Pu.subVectors(t,s);let u=Xr.dot(Pu),d=qr.dot(Pu);if(u>=0&&d<=u)return e.copy(s);let g=c*d-u*l;if(g<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Xr,o);Lu.subVectors(t,r);let m=Xr.dot(Lu),x=qr.dot(Lu);if(x>=0&&m<=x)return e.copy(r);let _=m*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(qr,a);let p=u*x-m*d;if(p<=0&&d-u>=0&&m-x>=0)return np.subVectors(r,s),a=(d-u)/(d-u+(m-x)),e.copy(s).addScaledVector(np,a);let f=1/(p+_+g);return o=_*f,a=g*f,e.copy(i).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Nu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var de=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=S1(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Nu(o,r,t+1/3),this.g=Nu(o,r,t),this.b=Nu(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=am[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Ne.workingToColorSpace(Ln.copy(this),t),Math.round(Re(Ln.r*255,0,255))*65536+Math.round(Re(Ln.g*255,0,255))*256+Math.round(Re(Ln.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=He){Ne.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,s=Ln.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(Pc);let i=_u(Cs.h,Pc.h,e),s=_u(Cs.s,Pc.s,e),r=_u(Cs.l,Pc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new de;de.NAMES=am;var z1=0,Ds=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=go(),this.name="",this.type="Material",this.blending=rr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yc&&(i.blendSrc=this.blendSrc),this.blendDst!==Zc&&(i.blendDst=this.blendDst),this.blendEquation!==Ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xi=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var un=new j,Lc=new Ht,D1=0,Kn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lc.fromBufferAttribute(this,e),Lc.applyMatrix3(t),this.setXY(e,Lc.x,Lc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$n(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wo(e,this.array)),e}setX(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wo(e,this.array)),e}setY(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wo(e,this.array)),e}setW(t,e){return this.normalized&&(e=$n(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),i=$n(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),i=$n(i,this.array),s=$n(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$n(e,this.array),i=$n(i,this.array),s=$n(s,this.array),r=$n(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ju&&(t.usage=this.usage),t}};var oa=class extends Kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var aa=class extends Kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Kn{constructor(t,e,i){super(new Float32Array(t),e,i)}},U1=0,mi=new Xe,Fu=new gn,Yr=new j,ri=new Hi,Zo=new Hi,Sn=new j,Ye=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?aa:oa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new we().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Fu.lookAt(t),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ri.min,Zo.min),ri.expandByPoint(Sn),Sn.addVectors(ri.max,Zo.max),ri.expandByPoint(Sn)):(ri.expandByPoint(Zo.min),ri.expandByPoint(Zo.max))}ri.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Sn.fromBufferAttribute(a,l),c&&(Yr.fromBufferAttribute(t,l),Sn.add(Yr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new j,c[D]=new j;let l=new j,u=new j,d=new j,g=new Ht,m=new Ht,x=new Ht,_=new j,p=new j;function f(D,T,b){l.fromBufferAttribute(i,D),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),g.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,b),u.sub(l),d.sub(l),m.sub(g),x.sub(g);let O=1/(m.x*x.y-x.x*m.y);isFinite(O)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(O),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(O),a[D].add(_),a[T].add(_),a[b].add(_),c[D].add(p),c[T].add(p),c[b].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,T=A.length;D<T;++D){let b=A[D],O=b.start,Y=b.count;for(let X=O,nt=O+Y;X<nt;X+=3)f(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new j,S=new j,k=new j,R=new j;function P(D){k.fromBufferAttribute(s,D),R.copy(k);let T=a[D];M.copy(T),M.sub(k.multiplyScalar(k.dot(T))).normalize(),S.crossVectors(R,T);let O=S.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,T=A.length;D<T;++D){let b=A[D],O=b.start,Y=b.count;for(let X=O,nt=O+Y;X<nt;X+=3)P(t.getX(X+0)),P(t.getX(X+1)),P(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,m=i.count;g<m;g++)i.setXYZ(g,0,0,0);let s=new j,r=new j,o=new j,a=new j,c=new j,l=new j,u=new j,d=new j;if(t)for(let g=0,m=t.count;g<m;g+=3){let x=t.getX(g+0),_=t.getX(g+1),p=t.getX(g+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let g=0,m=e.count;g<m;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(g+0,u.x,u.y,u.z),i.setXYZ(g+1,u.x,u.y,u.z),i.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,d=a.normalized,g=new l.constructor(c.length*u),m=0,x=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let f=0;f<u;f++)g[x++]=l[m++]}return new Kn(g,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let g=l[u],m=t(g,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,g=l.length;d<g;d++){let m=l[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let g=0,m=d.length;g<m;g++)u.push(d[g].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new Xe,nr=new el,zc=new zs,sp=new j,Dc=new j,Uc=new j,Nc=new j,Ou=new j,Fc=new j,rp=new j,Oc=new j,Ie=class extends gn{constructor(t=new Ye,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Ou.fromBufferAttribute(d,t),o?Fc.addScaledVector(Ou,u):Fc.addScaledVector(Ou.sub(e),u))}e.add(Fc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),zc.copy(i.boundingSphere),zc.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(zc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(zc,sp)===null||nr.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),nr.copy(t.ray).applyMatrix4(ip),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,g=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=g.length;x<_;x++){let p=g[x],f=o[p.materialIndex],A=Math.max(p.start,m.start),M=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=A,k=M;S<k;S+=3){let R=a.getX(S),P=a.getX(S+1),D=a.getX(S+2);s=Bc(this,f,t,i,l,u,d,R,P,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){let A=a.getX(p),M=a.getX(p+1),S=a.getX(p+2);s=Bc(this,o,t,i,l,u,d,A,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=g.length;x<_;x++){let p=g[x],f=o[p.materialIndex],A=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=A,k=M;S<k;S+=3){let R=S,P=S+1,D=S+2;s=Bc(this,f,t,i,l,u,d,R,P,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){let A=p,M=p+1,S=p+2;s=Bc(this,o,t,i,l,u,d,A,M,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function N1(n,t,e,i,s,r,o,a){let c;if(t.side===Wn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===cs,a),c===null)return null;Oc.copy(a),Oc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Oc);return l<e.near||l>e.far?null:{distance:l,point:Oc.clone(),object:n}}function Bc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Dc),n.getVertexPosition(c,Uc),n.getVertexPosition(l,Nc);let u=N1(n,t,e,i,Dc,Uc,Nc,rp);if(u){let d=new j;Is.getBarycoord(rp,Dc,Uc,Nc,d),s&&(u.uv=Is.getInterpolatedAttribute(s,a,c,l,d,new Ht)),r&&(u.uv1=Is.getInterpolatedAttribute(r,a,c,l,d,new Ht)),o&&(u.normal=Is.getInterpolatedAttribute(o,a,c,l,d,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:c,c:l,normal:new j,materialIndex:0};Is.getNormal(Dc,Uc,Nc,g.normal),u.face=g,u.barycoord=d}return u}var Us=class n extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],g=0,m=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(d,2));function x(_,p,f,A,M,S,k,R,P,D,T){let b=S/P,O=k/D,Y=S/2,X=k/2,nt=R/2,ct=P+1,it=D+1,_t=0,ot=0,St=new j;for(let Rt=0;Rt<it;Rt++){let Ot=Rt*O-X;for(let jt=0;jt<ct;jt++){let Qt=jt*b-Y;St[_]=Qt*A,St[p]=Ot*M,St[f]=nt,l.push(St.x,St.y,St.z),St[_]=0,St[p]=0,St[f]=R>0?1:-1,u.push(St.x,St.y,St.z),d.push(jt/P),d.push(1-Rt/D),_t+=1}}for(let Rt=0;Rt<D;Rt++)for(let Ot=0;Ot<P;Ot++){let jt=g+Ot+ct*Rt,Qt=g+Ot+ct*(Rt+1),ht=g+(Ot+1)+ct*(Rt+1),wt=g+(Ot+1)+ct*Rt;c.push(jt,Qt,wt),c.push(Qt,ht,wt),ot+=6}a.addGroup(m,ot,T),m+=ot,g+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function F1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Mf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var cm={clone:gr,merge:Un},O1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=F1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ca=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new j,op=new Ht,ap=new Ht,An=class extends ca{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,op,ap),e.subVectors(ap,op)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zr=-90,Jr=1,nl=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(Zr,Jr,t,e);s.layers=this.layers,this.add(s);let r=new An(Zr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new An(Zr,Jr,t,e);o.layers=this.layers,this.add(o);let a=new An(Zr,Jr,t,e);a.layers=this.layers,this.add(a);let c=new An(Zr,Jr,t,e);c.layers=this.layers,this.add(c);let l=new An(Zr,Jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=t.getRenderTarget(),g=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,g,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},la=class extends Dn{constructor(t=[],e=pr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},il=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new la(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:us});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Pi),new nl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},zn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k1={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),f=this._getHandJoint(l,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],g=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&g>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&g<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ha=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ua=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sl=class extends Dn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=jn,u=jn,d,g){super(null,o,a,c,l,u,s,r,d,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends Kn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new Xe,cp=new Xe,kc=[],lp=new Hi,V1=new Xe,Jo=new Ie,$o=new zs,io=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,V1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$r),lp.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$r),$o.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union($o)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(i),t.ray.intersectsSphere($o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),cp.multiplyMatrices(i,$r),Jo.matrixWorld=cp,Jo.raycast(t,kc);for(let o=0,a=kc.length;o<a;o++){let c=kc[o];c.instanceId=r,c.object=this,e.push(c)}kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(s*this.count),s,this.count,kl,Ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bu=new j,G1=new j,H1=new we,ki=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Bu.subVectors(i,e).cross(G1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||H1.getNormalMatrix(t),s=this.coplanarPoint(Bu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new zs,Vc=new j,so=class{constructor(t=new ki,e=new ki,i=new ki,s=new ki,r=new ki,o=new ki){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],g=s[7],m=s[8],x=s[9],_=s[10],p=s[11],f=s[12],A=s[13],M=s[14],S=s[15];if(i[0].setComponents(c-r,g-l,p-m,S-f).normalize(),i[1].setComponents(c+r,g+l,p+m,S+f).normalize(),i[2].setComponents(c+o,g+u,p+x,S+A).normalize(),i[3].setComponents(c-o,g-u,p-x,S-A).normalize(),i[4].setComponents(c-a,g-d,p-_,S-M).normalize(),e===Vi)i[5].setComponents(c+a,g+d,p+_,S+M).normalize();else if(e===ia)i[5].setComponents(a,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vc.x=s.normal.x>0?t.max.x:t.min.x,Vc.y=s.normal.y>0?t.max.y:t.min.y,Vc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gn=class extends Dn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends Dn{constructor(t,e,i=ks,s,r,o,a=jn,c=jn,l,u=Qr,d=1){if(u!==Qr&&u!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:d};super(g,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var pa=class n extends Ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new j,u=new Ht;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,g=3;d<=e;d++,g+=3){let m=i+d/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[g]/t+1)/2,u.y=(o[g+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hn=class n extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],g=[],m=[],x=0,_=[],p=i/2,f=0;A(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new fe(d,3)),this.setAttribute("normal",new fe(g,3)),this.setAttribute("uv",new fe(m,2));function A(){let S=new j,k=new j,R=0,P=(e-t)/i;for(let D=0;D<=r;D++){let T=[],b=D/r,O=b*(e-t)+t;for(let Y=0;Y<=s;Y++){let X=Y/s,nt=X*c+a,ct=Math.sin(nt),it=Math.cos(nt);k.x=O*ct,k.y=-b*i+p,k.z=O*it,d.push(k.x,k.y,k.z),S.set(ct,P,it).normalize(),g.push(S.x,S.y,S.z),m.push(X,1-b),T.push(x++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let b=_[T][D],O=_[T+1][D],Y=_[T+1][D+1],X=_[T][D+1];(t>0||T!==0)&&(u.push(b,O,X),R+=3),(e>0||T!==r-1)&&(u.push(O,Y,X),R+=3)}l.addGroup(f,R,0),f+=R}function M(S){let k=x,R=new Ht,P=new j,D=0,T=S===!0?t:e,b=S===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,p*b,0),g.push(0,b,0),m.push(.5,.5),x++;let O=x;for(let Y=0;Y<=s;Y++){let nt=Y/s*c+a,ct=Math.cos(nt),it=Math.sin(nt);P.x=T*it,P.y=p*b,P.z=T*ct,d.push(P.x,P.y,P.z),g.push(0,b,0),R.x=ct*.5+.5,R.y=it*.5*b+.5,m.push(R.x,R.y),x++}for(let Y=0;Y<s;Y++){let X=k+Y,nt=O+Y;S===!0?u.push(nt,nt+1,X):u.push(nt+1,nt,X),D+=3}l.addGroup(f,D,S===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rl=class n extends Ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let M=new j,S=new j,k=new j;for(let R=0;R<e.length;R+=3)m(e[R+0],M),m(e[R+1],S),m(e[R+2],k),c(M,S,k,A)}function c(A,M,S,k){let R=k+1,P=[];for(let D=0;D<=R;D++){P[D]=[];let T=A.clone().lerp(S,D/R),b=M.clone().lerp(S,D/R),O=R-D;for(let Y=0;Y<=O;Y++)Y===0&&D===R?P[D][Y]=T:P[D][Y]=T.clone().lerp(b,Y/O)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){let b=Math.floor(T/2);T%2===0?(g(P[D][b+1]),g(P[D+1][b]),g(P[D][b])):(g(P[D][b+1]),g(P[D+1][b+1]),g(P[D+1][b]))}}function l(A){let M=new j;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(A),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function u(){let A=new j;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let S=p(A)/2/Math.PI+.5,k=f(A)/Math.PI+.5;o.push(S,1-k)}x(),d()}function d(){for(let A=0;A<o.length;A+=6){let M=o[A+0],S=o[A+2],k=o[A+4],R=Math.max(M,S,k),P=Math.min(M,S,k);R>.9&&P<.1&&(M<.2&&(o[A+0]+=1),S<.2&&(o[A+2]+=1),k<.2&&(o[A+4]+=1))}}function g(A){r.push(A.x,A.y,A.z)}function m(A,M){let S=A*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function x(){let A=new j,M=new j,S=new j,k=new j,R=new Ht,P=new Ht,D=new Ht;for(let T=0,b=0;T<r.length;T+=9,b+=6){A.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),k.copy(A).add(M).add(S).divideScalar(3);let O=p(k);_(R,b+0,A,O),_(P,b+2,M,O),_(D,b+4,S,O)}}function _(A,M,S,k){k<0&&A.x===1&&(o[M]=A.x-1),S.x===0&&S.z===0&&(o[M]=k/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function f(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],g=i[s+1]-u,m=(o-u)/g;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ht:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new j,s=[],r=[],o=[],a=new j,c=new Xe;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new j)}r[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),g<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Re(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Re(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ro=class extends oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ht){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),g=c-this.aX,m=l-this.aY;c=g*u-m*d+this.aX,l=g*d+m*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends ro{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let g=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+d)+(c-a)/d;g*=u,m*=u,s(o,a,g,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Gc=new j,ku=new Sf,Vu=new Sf,Gu=new Sf,al=class extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new j){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Gc.subVectors(s[0],s[1]).add(s[0]),l=Gc);let d=s[a%r],g=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(g),m),p=Math.pow(g.distanceToSquared(u),m);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),ku.initNonuniformCatmullRom(l.x,d.x,g.x,u.x,x,_,p),Vu.initNonuniformCatmullRom(l.y,d.y,g.y,u.y,x,_,p),Gu.initNonuniformCatmullRom(l.z,d.z,g.z,u.z,x,_,p)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(l.x,d.x,g.x,u.x,this.tension),Vu.initCatmullRom(l.y,d.y,g.y,u.y,this.tension),Gu.initCatmullRom(l.z,d.z,g.z,u.z,this.tension));return i.set(ku.calc(c),Vu.calc(c),Gu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function W1(n,t){let e=1-n;return e*e*t}function X1(n,t){return 2*(1-n)*n*t}function q1(n,t){return n*n*t}function Qo(n,t,e,i){return W1(n,t)+X1(n,e)+q1(n,i)}function Y1(n,t){let e=1-n;return e*e*e*t}function Z1(n,t){let e=1-n;return 3*e*e*n*t}function J1(n,t){return 3*(1-n)*n*n*t}function $1(n,t){return n*n*n*t}function ta(n,t,e,i,s){return Y1(n,t)+Z1(n,e)+J1(n,i)+$1(n,s)}var ma=class extends oi{constructor(t=new Ht,e=new Ht,i=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ht){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends oi{constructor(t=new j,e=new j,i=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ta(t,s.x,r.x,o.x,a.x),ta(t,s.y,r.y,o.y,a.y),ta(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends oi{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends oi{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends oi{constructor(t=new Ht,e=new Ht,i=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ht){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends oi{constructor(t=new j,e=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new j){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Qo(t,s.x,r.x,o.x),Qo(t,s.y,r.y,o.y),Qo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(hp(a,c.x,l.x,u.x,d.x),hp(a,c.y,l.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},up=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:al,CubicBezierCurve:ma,CubicBezierCurve3:cl,EllipseCurve:ro,LineCurve:ga,LineCurve3:ll,QuadraticBezierCurve:xa,QuadraticBezierCurve3:hl,SplineCurve:_a}),ul=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new up[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new up[s.type]().fromJSON(s))}return this}},lr=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ga(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new xa(this.currentPoint.clone(),new Ht(t,e),new Ht(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ma(this.currentPoint.clone(),new Ht(t,e),new Ht(i,s),new Ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new _a(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ro(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oo=class extends lr{constructor(t){super(t),this.uuid=go(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new lr().fromJSON(s))}return this}};function K1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=lm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=ng(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,d=-1/0;for(let g=e;g<s;g+=e){let m=n[g],x=n[g+1];m<a&&(a=m),x<c&&(c=x),m>u&&(u=m),x>d&&(d=x)}l=Math.max(u-a,d-c),l=l!==0?32767/l:0}return va(r,o,e,a,c,l,0),o}function lm(n,t,e,i,s){let r;if(s===dg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=fp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=fp(o/i|0,n[o],n[o+1],r);return r&&ao(r,r.next)&&(Ma(r),r=r.next),r}function hr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ao(e,e.next)||je(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function va(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ag(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Q1(n,i,s,r):j1(n)){t.push(c.i,n.i,l.i),Ma(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=tg(hr(n),t),va(n,t,e,i,s,r,2)):o===2&&eg(n,t,e,i,s,r):va(hr(n),t,e,i,s,r,1);break}}}function j1(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),d=Math.min(a,c,l),g=Math.max(s,r,o),m=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=g&&x.y>=d&&x.y<=m&&jo(s,a,r,c,o,l,x.x,x.y)&&je(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Q1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,g=o.y,m=Math.min(a,c,l),x=Math.min(u,d,g),_=Math.max(a,c,l),p=Math.max(u,d,g),f=$u(m,x,t,e,i),A=$u(_,p,t,e,i),M=n.prevZ,S=n.nextZ;for(;M&&M.z>=f&&S&&S.z<=A;){if(M.x>=m&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&jo(a,u,c,d,l,g,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=m&&S.x<=_&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&jo(a,u,c,d,l,g,S.x,S.y)&&je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=f;){if(M.x>=m&&M.x<=_&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&jo(a,u,c,d,l,g,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=A;){if(S.x>=m&&S.x<=_&&S.y>=x&&S.y<=p&&S!==s&&S!==o&&jo(a,u,c,d,l,g,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function tg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ao(i,s)&&um(i,e,e.next,s)&&ya(i,s)&&ya(s,i)&&(t.push(i.i,e.i,s.i),Ma(e),Ma(e.next),e=n=s),e=e.next}while(e!==n);return hr(e)}function eg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hg(o,a)){let c=fm(o,a);o=hr(o,o.next),c=hr(c,c.next),va(o,t,e,i,s,r,0),va(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ng(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=lm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(lg(l))}s.sort(ig);for(let r=0;r<s.length;r++)e=sg(s[r],e);return e}function ig(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function sg(n,t){let e=rg(n,t);if(!e)return t;let i=fm(e,n);return hr(i,i.next),hr(e,e.next)}function rg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ao(n,e))return e;do{if(ao(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&hm(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);ya(e,n)&&(d<u||d===u&&(e.x>o.x||e.x===o.x&&og(o,e)))&&(o=e,u=d)}e=e.next}while(e!==a);return o}function og(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function ag(n,t,e,i){let s=n;do s.z===0&&(s.z=$u(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cg(s)}function cg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function $u(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function jo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&hm(n,t,e,i,s,r,o,a)}function hg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ug(n,t)&&(ya(n,t)&&ya(t,n)&&fg(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||ao(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ao(n,t){return n.x===t.x&&n.y===t.y}function um(n,t,e,i){let s=Wc(je(n,t,e)),r=Wc(je(n,t,i)),o=Wc(je(e,i,n)),a=Wc(je(e,i,t));return!!(s!==r&&o!==a||s===0&&Hc(n,e,t)||r===0&&Hc(n,i,t)||o===0&&Hc(e,n,i)||a===0&&Hc(e,t,i))}function Hc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Wc(n){return n>0?1:n<0?-1:0}function ug(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&um(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ya(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function fg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fm(n,t){let e=Ku(n.i,n.x,n.y),i=Ku(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function fp(n,t,e,i){let s=Ku(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ku(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ju=class{static triangulate(t,e,i=2){return K1(t,e,i)}},jr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];dp(t),pp(i,t);let o=t.length;e.forEach(dp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,pp(i,e[c]);let a=ju.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function dp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ns=class n extends rl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var _i=class n extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=t/a,g=e/c,m=[],x=[],_=[],p=[];for(let f=0;f<u;f++){let A=f*g-o;for(let M=0;M<l;M++){let S=M*d-r;x.push(S,-A,0),_.push(0,0,1),p.push(M/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<a;A++){let M=A+l*f,S=A+l*(f+1),k=A+1+l*(f+1),R=A+1+l*f;m.push(M,S,R),m.push(S,k,R)}this.setIndex(m),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Sa=class n extends Ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=t,g=(e-t)/s,m=new j,x=new Ht;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let f=r+p/i*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,u.push(x.x,x.y)}d+=g}for(let _=0;_<s;_++){let p=_*(i+1);for(let f=0;f<i;f++){let A=f+p,M=A,S=A+i+1,k=A+i+2,R=A+1;a.push(M,S,R),a.push(S,k,R)}}this.setIndex(a),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ba=class n extends Ye{constructor(t=new oo([new Ht(0,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function l(u){let d=s.length/3,g=u.extractPoints(e),m=g.shape,x=g.holes;jr.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=x.length;p<f;p++){let A=x[p];jr.isClockWise(A)===!0&&(x[p]=A.reverse())}let _=jr.triangulateShape(m,x);for(let p=0,f=x.length;p<f;p++){let A=x[p];m=m.concat(A)}for(let p=0,f=m.length;p<f;p++){let A=m[p];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let p=0,f=_.length;p<f;p++){let A=_[p],M=A[0]+d,S=A[1]+d,k=A[2]+d;i.push(M,S,k),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function pg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Wi=class n extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new j,g=new j,m=[],x=[],_=[],p=[];for(let f=0;f<=i;f++){let A=[],M=f/i,S=0;f===0&&o===0?S=.5/e:f===i&&c===Math.PI&&(S=-.5/e);for(let k=0;k<=e;k++){let R=k/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(d.x,d.y,d.z),g.copy(d).normalize(),_.push(g.x,g.y,g.z),p.push(R+S,1-M),A.push(l++)}u.push(A)}for(let f=0;f<i;f++)for(let A=0;A<e;A++){let M=u[f][A+1],S=u[f][A],k=u[f+1][A],R=u[f+1][A+1];(f!==0||o>0)&&m.push(M,S,R),(f!==i-1||c<Math.PI)&&m.push(S,k,R)}this.setIndex(m),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(_,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class n extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new j,d=new j,g=new j;for(let m=0;m<=i;m++)for(let x=0;x<=s;x++){let _=x/s*r,p=m/i*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(d,u).normalize(),c.push(g.x,g.y,g.z),l.push(x/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let x=1;x<=s;x++){let _=(s+1)*m+x-1,p=(s+1)*(m-1)+x-1,f=(s+1)*(m-1)+x,A=(s+1)*m+x;o.push(_,p,A),o.push(p,f,A)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ur=class extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fl=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-i;break;case Yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,c=2*i-e;break;case Yu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),_=x*x,p=_*x,f=-g*p+2*g*_-g*x,A=(1+g)*p+(-1.5-2*g)*_+(-.5+g)*x+1,M=(-1-m)*p+(1.5+m)*_+.5*x,S=m*p-m*_;for(let k=0;k!==a;++k)r[k]=f*o[u+k]+A*o[l+k]+M*o[c+k]+S*o[d+k];return r}},ml=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),d=1-u;for(let g=0;g!==a;++g)r[g]=o[l+g]*d+o[c+g]*u;return r}},gl=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xc(e,this.TimeBufferType),this.values=Xc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xc(t.times,Array),values:Xc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case $c:e=this.InterpolantFactoryMethodLinear;break;case qc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return qc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&mg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,g=d-i,m=d+i;for(let x=0;x!==i;++x){let _=e[d+x];if(_!==e[g+x]||_!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,g=o*i;for(let m=0;m!==i;++m)e[g+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=$c;var Fs=class extends ai{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ea;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="color";var _l=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};_l.prototype.ValueTypeName="number";var vl=class extends fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)hs.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ea=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ai{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ea;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="vector";var Qu={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ml=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,g=l.length;d<g;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}},dm=new Ml,co=class{constructor(t){this.manager=t!==void 0?t:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sl=class extends co{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=to("img");function c(){u(),Qu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(d){u(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Ta=class extends co{constructor(t){super(t)}load(t,e,i,s){let r=new Dn,o=new Sl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},dr=class extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Aa=class extends dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hu=new Xe,mp=new j,gp=new j,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new so,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(mp),gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gp),e.updateMatrixWorld(),Hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xp=new Xe,Ko=new j,Wu=new j,tf=class extends bl{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ko.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ko),Wu.copy(i.position),Wu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Wu),i.updateMatrixWorld(),s.makeTranslation(-Ko.x,-Ko.y,-Ko.z),xp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xp)}},Ca=class extends dr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ra=class extends ca{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ef=class extends bl{constructor(){super(new Ra(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new ef}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ia=class extends dr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var wl=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bf="\\[\\]\\.:\\/",gg=new RegExp("["+bf+"]","g"),wf="[^"+bf+"]",xg="[^"+bf.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",wf),vg=/(WCOD+)?/.source.replace("WCOD",xg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),Sg=new RegExp("^"+_g+vg+yg+Mg+"$"),bg=["material","materials","bones","map"],nf=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=Sg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=nf;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ly=new Float32Array(1);function Ef(n,t,e,i){let s=wg(i);switch(e){case df:return n*t;case kl:return n*t/s.components*s.byteLength;case Vl:return n*t/s.components*s.byteLength;case mf:return n*t*2/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case pf:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case Hl:return n*t*4/s.components*s.byteLength;case za:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Zl:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fa:case uh:case fh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gf:case dh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ph:case mh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(n){switch(n){case Di:case hf:return{byteLength:1,components:1};case uo:case uf:case fo:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case ks:case Fl:case Ui:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Eg(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,d=l.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:g,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((m,x)=>m.start-x.start);let g=0;for(let m=1;m<d.length;m++){let x=d[g],_=d[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++g,d[g]=_)}d.length=g+1;for(let m=0,x=d.length;m<x;m++){let _=d[m];n.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,wx=`struct PhysicalMaterial {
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
}`,Ex=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,G_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 color;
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
}`,i2=`uniform float rotation;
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
}`,s2=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Ig,alphatest_pars_fragment:Pg,aomap_fragment:Lg,aomap_pars_fragment:zg,batching_pars_vertex:Dg,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:Fg,bsdfs:Og,iridescence_fragment:Bg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Hg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:Jg,cube_uv_reflection_fragment:$g,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ox,envmap_pars_vertex:ax,envmap_physical_pars_fragment:_x,envmap_vertex:cx,fog_vertex:lx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:fx,gradientmap_pars_fragment:dx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:yx,lights_phong_fragment:Mx,lights_phong_pars_fragment:Sx,lights_physical_fragment:bx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ex,lights_fragment_maps:Tx,lights_fragment_end:Ax,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Px,map_fragment:Lx,map_pars_fragment:zx,map_particle_fragment:Dx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:kx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Gx,normal_fragment_begin:Hx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:jx,opaque_fragment:Qx,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:c_,shadowmap_vertex:l_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:f_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:x_,tonemapping_pars_fragment:__,transmission_fragment:v_,transmission_pars_fragment:y_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:b_,worldpos_vertex:w_,background_vert:E_,background_frag:T_,backgroundCube_vert:A_,backgroundCube_frag:C_,cube_vert:R_,cube_frag:I_,depth_vert:P_,depth_frag:L_,distanceRGBA_vert:z_,distanceRGBA_frag:D_,equirect_vert:U_,equirect_frag:N_,linedashed_vert:F_,linedashed_frag:O_,meshbasic_vert:B_,meshbasic_frag:k_,meshlambert_vert:V_,meshlambert_frag:G_,meshmatcap_vert:H_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:$_,meshtoon_vert:K_,meshtoon_frag:j_,points_vert:Q_,points_frag:t2,shadow_vert:e2,shadow_frag:n2,sprite_vert:i2,sprite_frag:s2},Bt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Yi={basic:{uniforms:Un([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Un([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Un([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Un([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Un([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new de(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Un([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Un([Bt.points,Bt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Un([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Un([Bt.common,Bt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Un([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Un([Bt.sprite,Bt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Un([Bt.common,Bt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Un([Bt.lights,Bt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Yi.physical={uniforms:Un([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var gh={r:0,b:0,g:0},xr=new Li,r2=new Xe;function o2(n,t,e,i,s,r,o){let a=new de(0),c=r===!0?0:1,l,u,d=null,g=0,m=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function _(M){let S=!1,k=x(M);k===null?f(a,c):k&&k.isColor&&(f(k,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,S){let k=x(S);k&&(k.isCubeTexture||k.mapping===Pa)?(u===void 0&&(u=new Ie(new Us(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:gr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xr.copy(S.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),u.material.uniforms.envMap.value=k,u.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r2.makeRotationFromEuler(xr)),u.material.toneMapped=Ne.getTransfer(k.colorSpace)!==Ge,(d!==k||g!==k.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=k,g=k.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):k&&k.isTexture&&(l===void 0&&(l=new Ie(new _i(2,2),new zi({name:"BackgroundMaterial",uniforms:gr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=k,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(k.colorSpace)!==Ge,k.matrixAutoUpdate===!0&&k.updateMatrix(),l.material.uniforms.uvTransform.value.copy(k.matrix),(d!==k||g!==k.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,d=k,g=k.version,m=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,S){M.getRGB(gh,Mf(n)),i.buffers.color.setClear(gh.r,gh.g,gh.b,S,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(a,c)},render:_,addToRenderList:p,dispose:A}}function a2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=g(null),r=s,o=!1;function a(b,O,Y,X,nt){let ct=!1,it=d(X,Y,O);r!==it&&(r=it,l(r.object)),ct=m(b,X,Y,nt),ct&&x(b,X,Y,nt),nt!==null&&t.update(nt,n.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,S(b,O,Y,X),nt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,O,Y){let X=Y.wireframe===!0,nt=i[b.id];nt===void 0&&(nt={},i[b.id]=nt);let ct=nt[O.id];ct===void 0&&(ct={},nt[O.id]=ct);let it=ct[X];return it===void 0&&(it=g(c()),ct[X]=it),it}function g(b){let O=[],Y=[],X=[];for(let nt=0;nt<e;nt++)O[nt]=0,Y[nt]=0,X[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:X,object:b,attributes:{},index:null}}function m(b,O,Y,X){let nt=r.attributes,ct=O.attributes,it=0,_t=Y.getAttributes();for(let ot in _t)if(_t[ot].location>=0){let Rt=nt[ot],Ot=ct[ot];if(Ot===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Ot=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Ot=b.instanceColor)),Rt===void 0||Rt.attribute!==Ot||Ot&&Rt.data!==Ot.data)return!0;it++}return r.attributesNum!==it||r.index!==X}function x(b,O,Y,X){let nt={},ct=O.attributes,it=0,_t=Y.getAttributes();for(let ot in _t)if(_t[ot].location>=0){let Rt=ct[ot];Rt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor));let Ot={};Ot.attribute=Rt,Rt&&Rt.data&&(Ot.data=Rt.data),nt[ot]=Ot,it++}r.attributes=nt,r.attributesNum=it,r.index=X}function _(){let b=r.newAttributes;for(let O=0,Y=b.length;O<Y;O++)b[O]=0}function p(b){f(b,0)}function f(b,O){let Y=r.newAttributes,X=r.enabledAttributes,nt=r.attributeDivisors;Y[b]=1,X[b]===0&&(n.enableVertexAttribArray(b),X[b]=1),nt[b]!==O&&(n.vertexAttribDivisor(b,O),nt[b]=O)}function A(){let b=r.newAttributes,O=r.enabledAttributes;for(let Y=0,X=O.length;Y<X;Y++)O[Y]!==b[Y]&&(n.disableVertexAttribArray(Y),O[Y]=0)}function M(b,O,Y,X,nt,ct,it){it===!0?n.vertexAttribIPointer(b,O,Y,nt,ct):n.vertexAttribPointer(b,O,Y,X,nt,ct)}function S(b,O,Y,X){_();let nt=X.attributes,ct=Y.getAttributes(),it=O.defaultAttributeValues;for(let _t in ct){let ot=ct[_t];if(ot.location>=0){let St=nt[_t];if(St===void 0&&(_t==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),_t==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),St!==void 0){let Rt=St.normalized,Ot=St.itemSize,jt=t.get(St);if(jt===void 0)continue;let Qt=jt.buffer,ht=jt.type,wt=jt.bytesPerElement,Yt=ht===n.INT||ht===n.UNSIGNED_INT||St.gpuType===Fl;if(St.isInterleavedBufferAttribute){let Ut=St.data,Wt=Ut.stride,ne=St.offset;if(Ut.isInstancedInterleavedBuffer){for(let te=0;te<ot.locationSize;te++)f(ot.location+te,Ut.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let te=0;te<ot.locationSize;te++)p(ot.location+te);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let te=0;te<ot.locationSize;te++)M(ot.location+te,Ot/ot.locationSize,ht,Rt,Wt*wt,(ne+Ot/ot.locationSize*te)*wt,Yt)}else{if(St.isInstancedBufferAttribute){for(let Ut=0;Ut<ot.locationSize;Ut++)f(ot.location+Ut,St.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Ut=0;Ut<ot.locationSize;Ut++)p(ot.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Ut=0;Ut<ot.locationSize;Ut++)M(ot.location+Ut,Ot/ot.locationSize,ht,Rt,Ot*wt,Ot/ot.locationSize*Ut*wt,Yt)}}else if(it!==void 0){let Rt=it[_t];if(Rt!==void 0)switch(Rt.length){case 2:n.vertexAttrib2fv(ot.location,Rt);break;case 3:n.vertexAttrib3fv(ot.location,Rt);break;case 4:n.vertexAttrib4fv(ot.location,Rt);break;default:n.vertexAttrib1fv(ot.location,Rt)}}}}A()}function k(){D();for(let b in i){let O=i[b];for(let Y in O){let X=O[Y];for(let nt in X)u(X[nt].object),delete X[nt];delete O[Y]}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let O=i[b.id];for(let Y in O){let X=O[Y];for(let nt in X)u(X[nt].object),delete X[nt];delete O[Y]}delete i[b.id]}function P(b){for(let O in i){let Y=i[O];if(Y[b.id]===void 0)continue;let X=Y[b.id];for(let nt in X)u(X[nt].object),delete X[nt];delete Y[b.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:k,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:p,disableUnusedAttributes:A}}function c2(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),e.update(u,i,d))}function a(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];e.update(m,i,1)}function c(l,u,d,g){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],g[x]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,g,0,d);let x=0;for(let _=0;_<d;_++)x+=u[_]*g[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function l2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==vi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Di&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ui&&!D)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:g,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:S,vertexTextures:k,maxSamples:R}}function h2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ki,a=new we,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let m=d.length!==0||g||i!==0||s;return s=g,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,g){e=u(d,g,0)},this.setState=function(d,g,m){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let A=r?0:i,M=A*4,S=f.clippingState||null;c.value=S,S=u(x,g,M,m);for(let k=0;k!==M;++k)S[k]=e[k];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,g,m,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let f=m+_*4,A=g.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<f)&&(p=new Float32Array(f));for(let M=0,S=m;M!==_;++M,S+=4)o.copy(d[M]).applyMatrix4(A,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function u2(n){let t=new WeakMap;function e(o,a){return a===ho?o.mapping=pr:a===Ul&&(o.mapping=mr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ho||a===Ul)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new il(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _o=4,pm=[.125,.215,.35,.446,.526,.582],yr=20,Tf=new Ra,mm=new de,Af=null,Cf=0,Rf=0,If=!1,vr=(1+Math.sqrt(5))/2,xo=1/vr,gm=[new j(-vr,xo,0),new j(vr,xo,0),new j(-xo,0,vr),new j(xo,0,vr),new j(0,vr,-xo),new j(0,vr,xo),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],f2=new j,vh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=f2}=r;Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Af,Cf,Rf),this._renderer.xr.enabled=If,t.scissorTest=!1,xh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Af=this._renderer.getRenderTarget(),Cf=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pi,minFilter:Pi,generateMipmaps:!1,type:fo,format:vi,colorSpace:ar,depthBuffer:!1},s=xm(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xm(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d2(r)),this._blurMaterial=p2(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Tf)}_sceneToCubeUV(t,e,i,s,r){let c=new An(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,g=d.autoClear,m=d.toneMapping;d.getClearColor(mm),d.toneMapping=fs,d.autoClear=!1;let x=new xi({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),_=new Ie(new Us,x),p=!1,f=t.background;f?f.isColor&&(x.color.copy(f),t.background=null,p=!0):(x.color.copy(mm),p=!0);for(let A=0;A<6;A++){let M=A%3;M===0?(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[A],r.y,r.z)):M===1?(c.up.set(0,0,l[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[A],r.z)):(c.up.set(0,l[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[A]));let S=this._cubeSize;xh(s,M*S,A>2?S:0,S,S),d.setRenderTarget(s),p&&d.render(_,c),d.render(t,c)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=m,d.autoClear=g,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_m());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Tf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gm[(s-r-1)%gm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ie(this._lodPlanes[s],l),g=l.uniforms,m=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*yr-1),_=r/x,p=isFinite(r)?1+Math.floor(u*_):yr;p>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yr}`);let f=[],A=0;for(let P=0;P<yr;++P){let D=P/_,T=Math.exp(-D*D/2);f.push(T),P===0?A+=T:P<p&&(A+=2*T)}for(let P=0;P<f.length;P++)f[P]=f[P]/A;g.envMap.value=t.texture,g.samples.value=p,g.weights.value=f,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:M}=this;g.dTheta.value=x,g.mipInt.value=M-i;let S=this._sizeLods[s],k=3*S*(s>M-_o?s-M+_o:0),R=4*(this._cubeSize-S);xh(e,k,R,3*S,2*S),c.setRenderTarget(e),c.render(d,Tf)}};function d2(n){let t=[],e=[],i=[],s=n,r=n-_o+1+pm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-_o?c=pm[o-n+_o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,g=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,x=6,_=3,p=2,f=1,A=new Float32Array(_*x*m),M=new Float32Array(p*x*m),S=new Float32Array(f*x*m);for(let R=0;R<m;R++){let P=R%3*2/3-1,D=R>2?0:-1,T=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];A.set(T,_*x*R),M.set(g,p*x*R);let b=[R,R,R,R,R,R];S.set(b,f*x*R)}let k=new Ye;k.setAttribute("position",new Kn(A,_)),k.setAttribute("uv",new Kn(M,p)),k.setAttribute("faceIndex",new Kn(S,f)),t.push(k),s>_o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xm(n,t,e){let i=new Gi(n,t,e);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function p2(n,t,e){let i=new Float32Array(yr),s=new j(0,1,0);return new zi({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kf(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function _m(){return new zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kf(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function vm(){return new zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function kf(){return`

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
	`}function m2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ho||c===Ul,u=c===pr||c===mr;if(l||u){let d=t.get(a),g=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new vh(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new vh(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function g2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function x2(n,t,e,i){let s={},r=new WeakMap;function o(d){let g=d.target;g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id];let m=r.get(g);m&&(t.remove(m),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(d,g){return s[g.id]===!0||(g.addEventListener("dispose",o),s[g.id]=!0,e.memory.geometries++),g}function c(d){let g=d.attributes;for(let m in g)t.update(g[m],n.ARRAY_BUFFER)}function l(d){let g=[],m=d.index,x=d.attributes.position,_=0;if(m!==null){let A=m.array;_=m.version;for(let M=0,S=A.length;M<S;M+=3){let k=A[M+0],R=A[M+1],P=A[M+2];g.push(k,R,R,P,P,k)}}else if(x!==void 0){let A=x.array;_=x.version;for(let M=0,S=A.length/3-1;M<S;M+=3){let k=M+0,R=M+1,P=M+2;g.push(k,R,R,P,P,k)}}else return;let p=new(yf(g)?aa:oa)(g,1);p.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,p)}function u(d){let g=r.get(d);if(g){let m=d.index;m!==null&&g.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function _2(n,t,e){let i;function s(g){i=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function c(g,m){n.drawElements(i,m,r,g*o),e.update(m,i,1)}function l(g,m,x){x!==0&&(n.drawElementsInstanced(i,m,r,g*o,x),e.update(m,i,x))}function u(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,g,0,x);let p=0;for(let f=0;f<x;f++)p+=m[f];e.update(p,i,1)}function d(g,m,x,_){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<g.length;f++)l(g[f]/o,m[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,g,0,_,0,x);let f=0;for(let A=0;A<x;A++)f+=m[A]*_[A];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function v2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function y2(n,t,e){let i=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,g=i.get(a);if(g===void 0||g.count!==d){let T=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",T)};g!==void 0&&g.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;m===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let S=a.attributes.position.count*M,k=1;S>t.maxTextureSize&&(k=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*k*4*d),P=new sa(R,S,k,d);P.type=Ui,P.needsUpdate=!0;let D=M*4;for(let b=0;b<d;b++){let O=p[b],Y=f[b],X=A[b],nt=S*k*4*b;for(let ct=0;ct<O.count;ct++){let it=ct*D;m===!0&&(s.fromBufferAttribute(O,ct),R[nt+it+0]=s.x,R[nt+it+1]=s.y,R[nt+it+2]=s.z,R[nt+it+3]=0),x===!0&&(s.fromBufferAttribute(Y,ct),R[nt+it+4]=s.x,R[nt+it+5]=s.y,R[nt+it+6]=s.z,R[nt+it+7]=0),_===!0&&(s.fromBufferAttribute(X,ct),R[nt+it+8]=s.x,R[nt+it+9]=s.y,R[nt+it+10]=s.z,R[nt+it+11]=X.itemSize===4?s.w:1)}}g={count:d,texture:P,size:new Ht(S,k)},i.set(a,g),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:r}}function M2(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let g=c.skeleton;s.get(g)!==l&&(g.update(),s.set(g,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Om=new Dn,ym=new da(1,1),Bm=new sa,km=new tl,Vm=new la,Mm=[],Sm=[],bm=new Float32Array(16),wm=new Float32Array(9),Em=new Float32Array(4);function yo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function xn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mh(n,t){let e=Sm[t];e===void 0&&(e=new Int32Array(t),Sm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function S2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function b2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function T2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;Em.set(i),n.uniformMatrix2fv(this.addr,!1,Em),_n(e,i)}}function A2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;wm.set(i),n.uniformMatrix3fv(this.addr,!1,wm),_n(e,i)}}function C2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(xn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(xn(e,i))return;bm.set(i),n.uniformMatrix4fv(this.addr,!1,bm),_n(e,i)}}function R2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function I2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function P2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function L2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function z2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function D2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function U2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function N2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function F2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ym.compareFunction=_f,r=ym):r=Om,e.setTexture2D(t||r,s)}function O2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||km,s)}function B2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vm,s)}function k2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bm,s)}function V2(n){switch(n){case 5126:return S2;case 35664:return b2;case 35665:return w2;case 35666:return E2;case 35674:return T2;case 35675:return A2;case 35676:return C2;case 5124:case 35670:return R2;case 35667:case 35671:return I2;case 35668:case 35672:return P2;case 35669:case 35673:return L2;case 5125:return z2;case 36294:return D2;case 36295:return U2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return B2;case 36289:case 36303:case 36311:case 36292:return k2}}function G2(n,t){n.uniform1fv(this.addr,t)}function H2(n,t){let e=yo(t,this.size,2);n.uniform2fv(this.addr,e)}function W2(n,t){let e=yo(t,this.size,3);n.uniform3fv(this.addr,e)}function X2(n,t){let e=yo(t,this.size,4);n.uniform4fv(this.addr,e)}function q2(n,t){let e=yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Y2(n,t){let e=yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Z2(n,t){let e=yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function J2(n,t){n.uniform1iv(this.addr,t)}function $2(n,t){n.uniform2iv(this.addr,t)}function K2(n,t){n.uniform3iv(this.addr,t)}function j2(n,t){n.uniform4iv(this.addr,t)}function Q2(n,t){n.uniform1uiv(this.addr,t)}function tv(n,t){n.uniform2uiv(this.addr,t)}function ev(n,t){n.uniform3uiv(this.addr,t)}function nv(n,t){n.uniform4uiv(this.addr,t)}function iv(n,t,e){let i=this.cache,s=t.length,r=Mh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Om,r[o])}function sv(n,t,e){let i=this.cache,s=t.length,r=Mh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||km,r[o])}function rv(n,t,e){let i=this.cache,s=t.length,r=Mh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vm,r[o])}function ov(n,t,e){let i=this.cache,s=t.length,r=Mh(e,s);xn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bm,r[o])}function av(n){switch(n){case 5126:return G2;case 35664:return H2;case 35665:return W2;case 35666:return X2;case 35674:return q2;case 35675:return Y2;case 35676:return Z2;case 5124:case 35670:return J2;case 35667:case 35671:return $2;case 35668:case 35672:return K2;case 35669:case 35673:return j2;case 5125:return Q2;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}var Lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V2(e.type)}},zf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=av(e.type)}},Df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function Tm(n,t){n.seq.push(t),n.map[t.id]=t}function cv(n,t,e){let i=n.name,s=i.length;for(Pf.lastIndex=0;;){let r=Pf.exec(i),o=Pf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Tm(e,l===void 0?new Lf(a,n,t):new zf(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Df(a),Tm(e,d)),e=d}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Am(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var lv=37297,hv=0;function uv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Cm=new we;function fv(n){Ne._getMatrix(Cm,Ne.workingColorSpace,n);let t=`mat3( ${Cm.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+uv(n.getShaderSource(t),o)}else return s}function dv(n,t){let e=fv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pv(n,t){let e;switch(t){case kp:e="Linear";break;case Vp:e="Reinhard";break;case Gp:e="Cineon";break;case Dl:e="ACESFilmic";break;case Wp:e="AgX";break;case Xp:e="Neutral";break;case Hp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _h=new j;function mv(){Ne.getLuminanceCoefficients(_h);let n=_h.x.toFixed(4),t=_h.y.toFixed(4),e=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function xv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _v(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Oa(n){return n!==""}function Im(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(n){return n.replace(vv,Mv)}var yv=new Map;function Mv(n,t){let e=Te[t];if(e===void 0){let i=yv.get(t);if(i!==void 0)e=Te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Uf(e)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(n){return n.replace(Sv,bv)}function bv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function wv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ev(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Av(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case cf:t="ENVMAP_BLENDING_MULTIPLY";break;case Op:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function Cv(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Rv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=wv(e),l=Ev(e),u=Tv(e),d=Av(e),g=Cv(e),m=gv(e),x=xv(r),_=s.createProgram(),p,f,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Oa).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Oa).join(`
`),f.length>0&&(f+=`
`)):(p=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),f=[zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?Te.tonemapping_pars_fragment:"",e.toneMapping!==fs?pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,dv("linearToOutputTexel",e.outputColorSpace),mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),o=Uf(o),o=Im(o,e),o=Pm(o,e),a=Uf(a),a=Im(a,e),a=Pm(a,e),o=Lm(o),a=Lm(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=A+p+o,S=A+f+a,k=Am(s,s.VERTEX_SHADER,M),R=Am(s,s.FRAGMENT_SHADER,S);s.attachShader(_,k),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(O){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(_).trim(),X=s.getShaderInfoLog(k).trim(),nt=s.getShaderInfoLog(R).trim(),ct=!0,it=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ct=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,k,R);else{let _t=Rm(s,k,"vertex"),ot=Rm(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Y+`
`+_t+`
`+ot)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||nt==="")&&(it=!1);it&&(O.diagnostics={runnable:ct,programLog:Y,vertexShader:{log:X,prefix:p},fragmentShader:{log:nt,prefix:f}})}s.deleteShader(k),s.deleteShader(R),D=new vo(s,_),T=_v(s,_)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,lv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=k,this.fragmentShader=R,this}var Iv=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ff(t),e.set(t,i)),i}},Ff=class{constructor(t){this.id=Iv++,this.code=t,this.usedTimes=0}};function Pv(n,t,e,i,s,r,o){let a=new ra,c=new Nf,l=new Set,u=[],d=s.logarithmicDepthBuffer,g=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function p(T,b,O,Y,X){let nt=Y.fog,ct=X.geometry,it=T.isMeshStandardMaterial?Y.environment:null,_t=(T.isMeshStandardMaterial?e:t).get(T.envMap||it),ot=_t&&_t.mapping===Pa?_t.image.height:null,St=x[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Rt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ot=Rt!==void 0?Rt.length:0,jt=0;ct.morphAttributes.position!==void 0&&(jt=1),ct.morphAttributes.normal!==void 0&&(jt=2),ct.morphAttributes.color!==void 0&&(jt=3);let Qt,ht,wt,Yt;if(St){let me=Yi[St];Qt=me.vertexShader,ht=me.fragmentShader}else Qt=T.vertexShader,ht=T.fragmentShader,c.update(T),wt=c.getVertexShaderID(T),Yt=c.getFragmentShaderID(T);let Ut=n.getRenderTarget(),Wt=n.state.buffers.depth.getReversed(),ne=X.isInstancedMesh===!0,te=X.isBatchedMesh===!0,Ee=!!T.map,Pe=!!T.matcap,ye=!!_t,$=!!T.aoMap,re=!!T.lightMap,Le=!!T.bumpMap,Ae=!!T.normalMap,Zt=!!T.displacementMap,pe=!!T.emissiveMap,ee=!!T.metalnessMap,xe=!!T.roughnessMap,be=T.anisotropy>0,G=T.clearcoat>0,E=T.dispersion>0,rt=T.iridescence>0,vt=T.sheen>0,bt=T.transmission>0,pt=be&&!!T.anisotropyMap,Jt=G&&!!T.clearcoatMap,zt=G&&!!T.clearcoatNormalMap,Xt=G&&!!T.clearcoatRoughnessMap,Kt=rt&&!!T.iridescenceMap,Et=rt&&!!T.iridescenceThicknessMap,Gt=vt&&!!T.sheenColorMap,ie=vt&&!!T.sheenRoughnessMap,oe=!!T.specularMap,Mt=!!T.specularColorMap,J=!!T.specularIntensityMap,Z=bt&&!!T.transmissionMap,Nt=bt&&!!T.thicknessMap,ft=!!T.gradientMap,qt=!!T.alphaMap,At=T.alphaTest>0,xt=!!T.alphaHash,kt=!!T.extensions,ae=fs;T.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Me={shaderID:St,shaderType:T.type,shaderName:T.name,vertexShader:Qt,fragmentShader:ht,defines:T.defines,customVertexShaderID:wt,customFragmentShaderID:Yt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:te,batchingColor:te&&X._colorsTexture!==null,instancing:ne,instancingColor:ne&&X.instanceColor!==null,instancingMorph:ne&&X.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ar,alphaToCoverage:!!T.alphaToCoverage,map:Ee,matcap:Pe,envMap:ye,envMapMode:ye&&_t.mapping,envMapCubeUVHeight:ot,aoMap:$,lightMap:re,bumpMap:Le,normalMap:Ae,displacementMap:g&&Zt,emissiveMap:pe,normalMapObjectSpace:Ae&&T.normalMapType===Jp,normalMapTangentSpace:Ae&&T.normalMapType===xf,metalnessMap:ee,roughnessMap:xe,anisotropy:be,anisotropyMap:pt,clearcoat:G,clearcoatMap:Jt,clearcoatNormalMap:zt,clearcoatRoughnessMap:Xt,dispersion:E,iridescence:rt,iridescenceMap:Kt,iridescenceThicknessMap:Et,sheen:vt,sheenColorMap:Gt,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:Mt,specularIntensityMap:J,transmission:bt,transmissionMap:Z,thicknessMap:Nt,gradientMap:ft,opaque:T.transparent===!1&&T.blending===rr&&T.alphaToCoverage===!1,alphaMap:qt,alphaTest:At,alphaHash:xt,combine:T.combine,mapUv:Ee&&_(T.map.channel),aoMapUv:$&&_(T.aoMap.channel),lightMapUv:re&&_(T.lightMap.channel),bumpMapUv:Le&&_(T.bumpMap.channel),normalMapUv:Ae&&_(T.normalMap.channel),displacementMapUv:Zt&&_(T.displacementMap.channel),emissiveMapUv:pe&&_(T.emissiveMap.channel),metalnessMapUv:ee&&_(T.metalnessMap.channel),roughnessMapUv:xe&&_(T.roughnessMap.channel),anisotropyMapUv:pt&&_(T.anisotropyMap.channel),clearcoatMapUv:Jt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:zt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ie&&_(T.sheenRoughnessMap.channel),specularMapUv:oe&&_(T.specularMap.channel),specularColorMapUv:Mt&&_(T.specularColorMap.channel),specularIntensityMapUv:J&&_(T.specularIntensityMap.channel),transmissionMapUv:Z&&_(T.transmissionMap.channel),thicknessMapUv:Nt&&_(T.thicknessMap.channel),alphaMapUv:qt&&_(T.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Ae||be),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ct.attributes.uv&&(Ee||qt),fog:!!nt,useFog:T.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Wt,skinning:X.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:jt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ee&&T.map.isVideoTexture===!0&&Ne.getTransfer(T.map.colorSpace)===Ge,decodeVideoTextureEmissive:pe&&T.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(T.emissiveMap.colorSpace)===Ge,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===an,flipSided:T.side===Wn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:kt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&T.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function f(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let O in T.defines)b.push(O),b.push(T.defines[O]);return T.isRawShaderMaterial===!1&&(A(b,T),M(b,T),b.push(n.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function A(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function M(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let b=x[T.type],O;if(b){let Y=Yi[b];O=cm.clone(Y.uniforms)}else O=T.uniforms;return O}function k(T,b){let O;for(let Y=0,X=u.length;Y<X;Y++){let nt=u[Y];if(nt.cacheKey===b){O=nt,++O.usedTimes;break}}return O===void 0&&(O=new Rv(n,b,T,r),u.push(O)),O}function R(T){if(--T.usedTimes===0){let b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function P(T){c.remove(T)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:k,releaseProgram:R,releaseShaderCache:P,programs:u,dispose:D}}function Lv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Dm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Um(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,g,m,x,_,p){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:g,material:m,groupOrder:x,renderOrder:d.renderOrder,z:_,group:p},n[t]=f):(f.id=d.id,f.object=d,f.geometry=g,f.material=m,f.groupOrder=x,f.renderOrder=d.renderOrder,f.z=_,f.group=p),t++,f}function a(d,g,m,x,_,p){let f=o(d,g,m,x,_,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function c(d,g,m,x,_,p){let f=o(d,g,m,x,_,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,g){e.length>1&&e.sort(d||zv),i.length>1&&i.sort(g||Dm),s.length>1&&s.sort(g||Dm)}function u(){for(let d=t,g=n.length;d<g;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Dv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Um,n.set(i,[o])):s>=r.length?(o=new Um,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Uv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new de};break;case"SpotLight":e={position:new j,direction:new j,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function Nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fv=0;function Ov(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Bv(n){let t=new Uv,e=Nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new j);let s=new j,r=new Xe,o=new Xe;function a(l){let u=0,d=0,g=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let m=0,x=0,_=0,p=0,f=0,A=0,M=0,S=0,k=0,R=0,P=0;l.sort(Ov);for(let T=0,b=l.length;T<b;T++){let O=l[T],Y=O.color,X=O.intensity,nt=O.distance,ct=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=Y.r*X,d+=Y.g*X,g+=Y.b*X;else if(O.isLightProbe){for(let it=0;it<9;it++)i.probe[it].addScaledVector(O.sh.coefficients[it],X);P++}else if(O.isDirectionalLight){let it=t.get(O);if(it.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let _t=O.shadow,ot=e.get(O);ot.shadowIntensity=_t.intensity,ot.shadowBias=_t.bias,ot.shadowNormalBias=_t.normalBias,ot.shadowRadius=_t.radius,ot.shadowMapSize=_t.mapSize,i.directionalShadow[m]=ot,i.directionalShadowMap[m]=ct,i.directionalShadowMatrix[m]=O.shadow.matrix,A++}i.directional[m]=it,m++}else if(O.isSpotLight){let it=t.get(O);it.position.setFromMatrixPosition(O.matrixWorld),it.color.copy(Y).multiplyScalar(X),it.distance=nt,it.coneCos=Math.cos(O.angle),it.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),it.decay=O.decay,i.spot[_]=it;let _t=O.shadow;if(O.map&&(i.spotLightMap[k]=O.map,k++,_t.updateMatrices(O),O.castShadow&&R++),i.spotLightMatrix[_]=_t.matrix,O.castShadow){let ot=e.get(O);ot.shadowIntensity=_t.intensity,ot.shadowBias=_t.bias,ot.shadowNormalBias=_t.normalBias,ot.shadowRadius=_t.radius,ot.shadowMapSize=_t.mapSize,i.spotShadow[_]=ot,i.spotShadowMap[_]=ct,S++}_++}else if(O.isRectAreaLight){let it=t.get(O);it.color.copy(Y).multiplyScalar(X),it.halfWidth.set(O.width*.5,0,0),it.halfHeight.set(0,O.height*.5,0),i.rectArea[p]=it,p++}else if(O.isPointLight){let it=t.get(O);if(it.color.copy(O.color).multiplyScalar(O.intensity),it.distance=O.distance,it.decay=O.decay,O.castShadow){let _t=O.shadow,ot=e.get(O);ot.shadowIntensity=_t.intensity,ot.shadowBias=_t.bias,ot.shadowNormalBias=_t.normalBias,ot.shadowRadius=_t.radius,ot.shadowMapSize=_t.mapSize,ot.shadowCameraNear=_t.camera.near,ot.shadowCameraFar=_t.camera.far,i.pointShadow[x]=ot,i.pointShadowMap[x]=ct,i.pointShadowMatrix[x]=O.shadow.matrix,M++}i.point[x]=it,x++}else if(O.isHemisphereLight){let it=t.get(O);it.skyColor.copy(O.color).multiplyScalar(X),it.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[f]=it,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=g;let D=i.hash;(D.directionalLength!==m||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==p||D.hemiLength!==f||D.numDirectionalShadows!==A||D.numPointShadows!==M||D.numSpotShadows!==S||D.numSpotMaps!==k||D.numLightProbes!==P)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=S+k-R,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=P,D.directionalLength=m,D.pointLength=x,D.spotLength=_,D.rectAreaLength=p,D.hemiLength=f,D.numDirectionalShadows=A,D.numPointShadows=M,D.numSpotShadows=S,D.numSpotMaps=k,D.numLightProbes=P,i.version=Fv++)}function c(l,u){let d=0,g=0,m=0,x=0,_=0,p=u.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let M=l[f];if(M.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(M.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=i.point[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),g++}else if(M.isHemisphereLight){let S=i.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:i}}function Nm(n){let t=new Bv(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function kv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nm(n),t.set(s,[a])):r>=o.length?(a=new Nm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`;function Hv(n,t,e){let i=new so,s=new Ht,r=new Ht,o=new Ve,a=new fl({depthPacking:Zp}),c=new dl,l={},u=e.maxTextureSize,d={[cs]:Wn,[Wn]:cs,[an]:an},g=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Vv,fragmentShader:Gv}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ie(x,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rf;let f=this.type;this.render=function(R,P,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),b=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(us),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=f!==Xi&&this.type===Xi,nt=f===Xi&&this.type!==Xi;for(let ct=0,it=R.length;ct<it;ct++){let _t=R[ct],ot=_t.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let St=ot.getFrameExtents();if(s.multiply(St),r.copy(ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/St.x),s.x=r.x*St.x,ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/St.y),s.y=r.y*St.y,ot.mapSize.y=r.y)),ot.map===null||X===!0||nt===!0){let Ot=this.type!==Xi?{minFilter:jn,magFilter:jn}:{};ot.map!==null&&ot.map.dispose(),ot.map=new Gi(s.x,s.y,Ot),ot.map.texture.name=_t.name+".shadowMap",ot.camera.updateProjectionMatrix()}n.setRenderTarget(ot.map),n.clear();let Rt=ot.getViewportCount();for(let Ot=0;Ot<Rt;Ot++){let jt=ot.getViewport(Ot);o.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),Y.viewport(o),ot.updateMatrices(_t,Ot),i=ot.getFrustum(),S(P,D,ot.camera,_t,this.type)}ot.isPointLightShadow!==!0&&this.type===Xi&&A(ot,D),ot.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(T,b,O)};function A(R,P){let D=t.update(_);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Gi(s.x,s.y)),g.uniforms.shadow_pass.value=R.map.texture,g.uniforms.resolution.value=R.mapSize,g.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(P,null,D,g,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(P,null,D,m,_,null)}function M(R,P,D,T){let b=null,O=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)b=O;else if(b=D.isPointLight===!0?c:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let Y=b.uuid,X=P.uuid,nt=l[Y];nt===void 0&&(nt={},l[Y]=nt);let ct=nt[X];ct===void 0&&(ct=b.clone(),nt[X]=ct,P.addEventListener("dispose",k)),b=ct}if(b.visible=P.visible,b.wireframe=P.wireframe,T===Xi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:d[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Y=n.properties.get(b);Y.light=D}return b}function S(R,P,D,T,b){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Xi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let X=t.update(R),nt=R.material;if(Array.isArray(nt)){let ct=X.groups;for(let it=0,_t=ct.length;it<_t;it++){let ot=ct[it],St=nt[ot.materialIndex];if(St&&St.visible){let Rt=M(R,St,T,b);R.onBeforeShadow(n,R,P,D,X,Rt,ot),n.renderBufferDirect(D,null,X,Rt,R,ot),R.onAfterShadow(n,R,P,D,X,Rt,ot)}}}else if(nt.visible){let ct=M(R,nt,T,b);R.onBeforeShadow(n,R,P,D,X,ct,null),n.renderBufferDirect(D,null,X,ct,R,null),R.onAfterShadow(n,R,P,D,X,ct,null)}}let Y=R.children;for(let X=0,nt=Y.length;X<nt;X++)S(Y[X],P,D,T,b)}function k(R){R.target.removeEventListener("dispose",k);for(let D in l){let T=l[D],b=R.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Wv={[Al]:Cl,[Rl]:Ll,[Il]:zl,[or]:Pl,[Cl]:Al,[Ll]:Rl,[zl]:Il,[Pl]:or};function Xv(n,t){function e(){let Z=!1,Nt=new Ve,ft=null,qt=new Ve(0,0,0,0);return{setMask:function(At){ft!==At&&!Z&&(n.colorMask(At,At,At,At),ft=At)},setLocked:function(At){Z=At},setClear:function(At,xt,kt,ae,Me){Me===!0&&(At*=ae,xt*=ae,kt*=ae),Nt.set(At,xt,kt,ae),qt.equals(Nt)===!1&&(n.clearColor(At,xt,kt,ae),qt.copy(Nt))},reset:function(){Z=!1,ft=null,qt.set(-1,0,0,0)}}}function i(){let Z=!1,Nt=!1,ft=null,qt=null,At=null;return{setReversed:function(xt){if(Nt!==xt){let kt=t.get("EXT_clip_control");xt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Nt=xt;let ae=At;At=null,this.setClear(ae)}},getReversed:function(){return Nt},setTest:function(xt){xt?Ut(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(xt){ft!==xt&&!Z&&(n.depthMask(xt),ft=xt)},setFunc:function(xt){if(Nt&&(xt=Wv[xt]),qt!==xt){switch(xt){case Al:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=xt}},setLocked:function(xt){Z=xt},setClear:function(xt){At!==xt&&(Nt&&(xt=1-xt),n.clearDepth(xt),At=xt)},reset:function(){Z=!1,ft=null,qt=null,At=null,Nt=!1}}}function s(){let Z=!1,Nt=null,ft=null,qt=null,At=null,xt=null,kt=null,ae=null,Me=null;return{setTest:function(me){Z||(me?Ut(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(me){Nt!==me&&!Z&&(n.stencilMask(me),Nt=me)},setFunc:function(me,Rn,Mn){(ft!==me||qt!==Rn||At!==Mn)&&(n.stencilFunc(me,Rn,Mn),ft=me,qt=Rn,At=Mn)},setOp:function(me,Rn,Mn){(xt!==me||kt!==Rn||ae!==Mn)&&(n.stencilOp(me,Rn,Mn),xt=me,kt=Rn,ae=Mn)},setLocked:function(me){Z=me},setClear:function(me){Me!==me&&(n.clearStencil(me),Me=me)},reset:function(){Z=!1,Nt=null,ft=null,qt=null,At=null,xt=null,kt=null,ae=null,Me=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},g=new WeakMap,m=[],x=null,_=!1,p=null,f=null,A=null,M=null,S=null,k=null,R=null,P=new de(0,0,0),D=0,T=!1,b=null,O=null,Y=null,X=null,nt=null,ct=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,_t=0,ot=n.getParameter(n.VERSION);ot.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(ot)[1]),it=_t>=1):ot.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),it=_t>=2);let St=null,Rt={},Ot=n.getParameter(n.SCISSOR_BOX),jt=n.getParameter(n.VIEWPORT),Qt=new Ve().fromArray(Ot),ht=new Ve().fromArray(jt);function wt(Z,Nt,ft,qt){let At=new Uint8Array(4),xt=n.createTexture();n.bindTexture(Z,xt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<ft;kt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Nt,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Nt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return xt}let Yt={};Yt[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Yt[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Yt[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ut(n.DEPTH_TEST),o.setFunc(or),Le(!1),Ae(sf),Ut(n.CULL_FACE),$(us);function Ut(Z){u[Z]!==!0&&(n.enable(Z),u[Z]=!0)}function Wt(Z){u[Z]!==!1&&(n.disable(Z),u[Z]=!1)}function ne(Z,Nt){return d[Z]!==Nt?(n.bindFramebuffer(Z,Nt),d[Z]=Nt,Z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Nt),Z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Nt),!0):!1}function te(Z,Nt){let ft=m,qt=!1;if(Z){ft=g.get(Nt),ft===void 0&&(ft=[],g.set(Nt,ft));let At=Z.textures;if(ft.length!==At.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,kt=At.length;xt<kt;xt++)ft[xt]=n.COLOR_ATTACHMENT0+xt;ft.length=At.length,qt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,qt=!0);qt&&n.drawBuffers(ft)}function Ee(Z){return x!==Z?(n.useProgram(Z),x=Z,!0):!1}let Pe={[Ls]:n.FUNC_ADD,[Mp]:n.FUNC_SUBTRACT,[Sp]:n.FUNC_REVERSE_SUBTRACT};Pe[bp]=n.MIN,Pe[wp]=n.MAX;let ye={[Ep]:n.ZERO,[Tp]:n.ONE,[Ap]:n.SRC_COLOR,[Yc]:n.SRC_ALPHA,[zp]:n.SRC_ALPHA_SATURATE,[Pp]:n.DST_COLOR,[Rp]:n.DST_ALPHA,[Cp]:n.ONE_MINUS_SRC_COLOR,[Zc]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Ip]:n.ONE_MINUS_DST_ALPHA,[Dp]:n.CONSTANT_COLOR,[Up]:n.ONE_MINUS_CONSTANT_COLOR,[Np]:n.CONSTANT_ALPHA,[Fp]:n.ONE_MINUS_CONSTANT_ALPHA};function $(Z,Nt,ft,qt,At,xt,kt,ae,Me,me){if(Z===us){_===!0&&(Wt(n.BLEND),_=!1);return}if(_===!1&&(Ut(n.BLEND),_=!0),Z!==yp){if(Z!==p||me!==T){if((f!==Ls||S!==Ls)&&(n.blendEquation(n.FUNC_ADD),f=Ls,S=Ls),me)switch(Z){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.ONE,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case af:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}A=null,M=null,k=null,R=null,P.set(0,0,0),D=0,p=Z,T=me}return}At=At||Nt,xt=xt||ft,kt=kt||qt,(Nt!==f||At!==S)&&(n.blendEquationSeparate(Pe[Nt],Pe[At]),f=Nt,S=At),(ft!==A||qt!==M||xt!==k||kt!==R)&&(n.blendFuncSeparate(ye[ft],ye[qt],ye[xt],ye[kt]),A=ft,M=qt,k=xt,R=kt),(ae.equals(P)===!1||Me!==D)&&(n.blendColor(ae.r,ae.g,ae.b,Me),P.copy(ae),D=Me),p=Z,T=!1}function re(Z,Nt){Z.side===an?Wt(n.CULL_FACE):Ut(n.CULL_FACE);let ft=Z.side===Wn;Nt&&(ft=!ft),Le(ft),Z.blending===rr&&Z.transparent===!1?$(us):$(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let qt=Z.stencilWrite;a.setTest(qt),qt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),pe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Ut(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(Z){b!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),b=Z)}function Ae(Z){Z!==_p?(Ut(n.CULL_FACE),Z!==O&&(Z===sf?n.cullFace(n.BACK):Z===vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),O=Z}function Zt(Z){Z!==Y&&(it&&n.lineWidth(Z),Y=Z)}function pe(Z,Nt,ft){Z?(Ut(n.POLYGON_OFFSET_FILL),(X!==Nt||nt!==ft)&&(n.polygonOffset(Nt,ft),X=Nt,nt=ft)):Wt(n.POLYGON_OFFSET_FILL)}function ee(Z){Z?Ut(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function xe(Z){Z===void 0&&(Z=n.TEXTURE0+ct-1),St!==Z&&(n.activeTexture(Z),St=Z)}function be(Z,Nt,ft){ft===void 0&&(St===null?ft=n.TEXTURE0+ct-1:ft=St);let qt=Rt[ft];qt===void 0&&(qt={type:void 0,texture:void 0},Rt[ft]=qt),(qt.type!==Z||qt.texture!==Nt)&&(St!==ft&&(n.activeTexture(ft),St=ft),n.bindTexture(Z,Nt||Yt[Z]),qt.type=Z,qt.texture=Nt)}function G(){let Z=Rt[St];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function vt(){try{n.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function bt(){try{n.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function zt(){try{n.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Xt(){try{n.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Kt(){try{n.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(){try{n.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Gt(Z){Qt.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),Qt.copy(Z))}function ie(Z){ht.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),ht.copy(Z))}function oe(Z,Nt){let ft=l.get(Nt);ft===void 0&&(ft=new WeakMap,l.set(Nt,ft));let qt=ft.get(Z);qt===void 0&&(qt=n.getUniformBlockIndex(Nt,Z.name),ft.set(Z,qt))}function Mt(Z,Nt){let qt=l.get(Nt).get(Z);c.get(Nt)!==qt&&(n.uniformBlockBinding(Nt,qt,Z.__bindingPointIndex),c.set(Nt,qt))}function J(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},St=null,Rt={},d={},g=new WeakMap,m=[],x=null,_=!1,p=null,f=null,A=null,M=null,S=null,k=null,R=null,P=new de(0,0,0),D=0,T=!1,b=null,O=null,Y=null,X=null,nt=null,Qt.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ut,disable:Wt,bindFramebuffer:ne,drawBuffers:te,useProgram:Ee,setBlending:$,setMaterial:re,setFlipSided:Le,setCullFace:Ae,setLineWidth:Zt,setPolygonOffset:pe,setScissorTest:ee,activeTexture:xe,bindTexture:be,unbindTexture:G,compressedTexImage2D:E,compressedTexImage3D:rt,texImage2D:Kt,texImage3D:Et,updateUBOMapping:oe,uniformBlockBinding:Mt,texStorage2D:zt,texStorage3D:Xt,texSubImage2D:vt,texSubImage3D:bt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Jt,scissor:Gt,viewport:ie,reset:J}}function qv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap,d,g=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(G,E){return m?new OffscreenCanvas(G,E):to("canvas")}function _(G,E,rt){let vt=1,bt=be(G);if((bt.width>rt||bt.height>rt)&&(vt=rt/Math.max(bt.width,bt.height)),vt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let pt=Math.floor(vt*bt.width),Jt=Math.floor(vt*bt.height);d===void 0&&(d=x(pt,Jt));let zt=E?x(pt,Jt):d;return zt.width=pt,zt.height=Jt,zt.getContext("2d").drawImage(G,0,0,pt,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+pt+"x"+Jt+")."),zt}else return"data"in G&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),G;return G}function p(G){return G.generateMipmaps}function f(G){n.generateMipmap(G)}function A(G){return G.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?n.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(G,E,rt,vt,bt=!1){if(G!==null){if(n[G]!==void 0)return n[G];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let pt=E;if(E===n.RED&&(rt===n.FLOAT&&(pt=n.R32F),rt===n.HALF_FLOAT&&(pt=n.R16F),rt===n.UNSIGNED_BYTE&&(pt=n.R8)),E===n.RED_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.R8UI),rt===n.UNSIGNED_SHORT&&(pt=n.R16UI),rt===n.UNSIGNED_INT&&(pt=n.R32UI),rt===n.BYTE&&(pt=n.R8I),rt===n.SHORT&&(pt=n.R16I),rt===n.INT&&(pt=n.R32I)),E===n.RG&&(rt===n.FLOAT&&(pt=n.RG32F),rt===n.HALF_FLOAT&&(pt=n.RG16F),rt===n.UNSIGNED_BYTE&&(pt=n.RG8)),E===n.RG_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RG8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RG16UI),rt===n.UNSIGNED_INT&&(pt=n.RG32UI),rt===n.BYTE&&(pt=n.RG8I),rt===n.SHORT&&(pt=n.RG16I),rt===n.INT&&(pt=n.RG32I)),E===n.RGB_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),rt===n.UNSIGNED_INT&&(pt=n.RGB32UI),rt===n.BYTE&&(pt=n.RGB8I),rt===n.SHORT&&(pt=n.RGB16I),rt===n.INT&&(pt=n.RGB32I)),E===n.RGBA_INTEGER&&(rt===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),rt===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),rt===n.UNSIGNED_INT&&(pt=n.RGBA32UI),rt===n.BYTE&&(pt=n.RGBA8I),rt===n.SHORT&&(pt=n.RGBA16I),rt===n.INT&&(pt=n.RGBA32I)),E===n.RGB&&rt===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),E===n.RGBA){let Jt=bt?na:Ne.getTransfer(vt);rt===n.FLOAT&&(pt=n.RGBA32F),rt===n.HALF_FLOAT&&(pt=n.RGBA16F),rt===n.UNSIGNED_BYTE&&(pt=Jt===Ge?n.SRGB8_ALPHA8:n.RGBA8),rt===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),rt===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function S(G,E){let rt;return G?E===null||E===ks||E===po?rt=n.DEPTH24_STENCIL8:E===Ui?rt=n.DEPTH32F_STENCIL8:E===uo&&(rt=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ks||E===po?rt=n.DEPTH_COMPONENT24:E===Ui?rt=n.DEPTH_COMPONENT32F:E===uo&&(rt=n.DEPTH_COMPONENT16),rt}function k(G,E){return p(G)===!0||G.isFramebufferTexture&&G.minFilter!==jn&&G.minFilter!==Pi?Math.log2(Math.max(E.width,E.height))+1:G.mipmaps!==void 0&&G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?E.mipmaps.length:1}function R(G){let E=G.target;E.removeEventListener("dispose",R),D(E),E.isVideoTexture&&u.delete(E)}function P(G){let E=G.target;E.removeEventListener("dispose",P),b(E)}function D(G){let E=i.get(G);if(E.__webglInit===void 0)return;let rt=G.source,vt=g.get(rt);if(vt){let bt=vt[E.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&T(G),Object.keys(vt).length===0&&g.delete(rt)}i.remove(G)}function T(G){let E=i.get(G);n.deleteTexture(E.__webglTexture);let rt=G.source,vt=g.get(rt);delete vt[E.__cacheKey],o.memory.textures--}function b(G){let E=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(E.__webglFramebuffer[vt]))for(let bt=0;bt<E.__webglFramebuffer[vt].length;bt++)n.deleteFramebuffer(E.__webglFramebuffer[vt][bt]);else n.deleteFramebuffer(E.__webglFramebuffer[vt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[vt])}else{if(Array.isArray(E.__webglFramebuffer))for(let vt=0;vt<E.__webglFramebuffer.length;vt++)n.deleteFramebuffer(E.__webglFramebuffer[vt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let vt=0;vt<E.__webglColorRenderbuffer.length;vt++)E.__webglColorRenderbuffer[vt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[vt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=G.textures;for(let vt=0,bt=rt.length;vt<bt;vt++){let pt=i.get(rt[vt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(rt[vt])}i.remove(G)}let O=0;function Y(){O=0}function X(){let G=O;return G>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+G+" texture units while this GPU supports only "+s.maxTextures),O+=1,G}function nt(G){let E=[];return E.push(G.wrapS),E.push(G.wrapT),E.push(G.wrapR||0),E.push(G.magFilter),E.push(G.minFilter),E.push(G.anisotropy),E.push(G.internalFormat),E.push(G.format),E.push(G.type),E.push(G.generateMipmaps),E.push(G.premultiplyAlpha),E.push(G.flipY),E.push(G.unpackAlignment),E.push(G.colorSpace),E.join()}function ct(G,E){let rt=i.get(G);if(G.isVideoTexture&&ee(G),G.isRenderTargetTexture===!1&&G.version>0&&rt.__version!==G.version){let vt=G.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(rt,G,E);return}}e.bindTexture(n.TEXTURE_2D,rt.__webglTexture,n.TEXTURE0+E)}function it(G,E){let rt=i.get(G);if(G.version>0&&rt.__version!==G.version){Yt(rt,G,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,rt.__webglTexture,n.TEXTURE0+E)}function _t(G,E){let rt=i.get(G);if(G.version>0&&rt.__version!==G.version){Yt(rt,G,E);return}e.bindTexture(n.TEXTURE_3D,rt.__webglTexture,n.TEXTURE0+E)}function ot(G,E){let rt=i.get(G);if(G.version>0&&rt.__version!==G.version){Ut(rt,G,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture,n.TEXTURE0+E)}let St={[gi]:n.REPEAT,[Ps]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},Rt={[jn]:n.NEAREST,[qp]:n.NEAREST_MIPMAP_NEAREST,[La]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[Nl]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},Ot={[$p]:n.NEVER,[nm]:n.ALWAYS,[Kp]:n.LESS,[_f]:n.LEQUAL,[jp]:n.EQUAL,[em]:n.GEQUAL,[Qp]:n.GREATER,[tm]:n.NOTEQUAL};function jt(G,E){if(E.type===Ui&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Pi||E.magFilter===Nl||E.magFilter===La||E.magFilter===qi||E.minFilter===Pi||E.minFilter===Nl||E.minFilter===La||E.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(G,n.TEXTURE_WRAP_S,St[E.wrapS]),n.texParameteri(G,n.TEXTURE_WRAP_T,St[E.wrapT]),(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)&&n.texParameteri(G,n.TEXTURE_WRAP_R,St[E.wrapR]),n.texParameteri(G,n.TEXTURE_MAG_FILTER,Rt[E.magFilter]),n.texParameteri(G,n.TEXTURE_MIN_FILTER,Rt[E.minFilter]),E.compareFunction&&(n.texParameteri(G,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(G,n.TEXTURE_COMPARE_FUNC,Ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jn||E.minFilter!==La&&E.minFilter!==qi||E.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(G,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Qt(G,E){let rt=!1;G.__webglInit===void 0&&(G.__webglInit=!0,E.addEventListener("dispose",R));let vt=E.source,bt=g.get(vt);bt===void 0&&(bt={},g.set(vt,bt));let pt=nt(E);if(pt!==G.__cacheKey){bt[pt]===void 0&&(bt[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),bt[pt].usedTimes++;let Jt=bt[G.__cacheKey];Jt!==void 0&&(bt[G.__cacheKey].usedTimes--,Jt.usedTimes===0&&T(E)),G.__cacheKey=pt,G.__webglTexture=bt[pt].texture}return rt}function ht(G,E,rt){return Math.floor(Math.floor(G/rt)/E)}function wt(G,E,rt,vt){let pt=G.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,rt,vt,E.data);else{pt.sort((Et,Gt)=>Et.start-Gt.start);let Jt=0;for(let Et=1;Et<pt.length;Et++){let Gt=pt[Jt],ie=pt[Et],oe=Gt.start+Gt.count,Mt=ht(ie.start,E.width,4),J=ht(Gt.start,E.width,4);ie.start<=oe+1&&Mt===J&&ht(ie.start+ie.count-1,E.width,4)===Mt?Gt.count=Math.max(Gt.count,ie.start+ie.count-Gt.start):(++Jt,pt[Jt]=ie)}pt.length=Jt+1;let zt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),Kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Et=0,Gt=pt.length;Et<Gt;Et++){let ie=pt[Et],oe=Math.floor(ie.start/4),Mt=Math.ceil(ie.count/4),J=oe%E.width,Z=Math.floor(oe/E.width),Nt=Mt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,J),n.pixelStorei(n.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(n.TEXTURE_2D,0,J,Z,Nt,ft,rt,vt,E.data)}G.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,zt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Kt)}}function Yt(G,E,rt){let vt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(vt=n.TEXTURE_3D);let bt=Qt(G,E),pt=E.source;e.bindTexture(vt,G.__webglTexture,n.TEXTURE0+rt);let Jt=i.get(pt);if(pt.version!==Jt.__version||bt===!0){e.activeTexture(n.TEXTURE0+rt);let zt=Ne.getPrimaries(Ne.workingColorSpace),Xt=E.colorSpace===ds?null:Ne.getPrimaries(E.colorSpace),Kt=E.colorSpace===ds||zt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Et=_(E.image,!1,s.maxTextureSize);Et=xe(E,Et);let Gt=r.convert(E.format,E.colorSpace),ie=r.convert(E.type),oe=M(E.internalFormat,Gt,ie,E.colorSpace,E.isVideoTexture);jt(vt,E);let Mt,J=E.mipmaps,Z=E.isVideoTexture!==!0,Nt=Jt.__version===void 0||bt===!0,ft=pt.dataReady,qt=k(E,Et);if(E.isDepthTexture)oe=S(E.format===mo,E.type),Nt&&(Z?e.texStorage2D(n.TEXTURE_2D,1,oe,Et.width,Et.height):e.texImage2D(n.TEXTURE_2D,0,oe,Et.width,Et.height,0,Gt,ie,null));else if(E.isDataTexture)if(J.length>0){Z&&Nt&&e.texStorage2D(n.TEXTURE_2D,qt,oe,J[0].width,J[0].height);for(let At=0,xt=J.length;At<xt;At++)Mt=J[At],Z?ft&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Mt.width,Mt.height,Gt,ie,Mt.data):e.texImage2D(n.TEXTURE_2D,At,oe,Mt.width,Mt.height,0,Gt,ie,Mt.data);E.generateMipmaps=!1}else Z?(Nt&&e.texStorage2D(n.TEXTURE_2D,qt,oe,Et.width,Et.height),ft&&wt(E,Et,Gt,ie)):e.texImage2D(n.TEXTURE_2D,0,oe,Et.width,Et.height,0,Gt,ie,Et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Z&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,oe,J[0].width,J[0].height,Et.depth);for(let At=0,xt=J.length;At<xt;At++)if(Mt=J[At],E.format!==vi)if(Gt!==null)if(Z){if(ft)if(E.layerUpdates.size>0){let kt=Ef(Mt.width,Mt.height,E.format,E.type);for(let ae of E.layerUpdates){let Me=Mt.data.subarray(ae*kt/Mt.data.BYTES_PER_ELEMENT,(ae+1)*kt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,ae,Mt.width,Mt.height,1,Gt,Me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,Mt.width,Mt.height,Et.depth,Gt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,oe,Mt.width,Mt.height,Et.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,Mt.width,Mt.height,Et.depth,Gt,ie,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,oe,Mt.width,Mt.height,Et.depth,0,Gt,ie,Mt.data)}else{Z&&Nt&&e.texStorage2D(n.TEXTURE_2D,qt,oe,J[0].width,J[0].height);for(let At=0,xt=J.length;At<xt;At++)Mt=J[At],E.format!==vi?Gt!==null?Z?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,Mt.width,Mt.height,Gt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,At,oe,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?ft&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Mt.width,Mt.height,Gt,ie,Mt.data):e.texImage2D(n.TEXTURE_2D,At,oe,Mt.width,Mt.height,0,Gt,ie,Mt.data)}else if(E.isDataArrayTexture)if(Z){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,oe,Et.width,Et.height,Et.depth),ft)if(E.layerUpdates.size>0){let At=Ef(Et.width,Et.height,E.format,E.type);for(let xt of E.layerUpdates){let kt=Et.data.subarray(xt*At/Et.data.BYTES_PER_ELEMENT,(xt+1)*At/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,Et.width,Et.height,1,Gt,ie,kt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Gt,ie,Et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,oe,Et.width,Et.height,Et.depth,0,Gt,ie,Et.data);else if(E.isData3DTexture)Z?(Nt&&e.texStorage3D(n.TEXTURE_3D,qt,oe,Et.width,Et.height,Et.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Gt,ie,Et.data)):e.texImage3D(n.TEXTURE_3D,0,oe,Et.width,Et.height,Et.depth,0,Gt,ie,Et.data);else if(E.isFramebufferTexture){if(Nt)if(Z)e.texStorage2D(n.TEXTURE_2D,qt,oe,Et.width,Et.height);else{let At=Et.width,xt=Et.height;for(let kt=0;kt<qt;kt++)e.texImage2D(n.TEXTURE_2D,kt,oe,At,xt,0,Gt,ie,null),At>>=1,xt>>=1}}else if(J.length>0){if(Z&&Nt){let At=be(J[0]);e.texStorage2D(n.TEXTURE_2D,qt,oe,At.width,At.height)}for(let At=0,xt=J.length;At<xt;At++)Mt=J[At],Z?ft&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,Gt,ie,Mt):e.texImage2D(n.TEXTURE_2D,At,oe,Gt,ie,Mt);E.generateMipmaps=!1}else if(Z){if(Nt){let At=be(Et);e.texStorage2D(n.TEXTURE_2D,qt,oe,At.width,At.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Gt,ie,Et)}else e.texImage2D(n.TEXTURE_2D,0,oe,Gt,ie,Et);p(E)&&f(vt),Jt.__version=pt.version,E.onUpdate&&E.onUpdate(E)}G.__version=E.version}function Ut(G,E,rt){if(E.image.length!==6)return;let vt=Qt(G,E),bt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+rt);let pt=i.get(bt);if(bt.version!==pt.__version||vt===!0){e.activeTexture(n.TEXTURE0+rt);let Jt=Ne.getPrimaries(Ne.workingColorSpace),zt=E.colorSpace===ds?null:Ne.getPrimaries(E.colorSpace),Xt=E.colorSpace===ds||Jt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,Et=E.image[0]&&E.image[0].isDataTexture,Gt=[];for(let xt=0;xt<6;xt++)!Kt&&!Et?Gt[xt]=_(E.image[xt],!0,s.maxCubemapSize):Gt[xt]=Et?E.image[xt].image:E.image[xt],Gt[xt]=xe(E,Gt[xt]);let ie=Gt[0],oe=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),J=M(E.internalFormat,oe,Mt,E.colorSpace),Z=E.isVideoTexture!==!0,Nt=pt.__version===void 0||vt===!0,ft=bt.dataReady,qt=k(E,ie);jt(n.TEXTURE_CUBE_MAP,E);let At;if(Kt){Z&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,J,ie.width,ie.height);for(let xt=0;xt<6;xt++){At=Gt[xt].mipmaps;for(let kt=0;kt<At.length;kt++){let ae=At[kt];E.format!==vi?oe!==null?Z?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,ae.width,ae.height,oe,ae.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,J,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,0,0,ae.width,ae.height,oe,Mt,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt,J,ae.width,ae.height,0,oe,Mt,ae.data)}}}else{if(At=E.mipmaps,Z&&Nt){At.length>0&&qt++;let xt=be(Gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,qt,J,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Et){Z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Gt[xt].width,Gt[xt].height,oe,Mt,Gt[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,J,Gt[xt].width,Gt[xt].height,0,oe,Mt,Gt[xt].data);for(let kt=0;kt<At.length;kt++){let Me=At[kt].image[xt].image;Z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,Me.width,Me.height,oe,Mt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,J,Me.width,Me.height,0,oe,Mt,Me.data)}}else{Z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,oe,Mt,Gt[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,J,oe,Mt,Gt[xt]);for(let kt=0;kt<At.length;kt++){let ae=At[kt];Z?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,0,0,oe,Mt,ae.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,kt+1,J,oe,Mt,ae.image[xt])}}}p(E)&&f(n.TEXTURE_CUBE_MAP),pt.__version=bt.version,E.onUpdate&&E.onUpdate(E)}G.__version=E.version}function Wt(G,E,rt,vt,bt,pt){let Jt=r.convert(rt.format,rt.colorSpace),zt=r.convert(rt.type),Xt=M(rt.internalFormat,Jt,zt,rt.colorSpace),Kt=i.get(E),Et=i.get(rt);if(Et.__renderTarget=E,!Kt.__hasExternalTextures){let Gt=Math.max(1,E.width>>pt),ie=Math.max(1,E.height>>pt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,pt,Xt,Gt,ie,E.depth,0,Jt,zt,null):e.texImage2D(bt,pt,Xt,Gt,ie,0,Jt,zt,null)}e.bindFramebuffer(n.FRAMEBUFFER,G),pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,bt,Et.__webglTexture,0,Zt(E)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,bt,Et.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(G,E,rt){if(n.bindRenderbuffer(n.RENDERBUFFER,G),E.depthBuffer){let vt=E.depthTexture,bt=vt&&vt.isDepthTexture?vt.type:null,pt=S(E.stencilBuffer,bt),Jt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=Zt(E);pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt,pt,E.width,E.height):rt?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,pt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Jt,n.RENDERBUFFER,G)}else{let vt=E.textures;for(let bt=0;bt<vt.length;bt++){let pt=vt[bt],Jt=r.convert(pt.format,pt.colorSpace),zt=r.convert(pt.type),Xt=M(pt.internalFormat,Jt,zt,pt.colorSpace),Kt=Zt(E);rt&&pe(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Xt,E.width,E.height):pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(G,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,G),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let vt=i.get(E.depthTexture);vt.__renderTarget=E,(!vt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ct(E.depthTexture,0);let bt=vt.__webglTexture,pt=Zt(E);if(E.depthTexture.format===Qr)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,bt,0);else if(E.depthTexture.format===mo)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,bt,0);else throw new Error("Unknown depthTexture format")}function Ee(G){let E=i.get(G),rt=G.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==G.depthTexture){let vt=G.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),vt){let bt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,vt.removeEventListener("dispose",bt)};vt.addEventListener("dispose",bt),E.__depthDisposeCallback=bt}E.__boundDepthTexture=vt}if(G.depthTexture&&!E.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");let vt=G.texture.mipmaps;vt&&vt.length>0?te(E.__webglFramebuffer[0],G):te(E.__webglFramebuffer,G)}else if(rt){E.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[vt]),E.__webglDepthbuffer[vt]===void 0)E.__webglDepthbuffer[vt]=n.createRenderbuffer(),ne(E.__webglDepthbuffer[vt],G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,pt)}}else{let vt=G.texture.mipmaps;if(vt&&vt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ne(E.__webglDepthbuffer,G,!1);else{let bt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(G,E,rt){let vt=i.get(G);E!==void 0&&Wt(vt.__webglFramebuffer,G,G.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),rt!==void 0&&Ee(G)}function ye(G){let E=G.texture,rt=i.get(G),vt=i.get(E);G.addEventListener("dispose",P);let bt=G.textures,pt=G.isWebGLCubeRenderTarget===!0,Jt=bt.length>1;if(Jt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=E.version,o.memory.textures++),pt){rt.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(E.mipmaps&&E.mipmaps.length>0){rt.__webglFramebuffer[zt]=[];for(let Xt=0;Xt<E.mipmaps.length;Xt++)rt.__webglFramebuffer[zt][Xt]=n.createFramebuffer()}else rt.__webglFramebuffer[zt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){rt.__webglFramebuffer=[];for(let zt=0;zt<E.mipmaps.length;zt++)rt.__webglFramebuffer[zt]=n.createFramebuffer()}else rt.__webglFramebuffer=n.createFramebuffer();if(Jt)for(let zt=0,Xt=bt.length;zt<Xt;zt++){let Kt=i.get(bt[zt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(G.samples>0&&pe(G)===!1){rt.__webglMultisampledFramebuffer=n.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let zt=0;zt<bt.length;zt++){let Xt=bt[zt];rt.__webglColorRenderbuffer[zt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,rt.__webglColorRenderbuffer[zt]);let Kt=r.convert(Xt.format,Xt.colorSpace),Et=r.convert(Xt.type),Gt=M(Xt.internalFormat,Kt,Et,Xt.colorSpace,G.isXRRenderTarget===!0),ie=Zt(G);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,Gt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+zt,n.RENDERBUFFER,rt.__webglColorRenderbuffer[zt])}n.bindRenderbuffer(n.RENDERBUFFER,null),G.depthBuffer&&(rt.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(rt.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),jt(n.TEXTURE_CUBE_MAP,E);for(let zt=0;zt<6;zt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)Wt(rt.__webglFramebuffer[zt][Xt],G,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Xt);else Wt(rt.__webglFramebuffer[zt],G,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);p(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let zt=0,Xt=bt.length;zt<Xt;zt++){let Kt=bt[zt],Et=i.get(Kt);e.bindTexture(n.TEXTURE_2D,Et.__webglTexture),jt(n.TEXTURE_2D,Kt),Wt(rt.__webglFramebuffer,G,Kt,n.COLOR_ATTACHMENT0+zt,n.TEXTURE_2D,0),p(Kt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let zt=n.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(zt=G.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(zt,vt.__webglTexture),jt(zt,E),E.mipmaps&&E.mipmaps.length>0)for(let Xt=0;Xt<E.mipmaps.length;Xt++)Wt(rt.__webglFramebuffer[Xt],G,E,n.COLOR_ATTACHMENT0,zt,Xt);else Wt(rt.__webglFramebuffer,G,E,n.COLOR_ATTACHMENT0,zt,0);p(E)&&f(zt),e.unbindTexture()}G.depthBuffer&&Ee(G)}function $(G){let E=G.textures;for(let rt=0,vt=E.length;rt<vt;rt++){let bt=E[rt];if(p(bt)){let pt=A(G),Jt=i.get(bt).__webglTexture;e.bindTexture(pt,Jt),f(pt),e.unbindTexture()}}}let re=[],Le=[];function Ae(G){if(G.samples>0){if(pe(G)===!1){let E=G.textures,rt=G.width,vt=G.height,bt=n.COLOR_BUFFER_BIT,pt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Jt=i.get(G),zt=E.length>1;if(zt)for(let Kt=0;Kt<E.length;Kt++)e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer);let Xt=G.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Kt=0;Kt<E.length;Kt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),zt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[Kt]);let Et=i.get(E[Kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,rt,vt,0,0,rt,vt,bt,n.NEAREST),c===!0&&(re.length=0,Le.length=0,re.push(n.COLOR_ATTACHMENT0+Kt),G.depthBuffer&&G.resolveDepthBuffer===!1&&(re.push(pt),Le.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),zt)for(let Kt=0;Kt<E.length;Kt++){e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[Kt]);let Et=i.get(E[Kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.resolveDepthBuffer===!1&&c){let E=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Zt(G){return Math.min(s.maxSamples,G.samples)}function pe(G){let E=i.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ee(G){let E=o.render.frame;u.get(G)!==E&&(u.set(G,E),G.update())}function xe(G,E){let rt=G.colorSpace,vt=G.format,bt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||rt!==ar&&rt!==ds&&(Ne.getTransfer(rt)===Ge?(vt!==vi||bt!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),E}function be(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(l.width=G.naturalWidth||G.width,l.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(l.width=G.displayWidth,l.height=G.displayHeight):(l.width=G.width,l.height=G.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=ct,this.setTexture2DArray=it,this.setTexture3D=_t,this.setTextureCube=ot,this.rebindTextures=Pe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=pe}function Yv(n,t){function e(i,s=ds){let r,o=Ne.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hf)return n.BYTE;if(i===uf)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===ks)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===df)return n.ALPHA;if(i===pf)return n.RGB;if(i===vi)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===kl)return n.RED;if(i===Vl)return n.RED_INTEGER;if(i===mf)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Hl)return n.RGBA_INTEGER;if(i===za||i===Da||i===Ua||i===Na)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Jl||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zl||i===Jl)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$l)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kl||i===jl||i===Ql||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===th)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ih)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ah)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hh)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fa||i===uh||i===fh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fa)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gf||i===dh||i===ph||i===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ph)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zi({vertexShader:Zv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,g=null,m=null,x=null,_=new Of,p=e.getContextAttributes(),f=null,A=null,M=[],S=[],k=new Ht,R=null,P=new An;P.viewport=new Ve;let D=new An;D.viewport=new Ve;let T=[P,D],b=new wl,O=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let wt=M[ht];return wt===void 0&&(wt=new no,M[ht]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(ht){let wt=M[ht];return wt===void 0&&(wt=new no,M[ht]=wt),wt.getGripSpace()},this.getHand=function(ht){let wt=M[ht];return wt===void 0&&(wt=new no,M[ht]=wt),wt.getHandSpace()};function X(ht){let wt=S.indexOf(ht.inputSource);if(wt===-1)return;let Yt=M[wt];Yt!==void 0&&(Yt.update(ht.inputSource,ht.frame,l||o),Yt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function nt(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ct);for(let ht=0;ht<M.length;ht++){let wt=S[ht];wt!==null&&(S[ht]=null,M[ht].disconnect(wt))}O=null,Y=null,_.reset(),t.setRenderTarget(f),m=null,g=null,d=null,s=null,A=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){a=ht,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ht){l=ht},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ct),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(k),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,Ut=null,Wt=null;p.depth&&(Wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=p.stencil?mo:Qr,Ut=p.stencil?po:ks);let ne={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};d=new XRWebGLBinding(s,e),g=d.createProjectionLayer(ne),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new Gi(g.textureWidth,g.textureHeight,{format:vi,type:Di,depthTexture:new da(g.textureWidth,g.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{let Yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new Gi(m.framebufferWidth,m.framebufferHeight,{format:vi,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ct(ht){for(let wt=0;wt<ht.removed.length;wt++){let Yt=ht.removed[wt],Ut=S.indexOf(Yt);Ut>=0&&(S[Ut]=null,M[Ut].disconnect(Yt))}for(let wt=0;wt<ht.added.length;wt++){let Yt=ht.added[wt],Ut=S.indexOf(Yt);if(Ut===-1){for(let ne=0;ne<M.length;ne++)if(ne>=S.length){S.push(Yt),Ut=ne;break}else if(S[ne]===null){S[ne]=Yt,Ut=ne;break}if(Ut===-1)break}let Wt=M[Ut];Wt&&Wt.connect(Yt)}}let it=new j,_t=new j;function ot(ht,wt,Yt){it.setFromMatrixPosition(wt.matrixWorld),_t.setFromMatrixPosition(Yt.matrixWorld);let Ut=it.distanceTo(_t),Wt=wt.projectionMatrix.elements,ne=Yt.projectionMatrix.elements,te=Wt[14]/(Wt[10]-1),Ee=Wt[14]/(Wt[10]+1),Pe=(Wt[9]+1)/Wt[5],ye=(Wt[9]-1)/Wt[5],$=(Wt[8]-1)/Wt[0],re=(ne[8]+1)/ne[0],Le=te*$,Ae=te*re,Zt=Ut/(-$+re),pe=Zt*-$;if(wt.matrixWorld.decompose(ht.position,ht.quaternion,ht.scale),ht.translateX(pe),ht.translateZ(Zt),ht.matrixWorld.compose(ht.position,ht.quaternion,ht.scale),ht.matrixWorldInverse.copy(ht.matrixWorld).invert(),Wt[10]===-1)ht.projectionMatrix.copy(wt.projectionMatrix),ht.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{let ee=te+Zt,xe=Ee+Zt,be=Le-pe,G=Ae+(Ut-pe),E=Pe*Ee/xe*ee,rt=ye*Ee/xe*ee;ht.projectionMatrix.makePerspective(be,G,E,rt,ee,xe),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert()}}function St(ht,wt){wt===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(wt.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let wt=ht.near,Yt=ht.far;_.texture!==null&&(_.depthNear>0&&(wt=_.depthNear),_.depthFar>0&&(Yt=_.depthFar)),b.near=D.near=P.near=wt,b.far=D.far=P.far=Yt,(O!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,Y=b.far),P.layers.mask=ht.layers.mask|2,D.layers.mask=ht.layers.mask|4,b.layers.mask=P.layers.mask|D.layers.mask;let Ut=ht.parent,Wt=b.cameras;St(b,Ut);for(let ne=0;ne<Wt.length;ne++)St(Wt[ne],Ut);Wt.length===2?ot(b,P,D):b.projectionMatrix.copy(P.projectionMatrix),Rt(ht,b,Ut)};function Rt(ht,wt,Yt){Yt===null?ht.matrix.copy(wt.matrixWorld):(ht.matrix.copy(Yt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(wt.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(wt.projectionMatrix),ht.projectionMatrixInverse.copy(wt.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Kc*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(g===null&&m===null))return c},this.setFoveation=function(ht){c=ht,g!==null&&(g.fixedFoveation=ht),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ht)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Ot=null;function jt(ht,wt){if(u=wt.getViewerPose(l||o),x=wt,u!==null){let Yt=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Ut=!1;Yt.length!==b.cameras.length&&(b.cameras.length=0,Ut=!0);for(let te=0;te<Yt.length;te++){let Ee=Yt[te],Pe=null;if(m!==null)Pe=m.getViewport(Ee);else{let $=d.getViewSubImage(g,Ee);Pe=$.viewport,te===0&&(t.setRenderTargetTextures(A,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(A))}let ye=T[te];ye===void 0&&(ye=new An,ye.layers.enable(te),ye.viewport=new Ve,T[te]=ye),ye.matrix.fromArray(Ee.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ee.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),te===0&&(b.matrix.copy(ye.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ut===!0&&b.cameras.push(ye)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let te=d.getDepthInformation(Yt[0]);te&&te.isValid&&te.texture&&_.init(t,te,s.renderState)}}for(let Yt=0;Yt<M.length;Yt++){let Ut=S[Yt],Wt=M[Yt];Ut!==null&&Wt!==void 0&&Wt.update(Ut,wt,l||o)}Ot&&Ot(ht,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),x=null}let Qt=new Fm;Qt.setAnimationLoop(jt),this.setAnimationLoop=function(ht){Ot=ht},this.dispose=function(){}}},_r=new Li,$v=new Xe;function Kv(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Mf(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,A,M,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),d(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),g(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,A,M):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Wn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Wn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let A=t.get(f),M=A.envMap,S=A.envMapRotation;M&&(p.envMap.value=M,_r.copy(S),_r.x*=-1,_r.y*=-1,_r.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),p.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(_r)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,A,M){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*A,p.scale.value=M*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function g(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,A){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Wn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let A=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let S=M.program;i.uniformBlockBinding(A,S)}function l(A,M){let S=s[A.id];S===void 0&&(x(A),S=u(A),s[A.id]=S,A.addEventListener("dispose",p));let k=M.program;i.updateUBOMapping(A,k);let R=t.render.frame;r[A.id]!==R&&(g(A),r[A.id]=R)}function u(A){let M=d();A.__bindingPointIndex=M;let S=n.createBuffer(),k=A.__size,R=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,k,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,S),S}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let M=s[A.id],S=A.uniforms,k=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,P=S.length;R<P;R++){let D=Array.isArray(S[R])?S[R]:[S[R]];for(let T=0,b=D.length;T<b;T++){let O=D[T];if(m(O,R,T,k)===!0){let Y=O.__offset,X=Array.isArray(O.value)?O.value:[O.value],nt=0;for(let ct=0;ct<X.length;ct++){let it=X[ct],_t=_(it);typeof it=="number"||typeof it=="boolean"?(O.__data[0]=it,n.bufferSubData(n.UNIFORM_BUFFER,Y+nt,O.__data)):it.isMatrix3?(O.__data[0]=it.elements[0],O.__data[1]=it.elements[1],O.__data[2]=it.elements[2],O.__data[3]=0,O.__data[4]=it.elements[3],O.__data[5]=it.elements[4],O.__data[6]=it.elements[5],O.__data[7]=0,O.__data[8]=it.elements[6],O.__data[9]=it.elements[7],O.__data[10]=it.elements[8],O.__data[11]=0):(it.toArray(O.__data,nt),nt+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(A,M,S,k){let R=A.value,P=M+"_"+S;if(k[P]===void 0)return typeof R=="number"||typeof R=="boolean"?k[P]=R:k[P]=R.clone(),!0;{let D=k[P];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return k[P]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(A){let M=A.uniforms,S=0,k=16;for(let P=0,D=M.length;P<D;P++){let T=Array.isArray(M[P])?M[P]:[M[P]];for(let b=0,O=T.length;b<O;b++){let Y=T[b],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let nt=0,ct=X.length;nt<ct;nt++){let it=X[nt],_t=_(it),ot=S%k,St=ot%_t.boundary,Rt=ot+St;S+=St,Rt!==0&&k-Rt<_t.storage&&(S+=k-Rt),Y.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=_t.storage}}}let R=S%k;return R>0&&(S+=k-R),A.__size=S,A.__cache={},this}function _(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function p(A){let M=A.target;M.removeEventListener("dispose",p);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var yh=class{constructor(t={}){let{canvas:e=im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:g=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=new Uint32Array(4),_=new Int32Array(4),p=null,f=null,A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,k=!1;this._outputColorSpace=He;let R=0,P=0,D=null,T=-1,b=null,O=new Ve,Y=new Ve,X=null,nt=new de(0),ct=0,it=e.width,_t=e.height,ot=1,St=null,Rt=null,Ot=new Ve(0,0,it,_t),jt=new Ve(0,0,it,_t),Qt=!1,ht=new so,wt=!1,Yt=!1,Ut=new Xe,Wt=new Xe,ne=new j,te=new Ve,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function ye(){return D===null?ot:1}let $=i;function re(v,L){return e.getContext(v,L)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",xt,!1),$===null){let L="webgl2";if($=re(L,v),$===null)throw re(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Le,Ae,Zt,pe,ee,xe,be,G,E,rt,vt,bt,pt,Jt,zt,Xt,Kt,Et,Gt,ie,oe,Mt,J,Z;function Nt(){Le=new g2($),Le.init(),Mt=new Yv($,Le),Ae=new l2($,Le,t,Mt),Zt=new Xv($,Le),Ae.reverseDepthBuffer&&g&&Zt.buffers.depth.setReversed(!0),pe=new v2($),ee=new Lv,xe=new qv($,Le,Zt,ee,Ae,Mt,pe),be=new u2(S),G=new m2(S),E=new Eg($),J=new a2($,E),rt=new x2($,E,pe,J),vt=new M2($,rt,E,pe),Gt=new y2($,Ae,xe),Xt=new h2(ee),bt=new Pv(S,be,G,Le,Ae,J,Xt),pt=new Kv(S,ee),Jt=new Dv,zt=new kv(Le),Et=new o2(S,be,G,Zt,vt,m,c),Kt=new Hv(S,vt,Ae),Z=new jv($,pe,Ae,Zt),ie=new c2($,Le,pe),oe=new _2($,Le,pe),pe.programs=bt.programs,S.capabilities=Ae,S.extensions=Le,S.properties=ee,S.renderLists=Jt,S.shadowMap=Kt,S.state=Zt,S.info=pe}Nt();let ft=new Bf(S,$);this.xr=ft,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let v=Le.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Le.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(v){v!==void 0&&(ot=v,this.setSize(it,_t,!1))},this.getSize=function(v){return v.set(it,_t)},this.setSize=function(v,L,H=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=v,_t=L,e.width=Math.floor(v*ot),e.height=Math.floor(L*ot),H===!0&&(e.style.width=v+"px",e.style.height=L+"px"),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(it*ot,_t*ot).floor()},this.setDrawingBufferSize=function(v,L,H){it=v,_t=L,ot=H,e.width=Math.floor(v*H),e.height=Math.floor(L*H),this.setViewport(0,0,v,L)},this.getCurrentViewport=function(v){return v.copy(O)},this.getViewport=function(v){return v.copy(Ot)},this.setViewport=function(v,L,H,V){v.isVector4?Ot.set(v.x,v.y,v.z,v.w):Ot.set(v,L,H,V),Zt.viewport(O.copy(Ot).multiplyScalar(ot).round())},this.getScissor=function(v){return v.copy(jt)},this.setScissor=function(v,L,H,V){v.isVector4?jt.set(v.x,v.y,v.z,v.w):jt.set(v,L,H,V),Zt.scissor(Y.copy(jt).multiplyScalar(ot).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(v){Zt.setScissorTest(Qt=v)},this.setOpaqueSort=function(v){St=v},this.setTransparentSort=function(v){Rt=v},this.getClearColor=function(v){return v.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,H=!0){let V=0;if(v){let W=!1;if(D!==null){let tt=D.texture.format;W=tt===Hl||tt===Gl||tt===Vl}if(W){let tt=D.texture.type,et=tt===Di||tt===ks||tt===uo||tt===po||tt===Ol||tt===Bl,st=Et.getClearColor(),lt=Et.getClearAlpha(),yt=st.r,mt=st.g,gt=st.b;et?(x[0]=yt,x[1]=mt,x[2]=gt,x[3]=lt,$.clearBufferuiv($.COLOR,0,x)):(_[0]=yt,_[1]=mt,_[2]=gt,_[3]=lt,$.clearBufferiv($.COLOR,0,_))}else V|=$.COLOR_BUFFER_BIT}L&&(V|=$.DEPTH_BUFFER_BIT),H&&(V|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Et.dispose(),Jt.dispose(),zt.dispose(),ee.dispose(),be.dispose(),G.dispose(),vt.dispose(),J.dispose(),Z.dispose(),bt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Zi),ft.removeEventListener("sessionend",fn),dn.stop()};function qt(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let v=pe.autoReset,L=Kt.enabled,H=Kt.autoUpdate,V=Kt.needsUpdate,W=Kt.type;Nt(),pe.autoReset=v,Kt.enabled=L,Kt.autoUpdate=H,Kt.needsUpdate=V,Kt.type=W}function xt(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function kt(v){let L=v.target;L.removeEventListener("dispose",kt),ae(L)}function ae(v){Me(v),ee.remove(v)}function Me(v){let L=ee.get(v).programs;L!==void 0&&(L.forEach(function(H){bt.releaseProgram(H)}),v.isShaderMaterial&&bt.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,H,V,W,tt){L===null&&(L=Ee);let et=W.isMesh&&W.matrixWorld.determinant()<0,st=vs(v,L,H,V,W);Zt.setMaterial(V,et);let lt=H.index,yt=1;if(V.wireframe===!0){if(lt=rt.getWireframeAttribute(H),lt===void 0)return;yt=2}let mt=H.drawRange,gt=H.attributes.position,dt=mt.start*yt,Tt=(mt.start+mt.count)*yt;tt!==null&&(dt=Math.max(dt,tt.start*yt),Tt=Math.min(Tt,(tt.start+tt.count)*yt)),lt!==null?(dt=Math.max(dt,0),Tt=Math.min(Tt,lt.count)):gt!=null&&(dt=Math.max(dt,0),Tt=Math.min(Tt,gt.count));let Ct=Tt-dt;if(Ct<0||Ct===1/0)return;J.setup(W,V,st,H,lt);let It,Vt=ie;if(lt!==null&&(It=E.get(lt),Vt=oe,Vt.setIndex(It)),W.isMesh)V.wireframe===!0?(Zt.setLineWidth(V.wireframeLinewidth*ye()),Vt.setMode($.LINES)):Vt.setMode($.TRIANGLES);else if(W.isLine){let Lt=V.linewidth;Lt===void 0&&(Lt=1),Zt.setLineWidth(Lt*ye()),W.isLineSegments?Vt.setMode($.LINES):W.isLineLoop?Vt.setMode($.LINE_LOOP):Vt.setMode($.LINE_STRIP)}else W.isPoints?Vt.setMode($.POINTS):W.isSprite&&Vt.setMode($.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Vt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))Vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Lt=W._multiDrawStarts,ue=W._multiDrawCounts,$t=W._multiDrawCount,Ce=lt?E.get(lt).bytesPerElement:1,Be=ee.get(V).currentProgram.getUniforms();for(let Se=0;Se<$t;Se++)Be.setValue($,"_gl_DrawID",Se),Vt.render(Lt[Se]/Ce,ue[Se])}else if(W.isInstancedMesh)Vt.renderInstances(dt,Ct,W.count);else if(H.isInstancedBufferGeometry){let Lt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ue=Math.min(H.instanceCount,Lt);Vt.renderInstances(dt,Ct,ue)}else Vt.render(dt,Ct)};function me(v,L,H){v.transparent===!0&&v.side===an&&v.forceSinglePass===!1?(v.side=Wn,v.needsUpdate=!0,bi(v,L,H),v.side=cs,v.needsUpdate=!0,bi(v,L,H),v.side=an):bi(v,L,H)}this.compile=function(v,L,H=null){H===null&&(H=v),f=zt.get(H),f.init(L),M.push(f),H.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),v!==H&&v.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let V=new Set;return v.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let tt=W.material;if(tt)if(Array.isArray(tt))for(let et=0;et<tt.length;et++){let st=tt[et];me(st,H,W),V.add(st)}else me(tt,H,W),V.add(tt)}),f=M.pop(),V},this.compileAsync=function(v,L,H=null){let V=this.compile(v,L,H);return new Promise(W=>{function tt(){if(V.forEach(function(et){ee.get(et).currentProgram.isReady()&&V.delete(et)}),V.size===0){W(v);return}setTimeout(tt,10)}Le.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Rn=null;function Mn(v){Rn&&Rn(v)}function Zi(){dn.stop()}function fn(){dn.start()}let dn=new Fm;dn.setAnimationLoop(Mn),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(v){Rn=v,ft.setAnimationLoop(v),v===null?dn.stop():dn.start()},ft.addEventListener("sessionstart",Zi),ft.addEventListener("sessionend",fn),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(L),L=ft.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,L,D),f=zt.get(v,M.length),f.init(L),M.push(f),Wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ht.setFromProjectionMatrix(Wt),Yt=this.localClippingEnabled,wt=Xt.init(this.clippingPlanes,Yt),p=Jt.get(v,A.length),p.init(),A.push(p),ft.enabled===!0&&ft.isPresenting===!0){let tt=S.xr.getDepthSensingMesh();tt!==null&&Xn(tt,L,-1/0,S.sortObjects)}Xn(v,L,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(St,Rt),Pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Pe&&Et.addToRenderList(p,v),this.info.render.frame++,wt===!0&&Xt.beginShadows();let H=f.state.shadowsArray;Kt.render(H,v,L),wt===!0&&Xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=p.opaque,W=p.transmissive;if(f.setupLights(),L.isArrayCamera){let tt=L.cameras;if(W.length>0)for(let et=0,st=tt.length;et<st;et++){let lt=tt[et];Si(V,W,v,lt)}Pe&&Et.render(v);for(let et=0,st=tt.length;et<st;et++){let lt=tt[et];fi(p,v,lt,lt.viewport)}}else W.length>0&&Si(V,W,v,L),Pe&&Et.render(v),fi(p,v,L);D!==null&&P===0&&(xe.updateMultisampleRenderTarget(D),xe.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(S,v,L),J.resetDefaultState(),T=-1,b=null,M.pop(),M.length>0?(f=M[M.length-1],wt===!0&&Xt.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?p=A[A.length-1]:p=null};function Xn(v,L,H,V){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||ht.intersectsSprite(v)){V&&te.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Wt);let et=vt.update(v),st=v.material;st.visible&&p.push(v,et,st,H,te.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||ht.intersectsObject(v))){let et=vt.update(v),st=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),te.copy(v.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),te.copy(et.boundingSphere.center)),te.applyMatrix4(v.matrixWorld).applyMatrix4(Wt)),Array.isArray(st)){let lt=et.groups;for(let yt=0,mt=lt.length;yt<mt;yt++){let gt=lt[yt],dt=st[gt.materialIndex];dt&&dt.visible&&p.push(v,et,dt,H,te.z,gt)}}else st.visible&&p.push(v,et,st,H,te.z,null)}}let tt=v.children;for(let et=0,st=tt.length;et<st;et++)Xn(tt[et],L,H,V)}function fi(v,L,H,V){let W=v.opaque,tt=v.transmissive,et=v.transparent;f.setupLightsView(H),wt===!0&&Xt.setGlobalState(S.clippingPlanes,H),V&&Zt.viewport(O.copy(V)),W.length>0&&Ji(W,L,H),tt.length>0&&Ji(tt,L,H),et.length>0&&Ji(et,L,H),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Si(v,L,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Gi(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?fo:Di,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let tt=f.state.transmissionRenderTarget[V.id],et=V.viewport||O;tt.setSize(et.z*S.transmissionResolutionScale,et.w*S.transmissionResolutionScale);let st=S.getRenderTarget();S.setRenderTarget(tt),S.getClearColor(nt),ct=S.getClearAlpha(),ct<1&&S.setClearColor(16777215,.5),S.clear(),Pe&&Et.render(H);let lt=S.toneMapping;S.toneMapping=fs;let yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),wt===!0&&Xt.setGlobalState(S.clippingPlanes,V),Ji(v,H,V),xe.updateMultisampleRenderTarget(tt),xe.updateRenderTargetMipmap(tt),Le.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let gt=0,dt=L.length;gt<dt;gt++){let Tt=L[gt],Ct=Tt.object,It=Tt.geometry,Vt=Tt.material,Lt=Tt.group;if(Vt.side===an&&Ct.layers.test(V.layers)){let ue=Vt.side;Vt.side=Wn,Vt.needsUpdate=!0,$i(Ct,H,V,It,Vt,Lt),Vt.side=ue,Vt.needsUpdate=!0,mt=!0}}mt===!0&&(xe.updateMultisampleRenderTarget(tt),xe.updateRenderTargetMipmap(tt))}S.setRenderTarget(st),S.setClearColor(nt,ct),yt!==void 0&&(V.viewport=yt),S.toneMapping=lt}function Ji(v,L,H){let V=L.isScene===!0?L.overrideMaterial:null;for(let W=0,tt=v.length;W<tt;W++){let et=v[W],st=et.object,lt=et.geometry,yt=et.group,mt=et.material;mt.allowOverride===!0&&V!==null&&(mt=V),st.layers.test(H.layers)&&$i(st,L,H,lt,mt,yt)}}function $i(v,L,H,V,W,tt){v.onBeforeRender(S,L,H,V,W,tt),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),W.onBeforeRender(S,L,H,V,v,tt),W.transparent===!0&&W.side===an&&W.forceSinglePass===!1?(W.side=Wn,W.needsUpdate=!0,S.renderBufferDirect(H,L,V,W,v,tt),W.side=cs,W.needsUpdate=!0,S.renderBufferDirect(H,L,V,W,v,tt),W.side=an):S.renderBufferDirect(H,L,V,W,v,tt),v.onAfterRender(S,L,H,V,W,tt)}function bi(v,L,H){L.isScene!==!0&&(L=Ee);let V=ee.get(v),W=f.state.lights,tt=f.state.shadowsArray,et=W.state.version,st=bt.getParameters(v,W.state,tt,L,H),lt=bt.getProgramCacheKey(st),yt=V.programs;V.environment=v.isMeshStandardMaterial?L.environment:null,V.fog=L.fog,V.envMap=(v.isMeshStandardMaterial?G:be).get(v.envMap||V.environment),V.envMapRotation=V.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,yt===void 0&&(v.addEventListener("dispose",kt),yt=new Map,V.programs=yt);let mt=yt.get(lt);if(mt!==void 0){if(V.currentProgram===mt&&V.lightsStateVersion===et)return Oi(v,st),mt}else st.uniforms=bt.getUniforms(v),v.onBeforeCompile(st,S),mt=bt.acquireProgram(st,lt),yt.set(lt,mt),V.uniforms=st.uniforms;let gt=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(gt.clippingPlanes=Xt.uniform),Oi(v,st),V.needsLights=I(v),V.lightsStateVersion=et,V.needsLights&&(gt.ambientLightColor.value=W.state.ambient,gt.lightProbe.value=W.state.probe,gt.directionalLights.value=W.state.directional,gt.directionalLightShadows.value=W.state.directionalShadow,gt.spotLights.value=W.state.spot,gt.spotLightShadows.value=W.state.spotShadow,gt.rectAreaLights.value=W.state.rectArea,gt.ltc_1.value=W.state.rectAreaLTC1,gt.ltc_2.value=W.state.rectAreaLTC2,gt.pointLights.value=W.state.point,gt.pointLightShadows.value=W.state.pointShadow,gt.hemisphereLights.value=W.state.hemi,gt.directionalShadowMap.value=W.state.directionalShadowMap,gt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,gt.spotShadowMap.value=W.state.spotShadowMap,gt.spotLightMatrix.value=W.state.spotLightMatrix,gt.spotLightMap.value=W.state.spotLightMap,gt.pointShadowMap.value=W.state.pointShadowMap,gt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.currentProgram=mt,V.uniformsList=null,mt}function Fi(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=vo.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function Oi(v,L){let H=ee.get(v);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function vs(v,L,H,V,W){L.isScene!==!0&&(L=Ee),xe.resetTextureUnits();let tt=L.fog,et=V.isMeshStandardMaterial?L.environment:null,st=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ar,lt=(V.isMeshStandardMaterial?G:be).get(V.envMap||et),yt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,mt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),gt=!!H.morphAttributes.position,dt=!!H.morphAttributes.normal,Tt=!!H.morphAttributes.color,Ct=fs;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=S.toneMapping);let It=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Vt=It!==void 0?It.length:0,Lt=ee.get(V),ue=f.state.lights;if(wt===!0&&(Yt===!0||v!==b)){let nn=v===b&&V.id===T;Xt.setState(V,v,nn)}let $t=!1;V.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ue.state.version||Lt.outputColorSpace!==st||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==lt||V.fog===!0&&Lt.fog!==tt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Xt.numPlanes||Lt.numIntersection!==Xt.numIntersection)||Lt.vertexAlphas!==yt||Lt.vertexTangents!==mt||Lt.morphTargets!==gt||Lt.morphNormals!==dt||Lt.morphColors!==Tt||Lt.toneMapping!==Ct||Lt.morphTargetsCount!==Vt)&&($t=!0):($t=!0,Lt.__version=V.version);let Ce=Lt.currentProgram;$t===!0&&(Ce=bi(V,L,W));let Be=!1,Se=!1,kn=!1,Fe=Ce.getUniforms(),en=Lt.uniforms;if(Zt.useProgram(Ce.program)&&(Be=!0,Se=!0,kn=!0),V.id!==T&&(T=V.id,Se=!0),Be||b!==v){Zt.buffers.depth.getReversed()?(Ut.copy(v.projectionMatrix),rm(Ut),om(Ut),Fe.setValue($,"projectionMatrix",Ut)):Fe.setValue($,"projectionMatrix",v.projectionMatrix),Fe.setValue($,"viewMatrix",v.matrixWorldInverse);let ze=Fe.map.cameraPosition;ze!==void 0&&ze.setValue($,ne.setFromMatrixPosition(v.matrixWorld)),Ae.logarithmicDepthBuffer&&Fe.setValue($,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Fe.setValue($,"isOrthographic",v.isOrthographicCamera===!0),b!==v&&(b=v,Se=!0,kn=!0)}if(W.isSkinnedMesh){Fe.setOptional($,W,"bindMatrix"),Fe.setOptional($,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Fe.setValue($,"boneTexture",nn.boneTexture,xe))}W.isBatchedMesh&&(Fe.setOptional($,W,"batchingTexture"),Fe.setValue($,"batchingTexture",W._matricesTexture,xe),Fe.setOptional($,W,"batchingIdTexture"),Fe.setValue($,"batchingIdTexture",W._indirectTexture,xe),Fe.setOptional($,W,"batchingColorTexture"),W._colorsTexture!==null&&Fe.setValue($,"batchingColorTexture",W._colorsTexture,xe));let En=H.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Gt.update(W,H,Ce),(Se||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,Fe.setValue($,"receiveShadow",W.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(en.envMap.value=lt,en.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&L.environment!==null&&(en.envMapIntensity.value=L.environmentIntensity),Se&&(Fe.setValue($,"toneMappingExposure",S.toneMappingExposure),Lt.needsLights&&Ki(en,kn),tt&&V.fog===!0&&pt.refreshFogUniforms(en,tt),pt.refreshMaterialUniforms(en,V,ot,_t,f.state.transmissionRenderTarget[v.id]),vo.upload($,Fi(Lt),en,xe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(vo.upload($,Fi(Lt),en,xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Fe.setValue($,"center",W.center),Fe.setValue($,"modelViewMatrix",W.modelViewMatrix),Fe.setValue($,"normalMatrix",W.normalMatrix),Fe.setValue($,"modelMatrix",W.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let nn=V.uniformsGroups;for(let ze=0,wi=nn.length;ze<wi;ze++){let ji=nn[ze];Z.update(ji,Ce),Z.bind(ji,Ce)}}return Ce}function Ki(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function I(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,H){let V=ee.get(v);V.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ee.get(v.texture).__webglTexture=L,ee.get(v.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let H=ee.get(v);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0};let N=$.createFramebuffer();this.setRenderTarget=function(v,L=0,H=0){D=v,R=L,P=H;let V=!0,W=null,tt=!1,et=!1;if(v){let lt=ee.get(v);if(lt.__useDefaultFramebuffer!==void 0)Zt.bindFramebuffer($.FRAMEBUFFER,null),V=!1;else if(lt.__webglFramebuffer===void 0)xe.setupRenderTarget(v);else if(lt.__hasExternalTextures)xe.rebindTextures(v,ee.get(v.texture).__webglTexture,ee.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let gt=v.depthTexture;if(lt.__boundDepthTexture!==gt){if(gt!==null&&ee.has(gt)&&(v.width!==gt.image.width||v.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(v)}}let yt=v.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(et=!0);let mt=ee.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(mt[L])?W=mt[L][H]:W=mt[L],tt=!0):v.samples>0&&xe.useMultisampledRTT(v)===!1?W=ee.get(v).__webglMultisampledFramebuffer:Array.isArray(mt)?W=mt[H]:W=mt,O.copy(v.viewport),Y.copy(v.scissor),X=v.scissorTest}else O.copy(Ot).multiplyScalar(ot).floor(),Y.copy(jt).multiplyScalar(ot).floor(),X=Qt;if(H!==0&&(W=N),Zt.bindFramebuffer($.FRAMEBUFFER,W)&&V&&Zt.drawBuffers(v,W),Zt.viewport(O),Zt.scissor(Y),Zt.setScissorTest(X),tt){let lt=ee.get(v.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+L,lt.__webglTexture,H)}else if(et){let lt=ee.get(v.texture),yt=L;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,lt.__webglTexture,H,yt)}else if(v!==null&&H!==0){let lt=ee.get(v.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,lt.__webglTexture,H)}T=-1},this.readRenderTargetPixels=function(v,L,H,V,W,tt,et,st=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),lt){Zt.bindFramebuffer($.FRAMEBUFFER,lt);try{let yt=v.textures[st],mt=yt.format,gt=yt.type;if(!Ae.textureFormatReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-V&&H>=0&&H<=v.height-W&&(v.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+st),$.readPixels(L,H,V,W,Mt.convert(mt),Mt.convert(gt),tt))}finally{let yt=D!==null?ee.get(D).__webglFramebuffer:null;Zt.bindFramebuffer($.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(v,L,H,V,W,tt,et,st=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=ee.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),lt)if(L>=0&&L<=v.width-V&&H>=0&&H<=v.height-W){Zt.bindFramebuffer($.FRAMEBUFFER,lt);let yt=v.textures[st],mt=yt.format,gt=yt.type;if(!Ae.textureFormatReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.bufferData($.PIXEL_PACK_BUFFER,tt.byteLength,$.STREAM_READ),v.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+st),$.readPixels(L,H,V,W,Mt.convert(mt),Mt.convert(gt),0);let Tt=D!==null?ee.get(D).__webglFramebuffer:null;Zt.bindFramebuffer($.FRAMEBUFFER,Tt);let Ct=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await sm($,Ct,4),$.bindBuffer($.PIXEL_PACK_BUFFER,dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,tt),$.deleteBuffer(dt),$.deleteSync(Ct),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,H=0){let V=Math.pow(2,-H),W=Math.floor(v.image.width*V),tt=Math.floor(v.image.height*V),et=L!==null?L.x:0,st=L!==null?L.y:0;xe.setTexture2D(v,0),$.copyTexSubImage2D($.TEXTURE_2D,H,0,0,et,st,W,tt),Zt.unbindTexture()};let B=$.createFramebuffer(),K=$.createFramebuffer();this.copyTextureToTexture=function(v,L,H=null,V=null,W=0,tt=null){tt===null&&(W!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=W,W=0):tt=0);let et,st,lt,yt,mt,gt,dt,Tt,Ct,It=v.isCompressedTexture?v.mipmaps[tt]:v.image;if(H!==null)et=H.max.x-H.min.x,st=H.max.y-H.min.y,lt=H.isBox3?H.max.z-H.min.z:1,yt=H.min.x,mt=H.min.y,gt=H.isBox3?H.min.z:0;else{let En=Math.pow(2,-W);et=Math.floor(It.width*En),st=Math.floor(It.height*En),v.isDataArrayTexture?lt=It.depth:v.isData3DTexture?lt=Math.floor(It.depth*En):lt=1,yt=0,mt=0,gt=0}V!==null?(dt=V.x,Tt=V.y,Ct=V.z):(dt=0,Tt=0,Ct=0);let Vt=Mt.convert(L.format),Lt=Mt.convert(L.type),ue;L.isData3DTexture?(xe.setTexture3D(L,0),ue=$.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(xe.setTexture2DArray(L,0),ue=$.TEXTURE_2D_ARRAY):(xe.setTexture2D(L,0),ue=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,L.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,L.unpackAlignment);let $t=$.getParameter($.UNPACK_ROW_LENGTH),Ce=$.getParameter($.UNPACK_IMAGE_HEIGHT),Be=$.getParameter($.UNPACK_SKIP_PIXELS),Se=$.getParameter($.UNPACK_SKIP_ROWS),kn=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,It.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,It.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,yt),$.pixelStorei($.UNPACK_SKIP_ROWS,mt),$.pixelStorei($.UNPACK_SKIP_IMAGES,gt);let Fe=v.isDataArrayTexture||v.isData3DTexture,en=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let En=ee.get(v),nn=ee.get(L),ze=ee.get(En.__renderTarget),wi=ee.get(nn.__renderTarget);Zt.bindFramebuffer($.READ_FRAMEBUFFER,ze.__webglFramebuffer),Zt.bindFramebuffer($.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let ji=0;ji<lt;ji++)Fe&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(v).__webglTexture,W,gt+ji),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ee.get(L).__webglTexture,tt,Ct+ji)),$.blitFramebuffer(yt,mt,et,st,dt,Tt,et,st,$.DEPTH_BUFFER_BIT,$.NEAREST);Zt.bindFramebuffer($.READ_FRAMEBUFFER,null),Zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(W!==0||v.isRenderTargetTexture||ee.has(v)){let En=ee.get(v),nn=ee.get(L);Zt.bindFramebuffer($.READ_FRAMEBUFFER,B),Zt.bindFramebuffer($.DRAW_FRAMEBUFFER,K);for(let ze=0;ze<lt;ze++)Fe?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,En.__webglTexture,W,gt+ze):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,En.__webglTexture,W),en?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,nn.__webglTexture,tt,Ct+ze):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,nn.__webglTexture,tt),W!==0?$.blitFramebuffer(yt,mt,et,st,dt,Tt,et,st,$.COLOR_BUFFER_BIT,$.NEAREST):en?$.copyTexSubImage3D(ue,tt,dt,Tt,Ct+ze,yt,mt,et,st):$.copyTexSubImage2D(ue,tt,dt,Tt,yt,mt,et,st);Zt.bindFramebuffer($.READ_FRAMEBUFFER,null),Zt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else en?v.isDataTexture||v.isData3DTexture?$.texSubImage3D(ue,tt,dt,Tt,Ct,et,st,lt,Vt,Lt,It.data):L.isCompressedArrayTexture?$.compressedTexSubImage3D(ue,tt,dt,Tt,Ct,et,st,lt,Vt,It.data):$.texSubImage3D(ue,tt,dt,Tt,Ct,et,st,lt,Vt,Lt,It):v.isDataTexture?$.texSubImage2D($.TEXTURE_2D,tt,dt,Tt,et,st,Vt,Lt,It.data):v.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,tt,dt,Tt,It.width,It.height,Vt,It.data):$.texSubImage2D($.TEXTURE_2D,tt,dt,Tt,et,st,Vt,Lt,It);$.pixelStorei($.UNPACK_ROW_LENGTH,$t),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ce),$.pixelStorei($.UNPACK_SKIP_PIXELS,Be),$.pixelStorei($.UNPACK_SKIP_ROWS,Se),$.pixelStorei($.UNPACK_SKIP_IMAGES,kn),tt===0&&L.generateMipmaps&&$.generateMipmap(ue),Zt.unbindTexture()},this.copyTextureToTexture3D=function(v,L,H=null,V=null,W=0){return cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,L,H,V,W)},this.initRenderTarget=function(v){ee.get(v).__webglFramebuffer===void 0&&xe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?xe.setTextureCube(v,0):v.isData3DTexture?xe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?xe.setTexture2DArray(v,0):xe.setTexture2D(v,0),Zt.unbindTexture()},this.resetState=function(){R=0,P=0,D=null,Zt.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Qv="#38575b",Sh="#527875",Mr="#cfb286",Vs="#e6d3ac",bh="#b77f6d",ty="#495975";function Vf(n=!1,t=!1){let e=document.createElement("canvas"),i=n?768:512,s=n?256:512;e.width=i,e.height=s;let r=e.getContext("2d");r.fillStyle=t?ty:Qv,r.fillRect(0,0,i,s);let o=(m,x,_=2)=>{r.strokeStyle=x,r.lineWidth=_,r.strokeRect(m,m,i-m*2,s-m*2)};for(let[m,x,_]of[[4,Vs,3],[11,Mr,5],[19,Sh,10],[28,bh,4],[33,Vs,1.8],[39,Mr,2],[49,Vs,1.2]])o(m,x,_);function a(m,x,_,p,f,A=0){r.beginPath(),r.ellipse(m,x,_,p,0,0,Math.PI*2),r.fillStyle=f,r.fill(),A&&(r.strokeStyle=Mr,r.lineWidth=A,r.stroke())}function c(m,x,_,p,f){r.save(),r.translate(m,x),r.rotate(_),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(-p*.88,-p*.85,-p*.69,-p*1.72,0,-p*1.97),r.bezierCurveTo(p*.76,-p*1.67,p*.8,-p*.67,0,0),r.fillStyle=f,r.fill(),r.lineWidth=1.5,r.strokeStyle=Mr,r.stroke(),r.beginPath(),r.moveTo(0,-p*.4),r.quadraticCurveTo(p*.13,-p,p*.025,-p*1.65),r.strokeStyle=Vs,r.lineWidth=1,r.stroke(),r.restore()}function l(m,x,_){for(let p=0;p<8;p++)c(m,x,p*Math.PI/4,_,[Vs,Sh,bh,Sh][p%4]);for(let p=0;p<6;p++)c(m,x,p*Math.PI/3+.15,_*.63,p%2?bh:Mr);a(m,x,_*.24,_*.24,Mr,1.7),a(m,x,_*.1,_*.1,Vs)}function u(m,x,_,p=1){r.save(),r.translate(m,x),r.rotate(_),r.scale(p,p),r.beginPath(),r.moveTo(0,0),r.bezierCurveTo(58,-42,70,19,32,28),r.bezierCurveTo(5,35,3,7,21,6),r.strokeStyle=Mr,r.lineWidth=3,r.stroke(),c(41,8,.95,13,Sh),c(55,4,2.4,10,bh),c(23,23,2.2,10,Vs),r.restore()}let d=(m,x,_,p,f=23)=>{r.beginPath(),r.roundRect(m,x,_,p,[f,f,f,f]),r.strokeStyle=Vs,r.lineWidth=2,r.fillStyle=t?"#576c7d":"#556e67",r.fill(),r.stroke()};if(n){d(88,56,i-176,s-112,42),u(136,128,-.18,1.7),u(i-136,128,Math.PI+.18,1.7),u(239,120,.72,.92),u(i-239,136,Math.PI+.72,.92),l(i/2,s/2,36);for(let m of[70,i-70])for(let x of[81,s-81])l(m,x,9.5)}else{d(103,103,306,306,52),a(256,256,102,102,t?"#405971":"#427571",2.4),a(256,256,91,91,t?"#65737b":"#527672",1.8),l(256,256,42);for(let m=0;m<4;m++){let x=m*Math.PI/2;u(256+Math.cos(x+.78)*142,256+Math.sin(x+.78)*142,x+2.2,1.08),l(256+Math.cos(x)*161,256+Math.sin(x)*161,14.4)}for(let m of[75,437])for(let x of[75,437])l(m,x,12)}for(let m=0;m<11e3;m++){let x=Math.sin(m*51.41+4.2)*9754.012%1,_=Math.sin(m*13.8+9)*5347.58%1;r.fillStyle=m%3?"#f3d9ae0c":"#213f3d16",r.fillRect(Math.abs(x)*i,Math.abs(_)*s,m%4*.52+.36,m%3*.65+.55)}let g=new Gn(e);return g.colorSpace=He,g.anisotropy=4,g}function ey(){let n=[],t=(r,o,a,c)=>n.push(...r,...o,...a,...a,...o,...c),e=(r,o,a,c,l)=>{let u=a-r,d=c-o,g=Math.hypot(u,d);if(g<5e-4)return;let m=-d/g,x=u/g,_=5,p=(f,A,M)=>{let S=f*2*Math.PI/_;return[A+m*l*Math.cos(S),M+x*l*Math.cos(S),l*Math.sin(S)]};for(let f=0;f<_;f++)t(p(f,r,o),p(f+1,r,o),p(f,a,c),p(f+1,a,c))},i=(r,o)=>{for(let a=1;a<r.length;a++)e(...r[a-1],...r[a],o)};i([[-.498,-.47],[.498,-.47],[.498,.47],[-.498,.47],[-.498,-.47]],.016);for(let r of[-1,1]){let o=[];for(let a=0;a<=12;a++){let c=a/12;o.push([r*(.04+c*.45),-.38+.58*Math.sin(Math.PI*c)])}i(o,.015);for(let a of[-1,1]){let c=[];for(let l=0;l<=14;l++){let u=l/14*Math.PI*2;c.push([r*(.22+.118*Math.cos(u)),a*.14+.153*Math.sin(u)])}i(c,.012)}}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=(c,l)=>[c*Math.cos(o)-l*Math.sin(o),c*Math.sin(o)+l*Math.cos(o)];i([a(0,0),a(.058,.136),a(0,.255),a(-.058,.136),a(0,0)],.014)}let s=new Ye;return s.setAttribute("position",new fe(n,3)),s.computeVertexNormals(),s}function Gm({box:n,block:t,cyl:e,surface:i,wood:s,stone:r,boxG:o}){let a=Vf(!0),c=Vf(),l=Vf(!1,!0),u=[c,l].map(R=>i("#eadcc4",R,.83,.03,{emissive:"#d6c6ab",emissiveMap:R,emissiveIntensity:.42})),d=i("#e9d8b8",a,.83,.05,{emissive:"#d6c69d",emissiveMap:a,emissiveIntensity:.34}),g=i("#9c6257",s,.83,0,{emissive:"#442323",emissiveIntensity:.18}),m=i("#5c8174",s,.85,0,{emissive:"#465f50",emissiveIntensity:.23}),x=i("#506d73",s,.83,0,{emissive:"#3d535e",emissiveIntensity:.27}),_=i("#b7b7a3",r,.9),p=i("#bf9d72",null,.79,.07,{emissive:"#765b3b",emissiveIntensity:.32}),f=i("#9f826b",s,.86),A=ey();function M(R,P,D,T,b,O=3.35,{trim:Y=!0,steps:X=!0,blush:nt=!1}={}){let ct=Math.hypot(D-R,T-P);if(ct<2.1)return;let it=Math.atan2(P-T,D-R),_t=Math.cos(it),ot=Math.sin(it),St=(ht,wt)=>[R+_t*ht+ot*wt,P-ot*ht+_t*wt],Rt=(ht,wt,Yt,Ut,Wt,ne,te)=>{let[Ee,Pe]=St(ht,Yt);n(Ee,wt,Pe,Ut,Wt,ne,te,it)},Ot=Math.max(1,Math.ceil(ct/2.83)),jt=ct/Ot,Qt=b*2;for(let ht=0;ht<Ot;ht++){let wt=(ht+.5)*jt;Rt(wt,O-.032,0,jt-.062,.053,Qt-.08,u[ht%2]),Rt(ht*jt+.046,O-.13,0,.146,.212,Qt+.12,x),Rt(ht*jt+.046,O-.237,0,.093,.037,Qt+.1,p);for(let Yt of[-1,1]){let Ut=Yt*(b-.094),Wt=Math.min(.59,(jt-.35)*.27);Rt(wt,O-.2,Ut,jt-.17,.225,.07,d);for(let ne of[-1,1])Rt(wt+ne*(jt*.5-.176),O-.36,Ut,.103,.38,.2,m),Rt(wt+ne*(jt*.5-.176),O-.503,Ut,.168,.085,.23,p);if(Y)for(let ne of[-1,0,1]){let[te,Ee]=St(wt+ne*Wt,Ut);t(te,O-.495,Ee,Wt*.89,.158,.52,p,it,A)}}}for(let ht of[-1,1]){let wt=ht*(b+.006);Rt(ct/2,O-.087,wt,ct-.08,.075,.103,p),Rt(ct/2,O-.34,wt,ct-.1,.076,.112,nt?g:x),Y&&Rt(ct/2,O-.598,wt,ct-.16,.053,.088,f)}}function S(R,P,D=3.38,T=!1){n(R,.133,P,.39,.244,.39,_),e(R,(D+.24)*.5,P,.124,D-.24,T?m:g),n(R,D-.16,P,.31,.167,.35,x),n(R,D-.035,P,.39,.085,.42,p)}function k(R,P,D,T,b=3.35){let O=Math.min(D-.21,1.56),Y=2*O;n(R,b-.032,P,Y,.053,Y,u[0]);for(let[X,[nt,ct,it]]of[[-1,0,Math.PI/2],[0,1,0],[1,0,Math.PI/2],[0,-1,0]].entries())if(n(R+nt*O,b-.084,P+ct*O,Y+.07,.08,.105,p,it),!T[X]){n(R+nt*(D-.22),b-.18,P+ct*(D-.22),2*D-.43,.22,.11,d,it);for(let _t of[-1,0,1])t(R+nt*(D-.25)+ct*_t*.67,b-.37,P+ct*(D-.25)-nt*_t*.67,.61,.151,.48,p,it,A)}}return{segment:M,column:S,corner:k}}function Hm({block:n,surface:t,stone:e,wood:i}){let s={base:[],metal:[],gold:[],glass:[]},r=(x,_,p,f)=>s[x].push(..._,...p,...f),o=(x,_,p,f,A)=>{r(x,_,p,f),r(x,f,p,A)},a=Math.PI*2,c=(x,_,p)=>[Math.cos(_)*x,p,Math.sin(_)*x];function l(x,_,p=6,f=Math.PI/6){for(let A=1;A<_.length;A++)for(let M=0;M<p;M++){let S=M*a/p+f,k=(M+1)*a/p+f,[R,P]=_[A-1],[D,T]=_[A];o(x,c(P,S,R),c(T,S,D),c(P,k,R),c(T,k,D))}for(let[A,[M,S]]of _.entries())if(A===0||A===_.length-1)for(let k=0;k<p;k++){let R=c(S,k*a/p+f,M),P=c(S,(k+1)*a/p+f,M);A===0?r(x,[0,M,0],R,P):r(x,[0,M,0],P,R)}}function u(x,_,p,f,A=5){let M=p.map((O,Y)=>O-_[Y]),S=Math.hypot(...M);if(S<1e-4)return;for(let O=0;O<3;O++)M[O]/=S;let k=Math.abs(M[1])<.9?[0,1,0]:[1,0,0],R=(O,Y)=>[O[1]*Y[2]-O[2]*Y[1],O[2]*Y[0]-O[0]*Y[2],O[0]*Y[1]-O[1]*Y[0]],P=R(M,k),D=Math.hypot(...P);for(let O=0;O<3;O++)P[O]/=D;let T=R(M,P),b=(O,Y)=>Y.map((X,nt)=>X+f*(P[nt]*Math.cos(O*a/A)+T[nt]*Math.sin(O*a/A)));for(let O=0;O<A;O++)o(x,b(O,_),b(O+1,_),b(O,p),b(O+1,p))}l("base",[[0,.274],[.07,.274],[.1,.245],[.224,.216],[.25,.182]],8),l("metal",[[.23,.139],[.34,.126],[.39,.082],[1.37,.071],[1.75,.086],[1.79,.124]],10),l("gold",[[1.76,.126],[1.87,.137],[1.96,.204],[2.04,.271],[2.11,.377]],6),l("metal",[[2.08,.385],[2.14,.43],[2.22,.393],[2.24,.381]],6),l("glass",[[2.19,.373],[2.99,.406]],6),l("metal",[[2.96,.405],[3.015,.452],[3.052,.458]],6);let d=.418;for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=(x+1)*a/6+Math.PI/6;u("metal",c(.385,_,2.18),c(.432,_,3.027),.024);let f=(A,M)=>{let S=c(d,_,M),k=c(d,p,M),R=S.map((P,D)=>P+(k[D]-P)*A);return R[0]*=1.006,R[2]*=1.006,R};for(let[A,M]of[[.12,.33],[.34,.56],[.56,.78],[.78,.93]]){let S=(A+M)/2;u("metal",f(A,2.84),f(S,2.97),.009,4),u("metal",f(S,2.97),f(M,2.84),.009,4),u("metal",f(A,2.84),f(S,2.74),.009,4),u("metal",f(S,2.74),f(M,2.84),.009,4)}for(let[A,M,S]of[[.13,.24,2.42],[.25,.37,2.34],[.65,.76,2.34],[.77,.88,2.42]])u("metal",f(A,2.24),f(A,S),.009,4),u("metal",f(A,S),f(M,2.24),.009,4);for(let[A,M,S,k]of[[1.82,1.96,.118,.254],[1.96,2.102,.254,.371]])u("gold",c(S,_,A),c(k,_+.12,M),.049),u("metal",c(S-.014,_,A+.022),c(k-.017,_+.12,M+.015),.013)}l("gold",[[3.013,.557],[3.058,.544],[3.134,.383],[3.242,.233],[3.383,.118],[3.408,.101]],6),l("gold",[[3.391,.099],[3.443,.101],[3.47,.069],[3.53,.048],[3.577,.091],[3.64,.075],[3.671,.039]],8);for(let x=0;x<6;x++){let _=x*a/6+Math.PI/6,p=[[.11,3.452],[.24,3.257],[.39,3.159],[.545,3.07],[.626,3.081],[.677,3.135],[.671,3.205],[.623,3.243],[.588,3.209],[.601,3.172]];for(let f=1;f<p.length;f++){let[A,M]=p[f],[S,k]=p[f-1];u("gold",c(S,_,k),c(A,_,M),f<4?.031:.034,6)}}let g={base:t("#817064",e,.91),metal:t("#302b26",i,.66,.28,{emissive:"#20170f",emissiveIntensity:.21}),gold:t("#b28b49",null,.61,.41,{emissive:"#7f5221",emissiveIntensity:.23}),glass:t("#d6c6a6",null,.53,.06,{emissive:"#e4ae62",emissiveIntensity:.62})},m=Object.entries(s).map(([x,_])=>{let p=new Ye,f=[];for(let A=0;A<_.length;A+=3)f.push(_[A]+_[A+2],_[A+1]);return p.setAttribute("position",new fe(_,3)),p.setAttribute("uv",new fe(f,2)),p.computeVertexNormals(),[p,g[x]]});return(x,_,p=0)=>{for(let[f,A]of m)n(x,p,_,.86,.86,.86,A,0,f)}}function Wm({block:n,surface:t,wood:e}){let i={frame:[],gilt:[],pane:[],thread:[]},s=(d,g,m,x,_)=>i[d].push(...g,...m,...x,...x,...m,..._),r=(d,g,m)=>[Math.cos(g)*d,m,Math.sin(g)*d],o=Math.PI*2;function a(d,g,m=6,x=Math.PI/6){for(let _=1;_<g.length;_++)for(let p=0;p<m;p++){let f=p*o/m+x,A=(p+1)*o/m+x,[M,S]=g[_-1],[k,R]=g[_];s(d,r(S,f,M),r(R,f,k),r(S,A,M),r(R,A,k))}}function c(d,g,m,x,_=5){let p=m.map((D,T)=>D-g[T]),f=Math.hypot(...p);if(f<1e-4)return;for(let D=0;D<3;D++)p[D]/=f;let A=Math.abs(p[1])<.9?[0,1,0]:[1,0,0],M=(D,T)=>[D[1]*T[2]-D[2]*T[1],D[2]*T[0]-D[0]*T[2],D[0]*T[1]-D[1]*T[0]],S=M(p,A),k=Math.hypot(...S);for(let D=0;D<3;D++)S[D]/=k;let R=M(p,S),P=(D,T)=>T.map((b,O)=>b+x*(S[O]*Math.cos(D*o/_)+R[O]*Math.sin(D*o/_)));for(let D=0;D<_;D++)s(d,P(D,g),P(D+1,g),P(D,m),P(D+1,m))}for(let d=0;d<5;d++)for(let g=0;g<8;g++){let m=g*o/8,x=(g+1)*o/8,_=p=>[d%2?0:Math.cos(p)*.018,-.028-d*.049+Math.sin(p)*.033,d%2?Math.cos(p)*.018:0];c("frame",_(m),_(x),.006,4)}a("frame",[[-1.01,.283],[-.989,.319],[-.953,.294]]),a("pane",[[-.954,.278],[-.569,.283]]),a("frame",[[-.572,.29],[-.542,.304],[-.528,.29]]),a("pane",[[-.526,.284],[-.375,.306]]),a("frame",[[-.377,.31],[-.349,.332],[-.326,.322],[-.302,.277],[-.265,.082]]);for(let d=0;d<6;d++){let g=d*o/6+Math.PI/6,m=(d+1)*o/6+Math.PI/6;c("frame",r(.289,g,-.967),r(.324,g,-.353),.023),c("gilt",r(.313,g,-.94),r(.345,g,-.389),.0085);let x=(S,k,R=.324)=>{let P=r(R,g,k),D=r(R,m,k);return P.map((T,b)=>T+(D[b]-T)*S)};for(let[S,k]of[[.09,.29],[.29,.5],[.5,.71],[.71,.91]]){let R=(S+k)*.5;c("gilt",x(S,-.345),x(R,-.306),.006,4),c("gilt",x(R,-.306),x(k,-.345),.006,4),c("gilt",x(S,-.96),x(R,-.919,.296),.006,4),c("gilt",x(R,-.919,.296),x(k,-.96),.006,4)}let _=[[.31,-.375],[.39,-.358],[.434,-.326],[.452,-.288],[.43,-.302]];for(let S=1;S<_.length;S++)c("gilt",r(_[S-1][0],g,_[S-1][1]),r(_[S][0],g,_[S][1]),.015,5);let[p,f,A]=r(.423,g,-.383),M=S=>[p,S,A];c("thread",M(f),M(-1.04),.007,5),c("gilt",M(-.735),M(-.695),.015,6),c("thread",M(-.891),M(-.73),.022,6),c("gilt",M(-1.022),M(-.985),.015,6),c("thread",M(-1.283),M(-1.015),.023,8);for(let S=0;S<5;S++)c("thread",[p+Math.cos(S*o/5)*.021,-1.272,A+Math.sin(S*o/5)*.021],[p+Math.cos(S*o/5)*.024,-1.309,A+Math.sin(S*o/5)*.024],.005,4)}c("thread",[0,-1.02,0],[0,-1.13,0],.009,5),c("gilt",[0,-1.15,0],[0,-1.12,0],.019,7),c("thread",[0,-1.34,0],[0,-1.14,0],.029,8);let l={frame:t("#704539",e,.71,.18,{emissive:"#361b12",emissiveIntensity:.24}),gilt:t("#bc9970",null,.63,.36,{emissive:"#7f552e",emissiveIntensity:.24}),pane:t("#e0d2b6",null,.67,.06,{emissive:"#dfab68",emissiveIntensity:.65}),thread:t("#a34836",null,.94,0,{emissive:"#632318",emissiveIntensity:.23})},u=Object.entries(i).map(([d,g])=>{let m=new Ye,x=[];for(let _=0;_<g.length;_+=3)x.push(g[_]+g[_+2],g[_+1]);return m.setAttribute("position",new fe(g,3)),m.setAttribute("uv",new fe(x,2)),m.computeVertexNormals(),[m,l[d]]});return(d,g,m=3.98)=>{for(let[x,_]of u)n(d,m,g,.89,.89,.89,_,0,x)}}var wh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),yi=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;var Xm=[{id:"north",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:-425,lo:-222,hi:517,inward:1},{id:"east",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:517,lo:-425,hi:521,inward:-1},{id:"south",label:"\u042E\u0436\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"x",wall:521,lo:-222,hi:517,inward:-1},{id:"west",label:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430",axis:"z",wall:-222,lo:-425,hi:521,inward:1}],Gf=(n,t,e,i,s)=>{let r=n.wall+Math.min(i*n.inward,s*n.inward),o=n.wall+Math.max(i*n.inward,s*n.inward);return n.axis==="x"?wh(t,r,e,o):wh(r,t,o,e)},Hf=Xm.map(n=>({...n,b:Gf(n,n.lo-1.44,n.hi+1.44,-1.44,1.44)})),qm=[{id:"north-west",x:-222,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"north-east",x:517,z:-425,label:"\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-east",x:517,z:521,label:"\u042E\u0433\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"},{id:"south-west",x:-222,z:521,label:"\u042E\u0433\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0443\u0433\u043B\u043E\u0432\u0430\u044F \u0431\u0430\u0448\u043D\u044F"}].map(n=>({...n,b:wh(n.x-1.44,n.z-1.44,n.x+1.44,n.z+1.44)})),Ba=[["north",208,"garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0441\u0430\u0434\u0430"],["north",488,"tower-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0431\u0430\u0448\u043D\u0438"],["east",-154,"east-garden-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0441\u0430\u0434\u0430 \u041D\u0438\u043D\u0448\u043E\u0443"],["east",236,"east-service-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432"],["south",20,"south-guard-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0445 \u0434\u0432\u043E\u0440\u043E\u0432"],["south",310,"south-servant-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0430 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438"],["west",205,"west-kitchen-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u043A\u0443\u0445\u043E\u043D\u044C"],["west",-169,"west-residence-stairs","\u041B\u0435\u0441\u0442\u043D\u0438\u0446\u0430 \u0443 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0445 \u0440\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0439"]].map(([n,t,e,i])=>{let s=Xm.find(r=>r.id===n);return{...s,t,id:e,label:i,run:Gf(s,t-1.94,t+1.94,3.74,23.74),landing:Gf(s,t-1.94,t+1.94,1.3,3.76)}}),ny=wh(193.25,-426.38,501.5,-423.51),Wf={level:8.77,half:1.44,segments:Hf,corners:qm,stairs:Ba};function ps(n,t){for(let e of Hf)if(yi(e.b,n,t))return 8.77;for(let{run:e,landing:i,axis:s,wall:r,inward:o}of Ba){if(yi(i,n,t))return 8.77;if(yi(e,n,t))return 8.77*Math.max(0,Math.min(1,(23.74-((s==="x"?t:n)-r)*o)/20))}return null}function Ym(n,t){return yi(ny,n,t)||Ba.slice(0,2).some(e=>yi(e.run,n,t)||yi(e.landing,n,t))}function Zm(n,t){for(let e of qm)if(yi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:e.label,surface:"stone"};for(let e of Hf)if(yi(e.b,n,t))return{id:"wall-patrol",zone:"north-wall",label:"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \xB7 "+e.label.toLowerCase(),surface:"stone"};for(let{run:e,landing:i,id:s,label:r}of Ba)if(yi(e,n,t)||yi(i,n,t))return{id:s,zone:"north-wall",label:r,surface:"stone"};return null}var Xf=(n,t)=>Ba.some(e=>yi(e.run,n,t)||yi(e.landing,n,t));var Mo=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),Jm=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,iy=["\u0421\u0430\u0434 \u043F\u0438\u043E\u043D\u043E\u0432","\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0421\u0430\u0434 \u0443 \u043F\u0440\u0443\u0434\u0430","\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434","\u0414\u0432\u043E\u0440 \u0441 \u0431\u0435\u0441\u0435\u0434\u043A\u043E\u0439","\u0421\u0430\u0434 \u0441 \u043B\u043E\u0442\u043E\u0441\u0430\u043C\u0438"];function $m(n,t,e,{wall:i,edge:s,gate:r,hall:o,track:a,lawn:c,trees:l,lanterns:u,galleries:d,rockeries:g,water:m,keypoints:x},_,p){let f=+n.split("-").at(-1),A=n.startsWith("east"),[M,S]=[(e.x0+e.x1)*.5,(e.z0+e.z1)*.5],k=f%2?"w":"e",R=f%2?"e":"w",P=k==="w"?1:-1,D=e.z1-Math.min(11,(e.z1-e.z0)*.25),T=e.z0+10.2,b=S+.4,O=R==="w"?e.x0:e.x1,Y={id:n,name:t,b:e,wing:A?"east-palaces":"west-palaces",frontZ:D,backZ:T,entryX:k==="w"?e.x0:e.x1,wx:O,mid:b,theme:iy[f]};_.push(Y);let X=e.x1-e.x0;o(n+":main",Mo(M-X*.255,e.z0+2.68,M+X*.255,e.z0+8.13),"ladies","s",!0),o(n+":chamber",Mo(M+P*X*.13-3.1,e.z1-5,M+P*X*.13+3.1,e.z1-1.6),"ladies","n",!1),s(e.x0,b,e.x1,b,[{at:M,half:1.43}],2.19,.42),r(n+":garden",t+" \xB7 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0441\u0430\u0434",M,b,"z",1,!1);let nt=[[Y.entryX,D],[M,D],[M,b],[M,T],[O,T]];a(nt,1.34,"residence"),a([[M,e.z0+8.14],[M,T]],1.18,"residence");let ct=M-P*X*.3,it=b-1.44;a([[ct,e.z0+3.7],[ct,it]],1.35,"ladies",!0),a([[ct,it],[M,it]],.98,"residence");let _t=Mo(M-X*.26,b+.94,M-X*.1,D-1.43),ot=Mo(M+X*.1,b+.94,M+X*.26,D-1.43);for(let jt of[_t,ot])jt.z1-jt.z0>.55&&c(jt,0);let St=M+P*X*.3,Rt=b-2.85,Ot=Mo(St-3.3,Rt-2.2,St+3.3,Rt+2);if(c(Ot,0),p.plots.push({x:St,z:Rt,kind:f===3?"bamboo":f===1?"rock":f===2||f===5?"pond":f===4?"pavilion":"peony",n:f,wing:Y.wing}),f===2||f===5){let jt=Mo(St-3.04,Rt-1.84,St+3.04,Rt+1.57);m.push({id:n+":pond",b:jt})}else f===4?d.push({x:St-2.2,z:Rt,a:St+2.2,b:Rt,w:1.45,pavilion:!0,carved:!0}):f===1?g.push({x:St+.7,z:Rt,r:1.32,h:1.27},{x:St-1.43,z:Rt+.35,r:.61,h:.58}):f===0&&l.push({x:St+1.8,z:Rt+.68,s:.68});for(let jt of[-1,1]){let Qt=M+jt*X*.25;p.benches.push({x:Qt,z:e.z1-2,w:1.9,d:.56}),u.push([M+jt*2.35,b-1.55],[M+jt*2.43,e.z0+8.8])}return x.push({id:n+":forecourt",x:M,z:D},{id:n+":back-garden",x:M,z:T}),Y}function Km(n,t,e){let i=n.find(r=>Jm(r.b,t,e));if(!i)return null;let s=e<i.mid;return{id:i.id+(s?":garden":":courtyard"),zone:i.wing,label:i.name+" \xB7 "+(s?i.theme.toLowerCase():"\u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u0434\u0432\u043E\u0440")}}function jm(n,t,e){if(!t||!n.some(i=>Jm(i.b,t.x,t.z)))return null;for(let i=.25;i<12;i+=.25)for(let s=0;s<24;s++){let r=s*Math.PI/12,o=t.x+Math.cos(r)*i,a=t.z+Math.sin(r)*i;if(e(o,a))return{...t,x:o,z:a}}return null}var Eh=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),qf=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,Qm={northwest:["\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u043A\u0438","\u0414\u0432\u043E\u0440 \u0442\u0430\u0440\u044B","cargo","cart"],"archives-inner":["\u0414\u0432\u043E\u0440 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0445 \u0441\u043A\u043B\u0430\u0434\u043E\u0432","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u044B\u0434\u0430\u0447\u0438","records","cargo"],kitchen:["\u0414\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A \u043A \u043A\u0443\u0445\u043D\u044F\u043C","\u0414\u0432\u043E\u0440 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0445 \u043F\u0440\u0438\u043F\u0430\u0441\u043E\u0432","food","jar"],workshops:["\u041F\u043E\u0433\u0440\u0443\u0437\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0445","\u0414\u0432\u043E\u0440 \u0440\u0435\u043C\u0435\u0441\u043B\u0435\u043D\u043D\u0438\u043A\u043E\u0432","timber","workbench"],"guards-west":["\u041A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440","\u0414\u0432\u043E\u0440 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u0440\u0430\u0443\u043B\u0430","bench","cargo"],"east-service":["\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u043E\u0441\u0442\u0430\u0432\u043E\u043A","\u0414\u0432\u043E\u0440 \u043B\u0435\u043A\u0430\u0440\u0441\u043A\u0438\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","records"],attendants:["\u0414\u0432\u043E\u0440 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0445 \u0433\u043E\u043D\u0446\u043E\u0432","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","bench","cart"],"east-service-small":["\u0414\u0432\u043E\u0440 \u0436\u0435\u043D\u0441\u043A\u043E\u0439 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438","\u0414\u0432\u043E\u0440 \u043C\u0430\u043B\u044B\u0445 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0445","jar","cargo"]},t0=Object.keys(Qm);function e0(n,t,{hall:e,track:i,galleries:s,lawn:r,trees:o,lanterns:a,keypoints:c},l,u){let[d,g,m,x]=Qm[n],_=t.x1-t.x0,p=t.z1-t.z0,f=(t.x0+t.x1)*.5,A=(t.z0+t.z1)*.5,M=Math.min(11,p*.21),S=Math.min(23,_*.32),k=t.z0+2.9,R=t.z1-2.9,P=f-_*.27,D=f+_*.27;e(n+":store",Eh(P-S*.5,k,P+S*.5,k+M),"service","s",!0),e(n+":work",Eh(D-S*.5,R-M,D+S*.5,R),"service","n",!0);let T=[f,t.z1-6.1],b={id:n,b:t,front:d,back:g,x:f,z:A,entry:T};l.push(b),i([[f,t.z0],[f,t.z1]],Math.min(_*.09,3.8),"service"),i([[t.x0,t.z1-Math.min(11,p*.25)],[t.x1,t.z1-Math.min(11,p*.25)]],1.49,"service");for(let[Y,X]of[[P,1],[D,-1]]){let nt=Y+(Y<f?-1:1)*S*.42,ct=X===1?k+M+3.3:t.z0+4,it=X===1?t.z1-12:R-M-3.3;it-ct>6.1&&(i([[nt,ct],[nt,it]],1.63,"service",!0),i([[nt,(ct+it)/2],[f,(ct+it)/2]],1.37,"service"))}let O=[[P,A+p*.095,m],[D,A-p*.095,x]];for(let[Y,X,nt]of O){let ct=Eh(Y-3.05,X-2.02,Y+3.05,X+2.02);u.push({kind:nt,x:Y,z:X,b:ct}),a.push([Y-3.47,X+2.2],[Y+3.47,X-2.23])}if(p>45)for(let Y of[-1,1]){let X=f+Y*_*.12,nt=t.z0+p*.22;r(Eh(X-2.2,nt-2.05,X+2.2,nt+2.05),0),o.push({x:X,z:nt,s:.73})}c.push({id:n+":service-front",x:f,z:t.z1-6.1},{id:n+":service-back",x:f,z:t.z0+6.1})}function n0(n,t,e){let i=n.find(s=>qf(s.b,t,e));return i?{id:i.id+(e<i.z?":back":":front"),label:e<i.z?i.back:i.front,zone:i.id==="east-service-small"?"east-palaces":i.id}:null}function i0(n,t,e){if(!t||!n.some(s=>qf(s.b,t.x,t.z)))return null;for(let s=.25;s<13;s+=.25)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=t.x+Math.cos(o)*s,c=t.z+Math.sin(o)*s;if(e(a,c))return{...t,x:a,z:c}}let i=n.find(s=>qf(s.b,t.x,t.z));return{...t,x:i.entry[0],z:i.entry[1]}}var Th=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),s0=[{id:"south-gate-west",x:142,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate",x:162,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0430\u0440\u043A\u0430"},{id:"south-gate-east",x:182,z:521,axis:"z",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0430\u0440\u043A\u0430"}],r0=[{id:"umen-west-side",x:122,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"},{id:"umen-east-side",x:202,z:536,axis:"x",label:"\u0423\u043C\u044D\u043D\u044C \xB7 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"}],cn={base:{x0:113,x1:211,z:521,d:12.4,h:8.77},fronts:s0,side:r0,portals:[...s0,...r0],wing:{z0:526.8,z1:545,d:5.7,h:8.77},apron:Th(109,522,215,550),inner:Th(115,464,209,514),bridgeLandings:[Th(124,431,200,440.9),Th(124,462.1,200,471)],bridgeXs:[133,147.5,162,176.5,191]};var o0=[229,432];var c0={x0:-338,x1:633,z0:-541,z1:638},gs=([n,t])=>[n-o0[0],t-o0[1]],Ue=(n,t,e,i)=>({x0:n,z0:t,x1:e,z1:i}),wr=(n,t,e,i)=>Ue(n-229,t-432,e-229,i-432),ci=(n,t,e,i=0)=>t>=n.x0-i&&t<=n.x1+i&&e>=n.z0-i&&e<=n.z1+i,Yf=n=>[(n.x0+n.x1)/2,(n.z0+n.z1)/2],sy=(n,t,e,i,s)=>Ue(Math.min(n,e)-s,Math.min(t,i)-s,Math.max(n,e)+s,Math.max(t,i)+s);var l0=[Ue(-14,-103,119,24),Ue(108,-32,255,-9),Ue(231,-144,286,-18)],Zf=[{x:33.1,z:17.92,axis:"z",id:"southCourt:s:33.1",name:"\u041A\u0440\u044B\u043B\u043E \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",line:[[33.1,17.92],[33.1,30]]},{x:31.1,z:-43.96,axis:"z",id:"archiveCourt:n:31.1",name:"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C",line:[[31.1,-43.96],[31.1,-49.5],[-19.5,-49.5]]},{x:75.24,z:-94.76,axis:"z",id:"upperCourt:n:75.24",name:"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443",line:[[75.24,-94.76],[75.24,-111]]},{x:285,z:-124,axis:"x",id:"waitingCourt:e:-124",name:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430",line:[[285,-124],[292,-124]]},{x:285,z:-131.2,axis:"x",id:"waitingGarden:e:-131.2",name:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",line:[[285,-131.2],[289.2,-131.2],[289.2,-140.5],[292,-140.5]]}],br=[],Ha=[],Va=[],h0=[],Ws=[],bo=[],Jf=[],wo=[],Wa=[],Hs=[],ti=[],So=[],u0=[],Xa=[],Ga=[],$f=[],Ni={},li=[],qa=[],Kf={plots:[],benches:[]},Ah=[],jf=[],Mi={ritual:[],ritualObjects:[],links:[],paving:[]};function Qe(n,t,e="street",i=!1){let s=[];for(let r=1;r<n.length;r++){let[o,a]=n[r-1],[c,l]=n[r],u=sy(o,a,c,l,t);Ws.push(u),s.push(u),i&&So.push({x:o,z:a,a:c,b:l,w:t,carved:e==="ladies"})}return e!=="street"&&u0.push({line:n,kind:e}),s}var Ke=(n,t,e="street",i=!1)=>Qe(n.map(gs),t,e,i);function ka(n,t,e,i,s=3.1,r=.68){if(Math.hypot(e-n,i-t)<.1)return;let o=t===i?Ue(Math.min(n,e),t-r*.5,Math.max(n,e),t+r*.5):Ue(n-r*.5,Math.min(t,i),n+r*.5,Math.max(t,i));br.push({x:n,z:t,a:e,b:i,h:s,d:r,area:o})}function Sr(n,t,e,i,s,r=1,o=!1,a=!0){let c={id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o,connected:a};return Ha.push(c),c}function Qn(n,t,e,i,s=[],r=3.1,o=.68){let a=t===i,c=a?n:t;for(let{at:l,half:u}of s.slice().sort((d,g)=>d.at-g.at))a?ka(c,t,l-u,t,r,o):ka(n,c,n,l-u,r,o),c=l+u;a?ka(c,t,e,t,r,o):ka(n,c,n,i,r,o)}function ms(n,t,e="residence",i="s",s=!0){let[r,o]=Yf(t),a=t.x1-t.x0,c=t.z1-t.z0;Va.push({id:n,x:r,z:o,w:a,d:c,b:t,kind:e,face:i}),s&&h0.push({x:r,z:i==="s"?t.z1:t.z0,face:i})}function Gs(n,t=3){Jf.push(n);for(let e=0;e<t;e++){let i=(e*.618+.16)%1,s=(e*.377+.29)%1;Hs.push({x:n.x0+(n.x1-n.x0)*(.15+.7*i),z:n.z0+(n.z1-n.z0)*(.16+.68*s),s:.9+e%3*.12})}}function Ya(n,t,e,i="sn",s="residence"){let r=wr(...e);Ni[n]=t,bo.push({id:n,b:r,style:s});let[o,a]=Yf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=(S,k,R,P,D,T)=>i.includes(S)?(Sr(n+":"+S,t,R,P,D,T,S==="s"),Qe(D==="z"?[[R,P-3],[R,P+3]]:[[R-3,P],[R+3,P]],1.37),[{at:k,half:1.43}]):[],d=n==="imperial-garden"?162:o,g=n==="ancestral"?r.z1-5:r.z1-Math.min(11,l*.25),m=s==="ladies",x=m&&!i.includes("w")?r.z0+10.2:g,_=m&&!i.includes("e")?r.z0+10.2:g,p=()=>u("w",x,r.x0,x,"x",1),f=()=>u("e",_,r.x1,_,"x",-1);if(m&&(i+="we"),Qn(r.x0,r.z0,r.x1,r.z0,u("n",d,d,r.z0,"z",1)),Qn(r.x0,r.z1,r.x1,r.z1,u("s",d,d,r.z1,"z",-1)),Qn(r.x0,r.z0,r.x0,r.z1,p()),Qn(r.x1,r.z0,r.x1,r.z1,f()),m)return $m(n,t,r,{wall:ka,edge:Qn,gate:Sr,hall:ms,track:Qe,lawn:Gs,trees:Hs,lanterns:ti,galleries:So,rockeries:Ga,water:wo,keypoints:li},qa,Kf),r;if(t0.includes(n))return e0(n,r,{hall:ms,track:Qe,galleries:So,lawn:Gs,trees:Hs,lanterns:ti,keypoints:li},Ah,jf),r;if(Gd(n,r,{track:Qe,edge:Qn,gate:Sr,hall:ms,lawn:Gs,trees:Hs,rockeries:Ga,lanterns:ti,keypoints:li,exits:i},Mi)||(li.push({id:n,x:o,z:r.z1-4}),s==="garden")||s==="plaza"||Nd(n,r,{track:Qe,edge:Qn,gate:Sr,hall:ms,lawn:Gs,lanterns:ti,keypoints:li},$f))return r;let A=Math.min(c*.57,45),M=Math.min(l*.25,16);if(ms(n+":main",Ue(o-A/2,r.z0+5,o+A/2,r.z0+5+M),s),c>28&&l>27){let S=Math.min(l*.44,30),k=Math.min(8,c*.17),R=a+1,P=i.includes("w")?4.6:3,D=i.includes("e")?4.6:3;ms(n+":west",Ue(r.x0+P,R-S/2,r.x0+P+k,R+S/2),s,"s",!1),ms(n+":east",Ue(r.x1-D-k,R-S/2,r.x1-D,R+S/2),s,"s",!1)}if(c>38&&l>36)for(let S of[-1,1]){let k=o+S*c*.23,R=Ue(k-c*.105,r.z1-l*.32,k+c*.105,r.z1-4);Gs(R,3)}return ti.push([o-3.1,r.z1-4],[o+3.1,r.z1-4]),r}function ry(n,t,e=null){wo.push({id:n,b:t,span:e}),e&&(Wa.push({id:n+":bridge",b:e}),Ws.push(e))}function Ch(n,t,e,i="sn",s=!1){let r=Ya(n,t,e,i,"garden"),[o,a]=Yf(r),c=r.x1-r.x0,l=r.z1-r.z0,u=n==="imperial-garden",d=u?162:o;Qe([[d,r.z0],[d,r.z1]],7*.5,"garden");let m=u?o-c*.13:d+(s?-1:1)*c*.22,x=c*.142,_=l*.18,p=Ue(m-x,a-_,m+x,a+_);ry(n+":pond",p,Ue(p.x0-2,a-1.6,p.x1+2,a+1.6)),Qe([[d,a],[m+Math.sign(m-d)*(x+4),a]],1.6,"garden");for(let A of[-1,1]){let M=o+A*c*.24;Gs(Ue(M-c*.16,r.z0+4,M+c*.16,a-_-2),5),Gs(Ue(M-c*.16,a+_+2,M+c*.16,r.z1-4),5),ti.push([d+A*4.4,a-l*.32],[d+A*4.4,a+l*.32])}let f=u?d+21:d-(s?-1:1)*c*.22;return Qe([[d,a],[f,a]],1.5,"garden"),So.push({x:f-3,z:a,a:f+3,b:a,w:2.25,pavilion:!0}),r}var Nn=391;for(let[n,t,e,i,s]of[["outer-south","\u0417\u0430\u043B \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",668,96,39],["outer-middle","\u0417\u0430\u043B \u0421\u0440\u0435\u0434\u0438\u043D\u043D\u043E\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",600,51,28],["outer-north","\u0417\u0430\u043B \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438",523,82,32],["family-dry","\u0426\u044F\u043D\u044C\u0446\u0438\u043D-\u0433\u0443\u043D",373,65,28],["family-union","\u0426\u0437\u044F\u043E\u0442\u0430\u0439-\u0434\u044F\u043D\u044C",292,41,23],["family-empress","\u041A\u0443\u043D\u044C\u043D\u0438\u043D-\u0433\u0443\u043D",216,62,28]]){let r=n.startsWith("family-"),o=wr(Nn-i/2,e-s/2,Nn+i/2,e+s/2),a=r?1.52:n==="outer-south"?3.57:2.55,c=r?4.8:8.6,l=r?5.8:11.2,u=r?5:9.1,d=Ue(o.x0-c,o.z0-c,o.x1+c,o.z1+c),g=[{face:"s",b:Ue(Nn-229-u,d.z1,Nn-229+u,d.z1+l)},{face:"n",b:Ue(Nn-229-u,d.z0-l,Nn-229+u,d.z0)}];Xa.push({id:n,top:d,ramps:g,h:a}),ms(n,o,"royal","s",!1),Va.at(-1).base=a,Va.at(-1).monument=!0;let m=wr(Nn-i/2-14,e-s/2-15,Nn+i/2+14,e+s/2+15);bo.push({id:r?"imperial-family":n,b:m,style:"plaza"}),Ni[r?"imperial-family":n]=r?"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0442\u0440\u0438 \u0434\u0432\u043E\u0440\u0446\u0430":t,li.push({id:n,x:Nn-229,z:e+s/2+4-432})}Mi.links=Bd(Xa,162);Mi.paving.push(wr(265,478,517,819));for(let[n,t,e]of[[100,298,"west-promenade"],[224,298,"east-promenade"]])Qe([[n,295],[n,124]],2.15,"ceremony",!0),li.push({id:e,x:n,z:t});for(let[n,t]of[[121.5,285],[202.5,285],[121.5,280],[202.5,280]])Mi.ritualObjects.push({x:n,z:t,r:.78,kind:"bronze"});Ya("grand-plaza","\u041F\u0430\u0440\u0430\u0434\u043D\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",[270,720,512,803],"","plaza");for(let n=br.length-4;n<br.length;n++)n>=0&&(br[n].remove=!0);for(let[n,t,e]of[["inner-gate",440,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430"],["taihe-gate",830,"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u044B\u0441\u0448\u0435\u0439 \u0433\u0430\u0440\u043C\u043E\u043D\u0438\u0438"]]){let[i,s]=gs([Nn,t]);Sr(n,e,i,s,"z",-1,!0),Qn(i-42,s,i+42,s,[{at:i,half:1.43}],4.1,.85),bo.push({id:n,b:wr(Nn-48,t-8,Nn+48,t+8),style:"plaza"}),Ni[n]=e,li.push({id:n,x:i,z:s+3})}Ke([[Nn,950],[Nn,145]],5.5,"axis");for(let n of[281,501])for(let t of[735,755,775,793])ti.push(gs([n,t]));for(let n of[306,476])for(let t of[748,780]){let[e,i]=gs([n,t]);Hs.push({x:e,z:i,s:1.04})}for(let n of[382,400])for(let t of[727,752,783])ti.push(gs([n,t]));Ke([[Nn,44],[Nn,9]],5.8,"axis");Ke([[280,728],[280,793]],2.45,"gallery",!0);Ke([[502,728],[502,793]],2.45,"gallery",!0);for(let n of[300,486])Ke([[n,910],[n,165]],3.5,"axis");for(let n of[907,840,759,706,637,563,474,420,340,270,169,100,34])Ke([[35,n],[714,n]],2.6,"cross");Ke([[31,37],[31,926],[716,926],[716,37],[31,37]],3,"ring");for(let n of[168,229,607,695])Ke([[n,38],[n,916]],2.25,"cross");var oy=[["northwest","\u0421\u0435\u0432\u0435\u0440\u043E-\u0437\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[53,48,190,130],"sew","service"],["archives-inner","\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u0441\u043A\u043B\u0430\u0434\u044B \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[53,181,137,284],"sew","service"],["queen-mother","\u041F\u043E\u043A\u043E\u0438 \u0432\u0434\u043E\u0432\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0439 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u0440\u0438\u0446\u044B",[54,320,159,444],"snew","residence"],["kitchen","\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0435 \u043A\u0443\u0445\u043D\u0438",[65,561,170,645],"snw","service"],["workshops","\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0438\u0435 \u0438 \u0441\u043B\u0443\u0436\u0431\u044B",[61,685,170,764],"snw","service"],["guards-west","\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u043A\u0430\u0440\u0430\u0443\u043B\u044C\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B",[58,809,172,869],"senw","service"],["west-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0423\u0438\u043D",[200,571,275,715],"se","royal"],["east-culture","\u041F\u0430\u043B\u0430\u0442\u044B \u0412\u044D\u043D\u044C\u0445\u0443\u0430",[515,581,588,713],"swn","royal"],["east-service","\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u0438 \u043B\u0435\u0447\u0435\u0431\u043D\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",[615,670,700,745],"nwes","service"],["attendants","\u0414\u0432\u043E\u0440 \u043A\u0443\u0440\u044C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438",[567,797,706,869],"swne","service"],["princes","\u042E\u0436\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[600,482,706,565],"snew","residence"],["north-east-princes","\u0421\u0435\u0432\u0435\u0440\u043E-\u0432\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0434\u0432\u043E\u0440\u044B \u043F\u0440\u0438\u043D\u0446\u0435\u0432",[480,48,600,135],"swe","residence"],["ancestral","\u0425\u0440\u0430\u043C \u043F\u0440\u0435\u0434\u043A\u043E\u0432",[481,373,581,433],"swe","royal"],["retirement","\u041A\u043E\u043C\u043F\u043B\u0435\u043A\u0441 \u041D\u0438\u043D\u0448\u043E\u0443",[624,278,705,429],"snwe","royal"],["east-service-small","\u0414\u0432\u043E\u0440 \u043F\u0440\u0438\u0441\u043B\u0443\u0433\u0438 \u0438 \u043A\u043B\u0430\u0434\u043E\u0432\u044B\u0435",[531,298,573,323],"w","service"]];for(let n of oy)Ya(...n);var f0=[[[46,272],[49,272],[49,309],[162,309],[282,309],[282,270],[286,270]],[[322.5,149],[322.5,111],[318,111],[318,10],[352.8,10],[352.8,-4],[352,-4]],[[252,-4],[248,-4],[248,25],[169,25]],[[216,124],[252,124],[252,112],[286,112]]];for(let n of f0)Qe(n,1.81,"ceremony");Mi.walks=f0;for(let n of Mi.ritual)Mi.paving.push(n.b);var d0=[[[-188,-389],[-188,428],[-177,433]],[[493,212],[493,427],[479,433]],[[-111.5,213],[-111.5,230],[-113.5,230],[-113.5,253]],[[-113.5,332],[-113.5,348],[-114,348],[-114,377]],[[428.5,313],[428.5,340],[407.5,340],[407.5,365]],[[-222,183],[-188,183]]];for(let n of d0)Qe(n,2.14,"service-lane");for(let n of Ah)for(let t of Ha.filter(e=>e.id.startsWith(n.id+":")&&e.axis==="x")){let e=t.x<n.x?t.x<-30?-188:t.x-13:t.x>370?493:t.x+13;Qe([[t.x,t.z],[e,t.z]],1.46,"service-lane"),Math.abs(e-t.x)>18&&So.push({x:t.x+(e-t.x)*.34,z:t.z,a:t.x+(e-t.x)*.59,b:t.z,w:1.55})}var ay=["\u0421\u044F\u043D\u044C\u0444\u0443-\u0433\u0443\u043D","\u0427\u0443\u0441\u044E-\u0433\u0443\u043D","\u0427\u0430\u043D\u0447\u0443\u043D\u044C-\u0433\u0443\u043D","\u0418\u043A\u0443\u043D\u044C-\u0433\u0443\u043D","\u0422\u0430\u0439\u0446\u0437\u0438-\u0434\u044F\u043D\u044C","\u042E\u043D\u0448\u043E\u0443-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?269:184,e=174+Math.floor(n/2)*45;Ya("west-palaces-"+n,ay[n],[t,e,t+62,e+35],n%2?"w":"e","ladies")}Ke([[259,166],[259,319]],3.25,"ladies",!0);Ke([[175,161],[175,312],[259,312],[339,312],[339,161],[259,161],[175,161]],2.25,"residence");Ke([[259,161],[242,156],[242,112]],1.65,"garden");for(let n of qa.filter(t=>t.wing==="west-palaces"))Qe([[n.wx,n.backZ],[n.wx<30?-54:110,n.backZ]],1.32,"residence");var cy=["\u0427\u0436\u0443\u043D\u0446\u0443\u0439-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u044A\u044F\u043D-\u0433\u0443\u043D","\u0427\u044D\u043D\u0446\u044F\u043D\u044C-\u0433\u0443\u043D","\u042E\u043D\u0445\u044D-\u0433\u0443\u043D","\u0426\u0437\u0438\u043D\u0436\u044D\u043D\u044C-\u0433\u0443\u043D","\u042F\u043D\u044C\u0441\u0438-\u0433\u0443\u043D"];for(let n=0;n<6;n++){let t=n%2?531:471,e=182+Math.floor(n/2)*37;Ya("east-palaces-"+n,cy[n],[t,e,t+40,e+30],n%2?"w":"e","ladies")}Ke([[521,163],[521,339]],3.4,"east");Ke([[463,169],[463,295],[521,295],[576,295],[576,169],[521,169],[463,169]],2.12,"residence");Ke([[521,169],[521,154],[454,154],[454,118.25],[455.9,118.25]],1.78,"garden",!0);for(let n of qa.filter(t=>t.wing==="east-palaces"))Qe([[n.wx,n.backZ],[n.wx<292?234:347,n.backZ]],1.32,"residence");Ke([[521,338],[521,357],[475,357]],2.1,"cross",!0);Ke([[516,171],[516,265]],1.25,"ladies",!0);Ke([[526,273],[526,335]],1.25,"ladies",!0);for(let n of[177,193,213,226,250,275,296,318])for(let t of[515,527])ti.push(gs([t,n]));Ch("imperial-garden","\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0430\u0434",[246,44,456,143],"snwe");for(let[n,t,e,i]of[[292,62,2.4,2.1],[297,62,3.8,4.4],[303,64,3,3.5],[308,66,2.1,1.8],[300,69,2.7,2.3],[312,65,1.65,1],[289,66,1.6,1.25],[417,91,1.15,.88],[422,94,1.3,1],[671,196,1.7,1.5],[104,484,1.46,1.35]]){let[s,r]=gs([n,t]);Ga.push({x:s,z:r,r:e,h:i})}Ke([[331,61],[331,75],[302,75]],1.5,"garden");Ch("cining-garden","\u0421\u0430\u0434 \u0426\u044B\u043D\u0438\u043D",[48,464,152,533],"ne",!0);Ch("qianlong-garden","\u0421\u0430\u0434 \u041D\u0438\u043D\u0448\u043E\u0443",[626,157,704,245],"snwe");Ch("east-garden-court","\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",[578,220,597,278],"sn",!0);Ke([[391,143],[391,169]],2.75,"garden");Ke([[246,118.25],[207,118.25],[207,169]],2.3,"garden",!0);Ke([[665,245],[665,262],[664.5,262],[664.5,278]],2.15,"garden",!0);var Cn=(n,t,e=1.8)=>{let i=Ha.find(r=>r.id===n);if(!i)throw Error(n);let s=[[i.x,i.z],...t.map(gs)];for(let r=1;r<s.length;r++)if(s[r][0]!==s[r-1][0]&&s[r][1]!==s[r-1][1])throw Error(n+" nonorthogonal");Qe(s,e,"residential")};Cn("queen-mother:s",[[106.5,454],[100,454],[100,464]]);Cn("queen-mother:n",[[106.5,304],[168,304],[168,270]]);Cn("queen-mother:w",[[39,433],[39,454],[100,454]]);Cn("north-east-princes:s",[[540,154],[607,154],[607,234],[626,234]]);Cn("north-east-princes:e",[[607,124],[607,154]]);Cn("qianlong-garden:n",[[665,146],[607,146]]);Cn("qianlong-garden:e",[[716,234],[716,267],[664.5,267],[664.5,278]]);Cn("retirement:w",[[607,418],[607,471],[653,471],[653,482]]);Cn("retirement:s",[[664.5,449],[607,449]]);Cn("retirement:e",[[716,418],[716,611]]);Cn("princes:w",[[592,554],[592,559],[551.5,559],[551.5,581]]);Cn("princes:e",[[716,554]]);Cn("princes:s",[[653,615],[716,615]]);Cn("queen-mother:e",[[169,433],[169,522],[152,522]]);Cn("cining-garden:e",[[100,522]]);Cn("qianlong-garden:w",[[665,234]]);Cn("qianlong-garden:e",[[665,234]]);Ke([[581,417],[607,417],[607,475]],2.25,"cross",!0);var ly=wr(42,875,711,892);wo.push({id:"bridges",b:ly});for(let n of[362,376.5,391,405.5,420]){let t=n===391?3.72:2.8,e=wr(n-t,872,n+t,895);Wa.push({id:"golden-water-"+n,b:e,axis:"z"}),Ws.push(e)}Ke([[31,870],[721,870]],2.6,"riverbank");Ke([[31,899],[721,899]],2.6,"riverbank");for(let[n,t,e,i]of[["north-gate",391,7,"z"],["south-gate",391,953,"z"],["west-gate",7,615,"x"],["east-gate",746,615,"x"]]){let[s,r]=gs([t,e]),o=Sr(n,{"north-gate":"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","south-gate":"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0423\u043C\u044D\u043D\u044C","west-gate":"\u0417\u0430\u043F\u0430\u0434\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430","east-gate":"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430"}[n],s,r,i,n==="south-gate"||n==="east-gate"?-1:1,!0);o.perimeter=!0,n==="south-gate"&&Object.assign(o,cn.fronts[1],{monument:"umen"}),li.push({id:n,x:s+(i==="x"?n==="west-gate"?4:-4:0),z:r+(i==="z"?n==="north-gate"?4:-4:0)})}Qn(-222,-425,517,-425,[{at:162,half:1.43}],8.7,4.2);Qn(-222,521,cn.base.x0,521,[],8.7,4.2);Qn(cn.base.x1,521,517,521,[],8.7,4.2);function p0(...n){let t=br.length;Qn(...n);for(let e of br.slice(t))e.umen=!0}p0(cn.base.x0,521,cn.base.x1,521,cn.fronts.map(n=>({at:n.x,half:1.43})),8.77,cn.base.d);for(let n of cn.side)p0(n.x,cn.wing.z0,n.x,cn.wing.z1,[{at:n.z,half:1.43}],8.77,cn.wing.d);for(let n of[...cn.fronts.filter(t=>t.id!=="south-gate"),...cn.side]){let t=Sr(n.id,n.label,n.x,n.z,n.axis,n.axis==="x"?n.x<162?-1:1:-1,!0);t.monument="umen",li.push({id:n.id,x:n.x,z:n.axis==="z"?n.z-8:n.z})}Ws.push(cn.apron,cn.inner,...cn.bridgeLandings);for(let n of cn.bridgeXs){Qe([[n,429],[n,443]],1.35,"ceremonial"),Qe([[n,460],[n,475]],1.35,"ceremonial");for(let t of[-1,1])ti.push([n+t*3.14,439.3],[n+t*3.14,463.6])}bo.push({id:"umen-court",b:cn.inner,style:"plaza"},{id:"umen-approach",b:cn.apron,style:"plaza"});Ni["umen-court"]="\u0414\u0432\u043E\u0440 \u043C\u0435\u0436\u0434\u0443 \u0423\u043C\u044D\u043D\u044C \u0438 \u043C\u043E\u0441\u0442\u0430\u043C\u0438 \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["umen-approach"]="\u041F\u0435\u0440\u0435\u0434 \u0432\u043E\u0440\u043E\u0442\u0430\u043C\u0438 \u0423\u043C\u044D\u043D\u044C";Qn(-222,-425,-222,521,[{at:183,half:1.43}],8.7,4.2);Qn(517,-425,517,521,[{at:183,half:1.43}],8.7,4.2);for(let[n,t]of[[-216,-419],[511,-419],[-216,515],[511,515]])ms("wall-tower",Ue(n-7,t-7,n+7,t+7),"tower","s",!1);for(let[n,t,e,i]of[[-229,-484,524,-432],[-229,529,109,581],[109,550,215,581],[215,529,524,581],[-281,-484,-229,581],[524,-484,576,581]])wo.push({id:"moat",b:Ue(n,t,e,i)});var hy=Ue(-305,-508,600,605),m0=[[-292,-495],[587,-495],[587,592],[-292,592],[-292,-495]];Qe(m0,2.25,"embankment");for(let[n,t,e,i,s,r]of[["north",162,-425,162,-495,Ue(159.7,-487,164.3,-429.5)],["south",162,521,162,592,Ue(159.7,548.2,164.3,584)],["west",-222,183,-292,183,Ue(-284,180.7,-226.5,185.3)],["east",517,183,587,183,Ue(521.5,180.7,579,185.3)]]){let o=t===i?"z":"x";Wa.push({id:"moat-"+n,b:r,axis:o,overMoat:!0}),Ws.push(r),Qe([[t,e],[i,s]],1.34,"embankment");let a=o==="z"?Ue(i-10,s-5,i+10,s+5):Ue(i-5,s-10,i+5,s+10);Ws.push(a);for(let c of[-1,1]){let l=c*4.4;ti.push(o==="z"?[i+l,s-2]:[i-2,s+l]),ti.push(o==="z"?[i+l,s+2]:[i+2,s+l])}li.push({id:"embankment-"+n,x:i,z:s})}var g0=[[-281,-484,576,-484],[576,-484,576,581],[-281,581,576,581],[-281,-484,-281,581]];for(let[n,t,e,i]of g0){let s=Math.hypot(e-n,i-t),r=Math.ceil(s/23);for(let o=0;o<r;o++){let a=(o+.48)/r,c=n+(e-n)*a,l=t+(i-t)*a;if(n===e&&Math.abs(l-183)<11||t===i&&Math.abs(c-162)<11)continue;let u=n===e?n<0?-5:5:0,d=t===i?t<0?-5:5:0;Hs.push({x:c+u,z:l+d,s:1+o%4*.11})}}for(let[n,t,e,i]of[[-214,-406,-183,-397],[474,-406,502,-397],[-211,488,-182,497],[465,488,505,499]])Gs(Ue(n,t,e,i),5);for(let n of Zf)Qe(n.line,1.34,n.id.startsWith("waiting")?"ladies":"original",!0);Ni.embankment="\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0433\u043E \u0440\u0432\u0430";Ni["north-wall"]="\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432\u0434\u043E\u043B\u044C \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u043E\u0439 \u0441\u0442\u0435\u043D\u044B";for(let{axis:n,wall:t,inward:e,t:i,id:s}of Wf.stairs){let r=(c,l)=>n==="x"?[i+c,t+e*l]:[t+e*l,i+c],[o,a]=r(0,25.5);li.push({id:s,x:o,z:a}),Qe([r(0,23.74),r(0,31),r(i<0?6:-6,31)],2.2,"patrol"),ti.push(r(-3.52,26.5),r(3.52,26.5))}Ni.bridges="\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B";Ni["south-gate"]="\u041F\u043B\u043E\u0449\u0430\u0434\u044C \u0443 \u0432\u043E\u0440\u043E\u0442 \u0423\u043C\u044D\u043D\u044C";var x0=br.filter(n=>!n.remove),a0=n=>n.startsWith("west-palaces-")?"west-palaces":n.startsWith("east-palaces-")||n==="east-garden-court"||n==="east-service-small"?"east-palaces":n,uy=Zf.flatMap(n=>n.line.slice(1).map(([t,e],i)=>{let[s,r]=n.line[i];return Math.abs(t-s)<.001?Ue(t-1.19,Math.min(r,e)-.48,t+1.19,Math.max(r,e)+.48):Ue(Math.min(s,t)-.48,e-1.19,Math.max(s,t)+.48,e+1.19)})),fy=x0.map(n=>n.area).concat(Va.map(n=>n.b),Mi.ritualObjects.map(({x:n,z:t,r:e})=>Ue(n-e,t-e,n+e,t+e)),jf.map(n=>n.b),Kf.benches.map(({x:n,z:t,w:e,d:i})=>Ue(n-e/2,t-i/2,n+e/2,t+i/2)),Ga.map(({x:n,z:t,r:e})=>Ue(n-e*.65,t-e*.57,n+e*.65,t+e*.57)));function Rh(n,t=30){let e=new Map;for(let i of n)for(let s=Math.floor((i.x0-.22)/t);s<=Math.floor((i.x1+.22)/t);s++)for(let r=Math.floor((i.z0-.22)/t);r<=Math.floor((i.z1+.22)/t);r++){let o=s+","+r;e.has(o)||e.set(o,[]),e.get(o).push(i)}return(i,s)=>e.get(Math.floor(i/t)+","+Math.floor(s/t))||[]}var dy=Rh(fy),py=Rh(Ws),my=Rh(bo.map(n=>({...n.b,zone:n}))),gy=Rh(Hs.map(n=>({...Ue(n.x-.43,n.z-.43,n.x+.43,n.z+.43),t:n}))),_0=hy;function Ih(n,t,e=!1,i){let s=i!==!1&&Zm(n,t);if(s)return e?!0:s;if(!ci(_0,n,t)||dy(n,t).some(x=>ci(x,n,t,.14)))return null;for(let x of Xa){let _=x.top;if(!ci(_,n,t,.23))continue;if((n<_.x0+.37||n>_.x1-.37||t<_.z0+.37||t>_.z1-.37)&&![...x.ramps,...x.joins||[]].some(f=>ci(f.b,n,t,.51)))return null}let r=Vd(Mi.links,n,t);if(r===!1)return null;if(r)return e?!0:r;let o=uy.some(x=>ci(x,n,t));if(!o&&l0.some(x=>ci(x,n,t))||gy(n,t).some(({t:x})=>Math.hypot(x.x-n,x.z-t)<.38))return null;let a=Wa.find(x=>ci(x.b,n,t));if(!a&&wo.some(x=>ci(x.b,n,t,.22)))return null;if(e)return!0;let c=my(n,t).find(x=>ci(x,n,t))?.zone;if(a?.overMoat)return{id:"embankment",zone:"embankment",label:"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u0434\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u0440\u043E\u0432",surface:"bridge"};if(a)return{id:a.id.startsWith("golden-")?"bridges":c?.id??"grounds",zone:a.id.startsWith("golden-")?"bridges":a0(c?.id??"grounds"),label:a.id.startsWith("golden-")?"\u041C\u043E\u0441\u0442\u044B \u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0432\u043E\u0434\u044B":"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0432 \u0441\u0430\u0434\u0443",surface:"bridge"};let l=Fd($f,n,t)||Km(qa,n,t)||n0(Ah,n,t)||Hd(Mi.ritual,n,t);if(l)return{...l,surface:Jf.some(x=>ci(x,n,t))?"grass":"stone"};let u=Ha.find(x=>Math.hypot(x.x-n,x.z-t)<8),d=Math.min(n+222,517-n,t+425,521-t)<16,g=n<-222||n>517||t<-425||t>521,m=c?.id??(g?"embankment":u?.id.includes("-gate")?u.id:t>467&&Math.abs(n-162)<58?"south-gate":d?"north-wall":n>286&&t<-105&&t>-272?"east-avenue":"grounds");return{id:m,zone:m.startsWith("umen-")?"south-gate":a0(m==="east-avenue"?"east-palaces":m),label:Ni[m]??u?.label??(m==="east-avenue"?"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430":o?"\u041A\u0440\u044B\u0442\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F":"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434"),surface:py(n,t).some(x=>ci(x,n,t))||c?.style==="plaza"?"stone":"grass"}}function v0(n,t,e){let i=e===!1?null:ps(n,t);if(i!==null)return i;let s=kd(Mi.links,n,t);if(s!==null)return s;for(let r of Xa){if(ci(r.top,n,t))return r.h;for(let o of r.ramps)if(ci(o.b,n,t)){let a=(t-o.b.z0)/(o.b.z1-o.b.z0);return r.h*(o.face==="s"?1-a:a)}}return 0}var _e={umen:cn,patrol:Wf,formal:Mi,residential:$f,ladies:qa,ladiesDecor:Kf,service:Ah,serviceProps:jf,serviceLanes:d0,terraces:Xa,rockeries:Ga,reserves:l0,thresholds:Zf,playable:_0,borderWater:g0,outerWalk:m0,paths:Ws,courts:bo,lawns:Jf,water:wo,bridges:Wa,walls:x0,gates:Ha,halls:Va,doors:h0,trees:Hs,lanterns:ti,galleries:So,branches:u0,keypoints:li,labels:Ni};var Qf=(n,t)=>n.toFixed(3)+","+t.toFixed(3);function y0(n){let t=new Map;for(let e of n)if(!(e.pavilion||Math.hypot(e.a-e.x,e.b-e.z)<2.2||e.x!==e.a&&e.z!==e.b))for(let[i,s,r,o]of[[e.x,e.z,e.a-e.x,e.b-e.z],[e.a,e.b,e.x-e.a,e.z-e.b]]){let a=Qf(i,s),c=t.get(a)??{x:i,z:s,alongX:!1,alongZ:!1,r:0,carved:!1,arms:[0,0,0,0]};c.alongX||=e.z===e.b,c.alongZ||=e.x===e.a,c.arms[r<0?0:o>0?1:r>0?2:3]=e.w,c.r=Math.max(c.r,e.w+.745),c.carved||=!!e.carved,t.set(a,c)}return new Map([...t].filter(([,e])=>e.alongX&&e.alongZ))}function M0(n,t){let e=Math.hypot(n.a-n.x,n.b-n.z),i=n.pavilion?0:t.get(Qf(n.x,n.z))?.r??0,s=n.pavilion?0:t.get(Qf(n.a,n.b))?.r??0;if(!i&&!s)return{...n,trimStart:!1,trimEnd:!1,L:e};let r=(n.a-n.x)/e,o=(n.b-n.z)/e;return{...n,x:n.x+r*i,z:n.z+o*i,a:n.a-r*s,b:n.b-o*s,L:e-i-s,trimStart:!!i,trimEnd:!!s}}function Za(n,t=[]){let e=n.concat(t),i=c=>[...new Set(e.flatMap(l=>[l[c+"0"],l[c+"1"]]))].sort((l,u)=>l-u),s=i("x"),r=i("z"),o=[],a=(c,l,u)=>u.x0<c&&c<u.x1&&u.z0<l&&l<u.z1;for(let c=1;c<r.length;c++){let l=r[c-1],u=r[c],d=(l+u)/2,g=null;for(let m=1;m<=s.length;m++){let x=(s[m-1]+s[m])/2,_=m<s.length&&n.some(p=>a(x,d,p))&&!t.some(p=>a(x,d,p));_&&g===null&&(g=s[m-1]),!_&&g!==null&&(o.push({x0:g,x1:s[m-1],z0:l,z1:u}),g=null)}}return o}function S0(n){let{box:t,block:e,cyl:i,meshPaving:s,surface:r,stone:o,wood:a,meadowMap:c,waterMap:l,boxG:u,sphere:d,shutGate:g,door:m,streetLamp:x,galleryLamp:_,ladiesStyle:p,guardModel:f,red:A,plinth:M,pavingMat:S,scene:k,addGardenPondLife:R,fullTrees:P,rockShape:D}=n,T=r("#8a8167",c,1,0,{emissive:"#5c5941",emissiveIntensity:.23}),b=r("#899a70",c,1,0,{emissive:"#485438",emissiveIntensity:.3}),O=S,Y=r("#aa9f89",o,.89),X=r("#d0c3a6",o,.86),nt=r("#874e42",o,.96),ct=r("#9b5643",a,.8,0,{emissive:"#6d382d",emissiveIntensity:.19}),it=r("#bb674a",a,.76),_t=r("#534731",o,.86),ot=r("#8e7042",a,.72),St=r("#5d4739",a,.83,0,{emissive:"#5d402c",emissiveIntensity:.13}),Rt=r("#8f7045",o,.84),Ot=r("#bd8844",o,.68,0,{emissive:"#9a662b",emissiveIntensity:.12}),jt=r("#2d2424",a,.96),Qt=r("#674d3d",a,.92),ht=r("#426c69",a,.75,0,{emissive:"#234c48",emissiveIntensity:.13}),wt=r("#d79b5e",null,.94,0,{emissive:"#d18136",emissiveIntensity:.85}),Yt=r("#4d4438",a,1),Ut=["#455c45","#54684c","#69765a","#747851"].map(I=>r(I,null,1)),Wt=r("#3c6063",l,.34,.19,{emissive:"#132829",emissiveIntensity:.25}),ne=(I,N,B,K)=>{let v=[],L=[];for(let H of Za(I,N)){let V=v.length/3;v.push(H.x0,B,H.z0,H.x0,B,H.z1,H.x1,B,H.z0,H.x1,B,H.z1),L.push(V,V+1,V+2,V+1,V+3,V+2)}v.length&&s(v,L,K)},te=_e.water.map(I=>I.b),Ee=_e.paths.concat(_e.courts.filter(I=>I.style!=="garden").map(I=>I.b)),Pe=[..._e.reserves,...te,..._e.lawns],ye=Za(Ee,[...Pe,..._e.formal.paving]),$=r("#696b6c",O.map,.98,0,{emissive:"#222524",emissiveIntensity:.23});ne(ye,[],-.008,O),ne(_e.formal.paving,Pe,-.009,$),ne(_e.thresholds.flatMap(I=>I.line.slice(1).map(([N,B],K)=>{let[v,L]=I.line[K];return{x0:Math.min(N,v)-(N===v?1.31:0),x1:Math.max(N,v)+(N===v?1.31:0),z0:Math.min(B,L)-(B===L?1.31:0),z1:Math.max(B,L)+(B===L?1.31:0)}})),[],.001,O),ne(_e.lawns,_e.reserves,-.017,b),ne([c0],[..._e.reserves,...te],-.057,T);let re=(I,N,B,K,v,L,H,V)=>{let W=Math.hypot(B-I,K-N);W>.005&&t((I+B)/2,H+v/2,(N+K)/2,W,v,L,V,Math.atan2(N-K,B-I))};function Le(I){let N=I.h>5,B=I.h,K=I.d;if(re(I.x,I.z,I.a,I.b,B-.5,K,.02,nt),re(I.x,I.z,I.a,I.b,N?1.16:.65,K+.18,.02,Y),re(I.x,I.z,I.a,I.b,.13,K+.26,B-.61,Qt),re(I.x,I.z,I.a,I.b,N?.38:.19,K+.49,B-.45,_t),N){let v=Math.max(1,Math.ceil(Math.hypot(I.a-I.x,I.b-I.z)/18));for(let L=0;L<v;L++){let H=(L+.52)/v,V=I.x+(I.a-I.x)*H,W=I.z+(I.b-I.z)*H;t(V,B-.16,W,.94,.33,.94,nt)}}}for(let I of _e.walls)I.umen||Le(I);let Ae=_e.reserves,Zt=[...new Set(Ae.flatMap(I=>[I.x0,I.x1]))].sort((I,N)=>I-N),pe=[...new Set(Ae.flatMap(I=>[I.z0,I.z1]))].sort((I,N)=>I-N),ee=(I,N)=>Ae.some(B=>I>B.x0&&I<B.x1&&N>B.z0&&N<B.z1);function xe(I,N,B,K){let v=[];for(let{line:H}of _e.thresholds)for(let V=1;V<H.length;V++){let[W,tt]=H[V-1],[et,st]=H[V];K&&W===et&&Math.min(tt,st)<=I&&Math.max(tt,st)>=I&&v.push(W),!K&&tt===st&&Math.min(W,et)<=I&&Math.max(W,et)>=I&&v.push(tt)}let L=N;for(let H of v.filter(V=>V>N-1.6&&V<B+1.6).sort((V,W)=>V-W)){let V=Math.min(B,H-1.72);V>L&&(K?re(L,I,V,I,2.4,.51,0,nt):re(I,L,I,V,2.4,.51,0,nt)),L=Math.max(L,H+1.72)}B>L&&(K?(re(L,I,B,I,2.4,.51,0,nt),re(L,I,B,I,.17,.73,2.42,_t)):(re(I,L,I,B,2.4,.51,0,nt),re(I,L,I,B,.17,.73,2.42,_t)))}for(let I of Zt)for(let N=1;N<pe.length;N++){let B=pe[N-1],K=pe[N],v=(B+K)/2;ee(I-.01,v)!==ee(I+.01,v)&&xe(I,B,K,!1)}for(let I of pe)for(let N=1;N<Zt.length;N++){let B=Zt[N-1],K=Zt[N],v=(B+K)/2;ee(v,I-.01)!==ee(v,I+.01)&&xe(I,B,K,!0)}function be(I,N,B,K,v,L,H,V=0,W=!1,tt=!1){let et=K*.5;for(let st of[-1,1]){let lt=et+.67,yt=et*.44,mt=(Ce,Be)=>[I+Math.sin(V)*st*Ce,Be,N+Math.cos(V)*st*Ce],[gt,dt,Tt]=mt((lt+yt)/2,v+L*.26),[Ct,It,Vt]=mt(yt/2,v+L*.76);e(gt,dt,Tt,B+1.6,.24,Math.hypot(lt-yt,L*.52)+.08,H,V,u,st*Math.atan2(L*.52,lt-yt)),e(Ct,It,Vt,B+.98,.24,Math.hypot(yt,L*.48)+.09,H,V,u,st*Math.atan2(L*.48,yt));let[Lt,ue,$t]=mt(lt-.03,v+.045);if(t(Lt,ue,$t,B+1.63,.18,.17,ot,V),W){let Ce=Math.max(8,Math.min(96,Math.ceil(B/1.05)));for(let Be=0;Be<Ce;Be++){let Se=(Be+.5-Ce/2)*(B+.7)/Ce,kn=Math.cos(V)*Se,Fe=-Math.sin(V)*Se;e(gt+kn,dt+.13,Tt+Fe,.055,.04,Math.hypot(lt-yt,L*.52),Rt,V,u,st*Math.atan2(L*.52,lt-yt)),e(Ct+kn,v+L*.76+.13,Vt+Fe,.055,.04,Math.hypot(yt,L*.48),Rt,V,u,st*Math.atan2(L*.48,yt))}}for(let Ce of[-1,1]){let Be=Lt+Ce*(B+.98)*.5*Math.cos(V),Se=$t-Ce*(B+.98)*.5*Math.sin(V);e(Be,v+.225,Se,.52,.22,.33,ot,V,u,0,.24*Ce)}}if(t(I,v+L+.12,N,B+1.12,.24,.25,ot,V),tt){let st=Math.cos(V),lt=Math.sin(V);for(let yt of[-1,1]){let mt=yt*(B*.5-.045),gt=[],dt=[];for(let[Ct,It]of[[-et,-.17],[et,-.17],[et,.14*L],[et*.44,.52*L],[0,L],[-et*.44,.52*L],[-et,.14*L]])gt.push(I+mt*st+Ct*lt,v+It,N-mt*lt+Ct*st),dt.push((Ct+et)/3,(It+.17)/3);let Tt=[];for(let Ct=1;Ct<6;Ct++)Tt.push(...yt>0?[0,Ct+1,Ct]:[0,Ct,Ct+1]);s(gt,Tt,ct,dt)}}}function G(I,N,B,K,v){re(I,N,B,K,.16,.28,v+.71,X),re(I,N,B,K,.14,.27,v+.1,Y);let L=Math.max(1,Math.ceil(Math.hypot(B-I,K-N)/3.2));for(let H=0;H<=L;H++){let V=H/L,W=I+(B-I)*V,tt=N+(K-N)*V;t(W,v+.43,tt,.21,.84,.21,X),t(W,v+.88,tt,.28,.14,.28,Y)}}for(let I of _e.terraces){let{top:N,h:B,ramps:K}=I,v=(N.x0+N.x1)/2,L=(N.z0+N.z1)/2,H=N.x1-N.x0,V=N.z1-N.z0,W=I.id.startsWith("outer");for(let tt=0;tt<3;tt++){let et=(2-tt)*(W?1.18:.32),st=(tt+.5)*B/3;if(t(v,st,L,H+et,B/3-.016,V+et,W||tt===1?X:Y),W)for(let lt of[-1,1]){let yt=L+lt*(V+et)*.5,mt=v+lt*(H+et)*.5;re(v-(H+et)*.5,yt,v+(H+et)*.5,yt,.112,.24,st+B/6-.09,Y),re(mt,L-(V+et)*.5,mt,L+(V+et)*.5,.112,.24,st+B/6-.09,Y);for(let gt=0;gt<Math.floor(H/4.2);gt++){let dt=v-H*.47+(gt+.5)*4.2;t(dt,st-.08,yt+lt*.021,3.54,.43,.06,X),t(dt,st-.3,yt+lt*.04,3.68,.041,.086,Y)}}}ne([N],[],B+.012,O);for(let tt of[N.x0+.14,N.x1-.14])G(tt,N.z0+.12,tt,N.z1-.12,B);for(let{face:tt,b:et}of K){let st=tt==="s"?N.z1-.13:N.z0+.13;G(N.x0+.13,st,et.x0-.15,st,B),G(et.x1+.15,st,N.x1-.13,st,B);let lt=et.z1-et.z0,yt=Math.ceil(B/.155);for(let gt=0;gt<yt;gt++){let dt=(gt+.5)/yt,Tt=(gt+1)*B/yt,Ct=tt==="s"?et.z1-dt*lt:et.z0+dt*lt;t(v,Tt/2,Ct,et.x1-et.x0,Tt,lt/yt-.014,X)}for(let gt of[et.x0+.09,et.x1-.09]){let dt=(tt==="s"?1:-1)*Math.atan2(B,lt);e(gt,B/2+.63,(et.z0+et.z1)/2,.23,.17,Math.hypot(B,lt),X,0,u,dt);for(let Tt=0;Tt<5;Tt++){let Ct=Tt/5,It=tt==="s"?et.z1-Ct*lt:et.z0+Ct*lt;t(gt,Ct*B+.29,It,.21,.6,.21,Y)}}let mt=tt==="s"?et.z1+1.5:et.z0-1.5;f([v,mt,tt==="s"?0:Math.PI,1],-1),f([v,mt,tt==="s"?0:Math.PI,1],1)}for(let{face:tt,b:et}of I.joins||[]){let st=tt==="s"?N.z1-.13:N.z0+.13;G(N.x0+.13,st,et.x0-.15,st,B),G(et.x1+.15,st,N.x1-.13,st,B)}}for(let{b:I,h0:N,h1:B}of _e.formal.links){let K=I.x1-I.x0,v=(I.x0+I.x1)*.5,L=Math.max(1,Math.ceil(Math.abs(B-N)/.145)),H=(I.z1-I.z0)/L;for(let V=0;V<L;V++){let W=N+(B-N)*(V+.5)/L,tt=I.z0+(V+.5)*H;t(v,W*.5-.028,tt,K,W+.008,H-.003,X),ne([{x0:I.x0+.09,x1:I.x1-.09,z0:tt-H*.5+.002,z1:tt+H*.5-.002}],[],W+.012,O)}for(let V of[I.x0+.12,I.x1-.12]){let W=B-N,tt=I.z1-I.z0,et=-Math.atan2(W,tt);e(V,(N+B)*.5+.81,(I.z0+I.z1)*.5,.24,.135,Math.hypot(tt,W),X,0,u,et);let st=Math.ceil(tt/2.5);for(let lt=0;lt<=st;lt++){let yt=lt/st,mt=I.z0+yt*tt,gt=N+yt*W;t(V,gt+.412,mt,.24,.808,.24,X),t(V,gt+.9,mt,.3,.13,.3,Y)}}}let{level:E,segments:rt,stairs:vt,corners:bt}=_e.patrol,pt=r("#a78369",o,.91),Jt=r("#b7a08a",o,.82),zt=(I,N,B,K,v,L=.31)=>re(I,N,B,K,.128,L,v,Jt),Xt=(I,N,B)=>I.axis==="x"?[N,I.wall+I.inward*B]:[I.wall+I.inward*B,N],Kt=(I,N,B,K)=>t((I.x0+I.x1)*.5,N,(I.z0+I.z1)*.5,I.x1-I.x0,B,I.z1-I.z0,K),Et=(I,N,B,K,v=!1)=>{if(B-N<.08)return;let L=Xt(I,N,K),H=Xt(I,B,K);re(...L,...H,v?.68:.76,v?.44:.35,E,nt),zt(...L,...H,E+(v?.68:.76),v?.57:.43)};for(let I of rt){let{lo:N,hi:B,b:K}=I;Kt(K,E-.12,.237,pt),Et(I,N-1.58,B+1.58,-1.55,!0);for(let L=N+1.8;L<B-.6;L+=3.05){let[H,V]=Xt(I,L,-1.55),W=I.axis==="x";t(H,E+.91,V,W?1.26:.51,.46,W?.51:1.26,nt),t(H,E+1.16,V,W?1.35:.6,.105,W?.6:1.35,Jt)}let v=N+1.56;for(let L of vt.filter(H=>H.wall===I.wall&&H.axis===I.axis).sort((H,V)=>H.t-V.t))Et(I,v,L.t-2.13,1.55),v=L.t+2.13;Et(I,v,B-1.56,1.55);for(let L=N+11;L<B-6;L+=29){let[H,V]=Xt(I,L,1.53);x(H,V,E)}}ne(rt.map(I=>I.b),[],E+.012,O);for(let I of vt){let{t:N,axis:B,inward:K,run:v,landing:L}=I,H=(dt,Tt)=>Xt(I,N+dt,Tt),V=B==="x";Kt(L,E/2-.022,E,nt),ne([L],[...rt.map(dt=>dt.b)],E+.012,O);let W=58,tt=20/W,et=E/W;for(let dt=0;dt<W;dt++){let Tt=et*(dt+1),Ct=23.74-(dt+.5)*tt,[It,Vt]=H(0,Ct),[Lt,ue]=H(0,Ct+tt*.4);t(It,Tt*.5-.041,Vt,V?4.25:tt-.004,Tt+.08,V?tt-.004:4.25,pt),t(Lt,Tt-.022,ue,V?4.255:.059,.059,V?.059:4.255,Jt)}for(let dt of[-2.08,2.08]){let[Tt,Ct]=H(dt,13.74),It=Math.atan2(E,20)*K,Vt=V?0:Math.PI/2;e(Tt,E*.5+.39,Ct,.39,.73,Math.hypot(20,E)+.12,nt,Vt,u,It),e(Tt,E*.5+.78,Ct,.5,.13,Math.hypot(20,E)+.12,Jt,Vt,u,It);let Lt=H(dt,1.31),ue=H(dt,3.75);re(...Lt,...ue,.76,.37,E,nt),zt(...Lt,...ue,E+.76,.47);for(let[$t,Ce]of[[23.78,0],[3.74,E]]){let[Be,Se]=H(dt,$t);t(Be,Ce+.54,Se,.6,1.07,.59,X),t(Be,Ce+1.102,Se,.7,.136,.69,Jt)}}let[st,lt]=H(0,25.25),yt=V?K>0?0:Math.PI:K>0?Math.PI/2:-Math.PI/2;f([st,lt,yt,1],-1),f([st,lt,yt,1],1);let[mt,gt]=H(0,27.5);ne([{x0:mt-(V?5:3.75),z0:gt-(V?3.75:5),x1:mt+(V?5:3.75),z1:gt+(V?3.75:5)}],[],.018,O)}for(let{x:I,z:N}of bt){for(let B of[-2.11,2.11])for(let K of[-2.11,2.11])t(I+B,E+.22,N+K,.66,.42,.66,X),i(I+B,E+1.85,N+K,.21,3.37,it);t(I,E+3.46,N,5.25,.25,5.25,ot),be(I,N,5.98,5.52,E+3.65,1.33,Ot,0,!0),be(I,N,4,3.76,E+4.9,1.21,Ot,Math.PI/2)}for(let I of _e.halls){let{x:N,z:B,w:K,d:v,kind:L}=I,H=L==="royal",V=L==="tower",W=L==="ladies",tt=I.base||0,et=tt+(H?1.05:V?3.5:W?.43:.32);if(V){t(N,3.36,B,K,6.73,v,nt),t(N,.45,B,K+.32,.91,v+.32,Y);continue}let st=I.id==="outer-middle",lt=I.id==="outer-north",yt=I.id==="outer-south",mt=st?5.8:lt?7.4:I.monument?9.8:H?5.1:V?5:3.34;t(N,(et+tt)*.5-.04,B,K+1.56,et-tt,v+1.55,Y),t(N,et+mt*.5,B,K-.95,mt,v-.95,ct);let gt=Math.min(15,Math.max(3,Math.floor(K/(I.monument?8:H?5.5:3.5)))|1);for(let dt of[-1,1]){let Tt=B+dt*v*.497,Ct=(K-.8)/gt;for(let It=0;It<=gt;It++){let Vt=N+(It-gt*.5)*Ct;if(i(Vt,et+mt*.49,Tt,H?.25:.14,mt,it),t(Vt,et+.16,Tt,.52,.31,.52,X),It===gt)continue;let Lt=Vt+Ct*.5;t(Lt,et+mt*.56,Tt-dt*.1,Ct-.47,mt*.59,.16,Qt);for(let ue of[-.25,.25])t(Lt+Ct*ue,et+mt*.56,Tt-dt*.194,.057,mt*.56,.045,it);(I.monument||W)&&It%2===0&&(t(Lt,et+mt*.2,Tt-dt*.055,Ct-.28,.1,.08,X),t(Lt,et+mt*.86,Tt-dt*.035,Ct-.24,.23,.24,ot));for(let ue of[.28,.58,.82])t(Lt,et+mt*ue,Tt-dt*.205,Ct-.39,.064,.045,it)}t(N,et+mt-.09,Tt,K+.42,.23,.27,ot)}if(I.monument)for(let dt of[-1,1]){let Tt=B+dt*(v*.5+.15),Ct=et+mt-.52;t(N,Ct,Tt,K+.3,.39,.45,ht),t(N,Ct+.22,Tt,K+.36,.088,.47,ot);for(let It=0;It<gt;It++){let Vt=N+(It-(gt-1)*.5)*K/gt;t(Vt,Ct-.24,Tt,.52,.33,.62,ot);for(let Lt of[-.26,0,.26])t(Vt+Lt,Ct+.03,Tt+.31*dt,.075,.22,.11,ht);It%2===0&&(yt||lt||st?_(Vt,Tt+dt*.38,Ct-.36):(i(Vt,Ct-.87,Tt+dt*.29,.14,.56,ot),t(Vt,Ct-1.11,Tt+dt*.29,.4,.48,.39,wt)))}}if(st){let dt=et+mt+.14,Tt=[],Ct=[],It=[],Vt=[[0,1.055],[1.04,.674],[2.64,.311],[4.09,.035]];for(let Lt=1;Lt<Vt.length;Lt++)for(let ue of[0,1])for(let $t of[-1,1]){let Ce=Vt[Lt-1],Be=Vt[Lt],Se=Tt.length/3,kn=(en,En)=>[N+K*.5*en[1]*(ue?$t:En),dt+en[0],B+v*.5*en[1]*(ue?En:$t)];for(let en of[kn(Ce,-1),kn(Ce,1),kn(Be,-1),kn(Be,1)])Tt.push(...en),It.push(en[0]*.15,en[2]*.15);let Fe=ue?$t===1:$t===-1;Ct.push(...Fe?[Se,Se+2,Se+1,Se+1,Se+2,Se+3]:[Se,Se+1,Se+2,Se+1,Se+3,Se+2])}s(Tt,Ct,Ot,It);for(let Lt of[-1,1])t(N,dt-.03,B+Lt*v*.527,K*1.065,.16,.28,ot),t(N+Lt*K*.527,dt-.03,B,.28,.16,v*1.065,ot);i(N,dt+4.22,B,.27,.39,ot),i(N,dt+4.49,B,.13,.2,Ot)}else if(be(N,B,K,v,et+mt+.12,lt?3.48:I.monument?4.4:H?2.45:1.55,H||V?Ot:W?ht:_t,0,!!I.monument||W,!0),H||V){let dt=et+mt+(lt?3.61:I.monument?4.78:H?1.87:1.27);I.monument&&t(N,dt-.92,B,K*.78,1.85,v*.68,ct),be(N,B,K*.82,v*(I.monument?.72:.62),dt,lt?2.57:H?3.25:1.64,Ot,0,!!I.monument)}if(H)for(let dt=0;dt<4;dt++)t(N,tt+.105+dt*.198,B+v/2+1.4-dt*.26,Math.min(K*.31,23),.24+dt*.15,.36,X)}let Gt=y0(_e.galleries);for(let{x:I,z:N,r:B,carved:K,arms:v}of Gt.values()){let H=K?ht:_t,V=[],W=[],tt=[[-B,-B,-B,B],[-B,B,B,B],[B,B,B,-B],[B,-B,-B,-B]];for(let[et,[st,lt,yt,mt]]of tt.entries()){let gt=(v[et]+.075)*.44/B;for(let[dt,Tt]of[[-1,0],[-gt,.354],[0,.68],[gt,.354]]){let Ct=(dt+1)/2;V.push(I+st+(yt-st)*Ct,3.54+(v[et]?Tt:0),N+lt+(mt-lt)*Ct)}v[et]||re(I+st,N+lt,I+yt,N+mt,.12,.16,3.54-.05,ot)}V.push(I,3.54+.685,N);for(let et=0;et<16;et++)W.push(et,(et+1)%16,16);s(V,W,H),t(I,3.43,N,2*B,.16,2*B,St),K&&p.corner(I,N,B,v);for(let[et,st]of[[-1,0],[1,2]])for(let[lt,yt]of[[-1,3],[1,1]]){if(v[st]||v[yt])continue;let mt=I+et*(B-.31),gt=N+lt*(B-.31);K?p.column(mt,gt,3.36,N<-175):(i(mt,1.73,gt,.112,3.4,it),t(mt,.15,gt,.32,.28,.32,Y))}}for(let I of _e.galleries){let{x:N,z:B,a:K,b:v,w:L,pavilion:H,carved:V,L:W,trimStart:tt,trimEnd:et}=M0(I,Gt);if(W<(tt||et?.56:2.2))continue;let st=Math.atan2(B-v,K-N),lt=(K+N)/2,yt=(v+B)/2,mt=(Number(tt)-Number(et))*.409,gt=Math.cos(st),dt=Math.sin(st),Tt=W-(Number(tt)+Number(et))*.818;if(Tt>.1)be(lt+mt*gt,yt-mt*dt,Tt,H?5.3:L*2+.15,3.54,H?1.14:.68,V?ht:_t,st);else{let It=[],Vt=[],Lt=L+.745,ue=(L+.075)*.44;for(let[$t,Ce]of[[-Lt,0],[-ue,.354],[0,.68],[ue,.354],[Lt,0]]){let Be=dt*$t,Se=gt*$t;It.push(N+Be,3.54+Ce,B+Se,K+Be,3.54+Ce,v+Se)}for(let $t=0;$t<8;$t+=2)Vt.push($t,$t+2,$t+1,$t+1,$t+2,$t+3);s(It,Vt,V?ht:_t)}t(lt,3.43,yt,W+(tt||et?0:.04),.16,L*2+.37,St,st),V&&p.segment(N,B,K,v,L,3.35,{blush:N%2>1});for(let It of[-1,1]){let Vt=(L+.11)*It;t(lt+Math.sin(st)*Vt,3.31,yt+Math.cos(st)*Vt,W+(tt||et?0:.23),.17,.22,it,st)}let Ct=Math.max(1,Math.ceil(W/(H?2.8:5.7)));for(let It=0;It<=Ct;It++){let Vt=(It+.07)/(Ct+.14),Lt=N+(K-N)*Vt,ue=B+(v-B)*Vt;if(V||t(Lt,3.32,ue,.17,.21,L*2+.38,ot,st),It%2===0&&It!==Ct&&W>2.2){let $t=1.77/W;_(Lt+(K-N)*$t,ue+(v-B)*$t,3.35)}for(let $t of[-1,1]){let Ce=(L+.11)*$t,Be=N+(K-N)*Vt+Math.sin(st)*Ce,Se=B+(v-B)*Vt+Math.cos(st)*Ce;V?p.column(Be,Se,3.39,B<-175):(i(Be,1.73,Se,.112,3.4,it),t(Be,.15,Se,.32,.28,.32,Y))}}}let ie=_e.umen,oe=r("#894535",o,.89,0,{emissive:"#532219",emissiveIntensity:.23}),Mt=r("#98816a",o,.93,0,{emissive:"#33261b",emissiveIntensity:.13}),J=r("#9e4b36",a,.78,0,{emissive:"#57251a",emissiveIntensity:.21}),Z=r("#c59756",a,.69);for(let I of _e.walls.filter(N=>N.umen))re(I.x,I.z,I.a,I.b,8.52,I.d,0,oe),re(I.x,I.z,I.a,I.b,.64,I.d+.3,-.025,Y),re(I.x,I.z,I.a,I.b,.115,I.d+.32,.62,X),re(I.x,I.z,I.a,I.b,.34,I.d+.4,8.43,Jt);for(let I of ie.portals){let N=I.axis==="z",B=N?ie.base.d:ie.wing.d,K=1.43,v=3.54,L=18,H=[],V=[],W=[],tt=(st,lt,yt)=>[I.x+(N?st:yt),lt,I.z+(N?yt:st)],et=(st,lt,yt=!1)=>{let mt=H.length/3;for(let gt of st)H.push(...gt),W.push(gt[N?0:2]/4.24,(yt?gt[N?2:0]:gt[1])/4.24);V.push(...lt?[mt,mt+2,mt+1,mt+1,mt+2,mt+3]:[mt,mt+1,mt+2,mt+1,mt+3,mt+2])};for(let st=0;st<L;st++){let lt=-K*Math.cos(Math.PI*st/L),yt=-K*Math.cos(Math.PI*(st+1)/L),mt=v+Math.sqrt(Math.max(0,K*K-lt*lt)),gt=v+Math.sqrt(Math.max(0,K*K-yt*yt)),dt=B*.5;for(let Tt of[-1,1])et([tt(lt,mt,Tt*dt),tt(yt,gt,Tt*dt),tt(lt,8.77,Tt*dt),tt(yt,8.77,Tt*dt)],Tt<0===N);et([tt(lt,mt,-dt),tt(yt,gt,-dt),tt(lt,mt,dt),tt(yt,gt,dt)],!N,!0)}s(H,V,oe,W);for(let st of[-1,1]){let lt=st*(B*.5+.011);for(let gt of[-1,1]){let dt=I.x+(N?gt*1.57:lt),Tt=I.z+(N?lt:gt*1.57);t(dt,1.8,Tt,.28,3.54,N?.23:.33,Mt),t(dt,3.51,Tt,.39,.19,.39,X)}for(let gt=0;gt<15;gt++){let dt=(gt+.5)*Math.PI/15,Tt=K+.16,Ct=Tt*Math.cos(dt),It=v+Tt*Math.sin(dt),Vt=I.x+(N?Ct:lt),Lt=I.z+(N?lt:Ct);e(Vt,It,Lt,.312,.329,.205,gt===7?X:Mt,N?0:-Math.PI/2,u,0,dt)}let yt=I.z+(N?lt*1.027:0),mt=I.x+(N?0:lt*1.03);for(let gt of[-2.4,2.4])t(mt+(N?gt:0),3.49,yt+(N?0:gt),.35,.48,.35,wt),t(mt+(N?gt:0),3.77,yt+(N?0:gt),.46,.079,.46,ot)}m([I.x,I.z,N?0:Math.PI/2],{outer:!0,open:!0})}function Nt(I,N,B,K,v,L=0,H=!1){let V=(et,st)=>[I+Math.cos(L)*et+Math.sin(L)*st,N-Math.sin(L)*et+Math.cos(L)*st],W=H?11:5,tt=H?5.3:3.85;t(I,v+.1,N,B+.7,.21,K+.55,Y,L),t(I,v+tt+.035,N,B+.57,.21,K+.52,St,L);for(let et of[-1,1])for(let st=0;st<=W;st++){let lt=(st/W-.5)*B,[yt,mt]=V(lt,et*K*.44);i(yt,v+tt*.5,mt,H?.21:.16,tt,J),t(yt,v+.17,mt,.66,.29,.66,X,L);let gt=et*K*.453;if(st===0)for(let[dt,Tt]of[[tt-.22,ht],[tt+.105,Z],[tt+.28,ot]]){let[Ct,It]=V(0,gt);t(Ct,v+dt,It,B+.47,.135,.32,Tt,L)}for(let dt of[-.22,.22]){let[Tt,Ct]=V(lt+dt,et*(K*.45+.09));t(Tt,v+tt-.38,Ct,.185,.34,.52,ht,L)}if(st%2===1&&st!==W||!H&&st===2){let[dt,Tt]=V(lt+.77,et*K*.44);t(dt,v+tt-1.11,Tt,.32,.49,.32,wt,L),t(dt,v+tt-.815,Tt,.37,.09,.38,ot,L)}}if(be(I,N,B,K,v+tt+.31,H?2.36:1.55,Ot,L,!0),H){t(I,v+tt+1.66,N,B*.82,1.68,K*.66,ct,L),be(I,N,B*.88,K*.73,v+tt+2.42,2.19,Ot,L,!0);let[et,st]=V(0,K*.47);t(et,v+tt-.52,st,4,.83,.31,ht,L),t(et,v+tt-.52,st+.17,3.44,.52,.06,Z,L)}}Nt(162,521,48.8,12.42,8.79,0,!0);for(let I of[122,202])Nt(I,528,19.5,6.45,8.77,Math.PI/2),Nt(I,543,12.1,10.48,8.77,0),be(I,543,10.2,8.8,14.4,1.8,Ot,Math.PI/2,!0);let ft=ie.apron;for(let[I,N,B,K]of[[ft.x0,529,ft.x0,ft.z1],[ft.x1,529,ft.x1,ft.z1],[ft.x0,ft.z1,159.55,ft.z1],[164.45,ft.z1,ft.x1,ft.z1]])re(I,N,B,K,.56,.47,-.29,Y);for(let I of[442.3,460.7]){let N=124;for(let B of ie.bridgeXs){let K=B===162?4.04:3.1;B-K>N&&G(N,I,B-K,I,.015),N=B+K}G(N,I,200,I,.015)}for(let I of[473,484,495,505])for(let N of[132.2,191.8])x(N,I);for(let I of _e.gates){if(I.monument==="umen")continue;let N=I.axis==="x"?Math.PI/2:0;if(g(I.x,I.z,N,I.connected,{id:I.id,label:I.label,requires:I.requires||[]}),I.id==="taihe-gate"||I.id==="inner-gate"){t(I.x,4.52,I.z,23.5,.27,5.6,ot),be(I.x,I.z,22.9,5,4.68,1.85,Ot);for(let B of[-9,-5,5,9])i(I.x+B,2.24,I.z-1.48,.18,4.43,it),t(I.x+B,3.55,I.z-1.5,.38,.48,.37,wt)}if(I.perimeter){let B=I.axis==="x",K=B?13:15;be(I.x,I.z,K,7.2,12.25,2.1,Ot,N),t(I.x,7.699,I.z,B?5.55:K-.9,2.1,B?K-.9:5.55,ct);for(let v of[-1,1])for(let L of[-1,1]){let H=I.x+(B?L*2.83:v*5.28),V=I.z+(B?v*5.28:L*2.83);i(H,E+1.71,V,.22,3.45,it)}}}for(let{x:I,z:N,face:B}of _e.doors)f([I,N+(B==="s"?.42:-.42),B==="s"?0:Math.PI,1],1);let qt=[r("#a86478",null,.94),r("#d69ba3",null,.94),r("#ddb7a9",null,.95)],At=r("#586745",null,.94),xt=r("#76625a",o,.9);function kt(I,N,B,K){i(I,B*.5,N,.026,B,At);for(let v=0;v<5;v++){let L=v*Math.PI*.4;e(I+Math.cos(L)*K*.45,B+Math.sin(L)*K*.2,N+Math.sin(L)*K*.45,K*.49,K*.39,K*.47,qt[v%3],L,D,.19,.11)}e(I,B,N,K*.26,K*.24,K*.27,X,0,D)}for(let I of _e.ladiesDecor.benches){let{x:N,z:B,w:K,d:v}=I;t(N,.49,B,K,.16,v+.18,X);for(let L of[-1,1])t(N+L*(K*.5-.34),.231,B,.43,.45,v,Y)}for(let{x:I,z:N,kind:B,n:K}of _e.ladiesDecor.plots){if(B==="bamboo")for(let v=0;v<14;v++){let L=2.399*v,H=.21+1.63*Math.sqrt(v/14),V=I+Math.cos(L)*H,W=N+Math.sin(L)*H*.77,tt=1.86+v%5*.24;i(V,tt*.5,W,.038,tt,At);for(let et=0;et<4;et++){let st=L+et*1.73,lt=tt*(.51+.115*et);e(V+Math.cos(st)*.21,lt,W+Math.sin(st)*.21,.56,.052,.18,At,st,D,.12,.19)}}else if(B==="peony"||B==="pavilion")for(let v=0;v<10;v++){let L=2.399*v,H=.45+.21*v,V=I+Math.cos(L)*H,W=N+Math.sin(L)*H*.67;e(V,.24,W,.47,.45,.39,At,L,D),kt(V,W,.52+v%3*.07,.23)}if(B!=="pond")for(let v of[-1,1]){let L=I+v*2.85,H=N+1.93;i(L,.24,H,.29,.45,xt),i(L,.45,H,.34,.11,Y),kt(L,H,.79,.27)}}for(let[I,N]of _e.rockeries.entries()){let B=I%3===0?X:Y;e(N.x,N.h*.42,N.z,N.r,N.h,N.r*.82,B,I*1.12,D,.19,.15);for(let K=0;K<3;K++){let v=I+K*2.39,L=N.r*(K*.16+.32);e(N.x+Math.cos(v)*N.r*.48,N.h*(.19+K*.105),N.z+Math.sin(v)*N.r*.42,L,N.h*(.47+K*.055),L*.77,B,v,D,.17,-.28)}}for(let[I,N]of _e.trees.entries())if(P.push([N.x,N.z,4.35*N.s+I%5*.24,I]),I%4===0)for(let B=0;B<3;B++){let K=B*2.39+I,v=.37+B*.29;e(N.x+Math.cos(K)*1.24,.15+v*.21,N.z+Math.sin(K)*1.24,v,.29+v*.3,v*.82,Y,K,D,.19,.12)}for(let[I,N]of _e.lanterns)x(I,N);let ae=r("#99704f",a,.88),Me=r("#624634",a,.93),me=r("#95654b",o,.9),Rn=r("#6c796d",o,.82),Mn=r("#9a8b69",null,.94),Zi=r("#665747",null,.92);function fn(I,N,B,K=.84,v=.6,L=.53){t(I,B+L/2,N,K,L,v,ae);for(let H of[-1,1])t(I+H*K*.383,B+L*.51,N,.09,L+.04,v+.045,Me),t(I,B+L+.018,N+H*v*.37,K+.04,.047,.096,Me);for(let H of[-1,0,1])t(I+H*K*.21,B+L*.52,N+v*.501,.014,L*.92,.012,Me)}function dn(I,N,B=1,K=me){let v=[.64,.81,.95,1,.95,.77,.48,.52];for(let L=0;L<v.length;L++)i(I,B*(.064+L*.113),N,v[L]*.32*B,.124*B,L===v.length-1?Me:K);i(I,B*.876,N,.122*B,.025,Qt)}function Xn(I,N,B,K=.76){e(I,K*.38,N,K,K*.8,K*.8,Mn,B,D,.1,.11),i(I,K*.71,N,.146*K,.11,Zi)}function fi(I,N,B,K){t(I,.52,N,B,.16,K,Si);for(let v of[-1,1])t(I+v*(B*.5-.24),.232,N,.23,.47,K*.79,Me)}let Si=r("#77543d",a,.81);function Ji(I,N){t(I,.6,N,2.1,.19,1.18,ae),t(I,.45,N,.34,.19,1.68,Me);for(let B of[-1,1]){let K=N+B*.75;i(I,.44,K,.49,.14,Me,"z"),i(I,.44,K+B*.08,.37,.075,ae,"z");for(let v=0;v<6;v++)e(I,.44,K+B*.13,.065,.66,.067,Me,0,u,0,v*Math.PI/6);i(I,.44,K+B*.15,.107,.081,Z,"z"),t(I+.93,.69,N+B*.34,2.85,.075,.09,Me)}fn(I-.62,N,.71,.64,.56,.47)}for(let{kind:I,x:N,z:B}of _e.serviceProps)if(I==="cargo"||I==="food"){fn(N-1.42,B-.59,0,1.17,.82,.62),fn(N-.21,B-.52,0,.98,.79,.51),fn(N-1.45,B-.59,.62,.75,.66,.47);for(let K=0;K<3;K++)Xn(N+K*.56,B+.55,K*.71,.81-.07*K);I==="food"&&(dn(N+1.6,B-.61,.91,Rn),dn(N+2.25,B-.47,.65),Xn(N+1.6,B+.57,1.32,.68))}else if(I==="jar"){let K=[[-1.85,-.56,.81],[-.92,-.42,1.18],[0,-.52,.98],[.91,-.38,.88],[1.68,-.6,.78],[-.45,.64,.72],[.29,.62,.63],[1.18,.66,.85]];for(let v=0;v<K.length;v++){let[L,H,V]=K[v];dn(N+L,B+H,V,v%3?me:Rn)}for(let v of[-2.27,2.24])fn(N+v,B+.65,0,.64,.61,.41)}else if(I==="cart")Ji(N,B),Xn(N-1.68,B+.71,.81,.79),Xn(N-2.27,B+.63,.36,.78);else if(I==="records")fi(N,B,3.8,1.01),fn(N-1.13,B,.6,.84,.69,.32),fn(N+.21,B,.6,.91,.72,.28),Xn(N+1.18,B,.12,.58),t(N,.5,B-1.18,4.2,.15,.37,Me);else if(I==="timber"){for(let K=0;K<8;K++)t(N+K%2*.11,.22+Math.floor(K/2)*.135,B-1.04+K%2*.26,4.45,.133,.24,ae);for(let K of[-1,1])t(N+K*1.45,.13,B-.88,.22,.21,.77,Me);fi(N,B+.69,3.8,.66)}else if(I==="workbench"){fi(N,B,4.65,.91),t(N-1.3,.65,B-.16,1.75,.083,.32,ae),fn(N+.82,B,.61,.68,.54,.27);for(let K of[-2.42,2.32])Xn(N+K,B+.71,K,.72)}else fi(N-.22,B-.59,4.4,.74),fi(N-.22,B+.51,4.4,.74),fn(N+2.5,B,0,.68,.58,.4);let $i=r("#756345",null,.65,.38);for(let{x:I,z:N,r:B}of _e.formal.ritualObjects){t(I,.133,N,B*1.72,.24,B*1.71,X);for(let K=0;K<3;K++){let v=K*Math.PI*2/3;i(I+Math.cos(v)*B*.38,.396,N+Math.sin(v)*B*.38,.087,.52,$i)}for(let K=0;K<7;K++){let v=.55+K*.118,L=B*(.44+.4*Math.sin(K/6*Math.PI*.66));i(I,v,N,L,.133,$i)}i(I,1.345,N,B*.77,.125,$i),i(I,1.426,N,B*.55,.079,Qt)}let bi=[];for(let I of _e.water){let{b:N,id:B}=I,K=N.x1-N.x0,v=N.z1-N.z0,L=(N.x0+N.x1)/2,H=(N.z0+N.z1)/2;if(B.endsWith(":pond")){let V=K/2,W=v/2;ne([N],[],-.57,Wt),bi.push(R(k,{x:L,z:H,rx:V,rz:W,y:-.18,clusters:[[-V*.65,-W*.54,.76,0],[V*.48,W*.5,.69,1]],lanes:[[0,0,V*.57,W*.58,.68,0,63e-5]]},l,{lit:!1}));for(let[tt,et,st,lt]of[[N.x0,N.z0,N.x1,N.z0],[N.x0,N.z1,N.x1,N.z1],[N.x0,N.z0,N.x0,N.z1],[N.x1,N.z0,N.x1,N.z1]])re(tt,et,st,lt,.13,.24,-.05,X)}else if(ne([N],[],-.34,Wt),B==="bridges")for(let V of[N.z0,N.z1])re(N.x0,V,N.x1,V,.38,.32,-.28,Y)}for(let[I,N,B,K]of _e.borderWater){let v=I===B,L=v?183:162;v?(re(I,N,B,L-2.38,.29,.45,-.04,Y),re(B,L+2.38,B,K,.29,.45,-.04,Y)):(re(I,N,L-2.38,K,.29,.45,-.04,Y),re(L+2.38,K,B,K,.29,.45,-.04,Y))}let{x0:Fi,x1:Oi,z0:vs,z1:Ki}=_e.playable;for(let[I,N,B,K]of[[Fi,vs,Oi,vs],[Oi,vs,Oi,Ki],[Fi,Ki,Oi,Ki],[Fi,vs,Fi,Ki]]){re(I,N,B,K,.47,.59,-.04,Y);let v=Math.ceil(Math.hypot(B-I,K-N)/8);for(let L=0;L<=v;L++){let H=L/v,V=I+(B-I)*H,W=N+(K-N)*H;t(V,.33,W,.52,.73,.52,X)}re(I,N,B,K,.095,.24,.68,X)}for(let{b:I,axis:N,overMoat:B,id:K}of _e.bridges){let v=(I.x0+I.x1)/2,L=(I.z0+I.z1)/2,H=I.x1-I.x0,V=I.z1-I.z0;t(v,-.17,L,H,.36,V,Y),ne([I],[],.023,O);for(let W of[-1,1])if(N==="z"){let tt=v+W*(H*.5-.14),et=K.startsWith("golden-water-");re(tt,I.z0,tt,I.z1,et?.145:.12,et?.24:.17,.57,X),et&&re(tt,I.z0,tt,I.z1,.16,.28,.05,Mt);let st=B?Math.ceil(V/2.5):et?11:7;for(let lt=0;lt<st;lt++){let yt=I.z0+(lt+.5)*V/st;t(tt,.287,yt,et?.26:.22,.58,et?.24:.22,X),et&&(t(tt,.695,yt,.3,.15,.29,X),(lt===0||lt===st-1)&&(t(tt,.52,yt,.39,1.05,.4,Y),i(tt,1.1,yt,.18,.2,X)))}}else{let tt=L+W*(V*.5-.13);re(I.x0,tt,I.x1,tt,.12,.17,.57,X);let et=B?Math.ceil(H/2.5):7;for(let st=0;st<et;st++)t(I.x0+(st+.5)*H/et,.28,tt,.22,.57,.22,X)}}return bi}var ln=Object.freeze({bounds:{x0:10.08,x1:34.52,z0:-21.14,z1:-4.9},pool:{x0:19.2,x1:23.8,z0:-19.63,z1:-7.36},bridges:[{id:"mainBridge",x0:18.33,x1:24.67,z0:-14.17,z1:-11.73,crest:.22}],lawns:[{id:"oldLawn",x0:10.94,x1:16.05,z0:-19.72,z1:-15.27},{id:"westSouthLawn",x0:10.57,x1:17.2,z0:-11.07,z1:-5.68},{id:"eastNorthLawn",x0:25.48,x1:33.91,z0:-20.39,z1:-15},{id:"eastSouthLawn",x0:28.27,x1:33.91,z0:-10.99,z1:-5.64}],paths:[{id:"axial",x0:10.1,x1:34.68,z0:-14.27,z1:-11.63},{id:"westWaterside",x0:17.27,x1:19.18,z0:-20.52,z1:-5.47},{id:"eastWaterside",x0:23.81,x1:25.7,z0:-20.52,z1:-5.47},{id:"northLoop",x0:16.72,x1:26.41,z0:-21.12,z1:-19.66},{id:"southLoop",x0:16.72,x1:28.27,z0:-7.31,z1:-5.63},{id:"southGate",x0:25.84,x1:28,z0:-5.64,z1:-4.68}],trees:[{x:13.33,z:-17.87,r:.43,variant:1},{x:13.87,z:-8.55,r:.44,variant:2},{x:28.35,z:-18.64,r:.43,variant:3},{x:31.6,z:-17.42,r:.37,variant:0},{x:31.51,z:-7.89,r:.44,variant:4}],posts:[[11.2,-14.64],[12.15,-11.19],[16.29,-14.7],[16.29,-11.25],[25.39,-14.51],[25.39,-11.27],[32.76,-14.69],[32.76,-11.11],[27.87,-6.27],[17.14,-20.3]],exits:{east:{x:34.74,z:-12.95,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",next:"eastPassage",open:!0},south:{x:26.92,z:-4.96,label:"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",next:"southPassage",open:!0},north:{x:18.25,z:-21.14,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",next:"readingPassage",open:!0}}}),$e=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1,xy={x0:19.18,x1:23.82,z0:-19.65,z1:-7.34},b0={id:"entrySpur",x0:10.07,x1:11,z0:-14.8,z1:-11.1};function w0(n,t){if(!$e(ln.bounds,n,t)&&!$e(b0,n,t)||n<10.58&&!$e(b0,n,t)||ln.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||ln.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27))return null;let e=ln.bridges.find(s=>$e(s,n,t));if(e)return{id:e.id,surface:"bridge"};if($e(xy,n,t))return null;let i=ln.lawns.find(s=>$e(s,n,t));return i?{id:i.id,surface:"grass"}:{id:"courtyardStone",surface:"stone"}}function Xs(n,t){let e=ln.bridges.find(s=>$e(s,n,t));if(!e)return 0;let i=(n-e.x0)/(e.x1-e.x0);return e.crest*Math.sin(Math.PI*i)**2}var bn=Object.freeze({approach:[{id:"eastThroat",x0:34.4,x1:38.1,z0:-14.27,z1:-11.63},{id:"frontRun",x0:37.92,x1:42.4,z0:-14.62,z1:-11.37},{id:"turnRun",x0:39.08,x1:42.4,z0:-18.99,z1:-11.37},{id:"backRun",x0:39.08,x1:44.75,z0:-18.99,z1:-15.89},{id:"courtThroat",x0:44.53,x1:45.7,z0:-18.83,z1:-16.06}],bounds:{x0:44.72,x1:61.44,z0:-24.61,z1:-10.08},lawns:[{x0:46.34,x1:53.27,z0:-23.67,z1:-19.54},{x0:55.42,x1:60.62,z0:-23.67,z1:-19.54},{x0:46.34,x1:53.27,z0:-15.34,z1:-10.94},{x0:55.42,x1:60.62,z0:-15.34,z1:-10.94}],paths:[{x0:44.7,x1:61.64,z0:-18.96,z1:-15.88},{x0:53.38,x1:55.3,z0:-24.64,z1:-10.06},{x0:45.19,x1:46.25,z0:-24.06,z1:-10.7},{x0:60.7,x1:61.44,z0:-24.06,z1:-10.7}],trees:[{x:48.57,z:-22.11,r:.45,variant:2},{x:57.47,z:-21.22,r:.44,variant:1},{x:50.95,z:-12.61,r:.43,variant:3}],posts:[[46.56,-19.1],[49.82,-15.58],[55.83,-19.1],[58.95,-15.55],[52.59,-23.79],[52.59,-10.91]],entries:{fromYard:{x:34.78,z:-12.95},toCourt:{x:44.57,z:-17.44}},exits:{east:{x:61.62,z:-17.44,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",next:"chamberSouth",open:!0},north:{x:54.34,z:-24.78,label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",next:"privateCourt",open:!0},south:{x:54.34,z:-9.91,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u044E\u0436\u043D\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",next:"southLink",open:!0}}});function Ph(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=bn;return e(i.bounds)?n<45.15&&(t<-18.83||t>-16.06)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)?null:{id:"residence",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"eastPassage",surface:"stone"}:null}var vn=Object.freeze({approach:[{x0:53.04,x1:55.64,z0:-27.07,z1:-24.44},{x0:52.98,x1:55.7,z0:-31.73,z1:-26.55}],bounds:{x0:45.96,x1:63.06,z0:-44.27,z1:-31.18},lawns:[{x0:47.55,x1:52.91,z0:-42.26,z1:-37.7},{x0:55.85,x1:61.58,z0:-42.26,z1:-37.7},{x0:47.55,x1:52.91,z0:-35.72,z1:-32.05},{x0:55.85,x1:61.58,z0:-35.72,z1:-32.05}],paths:[{x0:53.07,x1:55.61,z0:-44.26,z1:-31.11},{x0:46.22,x1:62.72,z0:-37.54,z1:-35.94},{x0:46.15,x1:47.44,z0:-42.63,z1:-31.91},{x0:61.69,x1:62.83,z0:-42.63,z1:-31.91},{x0:46.2,x1:62.75,z0:-44.27,z1:-42.41}],trees:[{x:50.34,z:-40.53,r:.43,variant:0},{x:58.74,z:-40.05,r:.46,variant:3},{x:59.24,z:-33.92,r:.43,variant:2}],arcade:Array.from({length:6},(n,t)=>-42.55+t*1.96).filter(n=>Math.abs(n+36.73)>1.5),posts:[[51.92,-32.19],[56.91,-32.13],[51.96,-37.43],[56.9,-37.42],[51.93,-42.46],[56.72,-42.44]],entry:{x:54.34,z:-24.79},northGate:{x:54.34,z:-44.46,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u0430\u0434\u043E\u0432\u043E\u043C\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0443",open:!0,next:"gardenPassage"},eastGate:{x:63.24,z:-36.73,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u043F\u043E\u043A\u043E\u044F\u043C",open:!0,next:"chamberNorth"},westGate:{x:45.8,z:-36.73,label:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0435",open:!0,next:"archiveLink"}});function Lh(n,t){let e=s=>n>=s.x0&&n<=s.x1&&t>=s.z0&&t<=s.z1,i=vn;return e(i.bounds)?t>-31.52&&(n<53.04||n>55.64)||i.arcade.some(s=>Math.hypot(n-46.1,t-s)<.31||Math.hypot(n-47.24,t-s)<.31)||i.posts.some(([s,r])=>Math.hypot(n-s,t-r)<.27)||i.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)?null:{id:"privateCourt",surface:i.lawns.some(e)?"grass":"stone"}:i.approach.some(e)?{id:"northPassage",surface:"stone"}:null}var Er={x:60.39,z:-61.95,r:1.88},tn=Object.freeze({approach:[{x0:53.05,x1:55.64,z0:-47.78,z1:-44.17},{x0:52.98,x1:55.71,z0:-52.28,z1:-47.32}],bounds:{x0:45.12,x1:64.46,z0:-71.48,z1:-51.48},pond:{x:49.78,z:-61.77,rx:2.45,rz:3.64},pathHalfWidth:.88,paths:[[[54.34,-51.4],[54.34,-54.39],[54.89,-57.36],[55.49,-60.45],[55.31,-63.9],[54.42,-67.25],[54.34,-71.48]],[[54.34,-54.39],[51.53,-54.86],[48.28,-56.27],[46.65,-58.72],[46.07,-62.09],[46.78,-65.82],[49.17,-67.71],[52.02,-68.11],[54.42,-67.25]],[[55.49,-60.45],[57.38,-61.03],[58.97,-61.88],[60.39,-61.95]],[[55.31,-63.9],[57.64,-65.37],[60.4,-66.43],[62.62,-66.62],[64.46,-66.52]]],trees:[{x:48.31,z:-53.77,r:.45,variant:1},{x:58.4,z:-54.57,r:.43,variant:2},{x:61.77,z:-57.46,r:.47,variant:3},{x:48.97,z:-69.21,r:.44,variant:0},{x:58.32,z:-69.39,r:.48,variant:4}],rocks:[{x:51.85,z:-66.19,r:.53,h:.62},{x:51.41,z:-66.55,r:.42,h:.45},{x:52.06,z:-66.71,r:.4,h:.79},{x:47.89,z:-57.97,r:.42,h:.51}],lamps:[[55.96,-53.55],[51.54,-55.89],[53.94,-58.6],[56.42,-64.35],[53.15,-69.15],[61.25,-65.32]],pavilion:{...Er,columns:Array.from({length:6},(n,t)=>[Er.x+Math.cos(t*Math.PI/3+Math.PI/6)*Er.r,Er.z+Math.sin(t*Math.PI/3+Math.PI/6)*Er.r])},entry:{x:54.34,z:-44.46},northGate:{x:54.34,z:-71.65,label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0435 \u0441\u0430\u0434\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430",open:!0,next:"upperWest"},eastGate:{x:64.64,z:-66.52,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0439 \u0441\u0430\u0434",open:!0,next:"eastGarden"}});function td(n,t,e){let i=1/0;for(let s=1;s<e.length;s++){let[r,o]=e[s-1],[a,c]=e[s],l=a-r,u=c-o,d=Math.max(0,Math.min(1,((n-r)*l+(t-o)*u)/(l*l+u*u)));i=Math.min(i,Math.hypot(n-r-l*d,t-o-u*d))}return i}function zh(n,t){let e=r=>n>=r.x0&&n<=r.x1&&t>=r.z0&&t<=r.z1,i=tn;if(!e(i.bounds))return i.approach.some(e)?{id:"gardenPassage",surface:"stone"}:null;if(t>-51.97&&(n<53.05||n>55.64))return null;let s=i.pond;return Math.hypot((n-s.x)/(s.rx+.18),(t-s.z)/(s.rz+.18))<1||[...i.trees,...i.rocks].some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||i.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)||i.pavilion.columns.some(([r,o])=>Math.hypot(n-r,t-o)<.31)?null:Math.hypot(n-Er.x,t-Er.z)<2.33?{id:"gardenPavilion",surface:"stone"}:{id:"garden",surface:i.paths.some(r=>td(n,t,r)<=i.pathHalfWidth)?"stone":"grass"}}var E0=tn.eastGate,ei=Object.freeze({approach:{x0:64.39,x1:68.35,z0:E0.z-1.11,z1:E0.z+1.11},bounds:{x0:68.32,x1:89.32,z0:-75.5,z1:-56.4},water:{x0:76.15,x1:78.76,z0:-72.55,z1:-59.6},bridge:{x0:75.44,x1:79.47,z0:-67.51,z1:-65.53,height:.16},pathHalfWidth:.86,paths:[[[68.32,-66.52],[72.58,-66.52],[75.44,-66.52]],[[79.47,-66.52],[82.57,-66.52],[85.05,-65.7],[89.32,-65.7]],[[72.58,-66.52],[72.64,-70.97],[73.79,-73.71],[80.79,-73.71],[82.57,-70.58],[82.57,-66.52],[82.09,-62.12],[80.43,-58.46],[74.29,-58.46],[72.2,-61.04],[72.58,-66.52]]],trees:[{x:70.57,z:-71.74,r:.44,variant:3},{x:70.19,z:-60.08,r:.43,variant:2},{x:85.7,z:-72.02,r:.47,variant:1},{x:86.53,z:-59.26,r:.46,variant:4}],rocks:[{x:84.62,z:-70.9,r:.69,h:1.55},{x:84.19,z:-71.42,r:.62,h:.96},{x:85.01,z:-70.35,r:.51,h:.71}],lamps:[[70.84,-65.1],[71.9,-72.6],[80.22,-67.77],[85.3,-64.47],[80.55,-59.71]],eastGate:{x:89.5,z:-65.7,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0435"}}),Eo=(n,t,e)=>t>=n.x0&&t<=n.x1&&e>=n.z0&&e<=n.z1;function Dh(n,t){let e=ei,i=e.bridge;if(!Eo(e.bounds,n,t))return Eo(e.approach,n,t)?{id:"eastGardenPassage",surface:"stone"}:null;if(n<e.bounds.x0+.45&&!Eo(e.approach,e.approach.x1,t))return null;if(Eo(i,n,t))return{id:"eastGarden",surface:"bridge"};let s=e.water;return Eo({x0:s.x0-.18,x1:s.x1+.18,z0:s.z0-.18,z1:s.z1+.18},n,t)||e.trees.concat(e.rocks).some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.lamps.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"eastGarden",surface:e.paths.some(r=>td(n,t,r)<=e.pathHalfWidth)?"stone":"grass"}}function Tr(n,t){let e=ei.bridge;if(!Eo(e,n,t))return 0;let i=(n-e.x0)/(e.x1-e.x0);return Math.sin(Math.PI*i)**2*e.height}var _y=ei.eastGate,C0=94.46,R0=97.42,ed=-82.52,T0=-64.22,A0=(C0+R0)/2,Ar=Object.freeze({entry:_y,arms:[{x0:89.22,x1:94.71,z0:-66.86,z1:-64.54},{x0:94.42,x1:97.22,z0:ed+.12,z1:T0-.12}],frame:{west:C0,east:R0,north:ed,south:T0,center:A0,neckNorth:-67.15,neckSouth:-64.25},bays:[-80.83,-78.3,-75.77,-73.24,-70.71,-68.18],lanterns:[-80.12,-76.24,-72.38,-68.55],path:[[89.22,-65.7],[95.94,-65.7],[95.94,-82.4]],end:{x:A0,z:ed,open:!0,label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440"}});function Uh(n,t){let e=Ar;return!e.arms.some(i=>n>=i.x0&&n<=i.x1&&t>=i.z0&&t<=i.z1)||n<e.entry.x+.5&&Math.abs(t-e.entry.z)>1.11?null:{id:"sideGallery",surface:"stone"}}var Ze=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),Fn=(n,t,e=!0,i="")=>({side:n,axis:t,open:e,label:i}),On=(n,t,e)=>({x:n,z:t,r:.45,variant:e});function qs(n,t,e,i=1.21){let s=e.slice(1).map(([r,o],a)=>{let[c,l]=e[a],u=a===0?.42:i,d=a===e.length-2?.42:i;if(c===r){let m=Math.sign(o-l);return Ze(r-i,r+i,Math.min(l-m*u,o+m*d),Math.max(l-m*u,o+m*d))}let g=Math.sign(r-c);return Ze(Math.min(c-g*u,r+g*d),Math.max(c-g*u,r+g*d),o-i,o+i)});return{id:n,label:t,line:e,w:i,arms:s}}var Nh=[{id:"southCourt",label:"\u042E\u0436\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(16.7,48.2,-.68,17.92),gates:[Fn("n",26.92),Fn("e",4.25),Fn("s",33.1,!1,"\u041A \u0432\u043D\u0435\u0448\u043D\u0435\u043C\u0443 \u0434\u0432\u043E\u0440\u0443")],lawns:[Ze(18.14,23.93,1.3,7.85),Ze(35.35,45.55,1.12,3),Ze(33.8,45.55,6.35,9.2)],trees:[On(20.3,5.08,1),On(38.57,2,2),On(44.11,7.96,3)],lamps:[[24.05,2.7],[29.24,5.75],[34.17,10.48],[45.31,4.25+1.42],[33.1,16.54]],rooms:[{id:"reception",label:"\u041C\u0430\u043B\u0430\u044F \u043F\u0440\u0438\u0451\u043C\u043D\u0430\u044F",bounds:Ze(19.2,31.72,10,16.62),door:Fn("n",25.46),style:"reception",furniture:[{kind:"table",x:25.46,z:14.94,w:3.3,d:.9},{kind:"bench",x:24.41,z:15.96,w:.67,d:.52},{kind:"bench",x:26.51,z:15.96,w:.67,d:.52},{kind:"bench",x:21.12,z:13.05,w:.67,d:2.55},{kind:"bench",x:29.91,z:13.05,w:.67,d:2.55}]},{id:"guardRoom",label:"\u041A\u043E\u043C\u043D\u0430\u0442\u044B \u043B\u0438\u0447\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",bounds:Ze(36.03,45.51,11.02,16.53),door:Fn("n",40.77),style:"guard",furniture:[{kind:"rack",x:44.57,z:13.52,w:.68,d:2.78},{kind:"bench",x:37.14,z:14.36,w:.64,d:2.25},{kind:"chest",x:40.76,z:15.32,w:1.55,d:.66}]}]},{id:"archiveCourt",label:"\u0414\u0432\u043E\u0440 \u0443 \u0447\u0438\u0442\u0430\u043B\u044C\u043D\u0438",bounds:Ze(9.84,40.02,-43.96,-25.34),gates:[Fn("s",18.25),Fn("e",-36.73),Fn("n",31.1,!1,"\u041A \u0437\u0430\u043F\u0430\u0434\u043D\u044B\u043C \u0434\u0432\u043E\u0440\u0446\u0430\u043C")],lawns:[Ze(11.98,15.92,-32.95,-26.96),Ze(21.05,28.42,-32.67,-27.14),Ze(33,38.67,-34.51,-27.22),Ze(27.5,35.86,-42.42,-38.76)],trees:[On(13.71,-29.3,3),On(26.45,-29.53,0),On(35.29,-31.32,2),On(32.84,-40.58,4)],lamps:[[16.34,-27.81],[20.16,-34.18],[27.49,-36.54],[38.17,-37.88]],rooms:[{id:"readingRoom",label:"\u0427\u0438\u0442\u0430\u043B\u044C\u043D\u044F",bounds:Ze(11.53,25.24,-42.35,-34.62),door:Fn("s",18.38),style:"reading",furniture:[{kind:"rack",x:12.48,z:-38.32,w:.68,d:4.69},{kind:"rack",x:24.27,z:-38.39,w:.68,d:4.69},{kind:"table",x:18.37,z:-39.86,w:3.15,d:1.24},{kind:"bookWall",x:15.41,z:-41.49,w:3.92,d:.52},{kind:"bookWall",x:21.33,z:-41.49,w:3.92,d:.52}]}]},{id:"chamberCourt",label:"\u0414\u0432\u043E\u0440 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",bounds:Ze(68.22,93.49,-49.76,-11.72),gates:[Fn("w",-17.44),Fn("w",-36.73),Fn("e",-32.05,!0,"\u041A \u043F\u043E\u043A\u043E\u044F\u043C \u0428\u0438\u043D \u0425\u0435")],lawns:[Ze(70.14,76.37,-48.12,-39.42),Ze(79.8,91.74,-47.62,-38.86),Ze(69.53,72.19,-32.22,-22.05),Ze(80.04,91.09,-18.96,-13.02)],trees:[On(72.57,-44.12,1),On(87.87,-43.83,0),On(70.69,-27.49,4),On(87.27,-15.73,2)],lamps:[[70.19,-38.06],[76.2,-35.01],[77.55,-26.93],[77.55,-23.17],[71.04,-15.47]],rooms:[{id:"privateChamber",label:"\u041B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043A\u043E\u0438",bounds:Ze(79.03,91.63,-29.82,-20.3),door:Fn("w",-25.06),style:"private",furniture:[{kind:"bed",x:87.97,z:-26.6,w:3.67,d:2.66},{kind:"screen",x:86.82,z:-22.98,w:3.03,d:.35},{kind:"chest",x:81.38,z:-28.77,w:2.27,d:.63}]}]},{id:"upperCourt",label:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",bounds:Ze(53.03,100.29,-94.76,-85.35),gates:[Fn("s",54.34),Fn("s",95.94),Fn("n",75.24,!1,"\u041A \u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u043E\u043C\u0443 \u0441\u0430\u0434\u0443")],lawns:[Ze(57.28,69.94,-93.47,-90.96),Ze(79.25,92.89,-93.47,-90.96),Ze(61.35,71.22,-88.16,-86.29),Ze(78.81,91.72,-88.16,-86.29)],trees:[On(60.32,-92.05,4),On(67.59,-92.07,0),On(82.57,-92.06,2),On(90.03,-92.03,3),On(85.81,-87.18,1)],lamps:[[56.41,-88.68],[71.47,-90.2],[78.8,-90.92],[92.49,-88.03],[96.98,-89.65]],rooms:[]}],nd=[qs("southPassage","\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",[[26.92,-5.24],[26.92,-.68]],1.15),qs("southLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443",[[48.2,4.25],[54.34,4.25],[54.34,-10.08]]),qs("readingPassage","\u0421\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u0432\u043E\u0440\u0430",[[18.25,-21.14],[18.25,-25.34]]),qs("archiveLink","\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u0435\u0436\u0434\u0443 \u0434\u0432\u043E\u0440\u0430\u043C\u0438",[[40.02,-36.73],[45.96,-36.73]]),qs("chamberSouth","\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C",[[61.44,-17.44],[68.22,-17.44]]),qs("chamberNorth","\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u043A \u043F\u043E\u043A\u043E\u044F\u043C",[[63.06,-36.73],[68.22,-36.73]]),qs("upperWest","\u0414\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0430\u0434\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",[[54.34,-71.48],[54.34,-85.35]]),qs("upperEast","\u041F\u0440\u043E\u0445\u043E\u0434 \u0432 \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440",[[95.94,-82.4],[95.94,-85.35]])],Fh=Object.freeze({courts:Nh,links:nd}),id=Object.fromEntries([...Nh,...nd,...Nh.flatMap(n=>n.rooms)].map(({id:n,label:t})=>[n,t])),I0=(n,t,e,i=.2)=>[t-n.x0<i&&"w",n.x1-t<i&&"e",e-n.z0<i&&"n",n.z1-e<i&&"s"].filter(Boolean),vy=(n,t,e)=>n==="w"||n==="e"?e:t,P0=(n,t,e,i)=>t?.open&&t.side===n&&Math.abs(vy(n,e,i)-t.axis)<1.13;function Oh(n,t){for(let e of nd)if(e.arms.some(i=>$e(i,n,t)))return{id:e.id,surface:"stone"};for(let e of Nh){let i=e.bounds;if($e(i,n,t)){if(I0(i,n,t,.32).some(s=>!e.gates.some(r=>P0(s,r,n,t)))||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||e.lamps.some(([s,r])=>Math.hypot(n-s,t-r)<.28))return null;for(let s of e.rooms){let r=s.bounds,o=.17;if($e(Ze(r.x0-o,r.x1+o,r.z0-o,r.z1+o),n,t))return!I0(r,n,t,.21).every(a=>P0(a,s.door,n,t))||s.furniture.some(a=>Math.abs(n-a.x)<a.w/2+.1&&Math.abs(t-a.z)<a.d/2+.1)?null:{id:s.id,surface:"stone"}}return{id:e.id,surface:e.lawns.some(s=>$e(s,n,t))?"grass":"stone"}}}return null}var Bn=(n,t,e,i)=>({x0:n,x1:t,z0:e,z1:i}),$a=[[93.49,-32.05],[111.64,-32.05],[111.64,-20.4],[244.7,-20.4],[244.7,-91.35]],Cr=2.16,yy=$a.slice(1).map(([n,t],e)=>{let[i,s]=$a[e],r=e===0?.34:Cr,o=e===$a.length-2?.34:Cr;if(n===i){let c=Math.sign(t-s);return Bn(n-Cr,n+Cr,Math.min(s-c*r,t+c*o),Math.max(s-c*r,t+c*o))}let a=Math.sign(n-i);return Bn(Math.min(i-a*r,n+a*o),Math.max(i-a*r,n+a*o),t-Cr,t+Cr)}),sd=Bn(240.13,258.53,-104.05,-91.35),My=Bn(241.37,257.24,-112.24,-103.98),Sy=Bn(240.94,258.05,-107.08,-103.98),kh=Bn(252.56,257.86,-112.33,-107.08),Bh=249.34,Ja=254.48,by=[{id:"juniorRoomWest",x:243.68,bounds:Bn(241.13,246.43,-112.33,-107.08)},{id:"juniorRoomMiddle",x:249.4,bounds:Bn(246.43,252.56,-112.33,-107.08)}],ni=(n,t,e,i,s,r,o=!1)=>({id:n,label:t,x:e,z:i,axis:s,guardSide:r,pair:o}),wy=1.51,To=Object.freeze({line:[[258.53,-101],[274,-101],[274,-114]],w:wy,arms:[Bn(258.18,275.51,-102.51,-99.49),Bn(272.49,275.51,-114.34,-99.49)],bounds:Bn(260,285,-134,-114),lawns:[Bn(261.12,269.02,-126.44,-115.6),Bn(278.06,283.64,-130.29,-116.12)],trees:[{x:264.12,z:-120.22,r:.44,variant:1},{x:280.96,z:-123.64,r:.43,variant:4}],lamps:[[271.22,-116.7],[277.1,-119.1],[282.39,-132.04]],hall:{x:270.09,z:-130.02,w:13.12,d:6.11},pillars:[[264.14,-127.5],[267.99,-127.5],[271.99,-127.5],[276.01,-127.5],[264.14,-132.53],[267.99,-132.53],[271.99,-132.53],[276.01,-132.53]],benches:[{x:267.2,z:-131.87,w:2.41,d:.53},{x:273.12,z:-131.87,w:2.41,d:.53}],screen:{x:270.04,z:-132.83,w:4.58,d:.16},closedEast:{x:285,z:-124},mapTrace:[[249.34,-100.04],[252,-101],[258.53,-101],[274,-101],[274,-114],[274,-122]]});function Ey(n,t){let e=To;if(e.arms.some(s=>$e(s,n,t)))return{id:"shinSideWalk",surface:"stone"};let i=e.bounds;return!$e(i,n,t)||t<i.z0+.25||n<i.x0+.23||n>i.x1-.23||t>i.z1-.32&&Math.abs(n-e.line.at(-1)[0])>1.15||e.trees.some(s=>Math.hypot(n-s.x,t-s.z)<s.r)||[...e.pillars,...e.lamps].some(([s,r])=>Math.hypot(n-s,t-r)<.27)||[...e.benches,e.screen].some(s=>Math.abs(n-s.x)<s.w/2+.11&&Math.abs(t-s.z)<s.d/2+.1)?null:{id:"shinWaiting",surface:e.lawns.some(s=>$e(s,n,t))?"grass":"stone"}}var Ys=Object.freeze({line:$a,arms:yy,w:Cr,court:sd,room:kh,threshold:Ja,gallery:Sy,courtyardEntry:Bh,adjacentRooms:by,lawns:[Bn(241.66,246.31,-101.98,-94.48),Bn(252.03,257.07,-102.72,-101.78),Bn(252.03,257.07,-100.22,-93.39)],trees:[{x:243.38,z:-98.59,r:.43,variant:1},{x:254.82,z:-97.71,r:.43,variant:3}],posts:[[246.5,-100.36],[252.16,-100.45]],labels:{shinWest:"\u0421\u043B\u0443\u0436\u0435\u0431\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",shinCross:"\u041F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",shinEast:"\u0413\u0430\u043B\u0435\u0440\u0435\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinCourt:"\u041E\u0431\u0449\u0438\u0439 \u0434\u0432\u043E\u0440 \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinJunior:"\u041E\u0431\u0449\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043C\u043B\u0430\u0434\u0448\u0438\u0445 \u043D\u0430\u043B\u043E\u0436\u043D\u0438\u0446",shinRoom:"\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",shinSideWalk:"\u0411\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",shinWaiting:"\u0414\u0432\u043E\u0440 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F"},gates:[ni("cabinet","\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",0,9.3,"z",-1,!0),ni("yard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",10.15,-12.95,"x",1,!0),ni("yardEast","\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430",34.78,-12.95,"x",-1,!0),ni("residence","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430",44.59,-17.44,"x",1),ni("residenceEast","\u0412\u043E\u0440\u043E\u0442\u0430 \u0436\u0438\u043B\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",61.63,-17.44,"x",-1),ni("chamberCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u043B\u0438\u0447\u043D\u044B\u0445 \u043F\u043E\u043A\u043E\u0435\u0432",68.22,-17.44,"x",1),ni("shinStart","\u0412\u043E\u0440\u043E\u0442\u0430 \u043A \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C\u0443 \u043A\u0440\u044B\u043B\u0443",93.49,-32.05,"x",-1,!0),ni("cross","\u0412\u043E\u0440\u043E\u0442\u0430 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",139.82,-20.4,"x",-1),ni("screen","\u0414\u0432\u0435\u0440\u0438 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",244.7,-53.12,"z",1),ni("shinCourt","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0428\u0438\u043D \u0425\u0435",244.7,-91.35,"z",1,!0),ni("shinShared","\u0412\u0445\u043E\u0434 \u0432 \u043E\u0431\u0449\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E",Bh,sd.z0,"z",1),{...ni("shinRoom","\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435",Ja,kh.z1,"z",0),portal:"quarters"},ni("shinSide","\u0411\u043E\u043A\u043E\u0432\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430",258.53,-101,"x",-1),ni("waitingYard","\u0412\u043E\u0440\u043E\u0442\u0430 \u0434\u0432\u043E\u0440\u0430 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u044F",274,-114,"z",-1)],mapTrace:[[0,9.32],[0,-12.95],[35.8,-12.95],[40.75,-12.95],[40.75,-17.44],[61.63,-17.44],[73,-17.44],[73,-32.05],...$a,[244.7,-95.12],[249.34,-99.7],[Bh,sd.z0],[Bh,-105.65],[Ja,-105.65],[Ja,kh.z1]]});function Ka(n,t){let e=Ys;if(e.arms.some(r=>$e(r,n,t)))return t<-23&&n>238?{id:"shinEast",surface:"stone"}:n>112.6?{id:"shinCross",surface:"stone"}:{id:"shinWest",surface:"stone"};let i=e.court,s=e.gallery;return $e(s,n,t)?n<s.x0+.23||n>s.x1-.23||t<s.z0+.22||t>s.z1-.31&&Math.abs(n-e.courtyardEntry)>1.08?null:{id:"shinJunior",surface:"stone"}:$e(i,n,t)?t<i.z0+.3&&Math.abs(n-e.courtyardEntry)>1.08||t>i.z1-.33&&Math.abs(n-244.7)>1.11||n<i.x0+.24||n>i.x1-.24&&Math.abs(t-To.line[0][1])>1.12||e.trees.some(r=>Math.hypot(n-r.x,t-r.z)<r.r)||e.posts.some(([r,o])=>Math.hypot(n-r,t-o)<.27)?null:{id:"shinCourt",surface:e.lawns.some(r=>$e(r,n,t))?"grass":"stone"}:Ey(n,t)}function L0(n){if(!n)return null;let{x:t,z:e,label:i}=n;return!$e(My,t,e)&&!$e(kh,t,e)?null:!Ka(t,e)||i==="\u041F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435"?{x:Ja,z:-105.74,yaw:0,pitch:-.04}:null}function Vh(n,t,e,i=!1){let s=e.axis==="x"?n-e.x:t-e.z,r=e.axis==="x"?t-e.z:n-e.x,o=Math.abs(s),a=Math.abs(r),c=o<(i?3.7:3.2)&&a<(i?1.98:1.84)||o<.92&&a<1.98;return{along:s,cross:r,near:c,clear:o>.24||a>=1.43}}function z0(n,t,e,i=!1){let s=t?1:0;return i?s:Math.min(1,Math.max(0,n+Math.max(-2.2*e,Math.min(3.75*e,s-n))))}var ja={rooms:{cabinet:{id:"cabinet",label:"\u041A\u0430\u0431\u0438\u043D\u0435\u0442 \u0438\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0430",anchor:[0,0,9.3]},gallery:{id:"gallery",label:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",walkable:[{id:"northWing",x0:-1.85,x1:1.85,z0:-14.8,z1:9.22},{id:"eastTurn",x0:-1.85,x1:10.1,z0:-14.8,z1:-11.1}]},courtyard:{id:"courtyard",label:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",anchor:[10.3,0,-12.95]},eastPassage:{id:"eastPassage",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",entry:bn.entries.fromYard},residence:{id:"residence",label:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",entry:bn.entries.toCourt},privateCourt:{id:"privateCourt",label:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:vn.entry},garden:{id:"garden",label:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",entry:tn.entry,accessFrom:"privateCourt"},eastGarden:{id:"eastGarden",label:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",entry:tn.eastGate,accessFrom:"garden"},sideGallery:{id:"sideGallery",label:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",entry:Ar.entry,accessFrom:"eastGarden"}},portals:{cabinetDoor:{id:"cabinetDoor",between:["cabinet","gallery"],at:[0,0,9.32],landing:[0,7.65],facing:[0,1],href:"../?cabinet=1&from=corridor"},courtyardGate:{id:"courtyardGate",between:["gallery","courtyard"],at:[10.15,0,-12.95],landing:[10.65,-12.95],facing:[1,0]},eastGate:{id:"eastGate",between:["courtyard","eastPassage"],at:[ln.exits.east.x,0,ln.exits.east.z],facing:[1,0]},residenceGate:{id:"residenceGate",between:["eastPassage","residence"],at:[bn.entries.toCourt.x,0,bn.entries.toCourt.z],facing:[1,0]},northResidenceGate:{id:"northResidenceGate",between:["residence","privateCourt"],at:[vn.entry.x,0,vn.entry.z],facing:[0,-1]},gardenGate:{id:"gardenGate",between:["privateCourt","garden"],at:[tn.entry.x,0,tn.entry.z],facing:[0,-1]},eastGardenGate:{id:"eastGardenGate",between:["garden","eastGarden"],at:[tn.eastGate.x,0,tn.eastGate.z],facing:[1,0]},sideGalleryGate:{id:"sideGalleryGate",between:["eastGarden","sideGallery"],at:[Ar.entry.x,0,Ar.entry.z],facing:[1,0]}},route:{spawn:{x:0,z:7.64,yaw:0},turnAt:-12.95,thresholdX:10.15}},Ty=({x0:n,x1:t,z0:e,z1:i},s,r)=>s>=n&&s<=t&&r>=e&&r<=i,rd=w0;var D0=(n,t,e)=>Xs(n,t)+Tr(n,t)+v0(n,t,e);function Zs(n,t,e){return e===!0?ps(n,t)!==null:e===!1&&Xf(n,t)&&(ps(n,t)??0)>.19?!1:!!Ka(n,t)||!!Oh(n,t)||!!Uh(n,t)||!!Dh(n,t)||!!zh(n,t)||!!Lh(n,t)||!!Ph(n,t)||!!rd(n,t)||ja.rooms.gallery.walkable.some(i=>Ty(i,n,t))||!!Ih(n,t,!0,e)}function U0(n,t,e,i,s=()=>!0,r=!1){function o(a,c){let l=ps(a,c),u=r?ps(n,t):null;if(r){if(l!==null&&Math.abs(l-(u??0))<.21){n=a,t=c;return}if((u??0)>.19)return}if(l!==null&&l<.19&&Xf(a,c)){n=a,t=c,r=!0;return}Zs(a,c,!1)&&s(a,c)&&(n=a,t=c,r=!1)}return o(n+e,t),o(n,t+i),[n,t,r]}function N0(n,t){return n.connected!==!0?"unbuilt":n.portal?"portal":"open"}function F0(n,{open:t=!1,outer:e=!1,id:i,label:s,requires:r=[]}={},o){let[a,c,l]=n,u=Math.abs(Math.sin(l))>.5?"x":"z";return Object.freeze({...o,x:a,z:c,axis:u,id:o?.id??i??`gate:${a.toFixed(2)},${c.toFixed(2)}`,label:o?.label??(s||(e?"\u0412\u043E\u0440\u043E\u0442\u0430":"\u0414\u0432\u0435\u0440\u044C")),connected:!!(o?.connected||t||o?.id==="cabinet"||o?.portal),requires:Object.freeze([...o?.requires??r])})}var O0={x0:18.46,x1:24.54,z0:-9.91,z1:-8.05};function B0(n,t,e){return n<=e.x0-.021||n>=e.x1+.021||t<O0.z0||t>O0.z1?null:{x:n<=(e.x0+e.x1)/2?e.x0-.55:e.x1+.55,z:t}}function Ay(n,t=!1){let e=t?.28:(.28+n*232e-6)%(Math.PI*2);return{x:21.48+Math.cos(e)*1.12,y:-.227+Math.sin(e*2)*.012,z:-9.69+Math.sin(e)*1.27,yaw:Math.atan2(-1.27*Math.cos(e),-1.12*Math.sin(e))}}var xs=(n,t={})=>new ur({color:n,roughness:.84,...t});function Rr(n,t,e,i){let s=new Ye;return s.setIndex(t),s.setAttribute("position",new fe(n,3)),i&&s.setAttribute("color",new fe(i,3)),s.computeVertexNormals(),new Ie(s,e)}function k0(n={}){let t=new zn,e=[[-.39,.025,.028],[-.32,.035,.038],[-.25,.063,.071],[-.13,.098,.108],[.025,.105,.122],[.17,.094,.104],[.27,.064,.071],[.326,.025,.027],[.345,.007,.008]],i=[],s=[],r=[],o=36,a=new de(n.base??"#f4dec2"),c=new de(n.spots??"#e57432"),l=new de("#7f301d"),u=[[-.25,.25,.072,.77],[-.095,-.51,.115,.96],[.137,.32,.073,.95],[.278,-.32,.049,.65]];for(let x=0;x<e.length;x++)for(let _=0;_<o;_++){let[p,f,A]=e[x],M=_/o*Math.PI*2;i.push(p,Math.cos(M)*f,Math.sin(M)*A);let S=4;for(let[P,D,T,b]of u){let O=Math.atan2(Math.sin(M-D),Math.cos(M-D));S=Math.min(S,Math.hypot((p-P)/T,O/b)+Math.sin(M*7+p*51)*.066+Math.cos(M*4-p*28)*.06)}let k=a.clone().lerp(c,Math.max(0,Math.min(1,(1.05-S)*8))),R=Math.sin(p*193+Math.sin(M*7)*.49)*Math.sin(M*51+p*66);if(k.multiplyScalar(.98+.053*R),p>.19&&p<.25&&Math.cos(M)>.94&&k.lerp(l,.2),r.push(k.r,k.g,k.b),x){let P=(x-1)*o+_,D=(x-1)*o+(_+1)%o;s.push(P,P+o,D,D,P+o,D+o)}}let d=Rr(i,s,xs("#fff",{vertexColors:!0,side:an,roughness:.55,emissive:"#583722",emissiveIntensity:.23}),r);t.add(d);let g=xs("#d6a177",{side:an,transparent:!1,emissive:"#533826",emissiveIntensity:.13}),m=new zn;m.position.x=-.37,m.add(Rr([0,0,0,-.165,.081,.013,-.225,.112,.016,-.181,.02,0,-.209,-.083,-.012,-.136,-.064,-.01],[0,1,2,0,2,3,0,3,4,0,4,5],g)),t.add(m);for(let x of[-1,1]){let _=Rr([.14,-.024,x*.075,-.04,-.055,x*.11,-.16,-.042,x*.235,-.01,-.029,x*.191],[0,1,2,0,2,3],g);t.add(_);let p=new Ie(new Wi(.016,10,7),xs("#31211d",{roughness:.57}));p.position.set(.248,.038,x*.081),t.add(p)}return t.add(Rr([.087,.092,0,-.028,.138,0,-.165,.107,.005,-.19,.079,.005],[0,1,2,0,2,3],g)),{fish:t,tail:m}}function V0(n,t,e){let i=new zn,s=[],r=[],o=[],a=.21,c=60,l=10,u=new de(e%2?"#3e623d":"#557747"),d=new de("#87a36e"),g=new de("#7d7250"),m=Math.PI*2-a*2;for(let x=0;x<=l;x++)for(let _=0;_<=c;_++){let p=x/l,f=t+a+m*_/c,A=n*p*(.973+Math.cos(_*.39)*.032+Math.sin(_*.11)*.02),M=.004+.012*p*p*Math.sin(_*.25)-.004*p;s.push(Math.cos(f)*A,M,Math.sin(f)*A);let S=u.clone().lerp(g,p**8*.27),k=Math.pow(Math.max(0,Math.cos(_*Math.PI/6+p*.47)),30)*(.4+p*.6);if(S.lerp(d,k*.27+Math.sin(_*.3+p*7)**2*.093),o.push(S.r,S.g,S.b),x&&_){let R=x*(c+1)+_,P=(x-1)*(c+1)+_;r.push(P-1,P,R-1,P,R,R-1)}}return i.add(Rr(s,r,xs("#fff",{vertexColors:!0,side:an,roughness:.69,emissive:"#182a20",emissiveIntensity:.14}),o)),i}function G0(n="#d68698"){let t=new zn,e=new zn,i=xs("#fff",{vertexColors:!0,side:an,roughness:.65,emissive:"#624144",emissiveIntensity:.18}),s=xs("#c5a75f",{emissive:"#775026",emissiveIntensity:.13}),r=new Ie(new Wi(.032,17,10),s);r.scale.y=.48,r.position.y=.053,e.add(r);for(let l=0;l<21;l++){let u=l*2.39996,d=.018+.009*(l%3),g=new Ie(new Wi(.0037,7,5),s);g.scale.y=1.38,g.position.set(Math.sin(u)*d,.067+.004*(l%3),Math.cos(u)*d),e.add(g)}let o=new de("#f6e5cb"),a=new de(n),c=new de("#e9b69f");for(let[l,u,d,g,m]of[[11,.2,.049,.061,0],[10,.149,.046,.078,.23],[8,.103,.029,.108,.41]]){let x=[],_=[],p=[];for(let M=0;M<l;M++){let S=m+M/l*Math.PI*2+.046*Math.sin(M*2.3),k=x.length/3,R=Math.cos(S),P=Math.sin(S),D=1+.088*Math.sin(M*2.41);for(let T=0;T<=12;T++){let b=T/12,O=.025+u*b*D,Y=d*(.036+.964*Math.sin(Math.PI*b)**.73);for(let X=0;X<=6;X++){let nt=X/6*2-1,ct=.017+g*b**1.18+nt*nt*.021*Math.sin(b*Math.PI)-.017*Math.pow(b,6);x.push(R*O-P*Y*nt,ct,P*O+R*Y*nt);let it=Math.exp(-nt*nt*62)*.07,_t=o.clone().lerp(c,(1-b)**3*.52).lerp(a,.06+.4*Math.pow(b,2.1)+Math.abs(nt)**3*.25+it);if(p.push(_t.r,_t.g,_t.b),T&&X){let ot=k+T*7+X,St=ot-7;_.push(St-1,St,ot-1,St,ot,ot-1)}}}}e.add(Rr(x,_,i,p))}return t.add(e),t}function Cy(n,t,e){let i=document.createElement("canvas");i.width=128,i.height=256;let s=i.getContext("2d"),r=s.createRadialGradient(64,128,0,64,128,60);r.addColorStop(0,"#ffb35a9b"),r.addColorStop(.28,"#faa15565"),r.addColorStop(.57,"#e49c4642"),r.addColorStop(1,"#d58b1600"),s.save(),s.translate(0,-128),s.scale(1,2),s.fillStyle=r,s.fillRect(0,0,128,256),s.restore(),s.globalCompositeOperation="source-atop";for(let l=0;l<68;l++){let u=.145*Math.sin(l*2.9)**2;s.fillStyle="rgba(0,0,0,"+u+")",s.fillRect(0,l*4,128,4)}let o=new Gn(i);o.colorSpace=He,o.minFilter=qi;let c=[[19.85,-14.9,.37,1.7],[23.2,-14.88,.32,1.45],[19.79,-10.96,.29,1.58],[23.12,-10.87,.35,1.72]].map(([l,u,d,g],m)=>{let x=new Ie(new _i(d,g),new xi({map:o,color:m%2?"#ffc487":"#ffb762",transparent:!0,opacity:.31,depthWrite:!1}));return x.position.set(l,e+.002,u),x.rotation.x=-Math.PI*.5,x.rotation.z=.13*(m-1.42),x.renderOrder=3,n.add(x),x});return(l,u)=>{for(let d=0;d<c.length;d++)c[d].material.opacity=.26+(u?0:Math.sin(l*.00115+d*.79)*.022)}}function H0(n,t,e,i,s,r,o){let a=new Ie(t(),xs("#83aab2",{map:r,transparent:!0,opacity:.55,depthWrite:!1,roughness:.45,metalness:.04,emissive:"#224148",emissiveIntensity:.34}));a.material.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
   float skim = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))),0.0,1.0),2.35);
   diffuseColor.a = mix(0.31,0.77,skim);
   outgoingLight = mix(outgoingLight,vec3(0.085,0.154,0.187),skim*0.36);
   #include <opaque_fragment>
  `)},a.position.set(e,s,i),a.rotation.x=-Math.PI*.5,a.renderOrder=1,n.add(a);let c=new Ie(t(),xs("#263b3b",{emissive:"#142c2c",emissiveIntensity:.26}));c.position.set(e,s-.475,i),c.rotation.x=-Math.PI*.5,c.receiveShadow=o,n.add(c)}function W0(n,t,e,{lit:i=!1}={}){let s=(t.x0+t.x1)*.5,r=(t.z0+t.z1)*.5,o=-.095;H0(n,()=>new _i(t.x1-t.x0,t.z1-t.z0),s,r,o,e,i);let a=Cy(n,t,o),l=[[20.1,-10.51,.246,.3],[20.47,-10.21,.294,2.1],[20.11,-9.82,.226,-1.7],[22.75,-17.23,.261,1.9],[22.43,-17.05,.212,3.8]].map(([m,x,_,p],f)=>{let A=V0(_,p,f);return A.position.set(m,o+.012,x),n.add(A),A}),u=G0();u.position.set(20.24,o+.025,-10.14),n.add(u);let{fish:d,tail:g}=k0();return n.add(d),m=>{let x=m===null,_=m??0,p=Ay(_,x);d.position.set(p.x,p.y,p.z),d.rotation.y=p.yaw,g.rotation.y=x?.09:Math.sin(_*.0072)*.34,a(_,x);for(let f=0;f<l.length;f++)l[f].position.y=o+.013+(x?0:Math.sin(_*.0012+f)*.005);u.position.y=o+.026+(x?0:Math.sin(_*.00135+.7)*.006)}}function Gh(n,t,e,{lit:i=!1}={}){let{x:s,z:r,rx:o,rz:a,y:c,oval:l=!1,clusters:u,lanes:d}=t;H0(n,()=>{let R=l?new pa(1,72):new _i(2,2);return R.scale(o,a,1),R},s,r,c,e,i);let m=l?Array.from({length:72},(R,P)=>[o*Math.cos(P*Math.PI/36),a*Math.sin(P*Math.PI/36)]):[[-o,-a],[o,-a],[o,a],[-o,a]],x=[],_=[];for(let[R,P]of m)x.push(s+R,c+.012,r+P,s+R,c-.477,r+P);for(let R=0;R<m.length;R++){let P=2*R,D=2*((R+1)%m.length);_.push(P,P+1,D,D,P+1,D+1)}let p=Rr(x,_,xs("#3c4642",{side:an,emissive:"#122326",emissiveIntensity:.31}));n.add(p);let f=[],A=[],M=[];for(let[R,P]of u.entries()){let[D,T,b,O]=P;for(let[X,nt]of[[0,[-.28,-.05,.27]],[1,[.19,-.19,.224]],[2,[.24,.23,.263]],[3,[-.16,.33,.198]]]){let[ct,it,_t]=nt,ot=V0(_t*b,1.3*(R+X),R+X);ot.position.set(s+D+ct*b,c+.012,r+T+it*b),n.add(ot),f.push(ot)}let Y=G0(O);Y.scale.setScalar(b),Y.position.set(s+D,c+.035,r+T),n.add(Y),A.push(Y)}let S=new Sa(.91,1,44);for(let[R,P]of d.entries()){let D=k0(R%2?{base:"#e4b466",spots:"#c75d38"}:{});D.fish.scale.setScalar(P[4]),n.add(D.fish);let T=new Ie(S,new xi({color:"#b8d1c5",transparent:!0,opacity:.13,depthWrite:!1,side:an}));T.rotation.x=-Math.PI*.5,T.position.y=c+.005,T.renderOrder=2,n.add(T),M.push({...D,lane:P,wake:T})}let k=!1;return(R,P=s,D=r)=>{if(k&&Math.hypot(P-s,D-r)>34)return;k=!0;let T=R===null,b=R??0;for(let[O,{fish:Y,tail:X,wake:nt,lane:ct}]of M.entries()){let[it,_t,ot,St,Rt,Ot,jt]=ct,Qt=Ot+b*jt,ht=Math.cos(Qt),wt=Math.sin(Qt);Y.position.set(s+it+ot*ht,c-.133+Math.sin(Qt*2)*.012,r+_t+St*wt),Y.rotation.y=Math.atan2(-St*ht,-ot*wt),X.rotation.y=T?.08:Math.sin(b*.0069+O*1.1)*.29;let Yt=(b*7e-4+O*.37)%1;nt.position.x=Y.position.x,nt.position.z=Y.position.z,nt.scale.setScalar((.12+.22*Yt)*Rt),nt.material.opacity=(1-Yt)*.19}for(let[O,Y]of f.entries())Y.position.y=c+.013+(T?0:Math.sin(b*.0012+O)*.005);for(let[O,Y]of A.entries())Y.position.y=c+.035+(T?0:Math.sin(b*.00135+O*.7)*.006)}}var wn=n=>document.getElementById(n),_s=wn("view"),hi=wn("walk"),Ir=wn("guide"),ui=wn("stick"),od=wn("portal"),X0=wn("enter"),Hh=matchMedia("(prefers-reduced-motion: reduce)").matches,yn;try{yn=new yh({canvas:_s,antialias:!0,alpha:!1,powerPreference:"low-power"})}catch{wn("unsupported").hidden=!1,wn("controls").hidden=!0,wn("help").hidden=!0,ui.style.display="none"}if(yn)try{Ry()}catch(n){wn("unsupported").hidden=!1,wn("controls").hidden=!0,wn("help").hidden=!0,ui.style.display="none",console.error(n)}function Ry(){let n=new ua;n.background=new de("#425064"),n.fog=new ha("#425064",.0265);let t=new An(65,1,.065,70);t.rotation.order="YXZ",yn.outputColorSpace=He,yn.toneMapping=Dl,yn.toneMappingExposure=1.31;let e=!matchMedia("(any-pointer:coarse)").matches;e&&(yn.shadowMap.enabled=!0,yn.shadowMap.type=Tl);let i=()=>{let h=hi.clientWidth,y=hi.clientHeight;!h||!y||(t.aspect=h/y,t.fov=h<y?74:61,t.updateProjectionMatrix(),yn.setPixelRatio(Math.min(devicePixelRatio,h<y?1.5:1.55)),yn.setSize(h,y,!1))};addEventListener("resize",i),i();let s=h=>Math.sin(h*113.8+3.1)*9123.891%1*.5+.5;function r(h){let y=document.createElement("canvas");y.width=y.height=256;let w=y.getContext("2d");if(h==="wood"){w.fillStyle="#98644d",w.fillRect(0,0,256,256);for(let U=0;U<520;U++){let z=s(U)*256,F=s(U+100)*256;w.strokeStyle=U%3?"rgba(42,14,9,.07)":"rgba(248,208,156,.10)",w.lineWidth=.25+s(U+65)*1.25,w.beginPath(),w.moveTo(z,F),w.bezierCurveTo(z-3,F+50,z+4,F+125,z-1,F+210),w.stroke()}for(let U=0;U<3800;U++)w.fillStyle=U%2?"#25140b0d":"#fff0c20c",w.fillRect(s(U+1e3)*256,s(U+1943)*256,s(U+19)*5+1,s(U+83)*2+1)}else if(h==="stone"){w.fillStyle="#8c8a83",w.fillRect(0,0,256,256);for(let U=0;U<7e3;U++){let z=s(U+583)*.1;w.fillStyle=U%2?"rgba(25,27,34,"+z+")":"rgba(255,235,204,"+z+")";let F=1+s(U+443)*5;w.fillRect(s(U+1e3)*256,s(U+1943)*256,F,F*.77)}for(let U=0;U<14;U++){let z=w.createRadialGradient(s(U+14)*256,s(U+21)*256,0,s(U+14)*256,s(U+21)*256,45);z.addColorStop(0,U%2?"#f7dab821":"#181f2a2a"),z.addColorStop(1,"#71666f00"),w.fillStyle=z,w.fillRect(0,0,256,256)}}else{let U=w.createRadialGradient(128,128,0,128,128,128);U.addColorStop(0,h==="glow"?"#ffb65cba":"#05090dc9"),U.addColorStop(.33,h==="glow"?"#ed89363f":"#08060a80"),U.addColorStop(1,h==="glow"?"#ce610600":"#00000000"),w.fillStyle=U,w.fillRect(0,0,256,256)}let C=new Gn(y);return C.colorSpace=He,C.wrapS=C.wrapT=gi,C.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy()),C}let o=r("wood"),a=r("stone"),c=r("glow"),l=r("shadow"),u=new Ta,d=0;hi.dataset.artCount="0";function g(){e&&(yn.shadowMap.needsUpdate=!0),hi.dataset.artCount=String(++d)}function m(h,y,{bump:w=0,repeatX:C=1,repeatY:U=1}={}){return u.load("textures/"+h,z=>{z.colorSpace=He,z.wrapS=z.wrapT=gi,z.repeat.set(C,U),z.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());for(let F of y)F.map=z,w>0&&(F.bumpMap=z,F.bumpScale=w),F.needsUpdate=!0;g()},void 0,()=>{})}function x(){let h=document.createElement("canvas");h.width=128,h.height=256;let y=h.getContext("2d"),w=y.createRadialGradient(63,132,5,63,132,132);w.addColorStop(0,"#fff2cb"),w.addColorStop(.44,"#eec18b"),w.addColorStop(.78,"#b27650"),w.addColorStop(1,"#754027"),y.fillStyle=w,y.fillRect(0,0,128,256);for(let U=0;U<3900;U++)y.fillStyle=U%3?"#5e3a221d":"#fff4d818",y.fillRect(s(U+700)*128,s(U+21)*256,.6+s(U+38)*1.3,1+s(U+447)*5);let C=new Gn(h);return C.colorSpace=He,C.wrapS=gi,C}let _=document.createElement("canvas");_.width=1024,_.height=512;let p=_.getContext("2d"),f=p.createLinearGradient(0,0,0,512);for(let[h,y]of[[0,"#1c2a43"],[.21,"#303d57"],[.44,"#526079"],[.52,"#7d7783"],[.62,"#505363"],[1,"#343842"]])f.addColorStop(h,y);p.fillStyle=f,p.fillRect(0,0,1024,512);for(let h=0;h<330;h++){let y=s(h+518)*1024,w=165+s(h+701)*100,C=12+s(h+629)*84,U=p.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,h%3?"#aab0be0b":"#161f360c"),U.addColorStop(1,"#51596400"),p.save(),p.translate(y,w),p.scale(C,3+s(h+859)*7),p.fillStyle=U,p.fillRect(-1,-1,2,2),p.restore()}let A=new Gn(_);A.colorSpace=He,A.mapping=ho,n.background=A;let M=(h,y=null,w=.76,C=0,U={})=>new ur({color:h,map:y,roughness:w,metalness:C,...U}),S=M("#d6b3ab",o,.47),k=M("#e0b7a0",o,.54),R=M("#66504a",o,.57),P=M("#d7b092",o,.49),D=M("#58483b",o,.61),T=M("#91735b",o,.59),b=M("#427575",o,.73),O=M("#3d515e",o),Y=M("#748d6a",o,.75),X=M("#cf9849",null,.51,.32),nt=M("#5d513d",null,.44,.49),ct=M("#c4bcb0",a,.73),it=M("#9f9690",a,.74),_t=M("#8e7770",a,.89),ot=document.createElement("canvas");ot.width=ot.height=512;let St=ot.getContext("2d");St.fillStyle="#a5a29a",St.fillRect(0,0,512,512),St.globalAlpha=.34,St.drawImage(a.image,0,0,512,512),St.globalAlpha=1;for(let h=0;h<24;h++){let y=s(h+307)*512,w=s(h+408)*512,C=22+s(h+587)*65,U=St.createRadialGradient(y,w,0,y,w,C);U.addColorStop(0,h%3?"#ece0bd1f":"#6d6c641b"),U.addColorStop(1,"#00000000"),St.fillStyle=U,St.fillRect(y-C,w-C,C*2,C*2)}for(let h=0;h<4;h++){let y=h*128,w=h%2?128:0;for(let C=-1;C<2;C++){let U=C*256+w,z=h*2+(C+2)%2+2e3;St.fillStyle=s(z)>.5?"#d9d3c712":"#635f5816",St.fillRect(U,y,256,128),St.fillStyle="#46423b34",St.fillRect(U,y,256,2),St.fillRect(U,y,2,128),St.fillStyle="#e7ded124",St.fillRect(U,y+2,256,1),St.fillRect(U+2,y,1,128)}}let Rt=new Gn(ot);Rt.colorSpace=He,Rt.wrapS=Rt.wrapT=gi,Rt.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let Ot=M("#c6c1b6",Rt,.94),jt=M("#bcb7aa",Rt,.92),Qt=[],ht=[];function wt(h,y,w=Ot,C=null){let U=new Ye,z=C||[];if(!C)for(let Q=0;Q<h.length;Q+=3)z.push(h[Q]/4.24,-h[Q+2]/4.24);U.setIndex(y),U.setAttribute("position",new fe(h,3)),U.setAttribute("uv",new fe(z,2)),U.computeVertexNormals();let F=new Ie(U,w);F.receiveShadow=e,n.add(F)}function Yt(){let h=[],y=[];for(let w of Za(Qt,ht)){let C=h.length/3,U=.004;h.push(w.x0,U,w.z0,w.x0,U,w.z1,w.x1,U,w.z0,w.x1,U,w.z1),y.push(C,C+1,C+2,C+1,C+3,C+2)}wt(h,y)}function Ut(h,y){let w=[],C=[];for(let z=0;z<=32;z++){let F=h.x0+(h.x1-h.x0)*z/32,Q=(h.z0+h.z1)/2,q=y(F,Q)+.032;if(w.push(F,q,h.z0,F,q,h.z1),z){let at=z*2;C.push(at-2,at-1,at,at-1,at+1,at)}}wt(w,C,jt)}let Wt=M("#777878",a,.84),ne=M("#777d80",a,.86),te=document.createElement("canvas");te.width=te.height=256;let Ee=te.getContext("2d");Ee.fillStyle="#46533b",Ee.fillRect(0,0,256,256);for(let h=0;h<26;h++){let y=s(h+871)*256,w=s(h+187)*256,C=21+s(h+31)*26,U=Ee.createRadialGradient(y,w,0,y,w,C);U.addColorStop(0,["#766f454c","#2c352a54","#7e8d5644","#78604c3b"][h%4]),U.addColorStop(1,"#0000"),Ee.fillStyle=U,Ee.fillRect(y-C,w-C,C*2,C*2)}for(let h=0;h<3600;h++){let y=s(h+100)*256,w=s(h+1387)*256;Ee.strokeStyle=["#7b845750","#26382857","#59673964","#a59a6033"][h%4],Ee.lineWidth=.6+s(h+57)*.8,Ee.beginPath(),Ee.moveTo(y,w),Ee.lineTo(y+s(h+11)*3-1.6,w+s(h+576)*3.9),Ee.stroke()}let Pe=new Gn(te);Pe.colorSpace=He,Pe.wrapS=Pe.wrapT=gi,Pe.repeat.set(3.1,2.4),Pe.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let ye=M("#aab78e",Pe,1),$=x(),re=M("#b9a184",$,.77,0,{emissive:"#e6ab60",emissiveIntensity:.43,emissiveMap:$}),Le=M("#e9c78e",$,.72,0,{emissive:"#edab61",emissiveIntensity:1.75,emissiveMap:$}),Ae=M("#f3d9b8",null,.52,.09),Zt=M("#f4d0a6",null,.62,.08),pe=M("#e5b97c",null,.53,.13);m("lacquer.webp",[S,k,P],{bump:.02}),m("stone.webp",[ct,it],{bump:.019}),m("plaster.webp",[_t],{bump:.014}),m("filigree.webp",[Ae,pe,Zt],{bump:.01});let ee=M("#843a2b",null,.88),xe=M("#813d42",o,.88),be=M("#af8852",null,.62,.18),G=M("#343e46",null,.83),E=M("#6e6445",null,.79),rt=new Us(1,1,1),vt=new Hn(1,1,1,16),bt=new Wi(1,16,10),pt=new _i(1,1),Jt=new Hn(.226,.315,1,6),zt=new Hn(.245,.224,1,6),Xt=new Hn(.208,.177,.455,6),Kt=[],Et=[],Gt=[],ie=[],oe=[];function Mt(h,y,w,C,U,z,F,Q=0,q=rt,at=0,ut=0){Kt.push({x:h,y,z:w,w:C,h:U,d:z,m:F,rot:Q,g:q,rx:at,rz:ut})}function J(...h){Mt(...h)}function Z(h,y,w,C,U,z,F="y"){Mt(h,y,w,C,U,C,z,0,vt,F==="z"?Math.PI/2:0,F==="x"?Math.PI/2:0)}function Nt(h,y,w){let[C,U,z]=h;return[C+Math.cos(z)*y+Math.sin(z)*w,U-Math.sin(z)*y+Math.cos(z)*w]}function ft(h,y,w,C,U,z,F,Q,q=0){let[at,ut]=Nt(h,y,C);J(at,w,ut,U,z,F,Q,h[2]+q)}function qt(h,y,w,C,U,z,F=0){let Q=new Ie(new wa(C,U,5,20),z);return Q.position.set(h,y,w),Q.rotation.y=F,n.add(Q),Q}function At(h,y,w,C,U,z=!1,F=1,Q=0){let q=new xi({map:U,transparent:!0,opacity:z?.37:.56,color:z?"#feaf66":"#14151d",depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...z?{blending:lo}:{}}),at=new Ie(pt,q);at.position.set(h,y,w),at.rotation.x=-Math.PI/2,at.rotation.z=Q,at.scale.set(C*F,C,1),at.renderOrder=z?2:1,n.add(at)}function xt(h,y,w=4.03){J(h,.119,y,.66,.23,.66,it),J(h,.255,y,.57,.1,.57,ct),Z(h,.385,y,.268,.17,nt),Z(h,2.1,y,.223,3.54,S),Z(h,3.78,y,.238,.14,P),J(h,3.98,y,.67,.26,.67,k);for(let[C,U,z]of[[.78,4.12,b],[.63,4.23,Y],[.87,4.32,R]])J(h,U,y,C,.12,C,z);At(h,.014,y,1.42,l),Z(h,.422,y,.252,.04,X),Z(h,3.719,y,.253,.034,X);for(let C of[.552,3.64]){let U=new Ie(new Hn(.226,.226,.143,23,1,!0),Ae);U.position.set(h,C,y),n.add(U)}}function kt(h,y,w,C,U=!0){let z=Math.min(.072,y*.092,w*.095),F=z*.72;U&&ft(h,0,C+w/2,.055,y,w,.05,re);for(let q of[C,C+w])ft(h,0,q,0,y+z,.072,.097,R),ft(h,0,q,-.054,y-z,.012,.014,pe);for(let q of[-1,1])ft(h,q*y*.5,C+w*.5,0,z,w,.096,P),ft(h,q*y*.5,C+w*.5,-.053,z*.19,w-.07,.014,pe);let Q=y>1.75?7:y>1.04?5:3;for(let q=1;q<=Q;q++){let at=y*(q/(Q+1)-.5);ft(h,at,C+w*.5,0,F*.58,w-.066,.059,P)}for(let q of[.205,.795])ft(h,0,C+w*q,-.013,y-z,F*.7,.091,R)}let ae=Wm({block:Mt,surface:M,wood:o}),Me=Gm({box:J,block:Mt,cyl:Z,surface:M,wood:o,stone:a,boxG:rt});function me(h,y,w){ae(h,y,3.98),At(h-.12,.022,y,3.52,c,!0,.86)}function Rn(h,y,w){let U=w*.77;Z(h,3.88,y,.015,.55,nt),Mt(h,3.14+.3,y,1,.125,1,R,.26,Jt),Mt(h,3.14-.265,y,.91,.086,.91,R,.26,zt);let z=new Ie(Xt,Le.clone());z.position.set(h,3.14,y),z.rotation.y=.26,n.add(z),Et.push([z,U]),Mt(h,3.14+.215,y,1.02,.049,1.02,be,.26,zt),Mt(h,3.14-.224,y,.87,.037,.87,be,.26,zt);for(let Q=0;Q<6;Q++){let q=Q*Math.PI/3+.26;Z(h+Math.sin(q)*.214,3.14,y+Math.cos(q)*.214,.014,.47,P)}Z(h,3.14+.39,y,.065,.09,be),Z(h,3.14-.34,y,.052,.09,be),Z(h,3.14-.43,y,.034,.14,ee),Z(h,3.14-.545,y,.031,.13,xe),Z(h,3.14-.625,y,.023,.079,be);let F=new Ie(new _i(1.09,1.09),new xi({map:c,transparent:!0,opacity:.27,blending:lo,depthWrite:!1}));F.position.set(h,3.14,y),n.add(F),Et.push([F,U,!0]),At(h-.12,.022,y,3.72,c,!0,.86)}function Mn(h,y,w,C=!1){for(let[U,z,F]of[[3.89,.13,X],[4.01,.26,R],[4.17,.102,b],[4.26,.085,Y],[4.39,.2,S]])J(h,U,y,C?w:z,.1,C?z:w,F);for(let U of[-1,1]){let z=U*.137;J(h+(C?0:z),4.082,y+(C?z:0),C?w-.16:.035,.194,C?.035:w-.16,Ae),J(h+(C?0:z*1.12),4.225,y+(C?z*1.12:0),C?w-.16:.022,.048,C?.022:w-.16,pe)}}function Zi(h,y={}){let{outer:w=!1}=y;_e.thresholds.find(F=>Math.hypot(h[0]-F.x,h[1]-F.z)<.09)&&(y={...y,open:!0});let U=F0(h,y,v(h[0],h[1])),z=w?S:P;for(let F of[-1,1])ft(h,F*1.41,1.77,0,.2,3.54,.34,z),ft(h,F*1.41,.2,0,.37,.31,.39,it);ft(h,0,3.38,0,3.03,.22,.41,z),ft(h,0,3.54,0,3.26,.145,.49,X),ft(h,0,3.71,0,3.3,.155,.48,b),ft(h,0,.065,0,2.64,.12,.43,T),N(h,U)}J(0,-.17,-2.61,4.52,.27,24.76,Wt),J(5.22,-.171,-12.95,10.48,.27,4.57,Wt),Qt.push({x0:-2.26,x1:2.27,z0:-15.24,z1:9.75},{x0:2.27,x1:10.46,z0:-15.24,z1:-10.67}),J(-2.27,.005,-2.64,.13,.025,24.5,ne),J(2.27,.005,-.59,.13,.025,20.56,ne),J(4.1,.005,-15.19,12.76,.025,.13,ne),J(6.34,.005,-10.71,8.2,.025,.13,ne);let fn=[9.4,6.32,3.24,.16,-2.92,-6,-9.08,-12.16,-15.2];for(let h of fn)xt(-2.2,h),h>=-9.08&&xt(2.2,h);xt(2.2,-10.75);for(let h of[2.2,4.9,7.6,10.17])xt(h,-15.18),h>2.2&&xt(h,-10.73);for(let h=0;h<fn.length-1;h++){let y=(fn[h]+fn[h+1])/2,w=fn[h]-fn[h+1];if(J(-2.32,1.88,y,.19,3.7,w,_t),J(-2.31,4.082,y,.2,.727,w,R),J(-2.19,.47,y,.11,.73,w-.19,S),J(-2.15,.85,y,.13,.1,w-.28,P),kt([-2.16,y,-Math.PI/2],w-.62,1.88,1.04,!0),J(-2.086,3.112,y,.077,.32,w-.37,Ae),J(-2.082,3.289,y,.067,.039,w-.34,X),At(-.65,.018,y+.035,3.1,c,!0,1.06,.08),Mn(-2.16,y,w),y>-10.4){Mn(2.16,y,w),J(2.21,.5,y,.22,.11,w-.3,P),J(2.21,.14,y,.22,.12,w-.28,it);for(let C=-2;C<=2;C++)J(2.21,.34,y+C*.44,.078,.34,.085,R)}}for(let h of[-15.21,-10.73]){let y=h<-14?2.16:2.28,w=10.14;for(let C=0;C<3;C++){let U=y+(w-y)*C/3,z=y+(w-y)*(C+1)/3,F=(U+z)/2,Q=z-U;if(Mn(F,h,Q,!0),h<-14)J(F,1.9,h,Q,3.72,.17,_t),J(F,.44,h,Q-.2,.72,.15,S),kt([F,h+.17,Math.PI],Q-.58,1.78,1.04,!0);else{J(F,.51,h,Q-.24,.12,.24,P),J(F,.12,h,Q-.27,.12,.22,it);for(let q=-2;q<=2;q++)J(F+q*.43,.33,h,.083,.32,.083,R)}}}J(0,1.84,-15.22,4.51,3.68,.22,_t),kt([0,-14.99,Math.PI],2.65,1.78,1.03,!0),J(0,4.054,-15.16,4.51,.79,.18,R),J(0,3.814,-15.03,4.22,.216,.104,Ae),J(0,3.971,-14.99,4.43,.04,.06,X);for(let h of[-1,1])J(h*1.8,1.67,9.47,.94,3.34,.2,S),J(h*1.43,1.65,10.1,.19,3.3,1.34,P);J(0,3.9,9.47,4.51,1.46,.2,R),J(0,-.074,10.16,2.88,.15,1.52,Wt),J(0,3.33,10.16,2.88,.17,1.52,P),J(0,1.64,10.94,2.89,3.31,.16,R),kt([0,10.79,0],2.42,1.78,1.03,!0);let dn=[],Xn=new Map,fi=M("#474954",o,.88),Si=M("#4b2824",o,.79),Ji=M("#534a41",null,.59,.16),$i=M("#a7836f",null,.91),bi=M("#846650",null,.91),Fi=M("#261d1e",null,.93),Oi=new Hn(.91,.7,1,7),vs=new Hn(.79,1,1,9),Ki=new Set;function I(h,y){let[w,C]=Nt(h,y*1.93,h[3]*.71),U=[w,C,h[2]+(h[3]<0?Math.PI:0)],z=(Q,q,at,ut,Pt,Dt,Ft)=>ft(U,Q,q,at,ut,Pt,Dt,Ft),F=(Q,q,at,ut,Pt,Dt,Ft,he=bt,ve=0,ge=0)=>{let[mn,sn]=Nt(U,Q,at);Mt(mn,q,sn,ut,Pt,Dt,Ft,U[2],he,ve,ge)};for(let Q of[-1,1])z(Q*.105,.042,.032,.136,.075,.237,nt),F(Q*.105,.114,.055,.076,.092,.139,fi),F(Q*.108,.199,-.026,.061,.14,.066,nt);z(-.117,.295,0,.123,.064,.148,be),z(.117,.295,0,.123,.064,.148,be),F(0,.64,-.006,.288,.68,.193,fi,Oi),F(0,1.08,-.012,.33,.52,.201,Si,Oi);for(let Q=0;Q<6;Q++)for(let q of[-.178,.175]){let at=.891+Q*.068,ut=.266+.012*Q;z(0,at,q,ut,.049,.044,Q%2?Ji:Si);for(let Pt of[-1,1])z(Pt*ut*.34,at,q+Math.sign(q)*.027,.023,.024,.016,be)}for(let Q of[-1,1])F(Q*.192,1.25,-.004,.113,.139,.151,Si),F(Q*.216,1.254,.064,.088,.072,.089,Ji),F(Q*.202,1.025,.06,.094,.212,.086,fi,bt,0,Q*.26),F(Q*.109,.848,.178,.043,.066,.059,$i);z(0,.871,.035,.347,.091,.315,Si),z(0,.876,.199,.092,.057,.032,be),F(0,1.357,.004,.064,.074,.061,bi),F(0,1.515,.03,.106,.133,.105,$i),F(0,1.48,.112,.032,.049,.036,bi);for(let Q of[-1,1])F(Q*.107,1.512,.031,.023,.037,.026,bi),z(Q*.041,1.537,.126,.026,.008,.013,Fi);return F(0,1.616,.023,.116,.112,.114,Fi),F(0,1.658,.025,.129,.125,.125,Si,vs),z(0,1.611,.042,.26,.034,.251,nt),F(0,1.733,.024,.047,.065,.044,Si),z(0,1.65,.145,.041,.046,.017,be),[w,C]}function N(h,y){if(Ki.has(y.id))return;Ki.add(y.id);let w=new zn,C=[],U=[],z=[];w.position.set(y.x,0,y.z),w.rotation.y=h[2];let F=(Q,q,at,ut,Pt,Dt,Ft,he)=>{let ve=new gn;ve.position.set(q,at,ut),ve.scale.set(Pt,Dt,Ft),Q.add(ve);let ge=_e.gates.some(Jn=>Jn.id===y.id)?Math.floor(y.x/66)+","+Math.floor(y.z/66):"legacy",mn=he.id+"|"+ge,sn=Xn.get(mn);sn||(sn={mat:he,parts:[],mesh:null},Xn.set(mn,sn));let Zn={node:ve,batch:sn,i:sn.parts.length};sn.parts.push(Zn),z.push(Zn)};for(let Q of[-1,1]){let q=new zn;q.position.x=Q*1.28,w.add(q),C.push({pivot:q,side:Q});let at=-Q*.64;F(q,at,1.657,0,1.267,2.994,.119,S),y.portal&&Q===1&&F(q,-1.279,1.657,0,.061,2.994,.142,P);for(let ut of[-1,1]){let Pt=ut*.068;F(q,at,1,Pt,1.046,1.015,.026,P),F(q,at,2.43,Pt,1.046,1.007,.026,P);for(let Dt of[1.5,1.69,2.92])F(q,at,Dt,Pt,1.206,.047,.081,R);for(let Dt of[-1,1])F(q,at+Dt*.503,2.43,Pt,.031,1.02,.051,pe),F(q,at+Dt*.491,1,Pt,.025,.99,.047,T);for(let Dt of[-.31,0,.31])F(q,at+Dt,2.43,Pt,.031,.896,.051,R);F(q,-Q*1.03,1.387,Pt,.126,.163,.052,be),F(q,-Q*1.036,1.347,ut*.107,.059,.071,.047,nt)}}if(y.guardSide)for(let Q of y.pair?[-1,1]:[1])U.push(I([...h,y.guardSide],Q));w.updateMatrixWorld(!0),dn.push({gate:y,group:w,parts:z,angle:h[2],hinges:C,guards:U,open:0,waiting:!1,swing:1,access:"unbuilt"})}function B(){for(let h of Xn.values()){let y=new io(rt,h.mat,h.parts.length);for(let w of h.parts)y.setMatrixAt(w.i,w.node.matrixWorld);y.receiveShadow=e,y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),y.boundingSphere.radius+=1.55,h.mesh=y,n.add(y)}}function K(h){for(let{pivot:y,side:w}of h.hinges)y.rotation.y=w*h.swing*h.open*Math.PI*.5;h.group.updateMatrixWorld(!0);for(let{node:y,batch:w,i:C}of h.parts)w.mesh.setMatrixAt(C,y.matrixWorld),w.mesh.instanceMatrix.needsUpdate=!0}function v(h,y){return Ys.gates.find(w=>Math.hypot(h-w.x,y-w.z)<.15)||_e.gates.find(w=>Math.hypot(h-w.x,y-w.z)<.1)||_e.thresholds.filter(w=>Math.hypot(h-w.x,y-w.z)<.1).map(w=>({...w,label:w.name,guardSide:1,pair:!0}))[0]}function L(h,y,w,C=!1){for(let U of dn){if(!U.open&&!U.waiting&&Math.abs(U.gate.x-h)>4.4&&U.access!=="portal"||!U.open&&!U.waiting&&Math.abs(U.gate.z-y)>4.4&&U.access!=="portal")continue;let z=Vh(h,y,U.gate,U.waiting),F=U.access==="open"&&(z.near||!z.clear&&U.open>.55);if(F&&!U.waiting&&U.open<.02){let q=(h-U.gate.x)*Math.sin(U.angle)+(y-U.gate.z)*Math.cos(U.angle);U.swing=U.gate.id==="cabinet"||q<=0?1:-1}U.waiting=F;let Q=z0(U.open,F,w,Hh||C);U.open!==Q&&(U.open=Q,K(U))}}function H(h,y){return dn.every(w=>{let C=w.gate;if(Math.abs(C.x-h)>3.2||Math.abs(C.z-y)>3.2)return!0;let U=Vh(h,y,C);return(C.id==="cross"||C.id==="screen")&&Math.abs(U.along)<.19&&Math.abs(U.cross)>1.23&&Math.abs(U.cross)<Ys.w+.06?!1:(w.access==="open"&&w.open>=.78||U.clear)&&w.guards.every(([F,Q])=>Math.hypot(h-F,y-Q)>.27)})}Zi([0,9.3,0]),Zi([10.15,-12.95,Math.PI/2],{open:!0,outer:!0});for(let h of[-2.4,-7.2,-12.4,4.25])me(-.1,h,h+8);me(4.3,-12.95,6),me(8.35,-12.95,7);let V=M("#625e57",o,.86),W=M("#536a69",o,.86);function tt(h,y,w,C,U,z=!1){if(C<.33||U<.44)return;let F=(q,at,ut,Pt,Dt,Ft,he=0)=>J(h+(z?at:q),w+he,y+(z?q:at),z?Dt:Pt,ut,z?Pt:Dt,Ft);F(0,0,.048,U*.64,C,V);for(let q of[-1,1])F(q*U*.33,0,.071,.085,C,W,-.014),F(q*U*.371,0,.094,.035,C,pe,-.022);let Q=Math.max(1,Math.floor(C/2.8));for(let q=0;q<Q;q++){let at=(q+.5)*C/Q-C*.5;F(0,at,.088,U*.71,.175,R,-.017),F(0,at,.096,U*.59,.047,W,-.021)}}J(0,4.56,-2.66,4.7,.26,24.8,R),J(6.26,4.56,-12.95,8.1,.26,4.6,R),tt(0,-2.57,4.404,23.72,4.4),tt(6.36,-12.95,4.396,7.66,4.31,!0);for(let h=0;h<34;h++){let y=9.18-.714*h;J(0,4.35,y,4.66,.136,.105,h%4===0?b:T),h%4===0&&J(0,4.22,y,4.68,.07,.25,R)}for(let h=0;h<12;h++){let y=2.24+h*.707;J(y,4.35,-12.95,.1,.133,4.64,h%4===0?b:T),h%4===0&&J(y,4.24,-12.95,.19,.09,4.56,R)}let et=M("#737d81",a);m("stone.webp",[et],{bump:.012,repeatX:8,repeatY:8}),J(6.8,-.52,3.6,8.9,.61,20.5,et),J(6.77,-.534,-8.7,8.91,.54,4.35,et);let st=M("#aeaa9b",a,.61),lt=M("#686c6c",a,.8),yt=document.createElement("canvas");yt.width=256,yt.height=128;let mt=yt.getContext("2d"),gt=mt.createLinearGradient(0,0,256,128);gt.addColorStop(0,"#1c3032"),gt.addColorStop(.52,"#304448"),gt.addColorStop(1,"#243c40"),mt.fillStyle=gt,mt.fillRect(0,0,256,128);for(let h=0;h<320;h++){let y=s(h+4)*256,w=s(h+25)*128,C=6+s(h+378)*26;mt.strokeStyle=h%4?"#99bbc115":"#e7d4a924",mt.lineWidth=.25+s(h+51)*.65,mt.beginPath(),mt.moveTo(y,w),mt.quadraticCurveTo(y+C*.6,w+1.6,y+C,w-.47),mt.stroke()}let dt=new Gn(yt);dt.colorSpace=He,dt.wrapS=dt.wrapT=gi,dt.repeat.set(2.2,1.8);let Tt=(h,y,w,C)=>J((h.x0+h.x1)*.5,y,(h.z0+h.z1)*.5,h.x1-h.x0,w,h.z1-h.z0,C),Ct=ln.bounds,It=ln.pool,Vt={x0:6,x1:30,z0:-26.5,z1:4.5};for(let h of[{...Vt,x1:It.x0},{...Vt,x0:It.x1},{x0:It.x0,x1:It.x1,z0:Vt.z0,z1:It.z0},{x0:It.x0,x1:It.x1,z0:It.z1,z1:Vt.z1}])Tt(h,-.34,.34,et);Qt.push(Ct),ht.push(It,...ln.lawns);for(let h of ln.lawns)Tt(h,-.045,.106,ye);let Lt=W0(n,It,dt,{lit:e}),ue=M("#c0b9ab",a,.77),$t=M("#928773",a,.83),Ce=M("#a1865f",a,.71,.13),Be=M("#8b7c65",a,.89),Se=new Hn(.093,.099,1,16),kn=new Wi(1,8,6);function Fe(h,y,w,C){Mt(h,y,w,.99,.029,.99,Be,0,Se,Math.PI/2),Mt(h,y,w+C*.021,.027,.03,.023,Ce,0,bt);for(let U=0;U<5;U++){let z=U*Math.PI*2/5;Mt(h+Math.cos(z)*.045,y+Math.sin(z)*.045,w+C*.022,.028,.015,.016,Ce,0,kn,0,z)}}let en=new Hn(.071,.109,1,6),En=new Hn(.087,.054,1,8);function nn(h,y,w,C,{bridge:U=!1,height:z=.43,finish:F=()=>0}={}){let Q=w-h,q=C-y,at=Math.hypot(Q,q);if(at<.075)return;let ut=-Math.atan2(q,Q),Pt=Q/at,Dt=q/at,Ft=U?.5:.65,he=Math.max(1,Math.round(at/Ft)),ve=at/he,ge=(z-.119)/.311,mn=sn=>.119+(sn-.119)*ge;for(let sn=0;sn<he;sn++){let Zn=(sn+.5)*ve,Jn=h+Zn*Pt,Ai=y+Zn*Dt,pu=F(Jn,Ai),mu=U?Math.atan2(F(Jn+.015,Ai)-F(Jn-.015,Ai),.03):0;Mt(Jn,pu+z,Ai,ve+(U?.012:.003),.101,.129,ue,ut,rt,0,mu),Mt(Jn,pu+z-.067,Ai,ve-.009,.035,.109,$t,ut,rt,0,mu),Mt(Jn,pu+.119,Ai,ve-.011,.059,.139,st,ut,rt,0,mu);for(let v1 of[-1,1]){let Dd=Zn+v1*ve*.24,yc=h+Dd*Pt,Mc=y+Dd*Dt,gu=F(yc,Mc);Mt(yc,gu+mn(.204),Mc,.98,.131*ge,.98,ue,ut,en),Mt(yc,gu+mn(.284),Mc,1,.088*ge,1,$t,ut,En),J(yc,gu+mn(.352),Mc,.111,.075*ge,.111,st,ut)}}for(let sn of[0,at]){let Zn=h+sn*Pt,Jn=y+sn*Dt,Ai=F(Zn,Jn);J(Zn,Ai+.096,Jn,.24,.14,.24,st,ut),J(Zn,Ai+z*.56,Jn,.183,z*.76,.183,ue,ut),J(Zn,Ai+z+.032,Jn,.235,.079,.235,$t,ut),Mt(Zn,Ai+z+.113,Jn,.106,.074,.106,ue,ut,bt)}}let ze=ln.bridges[0],wi=(ze.z0+ze.z1)/2,ji=ze.z1-ze.z0;for(let h of[It.x0,It.x1]){let y=(It.z0+It.z1)/2,w=It.z1-It.z0,C=h===It.x0?.062:-.062;J(h,-.258,y,.29,.61,w+.13,lt),J(h,.056,y,.291,.113,w+.18,st),J(h,.118,y,.326,.047,w+.18,$t);for(let[U,z]of[[It.z0+.2,ze.z0-.43],[ze.z1+.39,-10.51],[-9.21,It.z1-.21]])nn(h+C,U,h+C,z)}for(let h of[It.z0,It.z1]){let y=(It.x0+It.x1)*.5,w=It.x1-It.x0,C=h===It.z0?.073:-.073;J(y,-.258,h,w,.6,.24,lt),J(y,.057,h,w-.19,.112,.29,st),J(y,.116,h,w-.23,.047,.31,$t),nn(It.x0+.24,h+C,It.x1-.24,h+C)}Ut(ze,Xs);let ad=21,Qa=(ze.x1-ze.x0)/ad;for(let h=0;h<ad;h++){let y=ze.x0+(h+.5)*Qa,w=Xs(y,wi),C=Math.atan2(Xs(y+.01,wi)-Xs(y-.01,wi),.02);Mt(y,w-.209,wi,Qa+.022,.362,ji+.3,lt,0,rt,0,C);for(let U of[ze.z0-.155,ze.z1+.155])Mt(y,w-.062,U,Qa-.013,.173,.129,h%4?st:ue,0,rt,0,C),Mt(y,w+.028,U,Qa+.004,.044,.159,$t,0,rt,0,C),h%3===1&&Fe(y,w-.033,U+(U>wi?.071:-.071),U>wi?1:-1)}for(let h of[ze.z0-.106,ze.z1+.106]){let y=C=>Xs(C,wi),w=[ze.x0+.05,ze.x0+1.5,(ze.x0+ze.x1)*.5,ze.x1-1.5,ze.x1-.05];nn(w[0],h,w.at(-1),h,{bridge:!0,height:.69,finish:y});for(let C of w.slice(1,-1)){let U=y(C);J(C,U+.379,h,.162,.757,.206,ue),J(C,U+.749,h,.224,.098,.253,$t),Mt(C,U+.831,h,.122,.109,.122,ue,0,bt)}}function qn(h,y,w,C){J(h,-.05,y,w+.6,.42,C+.75,it),J(h,1.53,y,w,2.7,C,_t);let U=y+C/2+.065;for(let F=-Math.floor(w/2);F<=Math.floor(w/2);F+=2)J(h+F,1.43,U,.15,2.63,.18,S),kt([h+F+.82,U,Math.PI],1.28,1.71,.76,!0);let z=Math.atan2(1.06,C/2);for(let F of[-1,1])Mt(h,3.34,y+F*C*.26,w+.85,.16,Math.hypot(C/2,1.06)+.65,G,0,rt,F*z),J(h,2.83,y+F*(C/2+.35),w+.94,.16,.17,E);J(h,3.91,y,w+.46,.17,.15,E)}let tc=document.createElement("canvas");tc.width=512,tc.height=128;let di=tc.getContext("2d");di.fillStyle="#938e80",di.fillRect(0,0,512,128),di.globalAlpha=.38,di.drawImage(a.image,0,0,512,128),di.globalAlpha=1;for(let h=0;h<2;h++){let y=h*64,w=h*64;for(let C=-1;C<4;C++){let U=C*128+w;di.fillStyle=C%3?"#615b5015":"#e0d7b921",di.fillRect(U,y,128,64),di.fillStyle="#504b413e",di.fillRect(U,y,128,2),di.fillRect(U,y,2,64),di.fillStyle="#d5cec01f",di.fillRect(U+2,y,1,64)}}let Ao=new Gn(tc);Ao.colorSpace=He,Ao.wrapS=Ao.wrapT=gi,Ao.anisotropy=Math.min(8,yn.capabilities.getMaxAnisotropy());let q0=M("#ada99e",Ao,.94,0,{side:an}),ec=[],cd=[],ld=[];function Y0(h,y,w,C){for(let U of[-1,1]){let z=U*.218,F=.035,Q=.375,q=w*.5,at=ec.length/3,ut=C?h-q:y-q,Pt=ut+w;C?ec.push(ut,F,y+z,Pt,F,y+z,ut,Q,y+z,Pt,Q,y+z):ec.push(h+z,F,ut,h+z,F,Pt,h+z,Q,ut,h+z,Q,Pt),cd.push(ut/2.86,0,Pt/2.86,0,ut/2.86,1,Pt/2.86,1),ld.push(at,at+1,at+2,at+2,at+1,at+3)}}function Z0(){let h=new Ye;h.setIndex(ld),h.setAttribute("position",new fe(ec,3)),h.setAttribute("uv",new fe(cd,2)),h.computeVertexNormals();let y=new Ie(h,q0);y.receiveShadow=e,n.add(y)}function hd(h,y,w,C){if(w<.08)return;let U=(F,Q,q,at,ut,Pt)=>J(h+(C?F:0),Q,y+(C?0:F),C?q:ut,at,C?ut:q,Pt);U(0,.202,w,.4,.408,it),Y0(h,y,w,C),U(0,.415,w,.087,.445,st),U(0,2.38,w,.051,.365,P),U(0,2.528,w+.035,.073,.485,T);for(let F of[-1,1])J(h+(C?0:F*.255),2.581,y+(C?F*.255:0),C?w+.04:.14,.07,C?.14:w+.04,E);let z=Math.floor(w/3.25);for(let F=1;F<=z;F++)U((F/(z+1)-.5)*w,.21,.115,.38,.451,st)}function We(h,y,w){let C=(y+w)/2,U=w-y;J(h,1.18,C,.29,2.52,U,_t),hd(h,C,U,!1),J(h,2.52,C,.53,.17,U+.12,G),J(h-.13,2.43,C,.17,.061,U+.1,E)}function ke(h,y,w){let C=(y+w)/2,U=w-y;J(C,1.18,h,U,2.52,.29,_t),hd(C,h,U,!0),J(C,2.52,h,U+.12,.17,.53,G),J(C,2.42,h+.13,U+.1,.058,.17,E)}let Co=ln.exits.east,Pr=ln.exits.south,Ro=ln.exits.north;We(Ct.x1+.3,Ct.z0,Co.z-1.42),We(Ct.x1+.3,Co.z+1.42,Ct.z1),ke(Ct.z1-.24,Ct.x0,Pr.x-1.42),ke(Ct.z1-.24,Pr.x+1.42,Ct.x1+.34),ke(Ct.z0-.23,Ct.x0,Ro.x-1.42),ke(Ct.z0-.23,Ro.x+1.42,Ct.x1+.34),We(Ct.x0+.225,Ct.z0,-14.91),We(Ct.x0+.225,-10.97,Ct.z1);function rn(h,y,w,C=!1,U={}){let z=[h,y,w];Zi(z,{outer:!0,open:C,...U});let F=Math.cos(w),Q=-Math.sin(w);for(let q of[-1,1])xt(h+q*1.76*F,y+q*1.76*Q,4.03);for(let q=-2;q<=2;q++){let at=q*.22;ft(z,0,4.512-Math.abs(q)*.123,at,4.31+Math.abs(q)*.14,.122,.277,G)}ft(z,0,4.67,0,4.48,.082,.15,E),ft(z,0,4.09,0,4.1,.15,.916,b)}rn(Ct.x1+.26,Co.z,Math.PI/2,!0),rn(Pr.x,Ct.z1-.17,0,Pr.open,{id:"yardSouth",label:Pr.label}),rn(Ro.x,Ct.z0-.16,Math.PI,Ro.open,{id:"yardNorth",label:Ro.label});let Qi=[Ct.x1+.26,Co.z,Math.PI/2],nc=M("#a78350",null,.61,.29),J0=M("#4e382c",o,.69);ft(Qi,0,3.98,-.53,2.038,.78,.145,J0),ft(Qi,0,3.982,-.61,1.77,.753,.032,Zt);for(let h of[3.59,4.37])ft(Qi,0,h,-.608,2.11,.039,.096,nc);for(let h of[-1,1]){let y=h*1.196;ft(Qi,y,3.945,-.57,.246,.63,.089,S),ft(Qi,y,4.31,-.567,.332,.07,.155,nc),ft(Qi,h*1.56,4.22,-.427,.294,.13,.28,b),ft(Qi,h*1.56,4.13,-.431,.225,.06,.237,nc),ft(Qi,h*1.57,3.65,-.396,.401,.12,.27,P)}for(let h=0;h<12;h++){let y=(h-5.5)*.291;ft(Qi,y,4.315,-.654,.093,.083,.05,[b,nc,T][h%3])}let Wh=[[16.29,-14.7,13.2],[16.29,-11.25,10.6],[25.39,-14.51,10.1],[25.39,-11.27,12.8]];for(let[h,y,w]of e?Wh:[Wh[0],Wh[3]]){let C=new Ca("#ffbb78",w,5.6,2);C.position.set(h,1.71,y),n.add(C),At(h+.38,.012,y,1.24,l,!1,.73,.11)}let $0=new Ns(1,1),K0=M("#4e5441",a,.99),j0=M("#5c584c",a,.96);for(let h of ln.trees){for(let y=0;y<7;y++){let w=y*2.399+h.variant*.58,C=.14+s(y+h.variant*27)*.11,U=h.x+Math.cos(w)*C,z=h.z+Math.sin(w)*C;Mt(U,.038,z,.093+s(y+19)*.043,.071+s(y+10)*.055,.084,y%3?j0:K0,w,$0,.16,.22)}At(h.x,.019,h.z,2.14,l,!1,.67,.34)}let ud=Hm({block:Mt,surface:M,stone:a,wood:o});function ys(h,y){ud(h,y),At(h,.028,y,3.63,c,!0,.77)}for(let[h,y]of ln.posts)ys(h,y);let Vn=bn.bounds,Xh=Vn.x1+.19,qh=Vn.z0-.18,Yh=Vn.z1+.18;function In(h,y,w,C,U=!1){let z=y===C,F=z?w-h:C-y,Q=(h+w)*.5,q=(y+C)*.5;J(Q,1.9,q,z?F:.185,3.8,z?.185:F,_t),J(Q,.49,q,z?F:.214,.78,z?.214:F,R),J(Q,.91,q,z?F:.227,.084,z?.227:F,P);let at=Math.max(1,Math.floor(F/1.13));if(F>.39)for(let ut=0;ut<at;ut++)for(let Pt of[-.118,.118]){let Dt=((ut+.5)/at-.5)*F,Ft=F/at-.091;J(Q+(z?Dt:Pt),.47,q+(z?Pt:Dt),z?Ft:.043,.47,z?.043:Ft,P),J(Q+(z?Dt:Pt*1.22),.47,q+(z?Pt*1.22:Dt),z?Ft-.068:.018,.36,z?.018:Ft-.068,R)}for(let ut of[3.51,3.65,3.87])J(Q,ut,q,z?F:.22,.075,z?.22:F,ut===3.65?Ae:P);if(!U)for(let[ut,Pt]of[[.23,1],[.77,-1]]){let Dt=z?h+F*ut:h,Ft=z?y:y+F*ut,he=Math.min(1.05,F*.36);J(Dt,2.035,Ft,z?he:.226,1.35,z?.226:he,R);let ve=z?[Dt,Ft+.173,Math.PI]:[Dt+.173,Ft,-Math.PI/2],ge=z?[Dt,Ft-.173,0]:[Dt-.173,Ft,Math.PI/2];kt(ve,he-.11,1.29,1.39,!0),kt(ge,he-.11,1.29,1.39,!0)}}for(let h of[[34.76,-14.76,38.94,-14.76],[34.76,-11.22,42.55,-11.22],[38.94,-19.14,38.94,-14.76],[42.56,-15.73,42.56,-11.22],[38.94,-19.16,44.58,-19.16],[42.55,-15.74,44.58,-15.74]])In(...h);function Js(h,y,w,C){let U=Q=>Array.from(new Set(h.flatMap(q=>[q[Q+"0"],q[Q+"1"]]))).sort((q,at)=>q-at),z=U("x"),F=U("z");for(let Q=1;Q<z.length;Q++)for(let q=1;q<F.length;q++){let[at,ut,Pt,Dt]=[z[Q-1],z[Q],F[q-1],F[q]],Ft=(at+ut)*.5,he=(Pt+Dt)*.5;h.some(ve=>$e(ve,Ft,he))&&Tt({x0:at,x1:ut,z0:Pt,z1:Dt},y,w,C)}}let fd=bn.approach.slice(0,4);Qt.push(...bn.approach),Js(fd,4.14,.28,R),tt(37.22,-12.95,4.017,4.77,2.45,!0),tt(40.74,-16.35,4.019,4.3,2.62);for(let h=0;h<10;h++)for(let y=0;y<8;y++){let w=34.55+(h+.5)*1.01,C=-19.12+(y+.5)*1;if(!fd.some(z=>$e(z,w,C)))continue;J(w,4,C,1.02,.105,.17,(y+h)%4===0?S:T)}for(let[h,y,w]of[[36.77,-12.95,12],[40.72,-13.21,13],[40.72,-17.29,14],[43.9,-17.44,15]])me(h,y,w);Qt.push(Vn),ht.push(...bn.lawns);for(let h of bn.lawns)Tt(h,-.045,.106,ye);We(Vn.x0-.16,Vn.z0,-18.8),We(Vn.x0-.16,-16.08,Vn.z1),rn(Vn.x0-.13,bn.entries.toCourt.z,Math.PI/2,!0);let Io=bn.exits.east,Po=bn.exits.north,Lo=bn.exits.south;We(Xh,Vn.z0,Io.z-1.42),We(Xh,Io.z+1.42,Vn.z1),ke(qh,Vn.x0,Po.x-1.42),ke(qh,Po.x+1.42,Vn.x1+.19),ke(Yh,Vn.x0,Lo.x-1.42),ke(Yh,Lo.x+1.42,Vn.x1+.19),rn(Xh,Io.z,Math.PI/2,Io.open),rn(Po.x,qh,Math.PI,Po.open,{id:"residenceNorth",label:Po.label}),rn(Lo.x,Yh,0,Lo.open,{id:"residenceSouth",label:Lo.label}),qn(47.22,-28.54,8.63,3.71),qn(60.35,-4.75,6.65,3.66);for(let[h,y]of bn.posts)ys(h,y);let ii=vn.bounds,Lr=vn.northGate,zo=vn.eastGate,Zh=ii.z0-.18,Jh=ii.z1+.18,$h=ii.x1+.18,Kh=ii.x0-.15,Do=54.34,dd=52.92,pd=55.76;Qt.push(...vn.approach),Js(vn.approach,4.18,.24,R),tt(Do,-28.05,4.061,5.27,2.67);for(let h of[dd,pd])In(h,-31,h,-24.83);for(let h=0;h<6;h++){let y=-30.61+h*1.03;J(Do,4.03,y,2.91,.132,.179,h%2?T:b)}me(Do,-28.16,18),Qt.push(ii),ht.push(...vn.lawns);for(let h of vn.lawns)Tt(h,-.045,.106,ye);ke(Jh,ii.x0,dd),ke(Jh,pd,ii.x1),rn(Do,Jh,Math.PI,!0,{id:"northCourtSouth",label:"\u042E\u0436\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u0434\u0432\u043E\u0440\u0430"}),ke(Zh,ii.x0,Lr.x-1.42),ke(Zh,Lr.x+1.42,ii.x1),We($h,ii.z0,zo.z-1.42),We($h,zo.z+1.42,ii.z1),rn(Lr.x,Zh,Math.PI,Lr.open,{id:"northCourtNorth",label:Lr.label}),rn($h,zo.z,Math.PI/2,zo.open,{id:"northCourtEast",label:zo.label});let Uo=vn.westGate;We(Kh,ii.z0,Uo.z-1.42),We(Kh,Uo.z+1.42,ii.z1),rn(Kh,Uo.z,-Math.PI/2,Uo.open,{id:"northCourtWest",label:Uo.label});for(let h=0;h<vn.arcade.length;h++){let y=vn.arcade[h];if(xt(46.1,y,3.81),xt(47.24,y,3.81),vn.arcade[h+1]-y<2.1){let w=y+.98;Mn(46.14,w,1.96),J(46.64,4.35,w,1.73,.27,2,R),J(46.64,4.52,w,2.06,.17,2.05,G)}}qn(47.47,-47.33,8.95,3.92),qn(60.49,-48.16,8.48,3.89);for(let[h,y]of vn.posts)ys(h,y);let qe=tn.bounds,hn=tn.pond,zr=tn.northGate,$s=tn.eastGate,ic=tn.entry.x,md=52.88,gd=55.8;Qt.push(...tn.approach),Js(tn.approach,4.23,.23,R),tt(ic,-48.46,4.114,6.37,2.63);for(let h of[md,gd])In(h,-51.32,h,-44.5);for(let h=0;h<7;h++){let y=-50.94+h*1.03;J(ic,4.07,y,2.87,.135,.178,h%3?T:b)}me(ic,-48.23,21),ke(qe.z1+.15,qe.x0,md),ke(qe.z1+.15,gd,qe.x1),rn(ic,qe.z1+.114,Math.PI,!0,{id:"gardenSouth",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0441\u0430\u0434\u0430"}),ke(qe.z0-.18,qe.x0,zr.x-1.42),ke(qe.z0-.18,zr.x+1.42,qe.x1+.19),We(qe.x1+.18,qe.z0,$s.z-1.42),We(qe.x1+.18,$s.z+1.42,qe.z1),We(qe.x0-.16,qe.z0,qe.z1),rn(zr.x,qe.z0-.18,Math.PI,zr.open,{id:"gardenNorth",label:zr.label}),rn(qe.x1+.18,$s.z,Math.PI/2,$s.open,{id:"gardenEast",label:$s.label});let Ks=new oo;Ks.moveTo(qe.x0,-qe.z0),Ks.lineTo(qe.x1,-qe.z0),Ks.lineTo(qe.x1,-qe.z1),Ks.lineTo(qe.x0,-qe.z1),Ks.closePath();let xd=new lr;xd.absellipse(hn.x,-hn.z,hn.rx+.08,hn.rz+.08,0,Math.PI*2,!0),Ks.holes.push(xd);let _d=new ba(Ks,42),sc=_d.attributes.uv;for(let h=0;h<sc.count;h++)sc.setXY(h,sc.getX(h)*.12,sc.getY(h)*.12);let rc=new Ie(_d,ye);rc.rotation.x=-Math.PI*.5,rc.position.y=.008,rc.receiveShadow=e,n.add(rc);let Q0=Gh(n,{x:hn.x,z:hn.z,rx:hn.rx+.045,rz:hn.rz+.045,y:-.093,oval:!0,clusters:[[-1.28,-.88,1.04,"#d58f96"],[.93,2.13,.91,"#eadac0"],[.63,-2.36,.74,"#c67580"]],lanes:[[0,0,1.3,2.2,.95,.28,24e-5],[.12,.03,.77,1.64,.81,2.41,3e-4]]},dt,{lit:e}),t1=new Ns(1,1);for(let[h,y,w]of[[.72,.27,.25],[.96,.21,.24],[2.67,.43,.42],[2.93,.32,.34],[3.22,.21,.2],[4.51,.34,.36],[4.75,.28,.31]]){let C=hn.x+Math.cos(h)*(hn.rx-.22),U=hn.z+Math.sin(h)*(hn.rz-.27);Mt(C,w*.27-.077,U,y,w*.68,y*.81,h>2&&h<3?it:st,h,t1,.12,.34)}for(let h=0;h<56;h++){let y=h/56*Math.PI*2,w=(h+1)/56*Math.PI*2,C=hn.x+Math.cos(y)*(hn.rx+.105),U=hn.x+Math.cos(w)*(hn.rx+.105),z=hn.z+Math.sin(y)*(hn.rz+.105),F=hn.z+Math.sin(w)*(hn.rz+.105),Q=Math.hypot(U-C,F-z),q=-Math.atan2(F-z,U-C),at=(C+U)*.5,ut=(z+F)*.5;J(at,-.163,ut,Q+.02,.25,.174,it,q),J(at,-.029,ut,Q+.009,.132,.197,h%5===0?it:st,q),J(at,.043,ut,Q+.004,.031,.15,ue,q)}let e1=M("#c0bcab",Rt,.94,0,{side:an});function vd(h){for(let y of h.paths){let w=[],C=[],U=[];for(let Q=0;Q<y.length;Q++){let[q,at]=y[Q],[ut,Pt]=y[Math.max(0,Q-1)],[Dt,Ft]=y[Math.min(y.length-1,Q+1)],he=Math.hypot(Dt-ut,Ft-Pt),ve=h.pathHalfWidth;for(let ge of[-1,1]){let mn=q+(Ft-Pt)/he*ve*ge,sn=at-(Dt-ut)/he*ve*ge;w.push(mn,.026,sn),C.push(mn/4.24,-sn/4.24)}if(Q>0){let ge=Q*2;U.push(ge-2,ge-1,ge,ge,ge-1,ge+1)}}let z=new Ye;z.setIndex(U),z.setAttribute("position",new fe(w,3)),z.setAttribute("uv",new fe(C,2)),z.computeVertexNormals();let F=new Ie(z,e1);F.receiveShadow=e,n.add(F)}}vd(tn);let jh=tn.pavilion,Qh=jh.x,tu=jh.z,Ms=(h,y,w,C,U)=>{let z=new Ie(new Hn(y,w,C,6),U);z.rotation.y=Math.PI/6,z.position.set(Qh,h,tu),z.castShadow=e,z.receiveShadow=e,n.add(z)};Ms(-.04,2.38,2.41,.1,st),Ms(.01,2.35,2.39,.06,it);for(let[h,y]of jh.columns)xt(h,y);Ms(4.24,2.61,2.62,.16,Ae),Ms(4.38,2.86,2.89,.12,E),Ms(4.55,2.98,3.12,.213,G),Ms(4.89,2.35,2.98,.49,G),Ms(5.34,1.08,2.36,.41,G),Ms(5.62,.4,1.08,.22,E),Z(Qh,5.88,tu,.115,.39,X),me(Qh,tu,26);for(let[h,y]of tn.lamps)ys(h,y);let oc=new Ns(1,1);for(let[h,y]of tn.rocks.entries())Mt(y.x,y.h*.34,y.z,y.r,y.h*.67,y.r*.77,h%2?it:st,h*.86,oc,.19,.28);qn(48.05,-75.25,8.8,4),qn(60.16,-75.14,8.9,3.85);let Tn=ei.bounds,n1=ei.approach,Oe=ei.water,pi=ei.bridge,Dr=Tn.x0-.16,js=Tn.x1+.18,No=$s.z;Qt.push(n1);for(let h of[No-1.41,No+1.41])ke(h,$s.x,Dr);We(Dr,Tn.z0,No-1.42),We(Dr,No+1.42,Tn.z1),rn(Dr,No,Math.PI/2,!0,{id:"eastGardenWest",label:"\u0412\u043E\u0440\u043E\u0442\u0430 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0441\u0430\u0434\u0430"}),ke(Tn.z0-.16,Dr,js),ke(Tn.z1+.16,Dr,js);let Ei=ei.eastGate;We(js,Tn.z0,Ei.z-1.42),We(js,Ei.z+1.42,Tn.z1);let ac=(h,y,w,C)=>J((h+y)/2,-.019,(w+C)/2,y-h,.052,C-w,ye);ac(Tn.x0,Oe.x0,Tn.z0,Tn.z1),ac(Oe.x1,Tn.x1,Tn.z0,Tn.z1),ac(Oe.x0,Oe.x1,Tn.z0,Oe.z0),ac(Oe.x0,Oe.x1,Oe.z1,Tn.z1);let i1=Gh(n,{x:(Oe.x0+Oe.x1)*.5,z:(Oe.z0+Oe.z1)*.5,rx:(Oe.x1-Oe.x0)*.5,rz:(Oe.z1-Oe.z0)*.5,y:-.115,clusters:[[-.54,-4.75,.9,"#e1a1aa"],[.54,-2.9,.88,"#f1e2c6"],[-.48,2.61,.92,"#c97e92"],[.5,4.59,.78,"#e6b3ab"]],lanes:[[0,-3.42,.78,1.93,.9,1.32,25e-5],[0,3.54,.72,1.87,.85,3.14,29e-5]]},dt,{lit:e});for(let h of[Oe.x0,Oe.x1])for(let[y,w]of[[Oe.z0,pi.z0],[pi.z1,Oe.z1]]){let C=Math.ceil((w-y)/.76),U=(w-y)/C,z=h===Oe.x0?1:-1;for(let Q=0;Q<C;Q++){let q=y+(Q+.5)*U;J(h,-.137,q,.22,.21,U+.005,it),J(h+z*.025,-.03,q,.215,.164,U-.013,Q%4?st:it),J(h+z*.025,.06,q,.235,.034,U-.006,ue)}let F=h+z*.09;nn(F,y+.23,F,y+Math.min(1.63,(w-y)*.41),{height:.38}),nn(F,w-Math.min(1.74,(w-y)*.42),F,w-.24,{height:.38})}for(let h of[Oe.z0,Oe.z1]){let y=(Oe.x0+Oe.x1)*.5;J(y,-.048,h,Oe.x1-Oe.x0,.22,.22,st),J(y,.064,h,Oe.x1-Oe.x0+.1,.035,.23,ue),nn(Oe.x0+.13,h,Oe.x1-.13,h,{height:.38})}vd(ei),Ut(pi,Tr);let cc=(pi.z0+pi.z1)/2,s1=pi.z1-pi.z0,eu=18,nu=(pi.x1-pi.x0)/eu;for(let h=0;h<eu;h++){let y=pi.x0+(h+.5)*nu,w=Tr(y,cc),C=Math.atan2(Tr(y+.01,cc)-Tr(y-.01,cc),.02);J(y,w-.18,cc,nu+.016,.31,s1+.21,it,0,rt,0,C);for(let U of[pi.z0-.077,pi.z1+.077])J(y,w+.27,U,nu+.012,.113,.126,st,0,rt,0,C),(h%4===0||h===eu-1)&&J(y,w+.143,U,.123,.36,.15,it)}for(let[h,y]of ei.lamps)ys(h,y);for(let[h,y]of ei.rocks.entries())Mt(y.x,y.h*.39,y.z,y.r,y.h*.71,y.r*.85,h%2?it:st,h*.86,oc,.19,.28);let Yn=Ar,se=Yn.frame;rn(js,Ei.z,Math.PI/2,Ei.open,{id:"eastGardenEast",label:Ei.label}),Qt.push(...Yn.arms);let r1=[{x0:Ei.x-.14,x1:se.west+.02,z0:se.neckNorth-.18,z1:se.neckSouth+.2},{x0:se.west-.18,x1:se.east+.2,z0:se.north-.14,z1:se.south+.17}];Js(r1,4.52,.23,R),In(Ei.x,se.neckNorth,se.west,se.neckNorth),In(Ei.x,se.neckSouth,se.west,se.neckSouth),ke(se.south,se.west,se.east),We(se.east,se.north,se.south);let lc=se.south-se.north,hc=(se.north+se.south)/2;J(se.east,3.54,hc,.265,1.96,lc,_t),J(se.east-.155,3.94,hc,.128,.21,lc,R),J(se.east-.18,3.86,hc,.07,.042,lc,pe),J(se.east-.16,2.77,hc,.08,.102,lc,P);for(let h=0;h<Yn.bays.length;h++){let y=Yn.bays[h];xt(se.west,y),h&&Mn(se.west,(y+Yn.bays[h-1])/2,y-Yn.bays[h-1]);let w=[se.east-.14,y,Math.PI/2];ft(w,0,1.52,.143,1.72,1.79,.154,R),kt(w,1.58,1.27,1.03,!0)}let uc=se.west+.03,o1=[[se.north,se.neckNorth],[se.neckSouth,se.south]];for(let[h,y]of o1){if(y-h<.25)continue;let w=(h+y)*.5,C=y-h;J(uc,.143,w,.38,.28,C,it),J(uc,.8,w,.225,.129,C,P),J(uc,.34,w,.19,.09,C,R);let U=Math.floor(C/.47);for(let z=0;z<U;z++)J(uc,.57,h+(z+.5)*C/U,.1,.46,.104,z%5===0?S:P)}for(let h=0;h<15;h++){let y=se.north+.54+h*1.22;J(se.center,4.21,y,3.54,.15,.143,h%3?T:b)}for(let[h,y]of Yn.lanterns.entries())me(se.center,y,31+h);me(91.37,Ei.z,30);let iu=se.south-se.north+.52,fc=(se.north+se.south)/2;for(let h of[-1,1]){let y=se.center+h*1.03;Mt(y,4.91,fc,2.24,.19,iu,G,0,rt,0,-h*.345),J(se.center+h*2.087,4.57,fc,.108,.13,iu+.07,E),J(91.91,4.64,Ei.z+h*1.72,4.95,.15,.16,G)}J(se.center,5.25,fc,.198,.16,iu+.2,E),tt(se.center,fc,4.343,se.south-se.north-.49,se.east-se.west-.19),ke(se.north,se.west-.05,Yn.end.x-1.42),ke(se.north,Yn.end.x+1.42,se.east+.05),rn(Yn.end.x,Yn.end.z,Math.PI,Yn.end.open,{id:"sideGalleryNorth",label:Yn.end.label}),J(92.1,-.07,-74.7,5.32,.14,14.95,ye),We(js,se.north,Tn.z0-.16),ke(se.north,js,se.west-.04),qn(106.6,-86.86,7.4,4.1);function dc(h,y,{room:w=!1,id:C,label:U}={}){for(let[z,F,Q,q,at]of[["n",h.z0,h.x0,h.x1,"z"],["s",h.z1,h.x0,h.x1,"z"],["w",h.x0,h.z0,h.z1,"x"],["e",h.x1,h.z0,h.z1,"x"]]){let ut=y.filter(Ft=>Ft.side===z).sort((Ft,he)=>Ft.axis-he.axis),Pt=(Ft,he)=>{if(!(he-Ft<.025))if(w){at==="z"?In(Ft,F,he,F):In(F,Ft,F,he);let ve=at==="z",ge=(Ft+he)*.5;J(ve?ge:F,3.98,ve?F:ge,ve?he-Ft:.204,.4,ve?.204:he-Ft,R),J(ve?ge:F,4.11,ve?F:ge,ve?he-Ft:.234,.046,ve?.234:he-Ft,pe)}else at==="z"?ke(F,Ft,he):We(F,Ft,he)},Dt=Q;for(let Ft of ut){Pt(Dt,Math.max(Q,Ft.axis-1.42)),Dt=Ft.axis+1.42;let he=at==="z"?Ft.axis:F,ve=at==="z"?F:Ft.axis,ge=z==="n"?Math.PI:z==="s"?0:z==="e"?Math.PI/2:-Math.PI/2;Ft.skip||rn(he,ve,ge,Ft.open,{id:w?C:C&&`${C}:${z}:${Ft.axis}`,label:Ft.label||U,requires:Ft.requires})}Pt(Dt,q)}}function yd(h,y=!1){Qt.push(...h.arms),Js(h.arms,4.32,.22,R);let w=[...new Set(h.arms.flatMap(q=>[q.x0,q.x1]))].sort((q,at)=>q-at),C=[...new Set(h.arms.flatMap(q=>[q.z0,q.z1]))].sort((q,at)=>q-at),U=(q,at)=>h.arms.some(ut=>q>ut.x0&&q<ut.x1&&at>ut.z0&&at<ut.z1),z=(q,at,ut)=>[0,h.line.length-1].some(Pt=>{let[Dt,Ft]=h.line[Pt],[he,ve]=h.line[Pt?Pt-1:1];return ut==="z"?he===Dt&&Math.abs(at-Ft)<.6&&Math.abs(q-Dt)<=h.w:ve===Ft&&Math.abs(q-Dt)<.6&&Math.abs(at-Ft)<=h.w}),F=(q,at,ut)=>{if(z((at+ut)/2,q,"z"))return;let Pt=Math.ceil((ut-at)/4.3);for(let Dt=0;Dt<Pt;Dt++)In(at+(ut-at)*Dt/Pt,q,at+(ut-at)*(Dt+1)/Pt,q)},Q=(q,at,ut)=>{if(z(q,(at+ut)/2,"x"))return;let Pt=Math.ceil((ut-at)/4.3);for(let Dt=0;Dt<Pt;Dt++)In(q,at+(ut-at)*Dt/Pt,q,at+(ut-at)*(Dt+1)/Pt)};for(let q of w)for(let at=1;at<C.length;at++){let ut=C[at-1],Pt=C[at],Dt=(ut+Pt)/2;U(q-.008,Dt)!==U(q+.008,Dt)&&Q(q,ut,Pt)}for(let q of C)for(let at=1;at<w.length;at++){let ut=w[at-1],Pt=w[at],Dt=(ut+Pt)/2;U(Dt,q-.008)!==U(Dt,q+.008)&&F(q,ut,Pt)}for(let q=1;q<h.line.length;q++){let[at,ut]=h.line[q-1],[Pt,Dt]=h.line[q],Ft=Math.hypot(at-Pt,ut-Dt),he=Math.max(1,Math.floor(Ft/1.3));for(let ge=0;ge<he;ge++){let mn=(ge+.5)/he,sn=at+(Pt-at)*mn,Zn=ut+(Dt-ut)*mn;J(sn,4.14,Zn,at===Pt?h.w*2+.12:.17,.14,at===Pt?.17:h.w*2+.12,ge%3===0?b:T)}y?Me.segment(at,ut,Pt,Dt,h.w-.08,4.08,{blush:!0}):Ft>1.4&&tt((at+Pt)/2,(ut+Dt)/2,4.192,Ft-.39,h.w*2-.21,at!==Pt);let ve=Math.max(1,Math.floor(Ft/5.6));for(let ge=0;ge<ve;ge++){let mn=(ge+.5)/ve;me(at+(Pt-at)*mn,ut+(Dt-ut)*mn,40+q+ge)}}}let Md=M("#53624f",o,.83),Sd=M("#765354",o,.87),a1=M("#aa865f",o,.91);function su(h){let{x:y,z:w,w:C,d:U,kind:z}=h;if(z==="bookWall"){J(y,1.05,w,C,1.98,.081,R);for(let F of[-1,0,1])J(y+F*(C*.5-.056),1.01,w,.114,2,U+.06,P);for(let F of[.21,.59,1,1.43,1.89])if(J(y,F,w,C,.071,U+.16,P),F<1.6)for(let Q=0;Q<11;Q++){let q=y-C*.435+Q*C*.086,at=.165+Q*7%5*.021;J(q,F+.04+at*.5,w+U*.13,.16+Q%4*.025,at,U*.7,[re,Y,P,b][(Q+Math.round(F*8))%4])}}else if(z==="rack"){J(y,1.08,w,C,.16,U,R),J(y,2.01,w,C+.12,.14,U+.1,P);for(let F of[-1,1])J(y,1.02,w+F*(U-.11)*.5,C,2.03,.12,R);for(let F of[.23,.61,1.05,1.51])J(y,F,w,C,.072,U,P);for(let F=0;F<8;F++){let Q=w-U*.36+F*U*.103;J(y,.84+F%2*.025,Q,C*.68,.32,.115,[re,b,P][F%3]),J(y,1.27+F%3*.035,Q,C*.6,.29,.135,[re,Y,P][F%3])}}else if(z==="chest")J(y,.33,w,C,.64,U,R),J(y,.68,w,C+.07,.11,U+.07,P),J(y,.41,w+U*.52,C*.16,.12,.038,X);else if(z==="bed"){J(y,.23,w,C,.39,U,R),J(y,.46,w,C-.19,.2,U-.17,Md),J(y-.55,.6,w+.03,C*.64,.12,U*.83,Sd);for(let F of[-1,1])for(let Q of[-1,1])J(y+F*(C*.5-.07),1.25,w+Q*(U*.5-.07),.13,2.5,.13,P);J(y,2.49,w,C+.13,.14,U+.13,P),J(y-C*.46,1.49,w,.08,1.81,U-.02,ee)}else if(z==="screen"){J(y,.12,w,C+.2,.19,U+.23,R),J(y,1.06,w,C,1.65,U,P);for(let F=-1;F<=1;F++)kt([y+F*C/3,w+U*.55,Math.PI],C/3-.17,1.25,.44,!0)}else{let F=z==="bench"?.46:.76;J(y,F,w,C+.065,.12,U+.065,P);for(let Q of[-1,1])for(let q of[-1,1])J(y+Q*C*.37,F*.48,w+q*U*.34,.13,F*.98,.13,R);z==="table"&&(J(y+.37,F+.086,w+.04,.73,.041,.33,re),J(y-.67,F+.095,w-.053,.26,.115,.23,nt))}}function c1(h){let y=h.bounds,w=(y.x0+y.x1)/2,C=(y.z0+y.z1)/2,U=y.x1-y.x0,z=y.z1-y.z0;dc(y,[h.door],{room:!0,id:h.id,label:h.label}),J(w,4.28,C,U+.66,.28,z+.51,R),J(w,4.41,C,U+.98,.16,z+.83,b);for(let F of[-1,1]){let Q=(z+1.16)*.5;Mt(w,4.93,C+F*Q*.48,U+1.36,.19,Q+.24,G,0,rt,F*.26,0),J(w,4.56,C+F*(Q+.08),U+1.44,.14,.12,E)}J(w,5.29,C,U+1.53,.145,.16,E),tt(w,C,4.123,U-.57,z-.4,!0);for(let F=y.x0+.95;F<y.x1-.4;F+=1.36)J(F,4.03,C,.145,.15,z+.3,T);for(let F of[w-U*.23,w+U*.23])Rn(F,C,Math.round(F)%31);if(h.style!=="guard"){let F=h.style==="private"||h.style==="reading"?Md:Sd;J(w,.004,C,U*.53,.032,z*.54,a1),J(w,.018,C,U*.53-.2,.022,z*.54-.2,F)}for(let F of h.furniture)su(F)}for(let h of Fh.links)yd(h);for(let h of Fh.courts){let y=h.bounds;Qt.push(y),ht.push(...h.lawns);for(let w of h.lawns)Tt(w,-.045,.106,ye);dc(y,h.gates,{id:h.id});for(let[w,C]of h.lamps)ys(w,C);for(let w of h.rooms)c1(w)}let De=Ys,ru=M("#564739",a,.91),l1=M("#6d554b",o,.83);function h1(){Qt.push(...De.arms),Js(De.arms,4.33,.231,R);let h=[];for(let z of De.arms)h.push({x0:z.x0-11.1,x1:z.x1+11.1,z0:z.z0-9.4,z1:z.z1+9.4});Js(h,-.188,.164,ru),ke(-30.63,120.4,232.3),ke(-10.35,120.4,234),We(234,-81.4,-30.6),We(255.12,-80.4,-30.4),We(120.41,-29.6,-24.8),ke(-41.12,97.32,114.3),qn(132.03,-33.95,9.12,4.85),qn(154.7,-34.86,12.5,5.1),qn(187.14,-34.7,11.8,5),qn(218.83,-7.42,12.1,4.9),qn(260.96,-58.63,9.5,4.9),qn(228.4,-69.3,10.3,5.5);let y=[...new Set(De.arms.flatMap(z=>[z.x0,z.x1]))].sort((z,F)=>z-F),w=[...new Set(De.arms.flatMap(z=>[z.z0,z.z1]))].sort((z,F)=>z-F),C=(z,F)=>De.arms.some(Q=>z>Q.x0&&z<Q.x1&&F>Q.z0&&F<Q.z1);function U(z,F,Q,q){let at=F-z,ut=(z+F)*.5;if(at<.015||!q&&Math.abs(Q-De.line[0][0])<.52&&Math.abs(ut-De.line[0][1])<=De.w||q&&Math.abs(Q-De.line.at(-1)[1])<.62&&Math.abs(ut-De.line.at(-1)[0])<=De.w)return;J(q?ut:Q,.68,q?Q:ut,q?at:.2,1.37,q?.2:at,_t),J(q?ut:Q,.158,q?Q:ut,q?at:.3,.3,q?.3:at,ru),J(q?ut:Q,1.376,q?Q:ut,q?at:.33,.12,q?.33:at,ue);let Pt=Math.max(1,Math.ceil(at/3.62)),Dt=at/Pt;for(let Ft=0;Ft<Pt;Ft++){let he=z+(Ft+.5)*Dt,ve=q?he:Q,ge=q?Q:he;J(ve,.21,ge,.34,.34,.35,st),Z(ve,2.07,ge,.132,3.54,S),J(ve,3.96,ge,.47,.23,.47,l1),J(ve,4.103,ge,.53,.105,.52,b)}J(q?ut:Q,4.09,q?Q:ut,q?at:.24,.23,q?.24:at,P),J(q?ut:Q,4.263,q?Q:ut,q?at+.07:.52,.112,q?.52:at+.07,G)}for(let z of y)for(let F=1;F<w.length;F++){let Q=w[F-1],q=w[F],at=(Q+q)*.5;C(z-.008,at)!==C(z+.008,at)&&U(Q,q,z,!1)}for(let z of w)for(let F=1;F<y.length;F++){let Q=y[F-1],q=y[F],at=(Q+q)*.5;C(at,z-.008)!==C(at,z+.008)&&U(Q,q,z,!0)}for(let z=1;z<De.line.length;z++){let[F,Q]=De.line[z-1],[q,at]=De.line[z],ut=Math.hypot(q-F,at-Q),Pt=Math.max(1,Math.ceil(ut/2.42));for(let Ft=0;Ft<Pt;Ft++){let he=(Ft+.5)/Pt,ve=F+(q-F)*he,ge=Q+(at-Q)*he;J(ve,4.16,ge,F===q?De.w*2+.18:.128,.133,F===q?.128:De.w*2+.18,Ft%3?T:b)}z===De.line.length-1&&Me.segment(F,Q,q,at,De.w-.1,4.09,{blush:!0});let Dt=Math.max(1,Math.round(ut/8.1));for(let Ft=0;Ft<Dt;Ft++){let he=(Ft+.5)/Dt;me(F+(q-F)*he,Q+(at-Q)*he,60+z*7+Ft)}}for(let z of De.gates.filter(F=>F.id==="cross"||F.id==="screen")){z.axis==="x"?(We(z.x,z.z-De.w,z.z-1.42),We(z.x,z.z+1.42,z.z+De.w)):(ke(z.z,z.x-De.w,z.x-1.42),ke(z.z,z.x+1.42,z.x+De.w)),rn(z.x,z.z,z.axis==="x"?Math.PI/2:Math.PI,!0);let F=[z.x,z.z,z.axis==="x"?Math.PI/2:Math.PI];ft(F,0,3.94,-.49,1.87,.3,.103,R),ft(F,0,3.78,-.56,1.91,.039,.096,pe)}}function u1(){let h=De.court,y=De.room,w=De.gallery,C=De.threshold;Qt.push(h,w),ht.push(...De.lawns);for(let ut of De.lawns)Tt(ut,-.045,.106,ye);dc(h,[{side:"s",axis:244.7,open:!0},{side:"n",axis:De.courtyardEntry,open:!0},{side:"e",axis:To.line[0][1],open:!0}]);for(let[ut,Pt]of De.posts)ys(ut,Pt);for(let ut of[w.x0,w.x1])In(ut,w.z0,ut,h.z0,!0);let U=(w.x0+w.x1)*.5,z=w.x1-w.x0,F=(y.z0+h.z0)*.5,Q=h.z0-y.z0;In(w.x0,y.z0,w.x1,y.z0,!0),In(w.x0,y.z0,w.x0,w.z0,!0),In(w.x1,y.z0,w.x1,w.z0,!0);for(let ut of De.adjacentRooms)In(ut.bounds.x1,y.z0,ut.bounds.x1,w.z0,!0);let q=[...De.adjacentRooms,{id:"shinRoom",x:C,bounds:y}],at=w.x0;for(let ut of q){In(at,w.z0,ut.x-1.42,w.z0,!0);let Pt=ut.id==="shinRoom";rn(ut.x,w.z0,0,!1,{id:ut.id,label:Pt?"\u0414\u0432\u0435\u0440\u044C \u0432 \u043F\u043E\u043A\u043E\u0438 \u0428\u0438\u043D \u0425\u0435":"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"}),at=ut.x+1.42}In(at,w.z0,w.x1,w.z0,!0);for(let ut of[y.z0,w.z0,h.z0])J(U,3.97,ut,z+.075,.43,.186,R),J(U,4.105,ut,z+.11,.051,.23,T);J(U,4.28,F,z+.45,.251,Q+.43,R);for(let ut of[-1,1])Mt(U,4.86,F+ut*Q*.26,z+.8,.154,Q*.547+.33,G,0,rt,ut*.275,0);J(U,5.25,F,z+.9,.138,.146,E),Me.segment(w.x0+.14,-105.6,w.x1-.12,-105.6,1.27,4.08,{blush:!0});for(let ut of[243.68,249.4,254.48])me(ut,-105.67,Math.round(ut))}function f1(){let h=To,y=h.bounds,[w]=h.line.at(-1);yd(h,!0),Qt.push(y),ht.push(...h.lawns),dc(y,[{side:"s",axis:w,open:!0},{side:"e",axis:h.closedEast.z,open:!0,label:"\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u0430\u044F \u0443\u043B\u0438\u0446\u0430"},{side:"e",axis:-131.2,open:!0,label:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0436\u0435\u043D\u0441\u043A\u043E\u0433\u043E \u043A\u0440\u044B\u043B\u0430"}],{id:"waitingCourt"});for(let z of h.lawns)Tt(z,-.045,.106,ye);for(let[z,F]of h.lamps)ys(z,F);for(let[z,F]of h.pillars)xt(z,F,3.54);let C=h.hall;Me.segment(C.x-C.w/2+.19,C.z,C.x+C.w/2-.19,C.z,C.d*.5-.28,4.045,{blush:!0}),Qt.push({x0:C.x-C.w/2,x1:C.x+C.w/2,z0:C.z-C.d/2,z1:C.z+C.d/2});for(let z of[-1,1]){let F=C.z+z*C.d*.47;Mn(C.x,F,C.w,!0),J(C.x,3.82,F,C.w+.32,.13,.2,Ae),J(C.x,3.93,F,C.w+.45,.094,.24,b),Mt(C.x,4.52,C.z+z*C.d*.245,C.w+.82,.154,C.d*.525,G,0,rt,z*.275,0),J(C.x,4.1,C.z+z*C.d*.515,C.w+.96,.102,.164,E)}J(C.x,4.99,C.z,C.w+1,.157,.184,E),J(C.x,4.16,C.z,C.w,.183,C.d,R);for(let[z,F]of[[266.04,-128.88],[274.19,-128.88]])me(z,F,Math.round(z));for(let z of h.benches)su({...z,kind:"bench"});su({...h.screen,kind:"screen"});for(let[z,F,Q,q]of[[262.15,-125.8,.44,.49],[267.94,-117.13,.37,.31],[282.72,-129.71,.56,.54],[282.8,-127.22,.34,.36]])Mt(z,q*.24,F,Q,q*.61,Q*.74,st,.72,oc,.18,.24);qn(265.61,-140.97,7.68,3.89),Tt({x0:257,x1:301.2,z0:-144.5,z1:-96.5},-.197,.19,ru)}h1(),u1(),f1(),Yt(),Z0();let d1=Kt.length,bd=[],p1=S0({box:J,block:Mt,cyl:Z,meshPaving:wt,surface:M,stone:a,wood:o,meadowMap:Pe,waterMap:dt,boxG:rt,sphere:bt,shutGate:rn,door:Zi,streetLamp:ud,galleryLamp:ae,ladiesStyle:Me,guardModel:I,red:S,plinth:it,pavingMat:Ot,scene:n,addGardenPondLife:Gh,fullTrees:bd,rockShape:oc}),ou=["#2e3b2b","#3e543c","#4d6448","#344e46","#67714e","#263d36"].map(h=>M(h,null,1)),m1=new Ns(1,1),wd=D.clone();function Fo(h,y,w){Gt.push([h,y,w]),Z(h,1.2,y,.115,2.64,wd);for(let C=0;C<6;C++){let U=C*2.39+w,z=h+Math.cos(U)*(.75+.43*s(C+10)),F=y+Math.sin(U)*(.59+.45*s(C+117)),Q=2.42+s(C+1)*1.25,q=new j(h,1.66+s(C+35)*.7,y),at=new j(z,Q,F),ut=at.clone().sub(q),Pt=new Ie(vt,D);Pt.position.copy(q.clone().addScaledVector(ut,.5)),Pt.scale.set(.047,ut.length(),.047),Pt.quaternion.setFromUnitVectors(new j(0,1,0),ut.normalize()),n.add(Pt),ie.push(Pt);for(let Dt=0;Dt<20;Dt++){let Ft=Dt*2.39,he=.22+s(Dt+C*37+w*9)*.58,ve=z+Math.sin(Ft)*he,ge=F+Math.cos(Ft)*he,mn=Q+s(Dt+72+C*59)*.62-.29;Mt(ve,mn,ge,.22+s(Dt+52)*.28,.16+s(Dt+73)*.2,.26+s(Dt+624)*.16,ou[(w+C+Dt)%ou.length],Ft,m1)}}}Fo(92.11,-73.72,1),Fo(92.04,-79.24,2),Fo(5.54,4.9,0),Fo(5.67,-3,1);for(let h of[...ln.trees,...bn.trees,...vn.trees,...tn.trees,...ei.trees,...Fh.courts.flatMap(y=>y.trees),...Ys.trees,...To.trees])Fo(h.x,h.z,h.variant);for(let[h,y]of[[5.49,-3],[5.54,4.9]])J(h,-.11,y,1.88,.18,1.63,it),J(h,-.016,y,1.6,.07,1.35,Y);n.add(new Aa("#b8bfd5","#755641",1.21),new Ia("#c4aa8d",.25));let ts=new Bs("#a3bedf",1.08);if(ts.position.set(5,12,2),ts.target.position.set(0,0,-3),n.add(ts,ts.target),e){ts.castShadow=!0;let h=ts.shadow.camera;h.left=-14,h.right=14,h.top=18,h.bottom=-18,h.near=.5,h.far=31,ts.shadow.mapSize.set(1024,1024),ts.shadow.bias=-15e-5,ts.shadow.normalBias=.026,yn.shadowMap.autoUpdate=!1,yn.shadowMap.needsUpdate=!0}let Ed=new Bs("#ffc284",1.06);Ed.position.set(-5,5,9),n.add(Ed);let pc=new Bs("#ebd5af",0);pc.position.set(-5,12,6),n.add(pc);let Td=new Bs("#ffad62",.53);Td.position.set(1,2,-14),n.add(Td);let mc=new Map;for(let h=0;h<Kt.length;h++){let y=Kt[h];y.newGround=h>=d1;let w=y.newGround?68:32,C=(y.newGround?"grounds:":"original:")+Math.floor(y.x/w)+","+Math.floor(y.z/w),U=y.g.id+"-"+y.m.id+"-"+C;mc.has(U)||mc.set(U,[]),mc.get(U).push(y)}let Oo=new gn;for(let h of mc.values()){let y=new io(h[0].g,h[0].m,h.length);h.forEach((w,C)=>{Oo.position.set(w.x,w.y,w.z),Oo.rotation.set(w.rx,w.rot,w.rz,h[0].newGround?"YXZ":"XYZ"),Oo.scale.set(w.w,w.h,w.d),Oo.updateMatrix(),y.setMatrixAt(C,Oo.matrix)}),y.instanceMatrix.needsUpdate=!0,y.computeBoundingSphere(),n.add(y),e&&(y.castShadow=y.material!==et&&y.material!==Wt&&y.material!==Ot,y.receiveShadow=!0),(ou.includes(y.material)||y.material===wd)&&oe.push(y)}let au=[];u.load("textures/pine.webp",h=>{h.colorSpace=He,h.anisotropy=Math.min(5,yn.capabilities.getMaxAnisotropy());let y=new xi({map:h,color:"#b7bcc5",transparent:!1,alphaTest:.47,side:an,toneMapped:!1});for(let[w,C,U]of Gt){let z=3.63+U%3*.22,F=h.image.width/h.image.height,Q=new Ie(pt,y);Q.position.set(w,z*.5-.045,C),Q.scale.set(z*F*(U%2?-1:1),z,1),n.add(Q),au.push(Q)}for(let[w,C,U,z]of bd){let F=new Ie(pt,y);F.position.set(w,U*.5-.053,C),F.scale.set(U*(h.image.width/h.image.height)*(z%2?-1:1),U,1),n.add(F),au.push(F)}for(let w of[...oe,...ie])w.visible=!1;g()},void 0,()=>{}),B(),n.updateMatrixWorld(!0);let{x:le,z:ce,yaw:on}=ja.route.spawn,Ss=-.037,Qs=!1,Bo=0,ko=0,Vo=0,Bi=null,Ur=null,cu=!1,Ad=0,Go=window.PTASHKA_PROGRESS,pn=new URLSearchParams(location.search),lu=Go?.read(),gc=pn.get("preview")==="patrol"||pn.get("preview")==="ring"||pn.get("preview")==="umen"||pn.get("preview")==="ladies"||pn.get("preview")==="service"||pn.get("preview")==="carving"||pn.get("preview")==="formal"||pn.get("preview")==="palace";if(gc&&(le=208,ce=-394.5,on=0),pn.get("preview")==="ring"&&(le=20,ce=491,on=Math.PI),pn.get("preview")==="umen"&&(le=162,ce=567,on=0),pn.get("preview")==="ladies"&&(le=292,ce=-138,on=0),pn.get("preview")==="service"&&(on=Math.PI,le=-111.5,ce=121),pn.get("preview")==="carving"&&(le=297,ce=-128,on=0,Ss=.12),pn.get("preview")==="palace"&&(le=162,ce=311,on=0,Ss=.035),pn.get("preview")==="formal"&&(le=162,ce=311,on=0,Ss=.035),!gc&&pn.get("start")==="umen"&&(le=162,ce=514,on=0),!gc&&pn.get("from")!=="cabinet"&&(pn.get("resume")==="1"||lu?.active==="walk")){let h=lu?.walk,y=!!h&&(h.layer==="wall"||h.layer==null&&Ym(h.x,h.z))&&ps(h.x,h.z)!==null,w=h&&(L0(h)||(Zs(h.x,h.z,y)?h:jm(_e.ladies,h,(C,U)=>Zs(C,U,!1))??i0(_e.service,h,(C,U)=>Zs(C,U,!1))??Wd(_e.formal.ritual,h,(C,U)=>Zs(C,U,!1))??Od(_e.residential,h,(C,U)=>Zs(C,U,!1))??B0(h.x,h.z,It)));w&&Zs(w.x,w.z,w===h&&y)&&(le=w.x,ce=w.z,Qs=w===h&&y,on=w.yaw??h.yaw,Ss=Math.max(-.62,Math.min(.59,w.pitch??h.pitch)))}let xc=!1,_c=0,Cd="";function Nr(h=!1){if(gc)return;let y={x:+le.toFixed(5),z:+ce.toFixed(5),yaw:+Math.atan2(Math.sin(on),Math.cos(on)).toFixed(5),pitch:+Ss.toFixed(5),layer:Qs?"wall":"ground",label:wn("place").textContent},w=JSON.stringify(y);!h&&(!xc||Cd===w)||Go?.save("walk",y,{claim:h})&&(Cd=w,xc=!0)}function hu(h){for(let y of dn)y.access=N0(y.gate,h)}hu(lu),addEventListener("storage",h=>{(h.key===Go?.key||h.key===null)&&hu(Go?.read())}),addEventListener("pageshow",()=>hu(Go?.read())),L(le,ce,0,!0),hi.dataset.doorLayout=JSON.stringify(dn.map(({gate:h})=>[h.id,h.x,h.z,h.axis,h.connected]));let g1=1.67,Ti=new Set,uu=new Ht,bs=new Ht,Fr=new Ht,Rd=new Ht,fu=()=>wn("controls").classList.add("faded"),x1=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];function Id(){cu&&(Nr(),location.assign(ja.portals.cabinetDoor.href))}addEventListener("pagehide",()=>Nr()),addEventListener("keydown",h=>{Ir.open||h.altKey||h.ctrlKey||h.metaKey||(h.code==="KeyE"&&!h.repeat&&Id(),x1.includes(h.code)&&(h.preventDefault(),Ti.add(h.code),fu()))}),addEventListener("keyup",h=>Ti.delete(h.code));let vc=()=>{Ti.clear(),Fr.set(0,0),Bi=null,Ur=null,Bo=ko=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"),_s.classList.remove("grabbing")};addEventListener("blur",()=>{Nr(),vc()}),document.addEventListener("visibilitychange",()=>{Vo=0,document.hidden&&(Nr(),vc())}),_s.addEventListener("pointerdown",h=>{h.button!==0||Bi||(Bi={id:h.pointerId,x:h.clientX,y:h.clientY},_s.setPointerCapture(h.pointerId),_s.classList.add("grabbing"),fu())}),_s.addEventListener("pointermove",h=>{Bi?.id===h.pointerId&&(on-=(h.clientX-Bi.x)*.0046,Ss=Math.max(-.62,Math.min(.59,Ss-(h.clientY-Bi.y)*.00385)),Bi.x=h.clientX,Bi.y=h.clientY)});let _1=h=>{Bi?.id===h.pointerId&&(Bi=null,_s.classList.remove("grabbing"))};for(let h of["pointerup","pointercancel","lostpointercapture"])_s.addEventListener(h,_1);function Pd(h){let y=ui.getBoundingClientRect(),w=y.width*.335,C=(h.clientX-(y.left+y.width*.5))/w,U=(h.clientY-(y.top+y.height*.5))/w,z=Math.hypot(C,U);z>1&&(C/=z,U/=z);let F=.13,Q=Math.min(1,z);if(Q<F)Bo=ko=0;else{let q=(Q-F)/(Q*(1-F));Bo=C*q,ko=U*q}ui.style.setProperty("--jx",C*w+"px"),ui.style.setProperty("--jy",U*w+"px")}ui.addEventListener("pointerdown",h=>{Ur===null&&(Ur=h.pointerId,ui.setPointerCapture(h.pointerId),Pd(h),fu())}),ui.addEventListener("pointermove",h=>{Ur===h.pointerId&&Pd(h)});for(let h of["pointerup","pointercancel","lostpointercapture"])ui.addEventListener(h,y=>{Ur===y.pointerId&&(Ur=null,Bo=ko=0,ui.style.setProperty("--jx","0px"),ui.style.setProperty("--jy","0px"))});X0.onclick=Id,wn("help").onclick=()=>{vc(),Ir.showModal()},wn("close").onclick=()=>Ir.close(),Ir.addEventListener("click",h=>{h.target===Ir&&Ir.close()});let du="",es=null;function Ld(){let h=ja.portals.cabinetDoor;cu=Math.hypot(le-h.at[0],ce-h.at[2])<2.1&&(Math.cos(on)<-.22||ce>8.38);let w=Ka(le,ce)||Oh(le,ce)||(le>89.21?Uh(le,ce):null)||(le>64.38?Dh(le,ce):null)||(ce<-44.28?zh(le,ce):null)||(ce<-24.62?Lh(le,ce):null)||(le>34.54?Ph(le,ce):null),C=w||(le>10.23?rd(le,ce):null),U=Math.abs(le)<2.06&&ce>=-15.15&&ce<=9.44||le>=-2.05&&le<=10.25&&ce>=-15.05&&ce<=-10.95;es=!C&&!U?Ih(le,ce,!1,Qs):null,es&&t.far!==170?(t.far=170,t.updateProjectionMatrix(),n.fog.density=.0068,pc.intensity=.84):!es&&t.far!==70&&(t.far=70,t.updateProjectionMatrix(),n.fog.density=.0265,pc.intensity=0);let z=es?.id||(Ys.labels[w?.id]||id[w?.id]?w.id:w?.id==="sideGallery"?"sideGallery":w?.id==="eastGardenPassage"?"eastGardenPassage":w?.id==="eastGarden"?w.surface==="bridge"?"eastGardenBridge":"eastGarden":w?.id==="gardenPassage"?"gardenPassage":w?.id==="gardenPavilion"?"gardenPavilion":w?.id==="garden"?"garden":w?.id==="northPassage"?"northPassage":w?.id==="privateCourt"?"privateCourt":w?.id==="eastPassage"?"eastPassage":w?.id==="residence"?"residence":C?.surface==="bridge"?"bridge":C?.surface==="grass"?"lawn":C?"courtyard":le>8.04?"gate":le>1.92||ce<-10.9?"turn":ce>6.1?"cabinet":"gallery");du!==z&&(du=z,wn("place").textContent=es?.label||{...Ys.labels,...id,sideGallery:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F",eastGardenPassage:"\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0441\u0430\u0434\u0430\u043C\u0438",eastGarden:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u0441\u0430\u0434",eastGardenBridge:"\u041C\u043E\u0441\u0442 \u0432 \u0412\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u043C \u0441\u0430\u0434\u0443",gardenPassage:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",gardenPavilion:"\u0421\u0430\u0434\u043E\u0432\u044B\u0439 \u043F\u0430\u0432\u0438\u043B\u044C\u043E\u043D",garden:"\u0421\u0430\u0434 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",northPassage:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",privateCourt:"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043F\u0440\u0438 \u043F\u043E\u043A\u043E\u044F\u0445",eastPassage:"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434",residence:"\u041F\u0435\u0440\u0432\u044B\u0439 \u0436\u0438\u043B\u043E\u0439 \u0434\u0432\u043E\u0440",bridge:"\u041C\u043E\u0441\u0442 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0451\u043C\u043E\u043C",lawn:"\u0413\u0430\u0437\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",courtyard:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440",gate:"\u041F\u043E\u0440\u043E\u0433 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0433\u043E \u0434\u0432\u043E\u0440\u0430",turn:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0433\u0430\u043B\u0435\u0440\u0435\u0438",cabinet:"\u0414\u0432\u0435\u0440\u044C \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u0430",gallery:"\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F"}[du]),X0.hidden=!cu;let F=dn.filter(q=>q.access==="open"?Vh(le,ce,q.gate,q.waiting).near:Math.hypot(le-q.gate.x,ce-q.gate.z)<2.1).sort((q,at)=>Math.hypot(le-q.gate.x,ce-q.gate.z)-Math.hypot(le-at.gate.x,ce-at.gate.z))[0],Q=z==="wall-patrol"?"\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0432\u0441\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0442\u0435\u043D\u044B. \u041B\u0435\u0441\u0442\u043D\u0438\u0446\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.":F?F.gate.label+(F.access==="story"?" \xB7 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430":F.access==="unbuilt"?" \xB7 \u043F\u043E\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u043E":F.access==="portal"?"":F.open<.96?" \xB7 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F":""):z==="gate"?"\u041F\u0440\u0443\u0434 \u043C\u043E\u0436\u043D\u043E \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u043E \u0431\u0435\u0440\u0435\u0433\u0443 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u043E \u043A\u0430\u043C\u0435\u043D\u043D\u043E\u043C\u0443 \u043C\u043E\u0441\u0442\u0443.":z==="courtyard"&&le>33.37&&Math.abs(ce-Co.z)<1.9?"\u0412\u043E\u0441\u0442\u043E\u0447\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u043A \u0436\u0438\u043B\u043E\u043C\u0443 \u0434\u0432\u043E\u0440\u0443.":z==="privateCourt"&&ce<-43&&Math.abs(le-Lr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432 \u0441\u0430\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":z==="garden"&&ce<-70.3&&Math.abs(le-zr.x)<1.9?"\u0412\u043E\u0440\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0442 \u0432 \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0430\u0434\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E.":z==="eastGarden"&&le>88.1&&Math.abs(ce-Ei.z)<1.9?"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.":z==="sideGallery"&&ce<Yn.end.z+1.5?"\u0414\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u0434\u043E\u0432\u044B\u0439 \u0434\u0432\u043E\u0440.":z==="residence"&&ce<-23.45&&Math.abs(le-Do)<1.9?"\u0421\u0435\u0432\u0435\u0440\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u044B.":z==="residence"&&le>60.1&&Math.abs(ce-Io.z)<1.7?"\u041F\u0440\u043E\u0445\u043E\u0434 \u043A \u043B\u0438\u0447\u043D\u044B\u043C \u043F\u043E\u043A\u043E\u044F\u043C \u043E\u0442\u043A\u0440\u044B\u0442.":z==="courtyard"&&ce>-5.68&&Math.abs(le-Pr.x)<1.9?"\u042E\u0436\u043D\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u0438\u0451\u043C\u043D\u043E\u0439 \u0438 \u0441\u0442\u0440\u0430\u0436\u0430\u043C.":"";hi.dataset.surface=es?.surface||C?.surface||"stone",hi.dataset.district=es?.id||(z==="eastGardenBridge"?z:w?.id||""),hi.dataset.groundsZone=es?.zone||"",hi.dataset.groundsLabel=es?.label||"",hi.dataset.routeDoors=JSON.stringify(dn.map(q=>[q.gate.id,+q.open.toFixed(3),q.guards.length,q.access])),Q!==od.textContent&&(od.textContent=Q,od.hidden=!Q)}function zd(h){if(requestAnimationFrame(zd),document.hidden){Vo=0;return}let y=Vo?Math.min((h-Vo)/1e3,.12):0;if(Vo=h,!Ir.open){on+=(Number(Ti.has("ArrowLeft"))-Number(Ti.has("ArrowRight")))*y*1.68;let C=Number(Ti.has("KeyW")||Ti.has("ArrowUp"))-Number(Ti.has("KeyS")||Ti.has("ArrowDown"))-ko,U=Number(Ti.has("KeyD"))-Number(Ti.has("KeyA"))+Bo;bs.set(U,C),bs.lengthSq()>1&&bs.normalize(),uu.set(-Math.sin(on),-Math.cos(on)),Rd.set(uu.x*bs.y+Math.cos(on)*bs.x,uu.y*bs.y-Math.sin(on)*bs.x).multiplyScalar(3),L(le,ce,y);let z=Math.max(1,Math.ceil(y/.016)),F=y/z,Q=1-Math.exp(-F/(bs.lengthSq()>.001?.085:.05));for(let q=0;q<z;q++){Fr.lerp(Rd,Q),Fr.lengthSq()<2e-5&&Fr.set(0,0);let[at,ut,Pt]=U0(le,ce,Fr.x*F,Fr.y*F,H,Qs);le=at,ce=ut,Qs=Pt}if(t.position.set(le,g1+D0(le,ce,Qs),ce),t.rotation.set(Ss,on,0,"YXZ"),h>Ad)if(Ad=h+90,Ld(),hi.dataset.position=[le,ce,on].map(q=>q.toFixed(3)).join(","),hi.dataset.eyeHeight=t.position.y.toFixed(3),hi.dataset.walkLayer=Qs?"wall":"ground",!xc&&_c===0){if(Nr(!0),_c=h+800,xc&&pn.get("from")==="cabinet"){let q=new URL(location.href);q.searchParams.delete("from"),history.replaceState(null,"",q)}}else h>=_c&&(_c=h+800,Nr())}for(let C of au)C.rotation.y=Math.atan2(t.position.x-C.position.x,t.position.z-C.position.z);for(let[C,U,z]of Et){let F=Hh?0:Math.sin(h*.0029+U)*.01+Math.sin(h*.0057+U)*.005;z?(C.quaternion.copy(t.quaternion),C.material.opacity=.24+F):C.material.emissiveIntensity=1.75+F}let w=Hh?null:h;Lt(w),Q0(w,le,ce),i1(w,le,ce);for(let C of p1)C(w,le,ce);Hh||(dt.offset.x=h*7e-6%1,dt.offset.y=h*11e-6%1),yn.render(n,t)}_s.addEventListener("webglcontextlost",h=>{h.preventDefault(),vc(),wn("unsupported").hidden=!1},{once:!0}),Ld(),requestAnimationFrame(zd)}})();
